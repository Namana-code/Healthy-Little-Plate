import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  Award,
  CheckSquare,
  Edit3,
  Plus,
  Square,
  Users
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import SearchBar from '../components/SearchBar';
import { api, isWorkerAuthenticated } from '../services/api';
import { useLanguage } from '../services/LanguageContext';

const EMPTY_CHILD_FORM = {
  child_code: '',
  display_name: '',
  age_years: '4',
  height_cm: '',
  weight_kg: '',
  attendance_status: 'Regular',
  awareness_milestone: 'Active Learner'
};

export default function WorkerDashboardPage() {
  const { t } = useLanguage();
  const [authenticated, setAuthenticated] = useState(isWorkerAuthenticated());
  const [stats, setStats] = useState(null);
  const [activities, setActivities] = useState([]);
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(isWorkerAuthenticated());
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loginForm, setLoginForm] = useState({ worker_code: 'AWW-DEMO-01', passcode: '' });
  const [loggingIn, setLoggingIn] = useState(false);
  const [savingActivity, setSavingActivity] = useState(false);
  const [savingChild, setSavingChild] = useState(false);
  const [savingChildUpdate, setSavingChildUpdate] = useState(false);
  const [activityTitle, setActivityTitle] = useState('');
  const [search, setSearch] = useState('');
  const [showChildForm, setShowChildForm] = useState(false);
  const [childForm, setChildForm] = useState(EMPTY_CHILD_FORM);
  const [editingChild, setEditingChild] = useState(null);

  const clearExpiredSession = (err) => {
    if (err.status !== 401) return;
    setAuthenticated(false);
    setStats(null);
    setActivities([]);
    setChildren([]);
    setShowChildForm(false);
    setEditingChild(null);
  };

  const loadDashboard = async () => {
    if (!isWorkerAuthenticated()) {
      setAuthenticated(false);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const [statsData, activityData, childData] = await Promise.all([
        api.getDashboardStats(),
        api.getActivities(),
        api.getChildren()
      ]);
      setStats(statsData);
      setActivities(activityData);
      setChildren(childData);
    } catch (err) {
      clearExpiredSession(err);
      setError(err.message || t.dashboard.loadError);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authenticated) loadDashboard();
  }, []);

  const filteredChildren = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    if (!query) return children;
    return children.filter((child) =>
      [
        child.display_name,
        child.child_code,
        child.awareness_milestone,
        child.attendance_status
      ].some((value) => value?.toLocaleLowerCase().includes(query))
    );
  }, [children, search]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');
    setLoggingIn(true);
    try {
      await api.workerLogin(loginForm.worker_code.trim(), loginForm.passcode);
      setLoginForm((current) => ({ ...current, passcode: '' }));
      setAuthenticated(true);
      await loadDashboard();
    } catch (err) {
      setError(err.message || t.dashboard.loginError);
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    api.workerLogout();
    setAuthenticated(false);
    setStats(null);
    setActivities([]);
    setChildren([]);
    setChildForm(EMPTY_CHILD_FORM);
    setShowChildForm(false);
    setEditingChild(null);
    setActivityTitle('');
    setSearch('');
    setError('');
    setSuccess(t.dashboard.signOutSuccess);
  };

  const toggleActivity = async (id) => {
    setError('');
    setSuccess('');
    try {
      const updated = await api.toggleActivity(id);
      setActivities((current) =>
        current.map((activity) => (activity.id === id ? updated : activity))
      );
      setStats(await api.getDashboardStats());
      setSuccess(t.dashboard.activityUpdated);
    } catch (err) {
      clearExpiredSession(err);
      setError(err.message || t.dashboard.activityUpdateError);
    }
  };

  const addActivity = async (event) => {
    event.preventDefault();
    const title = activityTitle.trim();
    if (title.length < 3) {
      setError(t.dashboard.validationActivityTitle);
      return;
    }
    setError('');
    setSuccess('');
    setSavingActivity(true);
    try {
      const activity = await api.createActivity({
        activity_type: 'session',
        title,
        description: 'Nutrition awareness activity.',
        target_group: 'Children ages 3–6',
        scheduled_label: 'Added by worker'
      });
      setActivities((current) => [activity, ...current]);
      setActivityTitle('');
      setStats(await api.getDashboardStats());
      setSuccess(t.dashboard.activityAdded);
    } catch (err) {
      clearExpiredSession(err);
      setError(err.message || t.dashboard.activityError);
    } finally {
      setSavingActivity(false);
    }
  };

  const addChild = async (event) => {
    event.preventDefault();
    const age = Number(childForm.age_years);
    const height = childForm.height_cm === '' ? null : Number(childForm.height_cm);
    const weight = childForm.weight_kg === '' ? null : Number(childForm.weight_kg);
    if (!Number.isFinite(age) || age < 3 || age > 6) {
      setError(t.dashboard.validationAge);
      return;
    }
    if (
      (height !== null && (!Number.isFinite(height) || height <= 40 || height >= 160)) ||
      (weight !== null && (!Number.isFinite(weight) || weight <= 5 || weight >= 50))
    ) {
      setError(t.dashboard.validationGrowth);
      return;
    }
    setError('');
    setSuccess('');
    setSavingChild(true);
    try {
      await api.registerChild({
        ...childForm,
        child_code: childForm.child_code.trim(),
        display_name: childForm.display_name.trim(),
        age_years: age,
        height_cm: height,
        weight_kg: weight,
        is_demo: false
      });
      setChildForm(EMPTY_CHILD_FORM);
      setShowChildForm(false);
      setSuccess(t.dashboard.childAdded);
      await loadDashboard();
    } catch (err) {
      clearExpiredSession(err);
      setError(err.message || t.dashboard.childError);
    } finally {
      setSavingChild(false);
    }
  };

  const saveChildUpdate = async (event) => {
    event.preventDefault();
    if (!editingChild) return;
    const age = Number(editingChild.age_years);
    if (!Number.isFinite(age) || age < 3 || age > 6) {
      setError(t.dashboard.validationAge);
      return;
    }
    const height =
      editingChild.height_cm === '' || editingChild.height_cm === null
        ? null
        : Number(editingChild.height_cm);
    const weight =
      editingChild.weight_kg === '' || editingChild.weight_kg === null
        ? null
        : Number(editingChild.weight_kg);
    if (
      (height !== null && (!Number.isFinite(height) || height <= 40 || height >= 160)) ||
      (weight !== null && (!Number.isFinite(weight) || weight <= 5 || weight >= 50))
    ) {
      setError(t.dashboard.validationGrowth);
      return;
    }
    setError('');
    setSuccess('');
    setSavingChildUpdate(true);
    try {
      await api.updateChild(editingChild.id, {
        age_years: age,
        height_cm: height,
        weight_kg: weight,
        attendance_status: editingChild.attendance_status,
        awareness_milestone: editingChild.awareness_milestone.trim()
      });
      setEditingChild(null);
      setSuccess(t.dashboard.childUpdated);
      await loadDashboard();
    } catch (err) {
      clearExpiredSession(err);
      setError(err.message || t.dashboard.childError);
    } finally {
      setSavingChildUpdate(false);
    }
  };

  return (
    <div className="page-wrapper dashboard-page">
      <div className="container">
        <SectionHeader
          badge={t.dashboard.badge}
          badgeClass="badge-green"
          title={t.dashboard.title}
          subtitle={t.dashboard.subtitle}
        />

        {loading && <div className="status-box status-loading">{t.dashboard.loading}</div>}
        {error && (
          <div className="status-box status-error" role="alert">
            <span>{error}</span>
            {authenticated && (
              <button type="button" className="btn btn-outline" onClick={loadDashboard}>
                {t.common.retry}
              </button>
            )}
          </div>
        )}
        {success && <div className="status-box status-success" role="status">{success}</div>}

        {!authenticated && !loading && (
          <form className="card demo-record-form" onSubmit={handleLogin}>
            <h2>{t.dashboard.signInTitle}</h2>
            <p>{t.dashboard.signInDesc}</p>
            <div className="form-grid">
              <label>
                {t.dashboard.workerCode}
                <input
                  className="form-input"
                  autoComplete="username"
                  value={loginForm.worker_code}
                  onChange={(event) => setLoginForm({ ...loginForm, worker_code: event.target.value })}
                  minLength={3}
                  maxLength={32}
                  required
                />
              </label>
              <label>
                {t.dashboard.passcode}
                <input
                  className="form-input"
                  type="password"
                  autoComplete="current-password"
                  value={loginForm.passcode}
                  onChange={(event) => setLoginForm({ ...loginForm, passcode: event.target.value })}
                  minLength={8}
                  maxLength={64}
                  required
                />
              </label>
            </div>
            <button type="submit" className="btn btn-primary" disabled={loggingIn}>
              {loggingIn ? t.dashboard.signingIn : t.dashboard.signInBtn}
            </button>
          </form>
        )}

        {authenticated && !loading && (
          <>
        <div className="notice-banner" role="note">
          <AlertCircle size={20} aria-hidden="true" />
          <span>
            {stats?.is_demo_data ? t.dashboard.demoNotice : t.dashboard.liveNotice}
          </span>
          <button type="button" className="btn btn-outline" onClick={handleLogout}>
            {t.dashboard.signOutBtn}
          </button>
        </div>
        <div className="grid-3 dashboard-kpis">
          <div className="card kpi-card">
            <div className="kpi-icon kpi-icon-green"><Users size={24} /></div>
            <div>
              <p>{t.dashboard.kpiChildren}</p>
              <h2>{stats ? stats.total_registered_children : '—'}</h2>
            </div>
          </div>
          <div className="card kpi-card">
            <div className="kpi-icon kpi-icon-orange"><Activity size={24} /></div>
            <div>
              <p>{t.dashboard.kpiActivities}</p>
              <h2>
                {stats ? `${stats.completed_activities} / ${stats.total_nutrition_activities}` : '—'}
              </h2>
            </div>
          </div>
          <div className="card kpi-card">
            <div className="kpi-icon kpi-icon-yellow"><Award size={24} /></div>
            <div>
              <p>{t.dashboard.kpiFoods}</p>
              <h2>{stats ? stats.available_food_items : '—'}</h2>
            </div>
          </div>
        </div>

        <div className="grid-2 dashboard-panels">
          <section className="card">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">{t.dashboard.learningEyebrow}</span>
                <h2>{t.dashboard.activityTracker}</h2>
              </div>
              <span className="panel-icon panel-icon-green"><Activity size={20} /></span>
            </div>
            <form className="dashboard-add-form" onSubmit={addActivity}>
              <input
                type="text"
                className="form-input"
                placeholder={t.dashboard.addActivityPlaceholder}
                value={activityTitle}
                onChange={(event) => setActivityTitle(event.target.value)}
                aria-label={t.dashboard.addActivityPlaceholder}
                maxLength={160}
                minLength={3}
                required
              />
              <button type="submit" className="btn btn-primary" disabled={savingActivity}>
                <Plus size={18} /> {savingActivity ? t.dashboard.formSaving : t.dashboard.addBtn}
              </button>
            </form>
            <div className="activity-list">
              {activities.map((activity) => (
                <button
                  key={activity.id}
                  type="button"
                  className={`activity-row ${activity.is_completed ? 'is-complete' : ''}`}
                  onClick={() => toggleActivity(activity.id)}
                  aria-pressed={activity.is_completed}
                >
                  {activity.is_completed
                    ? <CheckSquare size={20} aria-hidden="true" />
                    : <Square size={20} aria-hidden="true" />}
                  <span className="activity-row-copy">
                    <strong>{activity.title}</strong>
                    <small>
                      {activity.target_group === 'Children ages 3–6'
                        ? t.dashboard.childrenGroup
                        : activity.target_group}
                      {' · '}
                      {activity.scheduled_label === 'Sample activity'
                        ? t.dashboard.sampleActivity
                        : activity.scheduled_label === 'Added by worker'
                          ? t.dashboard.addedByWorker
                          : activity.scheduled_label}
                    </small>
                  </span>
                </button>
              ))}
              {activities.length === 0 && <p>{t.dashboard.noActivities}</p>}
            </div>
          </section>

          <section className="card">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">{t.dashboard.weeklyIdeasEyebrow}</span>
                <h2>{t.dashboard.highlightsTitle}</h2>
              </div>
              <span className="panel-icon panel-icon-yellow"><Award size={20} /></span>
            </div>
            <div className="highlight-list">
              <article className="highlight-card highlight-yellow">
                <strong>{t.dashboard.highlight1Title}</strong>
                <p>{t.dashboard.highlight1Desc}</p>
              </article>
              <article className="highlight-card highlight-green">
                <strong>{t.dashboard.highlight2Title}</strong>
                <p>{t.dashboard.highlight2Desc}</p>
              </article>
              <article className="highlight-card highlight-orange">
                <strong>{t.dashboard.highlight3Title}</strong>
                <p>{t.dashboard.highlight3Desc}</p>
              </article>
            </div>
          </section>
        </div>

        <section className="card dashboard-records">
          <div className="records-heading">
            <div>
              <span className="eyebrow">WORKER RECORDS</span>
              <h2>{t.dashboard.recordsTitle}</h2>
              <p>{t.dashboard.recordsSubtitle}</p>
            </div>
            <div className="records-actions">
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder={t.dashboard.searchPlaceholder}
              />
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setShowChildForm((visible) => !visible)}
              >
                <Plus size={18} /> {t.dashboard.registerChildBtn}
              </button>
            </div>
          </div>

          {showChildForm && (
            <form className="demo-record-form" onSubmit={addChild}>
              <h3>{t.dashboard.childFormTitle}</h3>
              <p>{t.dashboard.childFormPrivacy}</p>
              <div className="form-grid">
                <input
                  className="form-input"
                  placeholder={t.dashboard.childCode}
                  value={childForm.child_code}
                  onChange={(event) => setChildForm({ ...childForm, child_code: event.target.value })}
                  minLength={3}
                  maxLength={32}
                  pattern="(?:[A-Za-z0-9_]|-)+"
                  aria-label={t.dashboard.childCode}
                  required
                />
                <input
                  className="form-input"
                  placeholder={t.dashboard.displayLabel}
                  value={childForm.display_name}
                  onChange={(event) => setChildForm({ ...childForm, display_name: event.target.value })}
                  minLength={2}
                  maxLength={80}
                  aria-label={t.dashboard.displayLabel}
                  required
                />
                <input
                  className="form-input"
                  type="number"
                  min="3"
                  max="6"
                  step="0.5"
                  aria-label={t.dashboard.ageYears}
                  value={childForm.age_years}
                  onChange={(event) => setChildForm({ ...childForm, age_years: event.target.value })}
                  required
                />
                <input
                  className="form-input"
                  type="number"
                  min="40.1"
                  max="159.9"
                  step="0.1"
                  placeholder={t.dashboard.heightCm}
                  aria-label={t.dashboard.heightCm}
                  value={childForm.height_cm}
                  onChange={(event) => setChildForm({ ...childForm, height_cm: event.target.value })}
                />
                <input
                  className="form-input"
                  type="number"
                  min="5.1"
                  max="49.9"
                  step="0.1"
                  placeholder={t.dashboard.weightKg}
                  aria-label={t.dashboard.weightKg}
                  value={childForm.weight_kg}
                  onChange={(event) => setChildForm({ ...childForm, weight_kg: event.target.value })}
                />
                <select
                  className="form-input"
                  value={childForm.attendance_status}
                  onChange={(event) => setChildForm({ ...childForm, attendance_status: event.target.value })}
                >
                  <option value="Regular">Regular</option>
                  <option value="Needs Follow-up">Needs Follow-up</option>
                </select>
                <input
                  className="form-input"
                  placeholder={t.dashboard.milestone}
                  value={childForm.awareness_milestone}
                  onChange={(event) => setChildForm({ ...childForm, awareness_milestone: event.target.value })}
                  maxLength={120}
                  aria-label={t.dashboard.milestone}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={savingChild}>
                {savingChild ? t.dashboard.formSaving : t.dashboard.saveChild}
              </button>
            </form>
          )}

          {editingChild && (
            <form className="demo-record-form edit-record-form" onSubmit={saveChildUpdate}>
              <h3>{t.dashboard.updateBtn}: {editingChild.child_code}</h3>
              <div className="form-grid">
                <input
                  className="form-input"
                  type="number"
                  min="3"
                  max="6"
                  step="0.5"
                  aria-label={t.dashboard.ageYears}
                  value={editingChild.age_years}
                  onChange={(event) => setEditingChild({ ...editingChild, age_years: event.target.value })}
                  required
                />
                <input
                  className="form-input"
                  type="number"
                  min="40.1"
                  max="159.9"
                  step="0.1"
                  placeholder={t.dashboard.heightCm}
                  aria-label={t.dashboard.heightCm}
                  value={editingChild.height_cm ?? ''}
                  onChange={(event) => setEditingChild({ ...editingChild, height_cm: event.target.value })}
                />
                <input
                  className="form-input"
                  type="number"
                  min="5.1"
                  max="49.9"
                  step="0.1"
                  placeholder={t.dashboard.weightKg}
                  aria-label={t.dashboard.weightKg}
                  value={editingChild.weight_kg ?? ''}
                  onChange={(event) => setEditingChild({ ...editingChild, weight_kg: event.target.value })}
                />
                <select
                  className="form-input"
                  value={editingChild.attendance_status}
                  onChange={(event) => setEditingChild({ ...editingChild, attendance_status: event.target.value })}
                >
                  <option value="Regular">Regular</option>
                  <option value="Needs Follow-up">Needs Follow-up</option>
                </select>
                <input
                  className="form-input"
                  placeholder={t.dashboard.milestone}
                  value={editingChild.awareness_milestone || ''}
                  onChange={(event) => setEditingChild({ ...editingChild, awareness_milestone: event.target.value })}
                  maxLength={120}
                  aria-label={t.dashboard.milestone}
                  required
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={savingChildUpdate}>
                  {savingChildUpdate ? t.dashboard.formSaving : t.common.saveUpdate}
                </button>
                <button type="button" className="btn btn-outline" onClick={() => setEditingChild(null)}>
                  {t.common.cancel}
                </button>
              </div>
            </form>
          )}

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>{t.dashboard.colCode}</th>
                  <th>{t.dashboard.colLabel}</th>
                  <th>{t.dashboard.colAge}</th>
                  <th>{t.dashboard.colHeightWeight}</th>
                  <th>{t.dashboard.colAttendance}</th>
                  <th>{t.dashboard.colMilestone}</th>
                  <th>{t.dashboard.colAction}</th>
                </tr>
              </thead>
              <tbody>
                {filteredChildren.map((child) => (
                  <tr key={child.id}>
                    <td><strong>{child.child_code}</strong></td>
                    <td>{child.display_name}</td>
                    <td>{child.age_years} {t.dashboard.ageUnit}</td>
                    <td>
                      {child.height_cm ? `${child.height_cm} cm` : '—'}
                      {' / '}
                      {child.weight_kg ? `${child.weight_kg} kg` : '—'}
                    </td>
                    <td>
                      <span className={`badge ${child.attendance_status === 'Regular' ? 'badge-green' : 'badge-orange'}`}>
                            {t.dashboard.attendanceStatus[child.attendance_status] || child.attendance_status}
                      </span>
                    </td>
                    <td>{child.awareness_milestone || '—'}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-outline btn-compact"
                        onClick={() => setEditingChild({ ...child })}
                      >
                        <Edit3 size={14} /> {t.dashboard.updateBtn}
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredChildren.length === 0 && (
                  <tr>
                    <td colSpan="7" className="empty-table">
                      {children.length === 0 ? t.dashboard.noChildren : t.dashboard.noSearchResults}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
          </>
        )}
      </div>
    </div>
  );
}

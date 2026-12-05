import React, { useEffect, useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import SearchBar from '../components/SearchBar';
import { api, isWorkerAuthenticated } from '../services/api';
import { useLanguage } from '../services/LanguageContext';

const DAYS_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function WeeklyMealPlannerPage() {
  const { t } = useLanguage();
  const [selectedDay, setSelectedDay] = useState('All');
  const [search, setSearch] = useState('');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [workerAuthenticated, setWorkerAuthenticated] = useState(isWorkerAuthenticated());

  const [form, setForm] = useState({
    day_of_week: 'Thursday',
    meal_type: 'breakfast',
    meal_title: '',
    local_ingredients: '',
    nutrition_highlight: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const loadMeals = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getMeals({ affordableOnly: true });
      setMeals(data);
    } catch (err) {
      setError(err.message || t.planner.error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMeals();
  }, []);

  const groupedByDay = useMemo(() => {
    const map = {};
    for (const row of meals) {
      if (!map[row.day_of_week]) {
        map[row.day_of_week] = { day: row.day_of_week, breakfast: [], lunch: [], snack: [] };
      }
      if (map[row.day_of_week][row.meal_type]) {
        map[row.day_of_week][row.meal_type].push(row);
      }
    }
    return DAYS_ORDER.filter((d) => map[d]).map((d) => map[d]);
  }, [meals]);

  const filteredDays = useMemo(() => {
    return groupedByDay.filter((item) => {
      const matchesDay = selectedDay === 'All' || item.day === selectedDay;
      const q = search.trim().toLowerCase();
      if (!q) return matchesDay;
      const allDayMeals = [...item.breakfast, ...item.lunch, ...item.snack];
      const matchesText =
        item.day.toLowerCase().includes(q) ||
        allDayMeals.some(
          (m) =>
            m.meal_title.toLowerCase().includes(q) ||
            m.local_ingredients.toLowerCase().includes(q) ||
            m.nutrition_highlight.toLowerCase().includes(q)
        );
      return matchesDay && matchesText;
    });
  }, [groupedByDay, selectedDay, search]);

  const handleAddMeal = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (
      form.meal_title.trim().length < 3 ||
      form.local_ingredients.trim().length < 3 ||
      form.nutrition_highlight.trim().length < 3
    ) {
      setError(t.planner.mealFormValidationError);
      return;
    }

    setSubmitting(true);
    try {
      await api.createMeal({
        ...form,
        meal_title: form.meal_title.trim(),
        local_ingredients: form.local_ingredients.trim(),
        nutrition_highlight: form.nutrition_highlight.trim(),
        is_affordable_local: true
      });
      setSuccess(t.planner.saveSuccess);
      setForm({
        day_of_week: 'Thursday',
        meal_type: 'breakfast',
        meal_title: '',
        local_ingredients: '',
        nutrition_highlight: ''
      });
      setShowAddForm(false);
      await loadMeals();
    } catch (err) {
      if (err.status === 401) setWorkerAuthenticated(false);
      setError(err.message || t.planner.mealSaveError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <SectionHeader
          badge={t.planner.badge}
          badgeClass="badge-green"
          title={t.planner.title}
          subtitle={t.planner.subtitle}
        />

        {loading && <div className="status-box status-loading">{t.planner.loading}</div>}
        {error && (
          <div className="status-box status-error">
            <span>{error}</span>
            <button type="button" className="btn btn-outline" onClick={loadMeals}>
              {t.common.retry}
            </button>
          </div>
        )}
        {success && <div className="status-box status-success">{success}</div>}

        <div className="filter-bar">
          <div className="filter-pills">
            <button
              type="button"
              className={`filter-pill ${selectedDay === 'All' ? 'active' : ''}`}
              onClick={() => setSelectedDay('All')}
            >
              {t.planner.fullWeek}
            </button>
            {groupedByDay.map((m) => (
              <button
                key={m.day}
                type="button"
                className={`filter-pill ${selectedDay === m.day ? 'active' : ''}`}
                onClick={() => setSelectedDay(m.day)}
              >
                {t.planner.days[m.day] || m.day}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder={t.planner.searchPlaceholder}
            />
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setShowAddForm((prev) => !prev)}
            >
              <Plus size={18} /> {t.planner.addMealBtn}
            </button>
          </div>
        </div>

        {showAddForm && (
          !workerAuthenticated ? (
            <div className="card" style={{ marginBottom: '24px' }}>
              <p>{t.planner.workerLoginRequired}</p>
              <Link to="/dashboard" className="btn btn-outline" style={{ marginTop: '12px' }}>
                {t.dashboard.signInBtn}
              </Link>
            </div>
          ) : <form className="card" style={{ marginBottom: '24px' }} onSubmit={handleAddMeal}>
            <h3 style={{ marginBottom: '12px' }}>{t.planner.formTitle}</h3>
            <div className="form-grid" style={{ marginBottom: '12px' }}>
              <select
                className="form-input"
                value={form.day_of_week}
                onChange={(e) => setForm({ ...form, day_of_week: e.target.value })}
              >
                {DAYS_ORDER.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <select
                className="form-input"
                value={form.meal_type}
                onChange={(e) => setForm({ ...form, meal_type: e.target.value })}
              >
                <option value="breakfast">{t.planner.breakfast}</option>
                <option value="lunch">{t.planner.lunch}</option>
                <option value="snack">{t.planner.snack}</option>
              </select>
              <input
                type="text"
                className="form-input"
                placeholder={t.planner.mealTitlePlaceholder}
                value={form.meal_title}
                onChange={(e) => setForm({ ...form, meal_title: e.target.value })}
                minLength={3}
                required
              />
              <input
                type="text"
                className="form-input"
                placeholder={t.planner.ingredientsPlaceholder}
                value={form.local_ingredients}
                onChange={(e) => setForm({ ...form, local_ingredients: e.target.value })}
                minLength={3}
                required
              />
              <input
                type="text"
                className="form-input"
                placeholder={t.planner.highlightPlaceholder}
                value={form.nutrition_highlight}
                onChange={(e) => setForm({ ...form, nutrition_highlight: e.target.value })}
                minLength={3}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? t.planner.saving : t.planner.saveMeal}
            </button>
          </form>
        )}

        <div className="grid-2">
          {filteredDays.map((plan) => (
            <div key={plan.day} className="card card-hover">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h2 style={{ fontSize: '1.4rem', color: 'var(--green-700)' }}>{t.planner.days[plan.day] || plan.day}</h2>
                <span className="badge badge-yellow">{t.planner.balancedMenu}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {plan.breakfast.map((m) => {
                  const loc = t.planner.mealsMap?.[m.meal_title];
                  return (
                    <div key={m.id} style={{ background: 'var(--yellow-50)', padding: '12px 14px', borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                        <strong>{t.planner.breakfast}</strong>
                        <span className="badge badge-yellow">{loc?.highlight || m.nutrition_highlight}</span>
                      </div>
                      <p style={{ marginTop: '4px', fontWeight: 700 }}>{loc?.title || m.meal_title}</p>
                      <small style={{ color: 'var(--text-muted)' }}>{t.planner.ingredientsLabel} {loc?.ingredients || m.local_ingredients}</small>
                    </div>
                  );
                })}

                {plan.lunch.map((m) => {
                  const loc = t.planner.mealsMap?.[m.meal_title];
                  return (
                    <div key={m.id} style={{ background: 'var(--green-50)', padding: '12px 14px', borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                        <strong>{t.planner.lunch}</strong>
                        <span className="badge badge-green">{loc?.highlight || m.nutrition_highlight}</span>
                      </div>
                      <p style={{ marginTop: '4px', fontWeight: 700 }}>{loc?.title || m.meal_title}</p>
                      <small style={{ color: 'var(--text-muted)' }}>{t.planner.ingredientsLabel} {loc?.ingredients || m.local_ingredients}</small>
                    </div>
                  );
                })}

                {plan.snack.map((m) => {
                  const loc = t.planner.mealsMap?.[m.meal_title];
                  return (
                    <div key={m.id} style={{ background: 'var(--orange-50)', padding: '12px 14px', borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                        <strong>{t.planner.snack}</strong>
                        <span className="badge badge-orange">{loc?.highlight || m.nutrition_highlight}</span>
                      </div>
                      <p style={{ marginTop: '4px', fontWeight: 700 }}>{loc?.title || m.meal_title}</p>
                      <small style={{ color: 'var(--text-muted)' }}>{t.planner.ingredientsLabel} {loc?.ingredients || m.local_ingredients}</small>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        {!loading && !error && filteredDays.length === 0 && (
          <div className="card" role="status">{t.planner.noMeals}</div>
        )}
      </div>
    </div>
  );
}

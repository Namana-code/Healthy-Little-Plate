import React, { useEffect, useState } from 'react';
import { CheckCircle2, Globe } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { api } from '../services/api';
import { useLanguage } from '../services/LanguageContext';
import { parentTopics } from '../services/nutritionData';

export default function ParentAwarenessPage() {
  const { lang, setLang, t } = useLanguage();
  const [checkedItems, setCheckedItems] = useState([0]);
  const [sessions, setSessions] = useState([]);
  const [loadingSessions, setLoadingSessions] = useState(true);
  const [sessionError, setSessionError] = useState('');
  const content = parentTopics[lang];

  const loadSessions = async () => {
    setLoadingSessions(true);
    setSessionError('');
    try {
      setSessions(await api.getActivities('session'));
    } catch (err) {
      setSessionError(err.message || t.parents.sessionsError);
    } finally {
      setLoadingSessions(false);
    }
  };

  useEffect(() => {
    loadSessions();
  }, []);

  const toggleChecklist = (idx) => {
    setCheckedItems((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <SectionHeader
          badge={t.parents.badge}
          badgeClass="badge-orange"
          title={t.parents.title}
          subtitle={t.parents.subtitle}
        />

        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '28px' }}>
          <button
            type="button"
            className={`filter-pill ${lang === 'en' ? 'active' : ''}`}
            onClick={() => setLang('en')}
          >
            <Globe size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
            English
          </button>
          <button
            type="button"
            className={`filter-pill ${lang === 'kn' ? 'active' : ''}`}
            onClick={() => setLang('kn')}
          >
            <Globe size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
            ಕನ್ನಡ (Kannada)
          </button>
        </div>

        <section style={{ marginBottom: '36px' }}>
          <h2 style={{ marginBottom: '16px', color: 'var(--green-700)' }}>{t.parents.sessionsTitle}</h2>
          {loadingSessions && (
            <div className="status-box status-loading">{t.parents.sessionsLoading}</div>
          )}
          {sessionError && (
            <div className="status-box status-error" role="alert">
              <span>{sessionError}</span>
              <button type="button" className="btn btn-outline" onClick={loadSessions}>
                {t.common.retry}
              </button>
            </div>
          )}
          {!loadingSessions && !sessionError && sessions.length === 0 && (
            <div className="card" role="status">{t.parents.noSessions}</div>
          )}
          {!loadingSessions && !sessionError && sessions.length > 0 && (
            <div className="grid-2">
              {sessions.map((session) => {
                const localized = t.parents.activityMap?.[session.title];
                const scheduled =
                  session.scheduled_label === 'Sample activity'
                    ? t.parents.sampleActivity
                    : session.scheduled_label === 'Added by worker'
                      ? t.parents.addedByWorker
                      : session.scheduled_label;
                return (
                  <article key={session.id} className="card card-hover">
                    <span className="badge badge-yellow">{scheduled || t.parents.sampleActivity}</span>
                    <h3 style={{ margin: '10px 0 8px' }}>
                      {localized?.title || session.title}
                    </h3>
                    <p style={{ color: 'var(--text-muted)' }}>
                      {localized?.description || session.description}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section style={{ marginBottom: '36px' }}>
          <h2 style={{ marginBottom: '16px', color: 'var(--green-700)' }}>{t.parents.nutritionTitle}</h2>
          <div className="grid-3">
            {content.nutrition.map((card) => (
              <div key={card.title} className="card card-hover">
                <h3 style={{ marginBottom: '8px', fontSize: '1.15rem' }}>{card.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid-2" style={{ marginBottom: '36px' }}>
          <div className="card">
            <h2 style={{ marginBottom: '14px', color: 'var(--orange-700)' }}>{t.parents.habitsTitle}</h2>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {content.habits.map((habit) => (
                <li
                  key={habit}
                  style={{
                    background: 'var(--bg-cream-warm)',
                    padding: '11px 14px',
                    borderRadius: 'var(--radius-sm)',
                    fontWeight: 600
                  }}
                >
                  🌟 {habit}
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2 style={{ marginBottom: '14px', color: 'var(--green-700)' }}>{t.parents.hygieneTitle}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {content.hygiene.map((h) => (
                <div
                  key={h.step}
                  style={{
                    background: 'var(--green-50)',
                    padding: '11px 14px',
                    borderRadius: 'var(--radius-sm)'
                  }}
                >
                  <strong style={{ color: 'var(--green-700)' }}>{h.step}</strong>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-dark)', marginTop: '2px' }}>{h.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card" style={{ background: 'var(--yellow-50)' }}>
          <h2 style={{ marginBottom: '12px', color: 'var(--yellow-700)' }}>{t.parents.checklistTitle}</h2>
          <div className="grid-2" style={{ gap: '12px' }}>
            {content.checklist.map((item, idx) => {
              const isChecked = checkedItems.includes(idx);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleChecklist(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-sm)',
                    background: isChecked ? 'var(--green-100)' : '#ffffff',
                    border: `2px solid ${isChecked ? 'var(--green-500)' : 'var(--border-soft)'}`,
                    textAlign: 'left',
                    fontWeight: 700
                  }}
                >
                  <CheckCircle2 size={20} color={isChecked ? '#256029' : '#9aa59d'} />
                  <span>{item}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

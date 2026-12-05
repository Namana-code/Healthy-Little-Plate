import React, { useEffect, useMemo, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import SearchBar from '../components/SearchBar';
import { api } from '../services/api';
import { useLanguage } from '../services/LanguageContext';

const CATEGORY_META = {
  carbohydrates: { emoji: '🌾', colorBg: 'var(--yellow-50)', badgeClass: 'badge-yellow' },
  proteins: { emoji: '🥣', colorBg: 'var(--orange-50)', badgeClass: 'badge-orange' },
  vitamins: { emoji: '🥭', colorBg: 'var(--green-50)', badgeClass: 'badge-green' },
  minerals: { emoji: '🥬', colorBg: 'var(--green-50)', badgeClass: 'badge-green' },
  fats: { emoji: '🥜', colorBg: 'var(--yellow-50)', badgeClass: 'badge-yellow' }
};

export default function NutritionEducationPage() {
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState('all');
  const [search, setSearch] = useState('');
  const [nutrients, setNutrients] = useState([]);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadNutritionData = async () => {
    setLoading(true);
    setError('');
    try {
      const [eduData, foodData] = await Promise.all([
        api.getNutritionEducation(),
        api.getFoods({ localOnly: true })
      ]);
      setNutrients(eduData);
      setFoods(foodData);
    } catch (err) {
      setError(err.message || t.education.error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNutritionData();
  }, []);

  const enrichedGroups = useMemo(() => {
    return nutrients.map((item) => {
      const meta = CATEGORY_META[item.nutrient_category] || {
        emoji: '🥗',
        colorBg: 'var(--green-50)',
        badgeClass: 'badge-green'
      };
      const localized =
        lang === 'kn' ? t.education.categories?.[item.nutrient_category] : null;
      const matchingFoods = foods.filter(
        (f) => f.nutrient_category === item.nutrient_category
      );
      return {
        ...item,
        ...(localized || {}),
        ...meta,
        matchingFoods
      };
    });
  }, [nutrients, foods, lang, t]);

  const filteredGroups = useMemo(() => {
    return enrichedGroups.filter((group) => {
      const matchesCategory = selectedId === 'all' || group.nutrient_category === selectedId;
      const query = search.trim().toLowerCase();
      if (!query) return matchesCategory;
      const matchesText =
        group.title.toLowerCase().includes(query) ||
        group.role.toLowerCase().includes(query) ||
        group.summary.toLowerCase().includes(query) ||
        group.matchingFoods.some(
          (f) =>
            f.name.toLowerCase().includes(query) ||
            (f.local_name && f.local_name.toLowerCase().includes(query))
        );
      return matchesCategory && matchesText;
    });
  }, [enrichedGroups, selectedId, search]);

  return (
    <div className="page-wrapper">
      <div className="container">
        <SectionHeader
          badge={t.education.badge}
          badgeClass="badge-green"
          title={t.education.title}
          subtitle={t.education.subtitle}
        />

        {loading && <div className="status-box status-loading">{t.education.loading}</div>}
        {error && (
          <div className="status-box status-error">
            <span>{error}</span>
            <button type="button" className="btn btn-outline" onClick={loadNutritionData}>
              {t.common.retry}
            </button>
          </div>
        )}

        <div className="filter-bar">
          <div className="filter-pills">
            <button
              type="button"
              className={`filter-pill ${selectedId === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedId('all')}
            >
              {t.education.allNutrients}
            </button>
            {enrichedGroups.map((g) => (
              <button
                key={g.nutrient_category}
                type="button"
                className={`filter-pill ${selectedId === g.nutrient_category ? 'active' : ''}`}
                onClick={() => setSelectedId(g.nutrient_category)}
              >
                {g.emoji} {g.title}
              </button>
            ))}
          </div>

          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder={t.education.searchPlaceholder}
          />
        </div>

        {!loading && !error && filteredGroups.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
            <h3>{t.education.emptyTitle}</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
              {t.education.emptyDesc}
            </p>
          </div>
        ) : !loading && !error ? (
          <div className="grid-2">
            {filteredGroups.map((group) => (
              <article key={group.id} className="card card-hover food-card">
                <div className="food-card-top">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div className="food-emoji-box" style={{ background: group.colorBg }}>
                      {group.emoji}
                    </div>
                    <div>
                      <h2 style={{ fontSize: '1.35rem' }}>{group.title}</h2>
                      <span className={`badge ${group.badgeClass}`} style={{ marginTop: '4px' }}>
                        {group.role}
                      </span>
                    </div>
                  </div>
                </div>

                <p style={{ color: 'var(--text-muted)' }}>{group.summary}</p>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  <strong>{t.education.ageGuidance}</strong> {group.age_group_note}
                </p>

                <div
                  style={{
                    background: 'var(--bg-cream-warm)',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    color: 'var(--green-700)'
                  }}
                >
                  {t.education.kidTip} {group.kid_tip}
                </div>

                <div>
                  <strong style={{ fontSize: '0.88rem', display: 'block', marginBottom: '8px' }}>
                    {t.education.localFoods}
                  </strong>
                  <div className="food-examples-list">
                    {group.matchingFoods.map((food) => (
                      <span key={food.id} className="food-chip" title={food.benefits}>
                        {lang === 'kn' && food.local_name
                          ? food.local_name.replace(/\s*\([^)]*\)/g, '')
                          : food.name}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { api } from '../services/api';
import { useLanguage } from '../services/LanguageContext';

const GROUP_STYLES = {
  grains: { color: '#FFD24C', emoji: '🌾' },
  veggies_fruits: { color: '#66BB6A', emoji: '🥦' },
  proteins: { color: '#FFA149', emoji: '🥚' },
  dairy_fats: { color: '#4DB6AC', emoji: '🥛' }
};

export default function HealthyFoodPlatePage() {
  const { lang, t } = useLanguage();
  const [plateData, setPlateData] = useState(null);
  const [foods, setFoods] = useState([]);
  const [activeSegment, setActiveSegment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPlate = async () => {
    setLoading(true);
    setError('');
    try {
      const [data, foodRows] = await Promise.all([
        api.getFoodPlate(),
        api.getFoods({ localOnly: true })
      ]);
      const enriched = data.groups.map((g) => ({
        ...g,
        ...(GROUP_STYLES[g.id] || { color: '#66BB6A', emoji: '🥗' })
      }));
      setPlateData({ ...data, groups: enriched });
      setFoods(foodRows);
      setActiveSegment(enriched[0] || null);
    } catch (err) {
      setError(err.message || t.plate.error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlate();
  }, []);

  const selectById = (id) => {
    if (!plateData) return;
    const found = plateData.groups.find((g) => g.id === id);
    if (found) setActiveSegment(found);
  };

  const localizedGroup =
    lang === 'kn' && activeSegment ? t.plate.groups?.[activeSegment.id] : null;
  const displayLabel = localizedGroup?.label || activeSegment?.label;
  const displayDesc = localizedGroup?.description || activeSegment?.description;
  const groupFoods = foods.filter((food) => food.food_group === activeSegment?.id);
  const displayExamples = groupFoods.length
    ? groupFoods.map((food) => {
        const name = lang === 'kn' && food.local_name ? food.local_name : food.name;
        return name.replace(/\s*\([^)]*\)/g, '');
      })
    : activeSegment?.local_examples || [];
  const displayVariety =
    lang === 'kn' ? t.plate.varietyImportance : plateData?.variety_importance;
  const displayRecommendation =
    lang === 'kn' ? t.plate.portionNote : activeSegment?.recommended_share;

  return (
    <div className="page-wrapper">
      <div className="container">
        <SectionHeader
          badge={t.plate.badge}
          badgeClass="badge-yellow"
          title={t.plate.title}
          subtitle={t.plate.subtitle}
        />

        {loading && <div className="status-box status-loading">{t.plate.loading}</div>}
        {error && (
          <div className="status-box status-error">
            <span>{error}</span>
            <button type="button" className="btn btn-outline" onClick={loadPlate}>
              {t.common.retry}
            </button>
          </div>
        )}

        {plateData && activeSegment && (
          <div className="plate-layout">
            <div className="plate-svg-wrap">
              <svg width="320" height="320" viewBox="0 0 320 320" aria-label="Interactive balanced food plate">
                <circle cx="160" cy="160" r="148" fill="#FFFDF7" stroke="#E7E2D3" strokeWidth="6" />

                <path
                  d="M160 160 L160 26 A134 134 0 0 0 26 160 Z"
                  fill="#FFD24C"
                  stroke="#FFFDF7"
                  strokeWidth="4"
                  className="plate-segment"
                  style={{ opacity: activeSegment.id === 'grains' ? 1 : 0.72 }}
                  onClick={() => selectById('grains')}
                />
                <path
                  d="M160 160 L26 160 A134 134 0 0 0 160 294 Z"
                  fill="#66BB6A"
                  stroke="#FFFDF7"
                  strokeWidth="4"
                  className="plate-segment"
                  style={{ opacity: activeSegment.id === 'veggies_fruits' ? 1 : 0.72 }}
                  onClick={() => selectById('veggies_fruits')}
                />
                <path
                  d="M160 160 L160 26 A134 134 0 0 1 294 160 Z"
                  fill="#FFA149"
                  stroke="#FFFDF7"
                  strokeWidth="4"
                  className="plate-segment"
                  style={{ opacity: activeSegment.id === 'proteins' ? 1 : 0.72 }}
                  onClick={() => selectById('proteins')}
                />
                <path
                  d="M160 160 L294 160 A134 134 0 0 1 160 294 Z"
                  fill="#4DB6AC"
                  stroke="#FFFDF7"
                  strokeWidth="4"
                  className="plate-segment"
                  style={{ opacity: activeSegment.id === 'dairy_fats' ? 1 : 0.72 }}
                  onClick={() => selectById('dairy_fats')}
                />

                <text x="95" y="110" textAnchor="middle" fontSize="28">🌾</text>
                <text x="95" y="132" textAnchor="middle" fontSize="12" fontWeight="700" fill="#243127">{t.plate.svgGrains}</text>

                <text x="225" y="110" textAnchor="middle" fontSize="28">🥚</text>
                <text x="225" y="132" textAnchor="middle" fontSize="12" fontWeight="700" fill="#243127">{t.plate.svgProteins}</text>

                <text x="95" y="215" textAnchor="middle" fontSize="28">🥦</text>
                <text x="95" y="237" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">{t.plate.svgVeggies}</text>

                <text x="225" y="215" textAnchor="middle" fontSize="28">🥛</text>
                <text x="225" y="237" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">{t.plate.svgDairy}</text>

                <circle cx="160" cy="160" r="32" fill="#FFFDF7" stroke="#E7E2D3" strokeWidth="3" />
                <text x="160" y="157" textAnchor="middle" fontSize="11" fontWeight="800" fill="#256029">{t.plate.svgCenter1}</text>
                <text x="160" y="172" textAnchor="middle" fontSize="11" fontWeight="800" fill="#B84B00">{t.plate.svgCenter2}</text>
              </svg>
            </div>

            <div>
              <div className="filter-pills" style={{ marginBottom: '18px' }}>
                {plateData.groups.map((seg) => (
                  <button
                    key={seg.id}
                    type="button"
                    className={`filter-pill ${activeSegment.id === seg.id ? 'active' : ''}`}
                    onClick={() => setActiveSegment(seg)}
                  >
                    {seg.emoji} {t.plate.groups?.[seg.id]?.label || seg.label}
                  </button>
                ))}
              </div>

              <div className="card" style={{ borderTop: `6px solid ${activeSegment.color}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <h2 style={{ fontSize: '1.5rem' }}>
                    {activeSegment.emoji} {displayLabel}
                  </h2>
                  <span className="badge badge-green">{t.plate.portionNote}</span>
                </div>

                <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>{displayDesc}</p>

                <strong style={{ display: 'block', marginBottom: '8px', fontSize: '0.92rem' }}>
                  {t.plate.localExamples}
                </strong>
                <div className="food-examples-list">
                  {displayExamples.map((f) => (
                    <span key={f} className="food-chip">{f}</span>
                  ))}
                </div>
              </div>

              <div className="card" style={{ marginTop: '18px', background: 'var(--green-50)' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '6px', color: 'var(--green-700)' }}>
                  {t.plate.varietyTitle}
                </h3>
                <p style={{ color: 'var(--text-dark)', fontSize: '0.95rem' }}>
                  {displayVariety}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

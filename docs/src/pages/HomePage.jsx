import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CalendarDays, Gamepad2, HeartHandshake, LayoutDashboard, PieChart, Sparkles } from 'lucide-react';
import { HeroPlateIllustration } from '../components/FoodIllustration';
import SectionHeader from '../components/SectionHeader';
import { api } from '../services/api';
import { useLanguage } from '../services/LanguageContext';

const FOOD_GROUP_ICONS = {
  grains: '🌾',
  proteins: '🥣',
  veggies_fruits: '🥭',
  dairy_fats: '🥛'
};

const FEATURE_ICONS = [
  { icon: BookOpen, bg: 'var(--green-50)', color: 'var(--green-700)' },
  { icon: PieChart, bg: 'var(--yellow-50)', color: 'var(--yellow-700)' },
  { icon: Gamepad2, bg: 'var(--orange-50)', color: 'var(--orange-700)' },
  { icon: CalendarDays, bg: 'var(--green-50)', color: 'var(--green-700)' },
  { icon: HeartHandshake, bg: 'var(--orange-50)', color: 'var(--orange-700)' },
  { icon: LayoutDashboard, bg: 'var(--yellow-50)', color: 'var(--yellow-700)' }
];

export default function HomePage() {
  const { lang, t } = useLanguage();
  const [foods, setFoods] = useState([]);
  const [loadingFoods, setLoadingFoods] = useState(true);
  const [foodError, setFoodError] = useState('');

  const loadFoods = async () => {
    setLoadingFoods(true);
    setFoodError('');
    try {
      setFoods(await api.getFoods({ localOnly: true }));
    } catch (err) {
      setFoodError(err.message || t.home.localFoodError);
    } finally {
      setLoadingFoods(false);
    }
  };

  useEffect(() => {
    loadFoods();
  }, []);

  return (
    <div className="page-wrapper">
      <div className="container">
        <section className="hero-section">
          <div>
            <span className="badge badge-green">
              <Sparkles size={15} />
              {t.home.badge}
            </span>
            <h1 className="hero-title">
              {t.home.titleStart} <span>{t.home.titleHighlight}</span>
            </h1>
            <p className="hero-desc">{t.home.description}</p>
            <div className="hero-actions">
              <Link to="/education" className="btn btn-primary">
                {t.home.ctaExplore}
              </Link>
              <Link to="/games" className="btn btn-secondary">
                {t.home.ctaGames}
              </Link>
              <Link to="/dashboard" className="btn btn-outline">
                {t.home.ctaDashboard}
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <HeroPlateIllustration />
            <div className="hero-food-row">
              {t.home.heroPills.map((pill) => (
                <span key={pill} className="mini-food-pill">{pill}</span>
              ))}
            </div>
          </div>
        </section>

        <section style={{ marginBottom: '54px' }}>
          <SectionHeader
            as="h2"
            badge={t.home.exploreBadge}
            badgeClass="badge-orange"
            title={t.home.featuresTitle}
            subtitle={t.home.featuresSubtitle}
          />
          <div className="grid-3">
            {t.home.features.map((feat, idx) => {
              const style = FEATURE_ICONS[idx] || FEATURE_ICONS[0];
              const Icon = style.icon;
              return (
                <Link key={feat.to} to={feat.to} className="card card-hover">
                  <div
                    className="food-emoji-box"
                    style={{ background: style.bg, color: style.color, marginBottom: '14px' }}
                  >
                    <Icon size={28} />
                  </div>
                  <h3 style={{ marginBottom: '8px', fontSize: '1.25rem' }}>{feat.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{feat.desc}</p>
                </Link>
              );
            })}
          </div>
        </section>

        <section>
          <SectionHeader
            as="h2"
            badge={t.home.everydayBadge}
            badgeClass="badge-yellow"
            title={t.home.healthyFoodsTitle}
            subtitle={t.home.healthyFoodsSubtitle}
          />
          {loadingFoods && <div className="status-box status-loading">{t.home.localFoodLoading}</div>}
          {foodError && (
            <div className="status-box status-error" role="alert">
              <span>{foodError}</span>
              <button type="button" className="btn btn-outline" onClick={loadFoods}>
                {t.common.retry}
              </button>
            </div>
          )}
          {!loadingFoods && !foodError && foods.length === 0 && (
            <div className="card" role="status">{t.home.noLocalFoods}</div>
          )}
          {!loadingFoods && !foodError && foods.length > 0 && (
            <div className="grid-4">
            {foods.slice(0, 4).map((item) => {
              const localizedCategory = t.education.categories?.[item.nutrient_category];
              return (
              <div key={item.name} className="card card-hover" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.6rem', marginBottom: '10px' }}>
                  {FOOD_GROUP_ICONS[item.food_group] || '🥗'}
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>
                  {lang === 'kn' && item.local_name
                    ? item.local_name.replace(/\s*\([^)]*\)/g, '')
                    : item.name}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  {localizedCategory?.summary || item.benefits}
                </p>
              </div>
              );
            })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

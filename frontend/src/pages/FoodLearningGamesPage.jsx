import React, { useEffect, useState } from 'react';
import { RotateCcw, Trophy } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { api } from '../services/api';
import { useLanguage } from '../services/LanguageContext';

const EMOJI_MAP = {
  'Ragi Malt with Milk': '🥛',
  'Packaged Potato Chips': '🍟',
  'Fresh Papaya': '🥭'
};
const CATEGORY_IDS = ['carbohydrates', 'proteins', 'vitamins', 'minerals'];
const CATEGORY_EMOJIS = {
  carbohydrates: '🌾',
  proteins: '🥚',
  vitamins: '🥭',
  minerals: '🥬'
};

export default function FoodLearningGamesPage() {
  const { lang, t } = useLanguage();
  const [activeGame, setActiveGame] = useState('sort');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Game 1: Healthy vs Unhealthy
  const [sortItems, setSortItems] = useState([]);
  const [sortIndex, setSortIndex] = useState(0);
  const [sortScore, setSortScore] = useState(0);
  const [sortFeedback, setSortFeedback] = useState(null);

  // Game 2: Category Matching
  const [matchIndex, setMatchIndex] = useState(0);
  const [matchItems, setMatchItems] = useState([]);
  const [matchScore, setMatchScore] = useState(0);
  const [matchFeedback, setMatchFeedback] = useState(null);

  // Game 3: Nutrition Quiz
  const [quizzes, setQuizzes] = useState([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizResult, setQuizResult] = useState(null);
  const [quizError, setQuizError] = useState('');
  const [checkingQuiz, setCheckingQuiz] = useState(false);

  const loadActivities = async () => {
    setLoading(true);
    setError('');
    try {
      const [quizRows, gameRows, foodRows] = await Promise.all([
        api.getQuizzes(),
        api.getGames(),
        api.getFoods({ localOnly: true })
      ]);

      const parsedQuizzes = quizRows
        .map((row) => {
          if (!row.content_json) return null;
          const parsed = JSON.parse(row.content_json);
          if (!parsed.question || !Array.isArray(parsed.options)) return null;
          return {
            id: row.id,
            title: row.title,
            question: parsed.question,
            options: parsed.options || []
          };
        })
        .filter(Boolean);

      setQuizzes(parsedQuizzes);

      const game = gameRows.find((row) => row.content_json);
      const parsedGame = game ? JSON.parse(game.content_json) : [];
      setSortItems(
        Array.isArray(parsedGame)
          ? parsedGame
              .filter((item) => item && typeof item.name === 'string')
              .map((item, idx) => ({
                id: idx + 1,
                name: item.name,
                emoji: EMOJI_MAP[item.name] || (item.is_healthy ? '🥗' : '🍟'),
                isHealthy: Boolean(item.is_healthy),
                reason: item.reason || ''
              }))
          : []
      );
      setMatchItems(
        CATEGORY_IDS.flatMap((category) => {
          const food = foodRows.find((item) => item.nutrient_category === category);
          return food
            ? [{ category, name: food.name, localName: food.local_name, emoji: CATEGORY_EMOJIS[category] }]
            : [];
        })
      );
    } catch (err) {
      setError(err.message || t.games.error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadActivities();
  }, []);

  const currentSortItem = sortItems[sortIndex];
  const currentMatchItem = matchItems[matchIndex];
  const currentQuiz = quizzes[quizIndex];

  const localizedSort = currentSortItem && t.games.sortMap?.[currentSortItem.name];
  const displaySortName = localizedSort?.name || currentSortItem?.name;
  const displaySortReason = localizedSort?.reason || currentSortItem?.reason;

  const localizedQuiz = currentQuiz && t.games.quizMap?.[currentQuiz.question];
  const displayQuizQuestion = localizedQuiz?.question || currentQuiz?.question;
  const displayQuizOptions = localizedQuiz?.options || currentQuiz?.options || [];
  const categoryOptions = t.games.categoryOptions || [
    'Carbohydrates (Energy Givers)',
    'Proteins (Body Builders)',
    'Vitamins (Body Protectors)',
    'Minerals (Bone & Blood Helpers)'
  ];
  const currentMatchAnswer =
    currentMatchItem && categoryOptions[CATEGORY_IDS.indexOf(currentMatchItem.category)];
  const displayMatchFood =
    lang === 'kn' && currentMatchItem?.localName
      ? currentMatchItem.localName.replace(/\s*\([^)]*\)/g, '')
      : currentMatchItem?.name;

  const handleSortChoice = (choiceHealthy) => {
    if (sortFeedback || !currentSortItem) return;
    const isCorrect = choiceHealthy === currentSortItem.isHealthy;
    if (isCorrect) setSortScore((s) => s + 1);
    setSortFeedback({
      isCorrect,
      message: isCorrect
        ? `${t.games.greatJob} ${displaySortReason}`
        : `${t.games.oops} ${displaySortReason}`
    });
  };

  const nextSort = () => {
    setSortFeedback(null);
    setSortIndex((i) => i + 1);
  };

  const resetSort = () => {
    setSortIndex(0);
    setSortScore(0);
    setSortFeedback(null);
  };

  const handleMatchChoice = (option) => {
    if (matchFeedback) return;
    const isCorrect = option === currentMatchAnswer;
    if (isCorrect) setMatchScore((s) => s + 1);
    setMatchFeedback({
      isCorrect,
      message: isCorrect
        ? `${t.games.correct} ${displayMatchFood} → ${currentMatchAnswer}.`
        : `${t.games.niceTry} ${displayMatchFood} → ${currentMatchAnswer}.`
    });
  };

  const resetMatch = () => {
    setMatchIndex(0);
    setMatchScore(0);
    setMatchFeedback(null);
  };

  const handleQuizChoice = async (idx) => {
    if (selectedOption !== null || !currentQuiz || checkingQuiz) return;
    setQuizError('');
    setSelectedOption(idx);
    setCheckingQuiz(true);
    try {
      const result = await api.checkQuizAnswer(currentQuiz.id, idx);
      setQuizResult(result);
      if (result.is_correct) {
        setQuizScore((s) => s + 1);
      }
    } catch (err) {
      setQuizError(err.message || t.games.answerError);
      setSelectedOption(null);
    } finally {
      setCheckingQuiz(false);
    }
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setQuizScore(0);
    setSelectedOption(null);
    setQuizResult(null);
    setQuizError('');
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <SectionHeader
          badge={t.games.badge}
          badgeClass="badge-orange"
          title={t.games.title}
          subtitle={t.games.subtitle}
        />

        {loading && <div className="status-box status-loading">{t.games.loading}</div>}
        {error && (
          <div className="status-box status-error">
            <span>{error}</span>
            <button type="button" className="btn btn-outline" onClick={loadActivities}>
              {t.common.retry}
            </button>
          </div>
        )}

        {!loading && !error && <div className="game-tabs">
          <button
            type="button"
            className={`filter-pill ${activeGame === 'sort' ? 'active' : ''}`}
            onClick={() => setActiveGame('sort')}
          >
            {t.games.tabSort}
          </button>
          <button
            type="button"
            className={`filter-pill ${activeGame === 'match' ? 'active' : ''}`}
            onClick={() => setActiveGame('match')}
          >
            {t.games.tabMatch}
          </button>
          <button
            type="button"
            className={`filter-pill ${activeGame === 'quiz' ? 'active' : ''}`}
            onClick={() => setActiveGame('quiz')}
          >
            {t.games.tabQuiz}
          </button>
        </div>}

        {!loading && !error && <div className="game-arena">
          {activeGame === 'sort' && (
            <div className="card" style={{ textAlign: 'center' }}>
              {sortItems.length === 0 ? (
                <p>{t.games.noGames}</p>
              ) : sortIndex < sortItems.length ? (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <span className="badge badge-green">
                      {t.games.itemOf} {sortIndex + 1} {t.games.of} {sortItems.length}
                    </span>
                    <span className="badge badge-yellow">{t.games.score} {sortScore}</span>
                  </div>

                  <div style={{ fontSize: '4rem', margin: '12px 0' }}>{currentSortItem.emoji}</div>
                  <h2 style={{ marginBottom: '20px' }}>{displaySortName}</h2>

                  <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleSortChoice(true)}
                      disabled={Boolean(sortFeedback)}
                    >
                      {t.games.healthyBtn}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => handleSortChoice(false)}
                      disabled={Boolean(sortFeedback)}
                    >
                      {t.games.unhealthyBtn}
                    </button>
                  </div>

                  {sortFeedback && (
                    <div
                      style={{
                        marginTop: '20px',
                        padding: '16px',
                        borderRadius: 'var(--radius-sm)',
                        background: sortFeedback.isCorrect ? 'var(--green-50)' : 'var(--orange-50)',
                        fontWeight: 700
                      }}
                    >
                      <p>{sortFeedback.message}</p>
                      <button type="button" className="btn btn-outline" style={{ marginTop: '12px' }} onClick={nextSort}>
                        {t.games.nextFood}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div>
                  <Trophy size={48} color="#F2B705" style={{ margin: '0 auto 12px' }} />
                  <h2>{t.games.sortDoneTitle} {sortScore} / {sortItems.length}</h2>
                  <p style={{ color: 'var(--text-muted)', margin: '8px 0 18px' }}>
                    {t.games.sortDoneDesc}
                  </p>
                  <button type="button" className="btn btn-primary" onClick={resetSort}>
                    <RotateCcw size={16} /> {t.games.playAgain}
                  </button>
                </div>
              )}
            </div>
          )}

          {activeGame === 'match' && (
            <div className="card">
              {matchItems.length === 0 ? (
                <p>{t.games.noMatchItems}</p>
              ) : matchIndex < matchItems.length ? (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <span className="badge badge-orange">
                      {t.games.matchOf} {matchIndex + 1} {t.games.of} {matchItems.length}
                    </span>
                    <span className="badge badge-yellow">{t.games.score} {matchScore}</span>
                  </div>

                  <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    <div style={{ fontSize: '3.5rem' }}>{currentMatchItem.emoji}</div>
                    <h2>{displayMatchFood}</h2>
                    <p style={{ color: 'var(--text-muted)' }}>{t.games.matchPrompt}</p>
                  </div>

                  <div className="grid-2" style={{ gap: '12px' }}>
                    {categoryOptions.map((opt) => {
                      let cls = 'game-option-btn';
                      if (matchFeedback && opt === currentMatchAnswer) {
                        cls += ' correct';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          className={cls}
                          onClick={() => handleMatchChoice(opt)}
                          disabled={Boolean(matchFeedback)}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {matchFeedback && (
                    <div style={{ marginTop: '18px', textAlign: 'center' }}>
                      <p style={{ fontWeight: 700, marginBottom: '10px' }}>{matchFeedback.message}</p>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => {
                          setMatchFeedback(null);
                          setMatchIndex((i) => i + 1);
                        }}
                      >
                        {t.games.nextMatch}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <Trophy size={48} color="#43A047" style={{ margin: '0 auto 12px' }} />
                  <h2>{t.games.matchDoneTitle} {matchScore} / {matchItems.length}</h2>
                  <button type="button" className="btn btn-primary" style={{ marginTop: '14px' }} onClick={resetMatch}>
                    <RotateCcw size={16} /> {t.games.playAgain}
                  </button>
                </div>
              )}
            </div>
          )}

          {activeGame === 'quiz' && (
            <div className="card">
              {quizzes.length === 0 && !loading ? (
                <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>{t.games.noQuizzes}</p>
              ) : quizIndex < quizzes.length ? (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <span className="badge badge-green">
                      {t.games.questionOf} {quizIndex + 1} {t.games.of} {quizzes.length}
                    </span>
                    <span className="badge badge-yellow">{t.games.score} {quizScore}</span>
                  </div>

                  <h2 style={{ marginBottom: '18px', fontSize: '1.35rem' }}>{displayQuizQuestion}</h2>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {displayQuizOptions.map((opt, idx) => {
                      let cls = 'game-option-btn';
                      if (quizResult) {
                        if (idx === quizResult.correct_index) cls += ' correct';
                        else if (idx === selectedOption) cls += ' wrong';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          className={cls}
                          onClick={() => handleQuizChoice(idx)}
                          disabled={selectedOption !== null || checkingQuiz}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {checkingQuiz && (
                    <p style={{ marginTop: '14px', fontWeight: 700, color: 'var(--text-muted)' }}>
                      {t.games.checking}
                    </p>
                  )}
                  {quizError && <p className="status-box status-error" role="alert">{quizError}</p>}

                  {quizResult && (
                    <div
                      style={{
                        marginTop: '18px',
                        padding: '14px',
                        borderRadius: 'var(--radius-sm)',
                        background: quizResult.is_correct ? 'var(--green-50)' : 'var(--orange-50)'
                      }}
                    >
                      <p style={{ fontWeight: 700 }}>{localizedQuiz?.explanation || quizResult.explanation}</p>
                      <button
                        type="button"
                        className="btn btn-primary"
                        style={{ marginTop: '10px' }}
                        onClick={() => {
                          setSelectedOption(null);
                          setQuizResult(null);
                          setQuizIndex((i) => i + 1);
                        }}
                      >
                        {t.games.nextQuestion}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <Trophy size={48} color="#F57C20" style={{ margin: '0 auto 12px' }} />
                  <h2>{t.games.quizDoneTitle} {quizScore} / {quizzes.length}</h2>
                  <button type="button" className="btn btn-primary" style={{ marginTop: '14px' }} onClick={resetQuiz}>
                    <RotateCcw size={16} /> {t.games.restartQuiz}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>}
      </div>
    </div>
  );
}

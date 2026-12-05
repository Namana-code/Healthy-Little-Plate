const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8002').replace(/\/+$/, '');
const TOKEN_KEY = 'nutrikids_worker_token';

export function getWorkerToken() {
  return sessionStorage.getItem(TOKEN_KEY) || '';
}

export function clearWorkerToken() {
  sessionStorage.removeItem(TOKEN_KEY);
}

export function isWorkerAuthenticated() {
  return Boolean(getWorkerToken());
}

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  const token = getWorkerToken();
  const { headers: requestHeaders, ...requestOptions } = options;
  const config = {
    ...requestOptions,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(requestHeaders || {})
    }
  };

  let response;
  try {
    response = await fetch(url, config);
  } catch (err) {
    throw new Error(
      `Cannot reach the NutriKids API at ${API_BASE_URL}. Start the FastAPI server and check VITE_API_BASE_URL.`
    );
  }

  let data = null;

  try {
    data = await response.json();
  } catch (err) {
    if (response.ok) {
      throw new Error('The NutriKids API returned an unreadable response.');
    }
  }

  if (!response.ok) {
    const message =
      (data && (data.detail || data.message)) ||
      `Request failed with status ${response.status}`;
    if (response.status === 401) clearWorkerToken();
    const error = new Error(typeof message === 'string' ? message : JSON.stringify(message));
    error.status = response.status;
    throw error;
  }

  return data;
}

export const api = {
  baseUrl: API_BASE_URL,

  // Health
  getHealth: () => request('/health'),

  // Nutrition & Foods
  getNutritionEducation: (category) =>
    request(`/api/nutrition/education${category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : ''}`),
  getFoods: ({ category, localOnly = false, search = '' } = {}) => {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.set('category', category);
    if (localOnly) params.set('local_only', 'true');
    if (search.trim()) params.set('search', search.trim());
    const qs = params.toString();
    return request(`/api/nutrition/foods${qs ? `?${qs}` : ''}`);
  },
  addFood: (payload) =>
    request('/api/nutrition/foods', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),

  // Healthy Food Plate
  getFoodPlate: () => request('/api/plate/'),

  // Weekly Meal Planner
  getMeals: ({ day, mealType, affordableOnly = false } = {}) => {
    const params = new URLSearchParams();
    if (day && day !== 'All') params.set('day', day);
    if (mealType) params.set('meal_type', mealType);
    if (affordableOnly) params.set('affordable_only', 'true');
    const qs = params.toString();
    return request(`/api/meals/${qs ? `?${qs}` : ''}`);
  },
  createMeal: (payload) =>
    request('/api/meals/', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),

  // Awareness Activities, Quizzes & Games
  getActivities: (activityType) =>
    request(`/api/activities/${activityType ? `?activity_type=${encodeURIComponent(activityType)}` : ''}`),
  getQuizzes: () => request('/api/activities/quizzes'),
  getGames: () => request('/api/activities/games'),
  createActivity: (payload) =>
    request('/api/activities/', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  toggleActivity: (id) =>
    request(`/api/activities/${id}/toggle`, {
      method: 'PATCH'
    }),
  checkQuizAnswer: (activityId, selectedIndex) =>
    request('/api/activities/quizzes/check', {
      method: 'POST',
      body: JSON.stringify({
        activity_id: activityId,
        selected_index: selectedIndex
      })
    }),

  // Worker Auth
  workerLogin: async (workerCode, passcode) => {
    const data = await request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ worker_code: workerCode, passcode })
    });
    if (data?.access_token) {
      sessionStorage.setItem(TOKEN_KEY, data.access_token);
    }
    return data;
  },
  workerLogout: () => clearWorkerToken(),

  // Dashboard & Child Management
  getDashboardStats: () => request('/api/dashboard/stats'),
  getChildren: () => request('/api/children/'),
  registerChild: (payload) =>
    request('/api/children/', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  updateChild: (id, payload) =>
    request(`/api/children/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    })
};

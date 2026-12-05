import {
  healthyVsUnhealthyItems,
  initialWorkerActivities,
  nutrientGroups,
  plateSegments,
  quizQuestions,
  sampleChildRecords,
  weeklyMealPlan
} from './nutritionData';

const STORAGE_KEYS = {
  meals: 'nutrikids_demo_meals',
  activities: 'nutrikids_demo_activities',
  children: 'nutrikids_demo_children'
};

const AGE_NOTES = {
  carbohydrates: 'Offer a variety of grains and millets such as ragi, rice, or wheat.',
  proteins: 'Include pulses, eggs, milk, curd, or sprouts as suitable for the child.',
  vitamins: 'Offer seasonal fruits and vegetables in different colours.',
  minerals: 'Ragi, leafy greens, pulses, and other familiar foods can add variety.',
  fats: 'Use familiar cooking fats in moderation as part of varied meals.'
};

const KANNADA_FOODS = {
  'Ragi Mudde / Ragi Malt': 'ರಾಗಿ ಮುದ್ದೆ / ರಾಗಿ ಮಾಲ್ಟ್',
  'Steamed Rice & Poha': 'ಬೇಯಿಸಿದ ಅನ್ನ ಮತ್ತು ಅವಲಕ್ಕಿ',
  'Whole Wheat Roti': 'ಗೋಧಿ ರೊಟ್ಟಿ',
  'Sweet Potato (Genasu)': 'ಸಿಹಿ ಗೆಣಸು',
  'Idli & Dosa': 'ಇಡ್ಲಿ ಮತ್ತು ದೋಸೆ',
  'Moong Dal & Toor Dal': 'ಹೆಸರು ಬೇಳೆ ಮತ್ತು ತೊಗರಿ ಬೇಳೆ',
  'Boiled Eggs': 'ಬೇಯಿಸಿದ ಮೊಟ್ಟೆ',
  'Well-cooked Green Gram': 'ಚೆನ್ನಾಗಿ ಬೇಯಿಸಿದ ಹೆಸರು ಕಾಳು',
  'Milk & Curd': 'ಹಾಲು ಮತ್ತು ಮೊಸರು',
  'Soft-cooked Chana & Groundnut Paste (if suitable)': 'ಮೆತ್ತಗೆ ಬೇಯಿಸಿದ ಕಡಲೆ ಮತ್ತು ಕಡಲೆಕಾಯಿ ಪೇಸ್ಟ್ (ಸೂಕ್ತವಿದ್ದರೆ)',
  'Ripe Papaya': 'ಹಣ್ಣಾದ ಪಪ್ಪಾಯಿ',
  'Amla (Indian Gooseberry)': 'ನೆಲ್ಲಿಕಾಯಿ',
  'Carrot & Pumpkin': 'ಕ್ಯಾರೆಟ್ ಮತ್ತು ಕುಂಬಳಕಾಯಿ',
  'Guava & Banana': 'ಸೀಬೆಹಣ್ಣು ಮತ್ತು ಬಾಳೆಹಣ್ಣು',
  'Drumstick Leaves (Nugge Soppu)': 'ನುಗ್ಗೆ ಸೊಪ್ಪು',
  'Ragi (High Calcium)': 'ರಾಗಿ',
  'Spinach / Palak': 'ಪಾಲಕ್ ಸೊಪ್ಪು',
  'Jaggery (Bella) & Sesame': 'ಬೆಲ್ಲ ಮತ್ತು ಎಳ್ಳು',
  'Curd / Buttermilk': 'ಮೊಸರು / ಮಜ್ಜಿಗೆ',
  'Soft-cooked Chana': 'ಮೆತ್ತಗೆ ಬೇಯಿಸಿದ ಕಡಲೆ',
  'Soft-cooked Chana': 'ಮೆತ್ತಗೆ ಬೇಯಿಸಿದ ಕಡಲೆ',
  'Homemade Ghee': 'ಮನೆಯ ತುಪ್ಪ',
  'Groundnut Paste (if suitable)': 'ಕಡಲೆಕಾಯಿ ಪೇಸ್ಟ್ (ಸೂಕ್ತವಿದ್ದರೆ)',
  'Coconut': 'ತೆಂಗಿನಕಾಯಿ',
  'Sesame Seeds (Til)': 'ಎಳ್ಳು',
  'Milk': 'ಹಾಲು'
};

const MEAL_INGREDIENTS = {
  'Ragi Malt with Milk & Banana': 'Ragi flour, milk, banana',
  'Moong Dal Khichdi with Palak & Ghee': 'Rice, moong dal, spinach, a little ghee',
  'Soft Banana & Curd (if suitable)': 'Soft banana, curd if suitable',
  'Soft Idli with Vegetable Sambar': 'Rice, urad dal, lentils, seasonal vegetables',
  'Steamed Rice, Dal Rasam & Boiled Egg': 'Rice, lentils, tomato, egg',
  'Fresh Papaya Cubes': 'Ripe papaya',
  'Vegetable Poha with Peas': 'Flattened rice, peas, lemon',
  'Wheat Roti, Mixed Veg Curry & Curd': 'Whole wheat flour, seasonal vegetables, curd',
  'Well-cooked Green Gram Chaat': 'Well-cooked green gram, carrot, lemon',
  'Rava Upma with Carrot & Peas': 'Semolina, carrot, peas, curry leaves',
  'Ragi Mudde / Rice with Drumstick Sambar': 'Ragi, rice, drumstick, lentils',
  'Guava Slices & Warm Milk': 'Fresh guava, milk',
  'Sweet Dalia (Broken Wheat Porridge)': 'Broken wheat, milk or water, jaggery',
  'Rice, Chana Dal & Pumpkin Sabzi': 'Rice, chana dal, pumpkin',
  'Boiled Sweet Potato (Genasu)': 'Sweet potato',
  'Moong Dal Chilla (Savory Pancake)': 'Moong dal, spinach, cumin',
  'Vegetable Pulao with Curd Raita': 'Rice, seasonal vegetables, curd',
  'Soft Banana Slices': 'Soft banana'
};

function readCollection(key, initialRows) {
  const saved = localStorage.getItem(key);
  if (saved === null) return initialRows.map((row) => ({ ...row }));

  const rows = JSON.parse(saved);
  if (!Array.isArray(rows)) {
    throw new Error(`Saved NutriKids demo data for "${key}" is not a list.`);
  }
  return rows;
}

function saveCollection(key, rows) {
  localStorage.setItem(key, JSON.stringify(rows));
}

function createInitialMeals() {
  return weeklyMealPlan.flatMap((day) =>
    ['breakfast', 'lunch', 'snack'].map((mealType, index) => {
      const meal = day[mealType];
      return {
        id: `${day.day}-${mealType}`,
        day_of_week: day.day,
        meal_type: mealType,
        meal_title: meal.title,
        local_ingredients: MEAL_INGREDIENTS[meal.title] || meal.title,
        nutrition_highlight: meal.tag,
        is_affordable_local: true,
        sort_order: index
      };
    })
  );
}

function createInitialActivities() {
  return initialWorkerActivities.map((activity) => ({
    id: `sample-${activity.id}`,
    title: activity.title,
    target_group: activity.group,
    scheduled_label: activity.date,
    activity_type: 'session',
    is_completed: activity.completed,
    is_sample: true
  }));
}

function createInitialChildren() {
  return sampleChildRecords.map((record, index) => ({
    id: record.id,
    child_code: record.id,
    display_name: `Sample child ${String.fromCharCode(65 + index)}`,
    age_years: Number.parseInt(record.age, 10),
    height_cm: null,
    weight_kg: null,
    attendance_status: record.attendance,
    awareness_milestone: record.awarenessStatus,
    growth_note: '',
    is_sample: true
  }));
}

function getFoodRows() {
  return nutrientGroups.flatMap((group) =>
    group.indianFoods.map((name, index) => ({
      id: `${group.id}-${index}`,
      name,
      local_name: KANNADA_FOODS[name] || name,
      nutrient_category: group.id,
      benefits: group.summary
    }))
  );
}

export const demoApi = {
  async getNutritionEducation() {
    return nutrientGroups.map((group) => ({
      id: group.id,
      nutrient_category: group.id,
      title: group.name,
      role: group.role,
      summary: group.summary,
      age_group_note: AGE_NOTES[group.id],
      kid_tip: group.kidTip
    }));
  },

  async getFoods({ category, localOnly = false, search = '' } = {}) {
    let foods = getFoodRows();
    const query = search.trim().toLocaleLowerCase();
    if (category && category !== 'all') {
      foods = foods.filter((food) => food.nutrient_category === category);
    }
    if (localOnly) {
      foods = foods.filter((food) => food.local_name);
    }
    if (query) {
      foods = foods.filter(
        (food) =>
          food.name.toLocaleLowerCase().includes(query) ||
          food.local_name.toLocaleLowerCase().includes(query)
      );
    }
    return foods;
  },

  async getFoodPlate() {
    return {
      variety_importance:
        'No single food provides everything a child needs. Offering a variety of grains, pulses, vegetables, fruits, and suitable dairy foods can make meals more varied.',
      groups: plateSegments.map((segment) => ({
        id: segment.id,
        label: segment.label,
        description: segment.why,
        local_examples: segment.foods
      }))
    };
  },

  async getMeals({ day, mealType, affordableOnly = false } = {}) {
    let meals = readCollection(STORAGE_KEYS.meals, createInitialMeals());
    if (day && day !== 'All') {
      meals = meals.filter((meal) => meal.day_of_week === day);
    }
    if (mealType) {
      meals = meals.filter((meal) => meal.meal_type === mealType);
    }
    if (affordableOnly) {
      meals = meals.filter((meal) => meal.is_affordable_local);
    }
    return meals;
  },

  async createMeal(payload) {
    const meals = readCollection(STORAGE_KEYS.meals, createInitialMeals());
    const meal = { ...payload, id: `local-${Date.now()}`, sort_order: meals.length };
    saveCollection(STORAGE_KEYS.meals, [...meals, meal]);
    return meal;
  },

  async getQuizzes() {
    return quizQuestions.map((quiz) => ({
      id: quiz.id,
      title: quiz.question,
      content_json: JSON.stringify({
        question: quiz.question,
        options: quiz.options,
        explanation: quiz.explanation
      })
    }));
  },

  async getGames() {
    return [
      {
        content_json: JSON.stringify(
          healthyVsUnhealthyItems.map((item) => ({
            name: item.name,
            is_healthy: item.isHealthy,
            reason: item.reason
          }))
        )
      }
    ];
  },

  async checkQuizAnswer(activityId, selectedIndex) {
    const quiz = quizQuestions.find((item) => item.id === activityId);
    if (!quiz || !Number.isInteger(selectedIndex) || !quiz.options[selectedIndex]) {
      throw new Error('That quiz question or answer is not available.');
    }
    return {
      correct_index: quiz.correctIndex,
      is_correct: selectedIndex === quiz.correctIndex,
      explanation: quiz.explanation
    };
  },

  async getDashboardStats() {
    const children = readCollection(STORAGE_KEYS.children, createInitialChildren());
    const activities = readCollection(STORAGE_KEYS.activities, createInitialActivities());
    return {
      total_registered_children: children.length,
      completed_activities: activities.filter((activity) => activity.is_completed).length,
      total_nutrition_activities: activities.length,
      available_food_items: getFoodRows().length,
      notice:
        'Demo workspace only: all activity totals and child rows are fictional examples stored in this browser. Do not enter real child or health data.'
    };
  },

  async getActivities() {
    return readCollection(STORAGE_KEYS.activities, createInitialActivities());
  },

  async toggleActivity(id) {
    const activities = readCollection(STORAGE_KEYS.activities, createInitialActivities());
    const index = activities.findIndex((activity) => activity.id === id);
    if (index < 0) throw new Error('That sample activity could not be found.');
    const updated = {
      ...activities[index],
      is_completed: !activities[index].is_completed
    };
    activities[index] = updated;
    saveCollection(STORAGE_KEYS.activities, activities);
    return updated;
  },

  async createActivity(payload) {
    const activities = readCollection(STORAGE_KEYS.activities, createInitialActivities());
    const activity = {
      ...payload,
      id: `local-${Date.now()}`,
      is_completed: false,
      is_sample: true
    };
    saveCollection(STORAGE_KEYS.activities, [activity, ...activities]);
    return activity;
  },

  async getChildren() {
    return readCollection(STORAGE_KEYS.children, createInitialChildren());
  },

  async registerChild(payload) {
    const children = readCollection(STORAGE_KEYS.children, createInitialChildren());
    if (children.some((child) => child.child_code === payload.child_code)) {
      throw new Error('That sample code is already in use.');
    }
    const child = {
      ...payload,
      id: `local-${Date.now()}`,
      is_sample: true
    };
    saveCollection(STORAGE_KEYS.children, [child, ...children]);
    return child;
  },

  async updateChild(id, payload) {
    const children = readCollection(STORAGE_KEYS.children, createInitialChildren());
    const index = children.findIndex((child) => child.id === id);
    if (index < 0) throw new Error('That sample child record could not be found.');
    const updated = { ...children[index], ...payload };
    children[index] = updated;
    saveCollection(STORAGE_KEYS.children, children);
    return updated;
  }
};


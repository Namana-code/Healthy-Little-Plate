export const nutrientGroups = [
  {
    id: 'carbohydrates',
    name: 'Carbohydrates',
    role: 'Energy Givers',
    emoji: '🌾',
    colorBg: 'var(--yellow-50)',
    badgeClass: 'badge-yellow',
    summary:
      'Provide energy for everyday activities such as play, learning, and movement.',
    kidTip: 'Think of carbohydrates as fuel for your body engine!',
    indianFoods: ['Ragi Mudde / Ragi Malt', 'Steamed Rice & Poha', 'Whole Wheat Roti', 'Sweet Potato (Genasu)', 'Idli & Dosa']
  },
  {
    id: 'proteins',
    name: 'Proteins',
    role: 'Body Builders',
    emoji: '🥣',
    colorBg: 'var(--orange-50)',
    badgeClass: 'badge-orange',
    summary:
      'Help build and repair body tissues as children grow.',
    kidTip: 'Proteins are tiny building blocks that help you grow taller!',
    indianFoods: ['Moong Dal & Toor Dal', 'Boiled Eggs', 'Well-cooked Green Gram', 'Milk & Curd', 'Soft-cooked Chana & Groundnut Paste (if suitable)']
  },
  {
    id: 'vitamins',
    name: 'Vitamins',
    role: 'Body Protectors',
    emoji: '🥭',
    colorBg: 'var(--green-50)',
    badgeClass: 'badge-green',
    summary:
      'Support normal body functions. Different fruits and vegetables provide different vitamins.',
    kidTip: 'Try fruits and vegetables in many colours!',
    indianFoods: ['Ripe Papaya', 'Amla (Indian Gooseberry)', 'Carrot & Pumpkin', 'Guava & Banana', 'Drumstick Leaves (Nugge Soppu)']
  },
  {
    id: 'minerals',
    name: 'Minerals',
    role: 'Bone & Blood Helpers',
    emoji: '🥬',
    colorBg: 'var(--green-50)',
    badgeClass: 'badge-green',
    summary:
      'Calcium and iron have different roles in the body. A varied diet can include foods that provide both.',
    kidTip: 'Different foods help your body in different ways!',
    indianFoods: ['Ragi (High Calcium)', 'Spinach / Palak', 'Jaggery (Bella) & Sesame', 'Curd / Buttermilk', 'Soft-cooked Chana']
  },
  {
    id: 'fats',
    name: 'Healthy Fats',
    role: 'Brain & Warmth Helpers',
    emoji: '🥜',
    colorBg: 'var(--yellow-50)',
    badgeClass: 'badge-yellow',
    summary:
      'Fats provide energy and help the body absorb some vitamins.',
    kidTip: 'Fats are one part of a varied meal!',
    indianFoods: ['Homemade Ghee', 'Groundnut Paste (if suitable)', 'Coconut', 'Sesame Seeds (Til)', 'Milk']
  }
];

export const plateSegments = [
  {
    id: 'grains',
    label: 'Grains & Millets',
    color: '#FFD24C',
    emoji: '🌾',
    foods: ['Ragi ball / roti', 'Brown or parboiled rice', 'Jowar bhakri', 'Poha / Upma'],
    why: 'Provides daily energy for active play and brain focus.'
  },
  {
    id: 'veggies_fruits',
    label: 'Fruits & Vegetables',
    color: '#66BB6A',
    emoji: '🥦',
    foods: ['Palak / Amaranth leaves', 'Carrot & Pumpkin', 'Banana & Papaya', 'Guava'],
    why: 'Provides a variety of vitamins, minerals, and fiber.'
  },
  {
    id: 'proteins',
    label: 'Pulses & Proteins',
    color: '#FFA149',
    emoji: '🥚',
    foods: ['Toor / Moong dal sambar', 'Boiled egg', 'Well-cooked lentils'],
    why: 'Builds strong muscles and supports steady growth in early childhood.'
  },
  {
    id: 'dairy_fats',
    label: 'Dairy & Healthy Fats',
    color: '#4DB6AC',
    emoji: '🥛',
    foods: ['Warm milk', 'Fresh curd / buttermilk', 'Khichdi with a little ghee'],
    why: 'Milk and curd are familiar foods that can add variety to meals.'
  }
];

export const healthyVsUnhealthyItems = [
  { id: 1, name: 'Warm Plain Milk / Ragi Milk', emoji: '🥛', isHealthy: true, reason: 'Milk provides nutrients such as protein and calcium.' },
  { id: 2, name: 'Packaged Potato Chips', emoji: '🍟', isHealthy: false, reason: 'These can be high in salt and are best offered less often than everyday foods.' },
  { id: 3, name: 'Moong Dal Khichdi', emoji: '🍲', isHealthy: true, reason: 'This meal combines a grain with pulses.' },
  { id: 4, name: 'Sugary Fizzy Soda', emoji: '🥤', isHealthy: false, reason: 'Sugary drinks can add a lot of sugar; plain water is a good everyday drink.' },
  { id: 5, name: 'Fresh Papaya Slices', emoji: '🥭', isHealthy: true, reason: 'Papaya is a fruit that adds variety to meals and snacks.' },
  { id: 6, name: 'Cream-filled Biscuits', emoji: '🍪', isHealthy: false, reason: 'These can be high in sugar; try fruit or roasted chana for an everyday snack.' }
];

export const categoryMatchItems = [
  { id: 1, food: 'Boiled Egg & Moong Dal', emoji: '🥚', answer: 'Proteins (Body Builders)' },
  { id: 2, food: 'Ragi Mudde & Steamed Rice', emoji: '🌾', answer: 'Carbohydrates (Energy Givers)' },
  { id: 3, food: 'Papaya, Guava & Carrot', emoji: '🥕', answer: 'Vitamins (Body Protectors)' },
  { id: 4, food: 'Spinach (Palak) & Jaggery', emoji: '🥬', answer: 'Minerals (Bone & Blood Helpers)' }
];

export const quizQuestions = [
  {
    id: 1,
    question: 'Which of these foods is a source of protein?',
    options: ['Moong Dal & Boiled Eggs', 'Sugary Candy', 'Salty Chips', 'Plain Soda'],
    correctIndex: 0,
    explanation: 'Moong dal and eggs are foods that contain protein.'
  },
  {
    id: 2,
    question: 'Which local millet is commonly used in Karnataka?',
    options: ['Cola', 'Ragi (Finger Millet)', 'White Sugar', 'Fried Noodles'],
    correctIndex: 1,
    explanation: 'Ragi is a locally familiar millet that can be included as part of a varied diet.'
  },
  {
    id: 3,
    question: 'When should children wash their hands with soap and clean water?',
    options: ['Only on Sundays', 'Never', 'Before eating & after using the toilet', 'Only when hands look muddy'],
    correctIndex: 2,
    explanation: 'Washing hands with soap before meals and after toilet use keeps germs away!'
  },
  {
    id: 4,
    question: 'What is a healthy, affordable evening snack for a 4-year-old child?',
    options: ['Soft Idli Pieces with Banana', 'Packaged Cheese Balls', 'Sweet Cold Drink', 'Deep-fried Instant Snacks'],
    correctIndex: 0,
    explanation: 'Idli and fruit are familiar foods that can be served in a texture and size the child can manage.'
  }
];

export const weeklyMealPlan = [
  {
    day: 'Monday',
    breakfast: { title: 'Ragi Malt with Milk & Banana', tag: 'Calcium + Energy' },
    lunch: { title: 'Moong Dal Khichdi with Palak & Ghee', tag: 'Protein + Iron' },
    snack: { title: 'Soft Banana & Curd (if suitable)', tag: 'Fruit + Dairy option' }
  },
  {
    day: 'Tuesday',
    breakfast: { title: 'Soft Idli with Vegetable Sambar', tag: 'Fermented + Pulses' },
    lunch: { title: 'Steamed Rice, Toor Dal Rasam & Boiled Egg', tag: 'High Protein' },
    snack: { title: 'Ripe Papaya Cubes', tag: 'Vitamin A' }
  },
  {
    day: 'Wednesday',
    breakfast: { title: 'Vegetable Poha with Peas', tag: 'Iron + Energy' },
    lunch: { title: 'Wheat Roti, Mixed Veg Curry & Curd', tag: 'Fiber + Probiotics' },
    snack: { title: 'Well-cooked Green Gram Chaat', tag: 'Plant Protein' }
  },
  {
    day: 'Thursday',
    breakfast: { title: 'Rava Upma with Carrot & Peas', tag: 'Vitamins + Energy' },
    lunch: { title: 'Ragi Mudde / Rice with Drumstick Sambar', tag: 'Calcium + Vitamins' },
    snack: { title: 'Guava Slices & Warm Milk', tag: 'Vitamin C + Calcium' }
  },
  {
    day: 'Friday',
    breakfast: { title: 'Sweet Dalia (Broken Wheat Porridge)', tag: 'Whole Grain Fiber' },
    lunch: { title: 'Rice, Chana Dal & Pumpkin Sabzi', tag: 'Protein + Vitamin A' },
    snack: { title: 'Boiled Sweet Potato (Genasu)', tag: 'Natural Energy' }
  },
  {
    day: 'Saturday',
    breakfast: { title: 'Moong Dal Chilla (Savory Pancake)', tag: 'Protein Rich' },
    lunch: { title: 'Vegetable Pulao with Curd Raita', tag: 'Balanced Meal' },
    snack: { title: 'Soft Banana Slices', tag: 'Fruit option' }
  }
];

export const parentTopics = {
  en: {
    nutrition: [
      { title: 'Colorful Plates Every Day', desc: 'Include at least 3 food groups in every meal: a grain (ragi/rice/roti), a pulse, egg, or milk, and a vegetable or fruit.' },
      { title: 'Milk and Other Foods', desc: 'Milk and some alternatives provide nutrients such as protein and calcium. If a child has an allergy, intolerance, or special dietary needs, ask a qualified health professional for guidance.' },
      { title: 'Iron in Everyday Foods', desc: 'Pulses and green leafy vegetables can be part of a varied diet. Some vitamin C-rich foods, such as lemon or amla, can be served alongside meals.' },
      { title: 'Everyday Snack Ideas', desc: 'Offer seasonal fruit or other age-appropriate snacks. Prepare food in a texture and size the child can manage, supervise meals, and avoid whole nuts and hard or sticky foods for young children. Check for allergies with caregivers.' }
    ],
    habits: [
      'Offer regular meals and nutritious snacks that suit the child.',
      'Eat together as a family without mobile phones or TV distractions.',
      'Make clean drinking water available throughout the day.',
      'Never force-feed; offer food cheerfully with patience.'
    ],
    hygiene: [
      { step: '1. Wet & Lather', detail: 'Wet hands with clean water and apply soap.' },
      { step: '2. Scrub 20 Seconds', detail: 'Rub palms, backs of hands, between fingers, and under nails.' },
      { step: '3. Rinse & Air Dry', detail: 'Rinse with clean water and dry with a clean cloth.' },
      { step: '4. Wash Fruits & Veggies', detail: 'Always wash raw fruits and vegetables thoroughly before serving.' }
    ],
    checklist: [
      'Washed hands with soap before breakfast and lunch',
      'Included at least one green vegetable or yellow fruit today',
      'Had access to clean drinking water today',
      'Ate a protein food (dal, egg, milk, curd, or well-cooked legumes)'
    ]
  },
  kn: {
    nutrition: [
      { title: 'ಪ್ರತಿದಿನ ವರ್ಣಮಯ ಆಹಾರ ತಟ್ಟೆ', desc: 'ಪ್ರತಿ ಊಟದಲ್ಲಿ ಕನಿಷ್ಠ 3 ಆಹಾರ ಗುಂಪುಗಳನ್ನು ಸೇರಿಸಿ: ಧಾನ್ಯ (ರಾಗಿ/ಅನ್ನ/ರೊಟ್ಟಿ), ಬೇಳೆ, ಮೊಟ್ಟೆ ಅಥವಾ ಹಾಲು, ಮತ್ತು ತರಕಾರಿ ಅಥವಾ ಹಣ್ಣು.' },
      { title: 'ಹಾಲು ಮತ್ತು ಇತರ ಆಹಾರಗಳು', desc: 'ಹಾಲು ಮತ್ತು ಕೆಲವು ಪರ್ಯಾಯ ಆಹಾರಗಳಲ್ಲಿ ಪ್ರೋಟೀನ್ ಹಾಗೂ ಕ್ಯಾಲ್ಸಿಯಂನಂತಹ ಪೋಷಕಾಂಶಗಳಿರುತ್ತವೆ. ಮಗುವಿಗೆ ಅಲರ್ಜಿ, ಅಸಹಿಷ್ಣುತೆ ಅಥವಾ ವಿಶೇಷ ಆಹಾರದ ಅಗತ್ಯವಿದ್ದರೆ ಅರ್ಹ ಆರೋಗ್ಯ ವೃತ್ತಿಪರರಿಂದ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ.' },
      { title: 'ಕಬ್ಬಿಣ ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ಪೋಷಣೆ', desc: 'ಸೊಪ್ಪು, ಬೆಲ್ಲ ಮತ್ತು ರಾಗಿಯನ್ನು ನೆಲ್ಲಿಕಾಯಿ ಅಥವಾ ನಿಂಬೆಹಣ್ಣಿನಂತಹ ವಿಟಮಿನ್ ಸಿ ಆಹಾರಗಳೊಂದಿಗೆ ನೀಡಿ.' },
      { title: 'ದೈನಂದಿನ ತಿಂಡಿ ಆಯ್ಕೆಗಳು', desc: 'ಋತುಮಾನಕ್ಕೆ ತಕ್ಕ ಹಣ್ಣು ಅಥವಾ ಮಗುವಿಗೆ ಸೂಕ್ತವಾದ ತಿಂಡಿಗಳನ್ನು ನೀಡಿ. ಮಗುವಿಗೆ ಸುಲಭವಾಗಿ ತಿನ್ನಲು ಸಾಧ್ಯವಾಗುವ ಗಾತ್ರ ಮತ್ತು ಮೃದುವಾದ ರೂಪದಲ್ಲಿ ಆಹಾರ ತಯಾರಿಸಿ; ಊಟದ ವೇಳೆ ಮಗುವಿನೊಂದಿಗೆ ಇರಿ. ಚಿಕ್ಕ ಮಕ್ಕಳಿಗೆ ಸಂಪೂರ್ಣ ಕಾಳುಗಳು ಮತ್ತು ಗಟ್ಟಿಯಾದ ಅಥವಾ ಅಂಟುವ ಆಹಾರಗಳನ್ನು ತಪ್ಪಿಸಿ. ಅಲರ್ಜಿಗಳ ಬಗ್ಗೆ ಪೋಷಕರೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿ.' }
    ],
    habits: [
      'ಮಗುವಿಗೆ ಹೊಂದುವಂತೆ ನಿಯಮಿತ ಊಟ ಮತ್ತು ಪೌಷ್ಟಿಕ ತಿಂಡಿಗಳನ್ನು ನೀಡಿ.',
      'ಮೊಬೈಲ್ ಅಥವಾ ಟಿವಿ ಇಲ್ಲದೆ ಕುಟುಂಬದೊಂದಿಗೆ ಒಟ್ಟಿಗೆ ಊಟ ಮಾಡಿ.',
      'ದಿನವಿಡೀ ಶುದ್ಧ ಕುಡಿಯುವ ನೀರನ್ನು ಲಭ್ಯವಾಗುವಂತೆ ಮಾಡಿ.',
      'ಬಲವಂತವಾಗಿ ತಿನ್ನಿಸಬೇಡಿ; ಪ್ರೀತಿಯಿಂದ ಮತ್ತು ತಾಳ್ಮೆಯಿಂದ ಆಹಾರ ನೀಡಿ.'
    ],
    hygiene: [
      { step: '1. ನೀರು ಮತ್ತು ಸಾಬೂನು', detail: 'ಶುದ್ಧ ನೀರಿನಿಂದ ಕೈಗಳನ್ನು ಒದ್ದೆ ಮಾಡಿ ಸಾಬೂನು ಹಚ್ಚಿ.' },
      { step: '2. 20 ಸೆಕೆಂಡು ಉಜ್ಜಿ', detail: 'ಅಂಗೈ, ಕೈಗಳ ಹಿಂಭಾಗ, ಬೆರಳುಗಳ ನಡುವೆ ಮತ್ತು ಉಗುರುಗಳ ಕೆಳಗೆ ಚೆನ್ನಾಗಿ ಉಜ್ಜಿ.' },
      { step: '3. ತೊಳೆದು ಒಣಗಿಸಿ', detail: 'ಶುದ್ಧ ನೀರಿನಿಂದ ತೊಳೆದು ಸ್ವಚ್ಛವಾದ ಬಟ್ಟೆಯಿಂದ ಒರೆಸಿ.' },
      { step: '4. ಹಣ್ಣು-ತರಕಾರಿ ತೊಳೆಯಿರಿ', detail: 'ಬಳಸುವ ಮೊದಲು ಹಣ್ಣು ಮತ್ತು ತರಕಾರಿಗಳನ್ನು ಶುದ್ಧ ನೀರಿನಿಂದ ತೊಳೆಯಿರಿ.' }
    ],
    checklist: [
      'ಬೆಳಗಿನ ತಿಂಡಿ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ಊಟದ ಮೊದಲು ಸಾಬೂನಿನಿಂದ ಕೈ ತೊಳೆಯಲಾಗಿದೆ',
      'ಇಂದು ಕನಿಷ್ಠ ಒಂದು ಹಸಿರು ಸೊಪ್ಪು ಅಥವಾ ಹಳದಿ ಹಣ್ಣನ್ನು ನೀಡಲಾಗಿದೆ',
      'ಇಂದು ಶುದ್ಧ ಕುಡಿಯುವ ನೀರು ಲಭ್ಯವಿತ್ತು',
      'ಪ್ರೋಟೀನ್ ಆಹಾರ (ಬೇಳೆ, ಮೊಟ್ಟೆ, ಹಾಲು, ಮೊಸರು ಅಥವಾ ಚೆನ್ನಾಗಿ ಬೇಯಿಸಿದ ಕಾಳುಗಳು) ಸೇವಿಸಲಾಗಿದೆ'
    ]
  }
};

export const initialWorkerActivities = [
  { id: 1, title: 'Morning Handwashing Song & Demo', group: 'Ages 3–6 (22 kids)', date: 'Today, 9:30 AM', completed: true },
  { id: 2, title: 'Healthy Food Plate Story Session', group: 'Ages 4–6 (18 kids)', date: 'Today, 11:00 AM', completed: true },
  { id: 3, title: 'Parent Awareness Meet (Ragi & Greens)', group: 'Parents (14 attendees)', date: 'Tomorrow, 3:00 PM', completed: false },
  { id: 4, title: 'Food Category Matching Game Activity', group: 'Ages 3–5 (20 kids)', date: 'Friday, 10:30 AM', completed: false }
];

export const sampleChildRecords = [
  { id: 'NK-DEMO-101', name: 'Sample child A', age: '4 yrs', attendance: 'Regular', favoriteFood: 'Ragi Malt & Banana', awarenessStatus: 'Active Learner' },
  { id: 'NK-DEMO-102', name: 'Sample child B', age: '5 yrs', attendance: 'Regular', favoriteFood: 'Idli & Sambar', awarenessStatus: 'Completed Plate Game' },
  { id: 'NK-DEMO-103', name: 'Sample child C', age: '3 yrs', attendance: 'Needs Follow-up', favoriteFood: 'Moong Khichdi', awarenessStatus: 'Parent Session Scheduled' },
  { id: 'NK-DEMO-104', name: 'Sample child D', age: '5 yrs', attendance: 'Regular', favoriteFood: 'Boiled Egg & Rice', awarenessStatus: 'Handwashing Star' }
];

import json
from sqlalchemy.orm import Session
from app.models.models import (
    AnganwadiWorker,
    AwarenessActivity,
    FoodItem,
    NutritionInfo,
    WeeklyMealPlan,
)


def seed_database(db: Session):
    """Populate educational demo content without inserting any child records."""
    if db.query(NutritionInfo).count() == 0:
        nutrients = [
            NutritionInfo(
                nutrient_category="carbohydrates",
                title="Carbohydrates",
                role="Energy Givers",
                summary="Foods such as rice, ragi, wheat, and fruit contain carbohydrates, one source of energy.",
                age_group_note="Offer familiar grains and millets as part of varied meals, following local feeding guidance.",
                kid_tip="Rice, ragi, and fruit can give your body energy to play.",
            ),
            NutritionInfo(
                nutrient_category="proteins",
                title="Proteins",
                role="Body Builders",
                summary="The body uses protein to build and repair tissues. Pulses, eggs, milk, and curd are common sources.",
                age_group_note="Include suitable protein foods as part of varied meals, considering allergies and family preferences.",
                kid_tip="Dal, eggs, and curd are some foods that contain protein.",
            ),
            NutritionInfo(
                nutrient_category="vitamins",
                title="Vitamins",
                role="Body Protectors",
                summary="Fruits and vegetables provide a range of vitamins, minerals, and fiber.",
                age_group_note="Offer a variety of locally available seasonal fruits and vegetables.",
                kid_tip="Try fruits and vegetables in different colors.",
            ),
            NutritionInfo(
                nutrient_category="minerals",
                title="Minerals",
                role="Bone & Blood Helpers",
                summary="Foods such as ragi, pulses, leafy vegetables, and dairy can provide minerals including calcium and iron.",
                age_group_note="Mineral content varies by food and preparation; follow local nutrition guidance.",
                kid_tip="Ragi, dal, leafy vegetables, and dairy are examples of foods with minerals.",
            ),
            NutritionInfo(
                nutrient_category="fats",
                title="Healthy Fats",
                role="Brain & Warmth Helpers",
                summary="Fats provide energy and help the body absorb vitamins A, D, E, and K.",
                age_group_note="Use fats in age-appropriate amounts as part of varied meals and local feeding guidance.",
                kid_tip="Some foods contain fats that give your body energy.",
            ),
        ]
        db.add_all(nutrients)

    if db.query(FoodItem).count() == 0:
        foods = [
            FoodItem(
                name="Ragi (Finger Millet)",
                local_name="ರಾಗಿ (Ragi)",
                nutrient_category="minerals",
                food_group="grains",
                is_local_affordable=True,
                benefits="A commonly used millet that contains carbohydrates and minerals, including calcium.",
                serving_tip="Cook thoroughly and serve in a soft, age-appropriate texture.",
            ),
            FoodItem(
                name="Moong Dal",
                local_name="ಹೆಸರು ಬೇಳೆ (Hesaru Bele)",
                nutrient_category="proteins",
                food_group="proteins",
                is_local_affordable=True,
                benefits="A pulse that provides plant protein and carbohydrates.",
                serving_tip="Cook until soft; mash or soften as needed.",
            ),
            FoodItem(
                name="Boiled Egg",
                local_name="ಬೇಯಿಸಿದ ಮೊಟ್ಟೆ",
                nutrient_category="proteins",
                food_group="proteins",
                is_local_affordable=True,
                benefits="Eggs provide protein and several micronutrients.",
                serving_tip="Cook thoroughly and serve in a safe, age-appropriate texture.",
            ),
            FoodItem(
                name="Ripe Papaya",
                local_name="ಪಪ್ಪಾಯಿ (Pappayi)",
                nutrient_category="vitamins",
                food_group="veggies_fruits",
                is_local_affordable=True,
                benefits="A seasonal fruit that contributes vitamin A and fiber.",
                serving_tip="Wash, peel, and prepare in a soft, age-appropriate texture.",
            ),
            FoodItem(
                name="Spinach (Palak)",
                local_name="ಪಾಲಕ್ ಸೊಪ್ಪು",
                nutrient_category="minerals",
                food_group="veggies_fruits",
                is_local_affordable=True,
                benefits="A leafy vegetable that contributes vitamins, minerals, and fiber.",
                serving_tip="Chop finely and mix into dal, khichdi, or roti dough.",
            ),
            FoodItem(
                name="Curd & Milk",
                local_name="ಮೊಸರು ಮತ್ತು ಹಾಲು",
                nutrient_category="proteins",
                food_group="dairy_fats",
                is_local_affordable=True,
                benefits="Milk and curd provide protein and calcium; they may not suit every child.",
                serving_tip="Consider allergies or intolerance and follow local nutrition guidance.",
            ),
            FoodItem(
                name="Ripe Banana",
                local_name="ಬಾಳೆಹಣ್ಣು",
                nutrient_category="carbohydrates",
                food_group="veggies_fruits",
                is_local_affordable=True,
                benefits="A commonly available fruit that contains carbohydrates and fiber.",
                serving_tip="Peel and serve in a soft, age-appropriate texture.",
            ),
            FoodItem(
                name="Idli & Vegetable Sambar",
                local_name="ಇಡ್ಲಿ ಮತ್ತು ಸಾಂಬಾರ್",
                nutrient_category="carbohydrates",
                food_group="grains",
                is_local_affordable=True,
                benefits="A steamed food made with grains and pulses, served with vegetables in sambar.",
                serving_tip="Serve soft and cut or mash as needed.",
            ),
            FoodItem(
                name="Vegetable Cooking Oil",
                local_name="ಅಡುಗೆ ಎಣ್ಣೆ",
                nutrient_category="fats",
                food_group="dairy_fats",
                is_local_affordable=True,
                benefits="Cooking oils provide dietary fat and energy; their composition varies.",
                serving_tip="Use in modest amounts following local nutrition guidance.",
            ),
        ]
        db.add_all(foods)

    if db.query(WeeklyMealPlan).count() == 0:
        meals = [
            WeeklyMealPlan(day_of_week="Monday", meal_type="breakfast", meal_title="Ragi Malt with Milk & Banana", local_ingredients="Ragi flour, milk, jaggery, banana", nutrition_highlight="Calcium + Energy", is_affordable_local=True),
            WeeklyMealPlan(day_of_week="Monday", meal_type="lunch", meal_title="Moong Dal Khichdi with Palak", local_ingredients="Rice, moong dal, palak, cooking fat as locally recommended", nutrition_highlight="Pulses + Vegetables", is_affordable_local=True),
            WeeklyMealPlan(day_of_week="Monday", meal_type="snack", meal_title="Ripe Banana", local_ingredients="Locally available ripe banana", nutrition_highlight="Fruit + Energy", is_affordable_local=True),
            WeeklyMealPlan(day_of_week="Tuesday", meal_type="breakfast", meal_title="Soft Idli with Vegetable Sambar", local_ingredients="Rice, urad dal, toor dal, carrot", nutrition_highlight="Fermented + Pulses", is_affordable_local=True),
            WeeklyMealPlan(day_of_week="Tuesday", meal_type="lunch", meal_title="Steamed Rice, Dal Rasam & Boiled Egg", local_ingredients="Rice, toor dal, tomato, egg", nutrition_highlight="High Protein", is_affordable_local=True),
            WeeklyMealPlan(day_of_week="Tuesday", meal_type="snack", meal_title="Fresh Papaya Cubes", local_ingredients="Ripe local papaya", nutrition_highlight="Vitamin A", is_affordable_local=True),
            WeeklyMealPlan(day_of_week="Wednesday", meal_type="breakfast", meal_title="Vegetable Poha", local_ingredients="Flattened rice, peas, seasonal vegetables, lemon", nutrition_highlight="Grains + Vegetables", is_affordable_local=True),
            WeeklyMealPlan(day_of_week="Wednesday", meal_type="lunch", meal_title="Wheat Roti, Mixed Veg Curry & Curd", local_ingredients="Whole wheat, pumpkin, beans, curd", nutrition_highlight="Fiber + Probiotics", is_affordable_local=True),
            WeeklyMealPlan(day_of_week="Wednesday", meal_type="snack", meal_title="Soft-Cooked Green Gram", local_ingredients="Green gram, seasonal vegetables", nutrition_highlight="Pulses + Vegetables", is_affordable_local=True),
        ]
        db.add_all(meals)

    if db.query(AwarenessActivity).count() == 0:
        activities = [
            AwarenessActivity(
                activity_type="quiz",
                title="Protein Power Quiz",
                description="Help children identify body-building Indian foods.",
                target_group="Ages 3–6",
                content_json=json.dumps({
                    "question": "Which food is a source of protein?",
                    "options": ["Moong Dal & Boiled Eggs", "Sugary Candy", "Salty Chips", "Plain Soda"],
                    "correct_index": 0,
                    "explanation": "Moong dal and eggs are examples of foods that contain protein."
                }),
                is_completed=True,
                scheduled_label="Quiz 1",
            ),
            AwarenessActivity(
                activity_type="quiz",
                title="Ragi & Minerals Quiz",
                description="Learn about Karnataka's calcium-rich millet.",
                target_group="Ages 4–6",
                content_json=json.dumps({
                    "question": "Which locally used millet contains calcium?",
                    "options": ["Cola", "Ragi (Finger Millet)", "White Sugar", "Fried Noodles"],
                    "correct_index": 1,
                    "explanation": "Ragi is a locally used millet that contains minerals including calcium."
                }),
                is_completed=True,
                scheduled_label="Quiz 2",
            ),
            AwarenessActivity(
                activity_type="game",
                title="Healthy vs Unhealthy Food Sort",
                description="Sort everyday foods into healthy plates or occasional junk.",
                target_group="Ages 3–6",
                content_json=json.dumps([
                    {"name": "Ragi Malt with Milk", "is_healthy": True, "reason": "Rich in calcium and steady energy."},
                    {"name": "Packaged Potato Chips", "is_healthy": False, "reason": "A snack food, not a substitute for a varied meal."},
                    {"name": "Fresh Papaya", "is_healthy": True, "reason": "A fruit that can be part of a varied diet."}
                ]),
                is_completed=False,
                scheduled_label="Interactive Game",
            ),
            AwarenessActivity(
                activity_type="session",
                title="Morning Handwashing Song & Demo",
                description="Handwashing demonstration before meals.",
                target_group="Children ages 3–6",
                is_completed=True,
                scheduled_label="Sample activity",
            ),
            AwarenessActivity(
                activity_type="session",
                title="Parent Awareness Meet (Ragi & Greens)",
                description="Bilingual session on affordable iron and calcium-rich meals.",
                target_group="Parents and caregivers",
                is_completed=False,
                scheduled_label="Sample activity",
            ),
        ]
        db.add_all(activities)

    if db.query(AnganwadiWorker).count() == 0:
        db.add(
            AnganwadiWorker(
                worker_code="AWW-DEMO-01",
                display_name="Sample Anganwadi Worker",
                center_name="NutriKids Demo Center",
                language_preference="kn",
                is_demo=True,
            )
        )

    # Ensure Milk & Dairy items are present even on existing databases
    milk_foods = [
        FoodItem(
            name="Plain Warm Milk",
            local_name="ಬಿಸಿ ಹಾಲು (Bisi Haalu)",
            nutrient_category="minerals",
            food_group="dairy_fats",
            is_local_affordable=True,
            benefits="A dairy food that provides protein and calcium.",
            serving_tip="Consider allergies or intolerance and follow local nutrition guidance.",
        ),
        FoodItem(
            name="Ragi Milk",
            local_name="ರಾಗಿ ಹಾಲು (Ragi Haalu)",
            nutrient_category="carbohydrates",
            food_group="dairy_fats",
            is_local_affordable=True,
            benefits="Combines a millet with milk; nutrient content depends on ingredients and preparation.",
            serving_tip="Cook ragi flour with water, then mix with warm milk and a little jaggery.",
        ),
        FoodItem(
            name="Milk Porridge (Dalia)",
            local_name="ಹಾಲಿನ ಗಂಜಿ",
            nutrient_category="proteins",
            food_group="dairy_fats",
            is_local_affordable=True,
            benefits="Combines a grain with milk, which provides protein and calcium.",
            serving_tip="Cook thoroughly and serve in a soft, age-appropriate texture.",
        ),
    ]
    for mf in milk_foods:
        if not db.query(FoodItem).filter(FoodItem.name == mf.name).first():
            db.add(mf)

    # Ensure Thursday, Friday, and Saturday meal plans are seeded
    extra_meals = [
        WeeklyMealPlan(day_of_week="Thursday", meal_type="breakfast", meal_title="Rava Upma with Carrot & Peas", local_ingredients="Rava, carrot, green peas, curry leaves", nutrition_highlight="Vitamins + Energy", is_affordable_local=True),
        WeeklyMealPlan(day_of_week="Thursday", meal_type="lunch", meal_title="Ragi Mudde / Rice with Drumstick Sambar", local_ingredients="Ragi, rice, drumstick, toor dal", nutrition_highlight="Calcium + Vitamins", is_affordable_local=True),
        WeeklyMealPlan(day_of_week="Thursday", meal_type="snack", meal_title="Guava Slices & Plain Warm Milk", local_ingredients="Fresh guava, warm milk", nutrition_highlight="Vitamin C + Calcium", is_affordable_local=True),
        WeeklyMealPlan(day_of_week="Friday", meal_type="breakfast", meal_title="Milk Porridge (Sweet Dalia)", local_ingredients="Broken wheat, warm milk, jaggery", nutrition_highlight="Calcium + Fiber", is_affordable_local=True),
        WeeklyMealPlan(day_of_week="Friday", meal_type="lunch", meal_title="Rice, Chana Dal & Pumpkin Sabzi", local_ingredients="Rice, chana dal, pumpkin, spices", nutrition_highlight="Protein + Vitamin A", is_affordable_local=True),
        WeeklyMealPlan(day_of_week="Friday", meal_type="snack", meal_title="Boiled Sweet Potato (Genasu)", local_ingredients="Sweet potato, pinch of salt", nutrition_highlight="Natural Energy", is_affordable_local=True),
        WeeklyMealPlan(day_of_week="Saturday", meal_type="breakfast", meal_title="Moong Dal Chilla (Savory Pancake)", local_ingredients="Moong dal, spinach, cumin", nutrition_highlight="Protein Rich", is_affordable_local=True),
        WeeklyMealPlan(day_of_week="Saturday", meal_type="lunch", meal_title="Vegetable Pulao with Curd Raita", local_ingredients="Rice, carrot, beans, fresh curd", nutrition_highlight="Balanced Meal", is_affordable_local=True),
        WeeklyMealPlan(day_of_week="Saturday", meal_type="snack", meal_title="Banana & Ragi Milk", local_ingredients="Ripe banana, ragi flour, milk", nutrition_highlight="Calcium + B12", is_affordable_local=True),
    ]
    for em in extra_meals:
        exists = (
            db.query(WeeklyMealPlan)
            .filter(WeeklyMealPlan.day_of_week == em.day_of_week, WeeklyMealPlan.meal_type == em.meal_type)
            .first()
        )
        if not exists:
            db.add(em)

    db.commit()

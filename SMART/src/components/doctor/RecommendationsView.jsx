import React, { useState, useEffect } from 'react'

const DISEASES = [
  "Diabetes", "Hypertension", "Heart Disease", "Obesity", "Thyroid", 
  "PCOS/PCOD", "Cholesterol", "Anemia", "Asthma", "Arthritis"
];

const DISEASE_TEMPLATES = {
  Diabetes: {
    diet: {
      breakfast: [
        "• 1 bowl of Oats Upma cooked with plenty of green vegetables (carrots, beans, peas).",
        "• 2 boiled egg whites or 100g of low-fat Paneer bhurji for high-quality protein.",
        "• A handful of soaked almonds (5-6) and walnuts (2-3) for healthy essential fats.",
        "• 1 cup of unsweetened green tea or freshly brewed sugar-free black coffee.",
        "• Strictly avoid refined flour (maida), white bread, and sugary packaged juices."
      ],
      midMorning: [
        "• 1 small apple or a bowl of fresh papaya (high in fiber, low glycemic index).",
        "• 1 glass of fresh buttermilk (chaas) seasoned with roasted cumin and mint.",
        "• Avoid fully ripe bananas, mangoes, grapes, and sweetened fruit yogurts.",
        "• Keep portion size controlled to prevent sudden postprandial glucose spikes.",
        "• Ensure a gap of at least 2.5 hours after breakfast to maintain stable insulin."
      ],
      lunch: [
        "• 2 multigrain rotis (mix of wheat, ragi, oats, and chana/chickpea flour).",
        "• 1 large bowl of mixed vegetable dal (yellow moong or green gram lentils).",
        "• 1 bowl of steamed broccoli, cauliflower, or lightly stir-fried okra.",
        "• A plate of fresh cucumber, tomato, and onion salad with fresh lemon dressing.",
        "• Limit white rice intake; choose brown rice or quinoa in moderate quantity."
      ],
      eveningSnack: [
        "• 1 cup of roasted chana (chickpeas) or dry-roasted makhana (foxnuts).",
        "• 1 cup of ginger tea without milk and sugar, or sugar-free lemon water.",
        "• Avoid deep-fried snacks like samosas, processed biscuits, and potato chips.",
        "• High in complex carbohydrates and fiber to prevent evening hunger cravings.",
        "• Helps maintain consistent energy levels without raising blood glucose."
      ],
      dinner: [
        "• 1 bowl of vegetable quinoa or clear vegetable soup with sautéed mushrooms.",
        "• 100g of grilled chicken breast or baked fish, or grilled tofu for vegetarians.",
        "• 1 cup of stir-fried green beans, zucchini, and yellow/red bell peppers.",
        "• Focus on low-carb, high-protein meal to prevent nocturnal hypoglycemia.",
        "• Avoid heavy carbohydrate meals and finish dinner 2 hours before bed."
      ],
      tips: [
        "• Monitor fasting and postprandial blood glucose levels regularly.",
        "• Stay hydrated by drinking at least 2-3 liters of warm water daily.",
        "• Ensure 7-8 hours of sound, uninterrupted sleep to optimize insulin response.",
        "• Avoid smoking, excessive alcohol intake, and late-night snacking.",
        "• Incorporate stress-management techniques like deep breathing and meditation."
      ],
      supplements: "Chromium picolinate, Alpha-lipoic acid, Multivitamins (upon doctor's review)"
    },
    exercise: {
      morning: [
        "• 30 minutes of brisk walking or light jogging in an open green space.",
        "• 10 minutes of dynamic stretching focusing on the lower limbs and back.",
        "• Light yoga poses such as Pranayama and Surya Namaskar for breathing control.",
        "• Keep sugar candy or glucose tablets handy in case of sudden low sugar.",
        "• Check blood sugar levels before starting the morning exercise session."
      ],
      afternoon: [
        "• Avoid sitting continuously; take a 5-minute walking break every hour.",
        "• Simple desk stretches including neck rolls, shoulder shrugs, and wrist rotations.",
        "• Calf raises and seated leg extensions to promote healthy circulation.",
        "• Helps maintain metabolic rate and insulin sensitivity throughout the workday."
      ],
      evening: [
        "• 20 minutes of moderate resistance band exercises to build muscle strength.",
        "• Post-dinner slow walk for 10-15 minutes to aid digestion and lower glucose.",
        "• Avoid heavy cardiovascular training late in the evening to prevent nocturnal drops.",
        "• Static stretching exercises to relax muscles and prepare the body for rest."
      ],
      tips: [
        "• Always wear proper, well-fitted athletic shoes to protect diabetic feet.",
        "• Stay hydrated before, during, and after your workout sessions.",
        "• Stop immediately if you experience dizziness, cold sweats, or palpitations.",
        "• Avoid injecting insulin into muscles that will be heavily exercised."
      ]
    },
    medicines: [
      "• Metformin 500mg – Once or twice daily, after breakfast and dinner to control glucose production",
      "• Glimepiride 1mg – Once daily before breakfast (if prescribed to stimulate insulin release)",
      "• Teneligliptin 20mg – Once daily before lunch to regulate post-meal blood sugar levels"
    ]
  },
  Hypertension: {
    diet: {
      breakfast: [
        "• 1 bowl of unsalted oatmeal topped with fresh berries and chia seeds.",
        "• 2 slices of whole wheat toast with mashed avocado (rich in potassium).",
        "• 1 glass of low-fat skimmed milk or unsweetened almond milk.",
        "• A handful of unsalted pumpkin seeds and flaxseeds.",
        "• Strictly avoid processed cheese, butter, salt-preserved foods, and pickles."
      ],
      midMorning: [
        "• 1 fresh orange or a small bowl of fresh pomegranate seeds.",
        "• 1 cup of coconut water (natural potassium source to help lower blood pressure).",
        "• Avoid packaged fruit juices, energy drinks, and salted nuts.",
        "• Portion-controlled fruit snack to maintain cellular hydration and electrolytes.",
        "• Promotes arterial relaxation and optimal diastolic blood pressure."
      ],
      lunch: [
        "• 2 whole wheat or multi-grain rotis without ghee or butter.",
        "• 1 bowl of low-sodium split yellow lentil dal cooked with garlic.",
        "• 1 bowl of boiled spinach, ridge gourd, or steamed bottle gourd sabzi.",
        "• 1 bowl of fresh, unsalted green salad with grated carrots and cucumbers.",
        "• Avoid adding table salt; use lemon juice, mint, or black pepper for flavor."
      ],
      eveningSnack: [
        "• 1 cup of unsalted roasted foxnuts (makhana) or plain roasted puffed rice.",
        "• 1 cup of hibiscus tea or chamomile tea (known to support vascular health).",
        "• Avoid commercial bakery items, biscuits, and salted mixtures (namkeen).",
        "• Rich in potassium and magnesium to support smooth muscle relaxation.",
        "• Keeps you satiated until dinner without raising blood pressure."
      ],
      dinner: [
        "• 1 bowl of vegetable barley soup or a serving of steamed quinoa.",
        "• 100g of baked salmon or grilled cod, or a portion of boiled chickpea salad.",
        "• A generous side of steamed asparagus, broccoli, and green beans.",
        "• Keep the dinner exceptionally light and minimal in sodium content.",
        "• Avoid processed meats, frozen dinners, and heavy oily food before bedtime."
      ],
      tips: [
        "• Keep daily sodium intake strictly below 1500mg (about 2/3 teaspoon of salt).",
        "• Monitor your blood pressure weekly and keep a recorded log.",
        "• Drink 8-10 glasses of pure, filtered water to support renal function.",
        "• Engage in stress-reducing activities like yoga, walking, and deep breathing.",
        "• Limit intake of caffeine, chocolate, and carbonated beverages."
      ],
      supplements: "Coenzyme Q10, Magnesium citrate, Omega-3 fish oil (upon doctor's review)"
    },
    exercise: {
      morning: [
        "• 30 minutes of aerobic exercise (cycling, swimming, or brisk walking).",
        "• 10 minutes of gentle head-to-toe joint mobility stretches.",
        "• Pranayama (deep breathing exercises) to instantly calm the nervous system.",
        "• Check blood pressure before exercising; do not proceed if systolic is >160 mmHg.",
        "• Always start with a slow warm-up to prevent sudden spikes in blood pressure."
      ],
      afternoon: [
        "• 5-10 minutes of light active stretches and deep breathing at your desk.",
        "• Short, slow walk after lunch to assist with vascular circulation.",
        "• Avoid heavy lifting or intense physical activity during hot afternoon hours.",
        "• Promotes healthy blood flow and decreases mid-day arterial stiffness."
      ],
      evening: [
        "• 20 minutes of gentle yoga or low-impact bodyweight exercises.",
        "• 15 minutes of slow walk to unwind and decrease stress before dinner.",
        "• Avoid high-intensity interval training (HIIT) close to sleep time.",
        "• Stretching of hamstrings, calves, and lower back to relax muscle tension."
      ],
      tips: [
        "• Avoid holding your breath during any physical exercises (Valsalva maneuver).",
        "• Hydrate properly to maintain circulating blood volume during workouts.",
        "• Cool down completely for 5-10 minutes to prevent post-exercise hypotension.",
        "• Stop immediately if you feel lightheaded, dizzy, or chest tightness."
      ]
    },
    medicines: [
      "• Telmisartan 40mg – Once daily in the morning to relax blood vessels",
      "• Amlodipine 5mg – Once daily in the evening to improve systemic blood flow",
      "• Hydrochlorothiazide 12.5mg – Once daily in the morning to reduce fluid retention"
    ]
  },
  "Heart Disease": {
    diet: {
      breakfast: [
        "• 1 bowl of boiled oats cooked in skimmed milk, topped with a tablespoon of ground flaxseeds.",
        "• A side of 4 egg whites scrambled with spinach and tomatoes, using olive oil.",
        "• 1 cup of organic green tea or warm water with lemon juice.",
        "• A handful of raw, unsalted walnuts (excellent source of Omega-3).",
        "• Strictly avoid refined flour, commercial sausages, bacon, and trans fats."
      ],
      midMorning: [
        "• 1 medium-sized fresh pear, red apple, or a cup of fresh blueberries.",
        "• 1 glass of home-brewed unsweetened mint lemonade or chia seed water.",
        "• Avoid processed snacks, canned fruits in syrup, and salted crackers.",
        "• Rich in soluble fiber which helps bind cholesterol and supports cardiac health.",
        "• Helps maintain steady arterial blood pressure and endothelial function."
      ],
      lunch: [
        "• 2 multigrain chapatis or 1 bowl of boiled brown rice.",
        "• 1 bowl of healthy vegetable soup or mixed dal cooked in minimal olive oil.",
        "• A large serving of steamed dark leafy greens (kale, collard greens, or spinach).",
        "• Fresh green salad containing cucumbers, beetroots, and olive oil dressing.",
        "• Strictly avoid highly fried foods, heavy cream, and processed table salt."
      ],
      eveningSnack: [
        "• 1 small cup of boiled sprouts salad with chopped cucumbers, tomatoes, and lemon.",
        "• 1 cup of decaffeinated green tea or warm water with lemon and ginger.",
        "• Avoid fried snacks, packaged namkeens, and pastries.",
        "• Rich in anti-inflammatory antioxidants to protect vascular health.",
        "• Maintains steady metabolism and keeps the heart active and healthy."
      ],
      dinner: [
        "• 1 portion of herb-baked mackerel or tuna, or 100g of grilled organic tofu.",
        "• 1 bowl of steamed mixed vegetables (carrots, green peas, and cauliflower).",
        "• A side of vegetable clear soup with herbs like oregano and garlic.",
        "• Keep the dinner light and digestible to avoid unnecessary cardiac load at night.",
        "• Avoid eating large, heavy meals, and maintain a gap of 2-3 hours before sleep."
      ],
      tips: [
        "• Completely eliminate trans fats, hydrogenated oils, and highly processed foods.",
        "• Restrict sodium intake and use natural herbs and spices to flavor foods.",
        "• Stay hydrated and monitor daily fluid balance if recommended by your cardiologist.",
        "• Quit smoking entirely and avoid secondhand smoke exposure.",
        "• Prioritize cardiovascular wellness through light, consistent daily routines."
      ],
      supplements: "Omega-3 fatty acids, Coenzyme Q10, Vitamin D3 (upon doctor's review)"
    },
    exercise: {
      morning: [
        "• 20-30 minutes of low-impact aerobic walking at a conversational pace.",
        "• 10 minutes of slow, active joint rotations and hamstring stretches.",
        "• Very light diaphragmatic breathing exercises to support cardiac output.",
        "• Ensure you carry any emergency medication (like nitroglycerin) if prescribed.",
        "• Never exercise in extreme cold or hot outdoor weather conditions."
      ],
      afternoon: [
        "• Brief gentle stretches at your workplace to avoid arterial stagnation.",
        "• 5-10 minutes of easy walking around the house or office space.",
        "• Keeps the heart rate stable and helps prevent deep vein thrombosis."
      ],
      evening: [
        "• 15 minutes of slow, relaxing stroll after dinner to promote digestion.",
        "• Gentle stretching of the upper body, shoulders, and chest muscles.",
        "• Avoid strenuous weight training or intensive exercises close to bedtime.",
        "• Focus on slow, rhythmic movements that decrease cortisol and promote sleep."
      ],
      tips: [
        "• Always perform a comprehensive 10-minute warm-up and cool-down.",
        "• Never push yourself to the point of exhaustion or breathlessness.",
        "• Stop instantly if you experience chest pain, jaw discomfort, or cold sweats.",
        "• Keep close track of your heart rate and do not exceed target zone."
      ]
    },
    medicines: [
      "• Atorvastatin 20mg – Once daily after dinner to lower bad cholesterol",
      "• Clopidogrel 75mg – Once daily after lunch to prevent blood clots",
      "• Metoprolol 25mg – Once daily in the morning to regulate heart rate"
    ]
  },
  Obesity: {
    diet: {
      breakfast: [
        "• 1 bowl of high-protein vegetable dalia or chickpea flour cheela (pancake).",
        "• 2 boiled egg whites or 100g of low-fat cottage cheese (paneer) for satiety.",
        "• 1 glass of lukewarm water with lemon juice, or fresh green tea.",
        "• Avoid white bread, butter, jam, sugary cereals, and sweet beverages.",
        "• High-protein breakfast helps reduce ghrelin levels and prevents overeating."
      ],
      midMorning: [
        "• A bowl of fresh watermelon, papaya, or 1 small orange.",
        "• 1 glass of fresh, unsweetened buttermilk with a pinch of roasted cumin.",
        "• Avoid high-calorie sweets, biscuits, cakes, and sweetened fruit yogurts.",
        "• Provides critical dietary fiber and essential minerals with very low calories.",
        "• Keeps the metabolism active and prevents hunger cravings before lunch."
      ],
      lunch: [
        "• 1 multigrain chapati or 1 bowl of boiled brown rice/quinoa.",
        "• 1 large bowl of boiled lentils (dal) or mixed vegetable curry.",
        "• A large plate of green salad (cucumber, lettuce, tomato) before main food.",
        "• Salad consumption provides bulk and fiber, leading to lower calorie intake.",
        "• Restrict heavy oil, clarified butter (ghee), and cream in all dishes."
      ],
      eveningSnack: [
        "• A handful of dry roasted chana (chickpeas) or 1 bowl of plain roasted makhana.",
        "• 1 cup of organic green tea or lemon water without honey or sugar.",
        "• Avoid processed snacks, fried savories, and sugary tea or coffee.",
        "• Low-glycemic index snack that provides sustained energy and fiber.",
        "• Prevents excessive hunger before dinner, which is a major weight gain trigger."
      ],
      dinner: [
        "• 1 bowl of clear vegetable soup with chopped mushrooms and leafy greens.",
        "• 100g of grilled tofu, paneer, or boiled chicken breast with steamed broccoli.",
        "• Limit carbohydrates strictly; avoid rice or rotis for dinner if possible.",
        "• Eat a low-carb, high-fiber, and high-protein dinner for overnight fat burning.",
        "• Finish dinner by 7:30 PM to maintain a long overnight fasting window."
      ],
      tips: [
        "• Follow a consistent calorie deficit diet under professional medical supervision.",
        "• Drink at least 3-4 liters of water daily to boost metabolism and flush toxins.",
        "• Chew food slowly and practice mindful eating to recognize natural fullness.",
        "• Sleep for 7-8 hours daily; poor sleep is highly linked to weight gain and cortisol.",
        "• Keep a weekly log of your weight and body measurements to track progress."
      ],
      supplements: "Green tea extract, Multivitamins, Calcium (upon doctor's review)"
    },
    exercise: {
      morning: [
        "• 45 minutes of brisk walking, swimming, or outdoor cycling to burn calories.",
        "• 10 minutes of full-body dynamic stretches to activate large muscle groups.",
        "• High-energy, low-impact movements to boost cardiovascular endurance safely.",
        "• Focus on consistent pacing to optimize fat oxidation and metabolic rate.",
        "• Hydrate well before starting your morning calorie-burning workout."
      ],
      afternoon: [
        "• Take active 10-minute standing or walking breaks every 2 hours at work.",
        "• Seated leg raises, wall sits, or climbing 2 flights of stairs.",
        "• Helps reverse the harmful metabolic effects of prolonged workplace sitting.",
        "• Boosts afternoon energy levels and increases daily calorie expenditure."
      ],
      evening: [
        "• 30 minutes of moderate-intensity strength training or resistance band work.",
        "• Building muscle mass is essential to increase resting metabolic rate (RMR).",
        "• Focus on squats, lunges, and core exercises to strengthen large muscles.",
        "• Gentle 15-minute post-dinner walk to promote digestion and insulin sensitivity."
      ],
      tips: [
        "• Protect your joints (knees, ankles) by wearing cushioned athletic shoes.",
        "• Progress slowly; do not perform high-impact jumping if joint pain exists.",
        "• Monitor your heart rate and ensure you are working within a safe aerobic zone.",
        "• Stay hydrated and take rest days to allow proper muscle recovery."
      ]
    },
    medicines: [
      "• Orlistat 120mg – Thrice daily with fat-containing major meals to reduce absorption",
      "• Multivitamins – Daily once after breakfast to prevent nutritional gaps",
      "• Omega-3 supplements – Daily once after lunch to support metabolic health"
    ]
  },
  Thyroid: {
    diet: {
      breakfast: [
        "• 1 bowl of gluten-free oats cooked with low-fat organic milk.",
        "• 2 hard-boiled eggs or a portion of boiled chickpeas for high selenium and protein.",
        "• A small cup of hot warm water with a slice of fresh ginger.",
        "• Avoid raw soy products, packaged fruit juices, and refined sugary foods.",
        "• Thyroid patients benefit greatly from selenium and tyrosine-rich breakfasts."
      ],
      midMorning: [
        "• 1 fresh green apple or a small bowl of papaya.",
        "• A handful of Brazil nuts (excellent source of natural selenium).",
        "• Avoid raw cruciferous vegetables like broccoli or cabbage (goitrogenic foods).",
        "• Keeps metabolism active to counter thyroid-induced sluggishness."
      ],
      lunch: [
        "• 2 multigrain rotis made from gluten-free flours like jowar or bajra.",
        "• 1 bowl of cooked split peas dal or chicken breast curry.",
        "• 1 bowl of thoroughly cooked carrots and green beans sabzi.",
        "• A side of fresh cucumber and tomato salad (without raw cabbage).",
        "• Soluble fiber helps maintain weight and supports thyroid hormone conversion."
      ],
      eveningSnack: [
        "• 1 cup of roasted makhana or plain roasted peanuts.",
        "• 1 cup of decaffeinated green tea or warm lemon water.",
        "• Avoid highly processed crackers, gluten-rich biscuits, and sweet cakes.",
        "• Provides steady energy levels to fight late-afternoon thyroid fatigue."
      ],
      dinner: [
        "• 1 bowl of baked salmon or grilled cod, or baked cottage cheese (paneer).",
        "• A side of steamed carrots, zucchini, and well-cooked spinach.",
        "• Limit heavy gluten carbohydrates like wheat rotis before bedtime.",
        "• Lean protein helps maintain muscle mass and promotes healthy sleep.",
        "• Ensure you finish dinner at least 3 hours before going to bed."
      ],
      tips: [
        "• Always take thyroid medication (e.g. Levothyroxine) on an empty stomach in the morning.",
        "• Wait at least 1 hour after taking thyroid pills before having breakfast.",
        "• Stay hydrated and get regular blood tests to check TSH, T3, and T4 levels.",
        "• Focus on selenium, zinc, and iodine-rich foods to support thyroid health."
      ],
      supplements: "Zinc gluconate, Selenium, Vitamin B12, Vitamin D3"
    },
    exercise: {
      morning: [
        "• 30 minutes of low-impact aerobic exercise such as walking or cycling.",
        "• 10 minutes of gentle yoga poses (like shoulder stand and fish pose).",
        "• Focus on deep breathing to stimulate the thyroid gland naturally.",
        "• Helps overcome morning joint stiffness and boosts energy levels."
      ],
      afternoon: [
        "• Active stretching breaks to avoid physical and mental lethargy.",
        "• 5-10 minutes of light walking around the office or home.",
        "• Simple neck stretches to promote thyroid area circulation."
      ],
      evening: [
        "• 20 minutes of light resistance band training for muscle tone.",
        "• 10 minutes of slow walk and progressive muscle relaxation.",
        "• Avoid high-intensity exercises that elevate cortisol levels at night."
      ],
      tips: [
        "• Warm up properly as thyroid patients are prone to joint stiffness.",
        "• Listen to your body and rest if you feel extreme muscle fatigue.",
        "• Avoid sudden high-intensity exercises if your heart rate is unstable."
      ]
    },
    medicines: [
      "• Levothyroxine 50mcg – Once daily, early morning on an empty stomach (30-60 mins before breakfast)",
      "• Selenium 200mcg – Once daily after lunch to support thyroid function",
      "• Vitamin D3 60K UI – Weekly once after a heavy meal"
    ]
  },
  "PCOS/PCOD": {
    diet: {
      breakfast: [
        "• 1 bowl of rolled oats with sugar-free almond milk and chia seeds.",
        "• 1 vegetable omelet made with 2 egg whites, spinach, and mushrooms.",
        "• A handful of walnuts and pumpkin seeds (rich in zinc and healthy fats).",
        "• Avoid white bread, cornflakes, pancakes, and sweet juices.",
        "• High-protein, high-fiber breakfast stabilizes insulin and regulates hormones."
      ],
      midMorning: [
        "• 1 fresh green apple or 1 cup of fresh berries (low-glycemic index).",
        "• A small cup of green tea or spearmint tea (reduces androgen levels).",
        "• Avoid commercial energy bars, sweet milkshakes, and sugary snacks.",
        "• Supports blood sugar stability and prevents insulin surges."
      ],
      lunch: [
        "• 2 millet rotis (jowar, ragi, or bajra) or 1 bowl of brown rice/quinoa.",
        "• 1 bowl of boiled black dal or mixed sprout salad.",
        "• 1 portion of stir-fried green leafy vegetables (spinach, kale, or methi).",
        "• Fresh green salad with cucumber, flaxseeds, and lemon juice.",
        "• Low-glycemic complex carbohydrates prevent insulin resistance spikes."
      ],
      eveningSnack: [
        "• 1 bowl of boiled chana or roasted pumpkin seeds.",
        "• 1 cup of spearmint tea (excellent for reducing hirsutism symptoms).",
        "• Avoid fried namkeens, chips, samosas, and bakery goods.",
        "• Provides steady fiber and healthy minerals for hormone balance."
      ],
      dinner: [
        "• 100g of grilled fish or herb-baked chicken breast, or grilled tofu/paneer.",
        "• A side of steamed broccoli, bell peppers, carrots, and mushrooms.",
        "• Restrict heavy carbohydrates at dinner to optimize insulin sensitivity.",
        "• Eat dinner early to maintain a healthy 12-hour fasting window."
      ],
      tips: [
        "• Focus strictly on low-glycemic index (GI) and anti-inflammatory foods.",
        "• Maintain a healthy and active lifestyle with regular sleep patterns.",
        "• Drink spearmint tea twice daily to balance free testosterone levels.",
        "• Avoid all forms of refined sugar, high-fructose syrups, and processed dairy."
      ],
      supplements: "Inositol (Myo-inositol), Omega-3, Chromium, Vitamin D3"
    },
    exercise: {
      morning: [
        "• 30-40 minutes of moderate-intensity strength training or resistance bands.",
        "• 10 minutes of full-body mobility and deep core activation exercises.",
        "• Focus on building lean muscle mass to naturally improve insulin sensitivity.",
        "• Helps reduce visceral fat and lowers resting blood sugar levels."
      ],
      afternoon: [
        "• Take regular active breaks; stand up and stretch every 60 minutes.",
        "• Short 5-10 minute walk after lunch to lower post-meal insulin response.",
        "• Improves lymphatic drainage and blood circulation during sedentary hours."
      ],
      evening: [
        "• 20 minutes of restorative yoga, Pilates, or slow deep walking.",
        "• Focus on reducing cortisol levels (stress hormone that worsens PCOS).",
        "• Deep breathing and meditation to calm the nervous system."
      ],
      tips: [
        "• Avoid over-exercising as excessive high-intensity workouts can spike cortisol.",
        "• Stay hydrated and ensure proper recovery between strength sessions.",
        "• Wear comfortable, breathable clothing to maintain body temperature."
      ]
    },
    medicines: [
      "• Myo-Inositol 2000mg – Twice daily before major meals to restore insulin sensitivity",
      "• Metformin 500mg – Once daily after dinner (if insulin resistance is confirmed)",
      "• Spironolactone 50mg – Once daily (if prescribed to manage excess androgen symptoms)"
    ]
  },
  Cholesterol: {
    diet: {
      breakfast: [
        "• 1 bowl of unsweetened oats or barley porridge made with skimmed milk.",
        "• A side of 2-3 egg whites or steamed sprouted moong dal cheela.",
        "• A handful of raw almonds (5-6) and walnuts (excellent for HDL cholesterol).",
        "• Avoid butter, ghee, white bread, pastries, and fully fatty cheese.",
        "• Oatmeal contains soluble fiber (beta-glucan) which lowers LDL cholesterol."
      ],
      midMorning: [
        "• 1 fresh pear, apple, or a cup of fresh strawberries.",
        "• 1 cup of green tea (rich in catechins which inhibit cholesterol synthesis).",
        "• Avoid commercial biscuits, salted snacks, and high-fat yogurt.",
        "• Soluble fiber helps trap and eliminate cholesterol from the digestive tract."
      ],
      lunch: [
        "• 2 whole wheat rotis or a portion of brown rice/barley khichdi.",
        "• 1 bowl of boiled lentils (dal) cooked with minimal canola or olive oil.",
        "• A large plate of boiled beans, steamed okra, or stir-fried broccoli.",
        "• Mixed green salad with cucumbers, tomatoes, and flaxseeds.",
        "• Strictly avoid fried foods, butter, and processed hydrogenated oils."
      ],
      eveningSnack: [
        "• A handful of roasted unsalted chickpeas or plain roasted makhanas.",
        "• 1 cup of green tea or sugar-free warm lemon-ginger water.",
        "• Avoid processed cookies, cakes, chips, and deep-fried snacks.",
        "• Helps maintain high antioxidant levels and prevents arterial plaque."
      ],
      dinner: [
        "• 100g of grilled salmon, mackerel, or skinless chicken breast, or grilled tofu.",
        "• Steamed mixed vegetables (carrots, green peas, cauliflower, and zucchini).",
        "• A side of vegetable clear soup flavored with fresh garlic and herbs.",
        "• Garlic contains allicin, which is shown to help reduce cholesterol levels.",
        "• Keep dinner light, low-fat, and rich in heart-healthy proteins."
      ],
      tips: [
        "• Strictly avoid all trans fats, palm oil, and partially hydrogenated fats.",
        "• Increase daily intake of soluble fiber to at least 10-15 grams.",
        "• Cook meals using healthy heart oils like olive oil or canola oil in moderation.",
        "• Keep a check on your lipid profile (LDL, HDL, Triglycerides) every 3 months."
      ],
      supplements: "Omega-3 fish oil, Garlic extract, Plant sterols, Coenzyme Q10"
    },
    exercise: {
      morning: [
        "• 30-45 minutes of aerobic exercise like brisk walking, cycling, or jogging.",
        "• 10 minutes of full-body dynamic warm-up and cardiovascular stretching.",
        "• Regular aerobic workouts are proven to raise 'good' HDL cholesterol levels.",
        "• Helps reduce circulating triglycerides and improves heart efficiency."
      ],
      afternoon: [
        "• 5-10 minutes of active stretching to keep blood circulation active.",
        "• Short walk after lunch to prevent sluggishness and improve metabolism.",
        "• Avoid long, uninterrupted sitting to support lipid metabolism."
      ],
      evening: [
        "• 20 minutes of light strength training or bodyweight resistance exercises.",
        "• 15 minutes of slow walk to relax the body and assist with digestion.",
        "• Static stretching for the lower body to release muscle tension."
      ],
      tips: [
        "• Always warm up and cool down to prevent sudden changes in blood pressure.",
        "• Stay hydrated and take rest breaks if you feel fatigued.",
        "• Monitor your heart rate to ensure you stay within a safe aerobic zone."
      ]
    },
    medicines: [
      "• Atorvastatin 10mg – Once daily, after dinner to reduce LDL cholesterol synthesis",
      "• Omega-3 Fish Oil 1000mg – Once daily after lunch to lower triglycerides",
      "• Ezetimibe 10mg – Once daily (if prescribed to reduce gut cholesterol absorption)"
    ]
  },
  Anemia: {
    diet: {
      breakfast: [
        "• 1 bowl of ragi (finger millet) porridge cooked with organic milk and dates.",
        "• 2 boiled whole eggs or 100g of tofu scrambled with dark green spinach.",
        "• A handful of black raisins (soaked overnight) and dried figs (anjeer).",
        "• Avoid drinking tea or coffee with breakfast (tannins block iron absorption).",
        "• Ragi, eggs, and dried fruits are excellent natural sources of iron."
      ],
      midMorning: [
        "• 1 fresh pomegranate or 1 cup of fresh orange slices.",
        "• Orange slices are rich in Vitamin C, which increases iron absorption.",
        "• Avoid processed snacks, packaged sweet foods, and calcium-heavy dairy.",
        "• Helps maintain high absorption efficiency of dietary iron."
      ],
      lunch: [
        "• 2 multigrain rotis or iron-rich red rice/brown rice.",
        "• 1 bowl of iron-rich black lentil (dal) or mutton/chicken liver curry.",
        "• A serving of stir-fried beetroots, carrots, and dark green leafy vegetables.",
        "• Fresh tomato, cucumber, and bell pepper salad (high Vitamin C).",
        "• High Vitamin C foods should be paired with iron-rich foods at every meal."
      ],
      eveningSnack: [
        "• A handful of roasted chana (chickpeas) with a small piece of organic jaggery.",
        "• 1 glass of fresh amla (Indian gooseberry) juice or lemon water.",
        "• Avoid regular tea, coffee, carbonated drinks, and high-calcium milk.",
        "• Chickpeas and jaggery are a traditional, potent combination for iron boost."
      ],
      dinner: [
        "• 100g of grilled chicken breast or steamed fish, or iron-fortified tofu.",
        "• A serving of steamed broccoli, asparagus, spinach, and mushrooms.",
        "• A bowl of beetroot and tomato soup with fresh coriander.",
        "• Keep dinner highly digestible, rich in iron, and low in calcium blockages.",
        "• Finish dinner 2 hours before bed and avoid dairy products immediately after."
      ],
      tips: [
        "• Always combine iron-rich foods with Vitamin C to double iron absorption.",
        "• Avoid drinking tea, coffee, or milk within 2 hours of eating iron-rich meals.",
        "• Use cast iron pans for cooking curries and dry vegetables to naturally add iron.",
        "• Get regular complete blood count (CBC) tests to monitor hemoglobin levels."
      ],
      supplements: "Iron (ferrous ascorbate/fumarate), Vitamin B12, Folic acid, Vitamin C"
    },
    exercise: {
      morning: [
        "• 20-30 minutes of low-impact walking or slow, gentle yoga poses.",
        "• 10 minutes of deep, slow breathing exercises (Pranayama) to improve oxygenation.",
        "• Focus on gentle energy-boosting movements without pushing to exhaustion.",
        "• Helps fight chronic fatigue and improves blood circulation."
      ],
      afternoon: [
        "• Simple dynamic desk stretches and light neck/shoulder movements.",
        "• Avoid sudden movements or standing up too quickly to prevent dizziness.",
        "• Keeps muscles active and avoids midday exhaustion."
      ],
      evening: [
        "• 15 minutes of slow walk to promote relaxation and digestion.",
        "• Rhythmic stretching of the hamstrings, back, and calves.",
        "• Avoid intense strength training or heavy cardio due to lower oxygen transport."
      ],
      tips: [
        "• Take frequent rest breaks; stop immediately if you feel dizzy or short of breath.",
        "• Always carry water and stay hydrated during all physical activities.",
        "• Rise slowly from sitting or lying positions to avoid orthostatic hypotension."
      ]
    },
    medicines: [
      "• Ferrous Ascorbate 100mg – Once daily, 1 hour before or 2 hours after meals with water/juice",
      "• Folic Acid 5mg – Once daily after breakfast to support red blood cell production",
      "• Vitamin C 500mg – Once daily with the iron supplement to boost absorption"
    ]
  },
  Asthma: {
    diet: {
      breakfast: [
        "• 1 bowl of warm oatmeal topped with anti-inflammatory turmeric and chia seeds.",
        "• A side of 2 boiled egg whites or grilled tofu with steamed tomatoes.",
        "• 1 cup of warm ginger-tulsi tea (natural bronchodilator).",
        "• Avoid cold milk, icy yogurt, preserved meats, and high-sodium foods.",
        "• Warm breakfast helps soothe the airways and prevents cold-induced bronchospasm."
      ],
      midMorning: [
        "• 1 fresh orange or kiwi (rich in Vitamin C to support lung health).",
        "• A handful of walnuts and almonds (rich in anti-inflammatory Vitamin E).",
        "• Avoid cold fruits from the refrigerator, iced drinks, and artificial foods.",
        "• Rich in antioxidants that help reduce airway inflammation and sensitivity."
      ],
      lunch: [
        "• 2 multigrain rotis or warm brown rice with split yellow dal.",
        "• 1 bowl of cooked spinach, carrots, and sweet potatoes (high in Vitamin A).",
        "• Warm vegetable soup containing garlic and onions (rich in quercetin).",
        "• Salad with warm ingredients; avoid extremely cold or raw cucumber salads.",
        "• Quercetin and Vitamin A help strengthen mucosal lining of the lungs."
      ],
      eveningSnack: [
        "• 1 cup of roasted makhana with black pepper and turmeric.",
        "• 1 cup of warm chamomile or ginger tea with organic honey.",
        "• Avoid cold soft drinks, ice creams, packaged chips, and sulfited dried fruits.",
        "• Soothing warm liquids help relax the smooth muscles of the bronchi."
      ],
      dinner: [
        "• 100g of grilled salmon or tuna (rich in Omega-3), or warm lentil soup.",
        "• Side of steamed vegetables (broccoli, cauliflower, and zucchini) with garlic.",
        "• Keep dinner exceptionally warm, light, and easy to digest.",
        "• Avoid high-fat, heavy meals that press against the diaphragm and affect breathing.",
        "• Finish dinner 3 hours before bed to prevent acid reflux (a common trigger)."
      ],
      tips: [
        "• Completely avoid foods containing chemical sulfites, artificial colorings, and preservatives.",
        "• Drink warm water throughout the day to keep mucosal linings thin and clear.",
        "• Keep your diet rich in high-antioxidant fruits, vegetables, and healthy fats.",
        "• Avoid eating extremely cold food or drinks straight from the refrigerator."
      ],
      supplements: "Magnesium, Vitamin D3, Vitamin C, Omega-3 fatty acids"
    },
    exercise: {
      morning: [
        "• 20-30 minutes of light walking or controlled yoga in a dust-free indoor environment.",
        "• 15 minutes of slow warm-up and deep pursed-lip breathing exercises.",
        "• Focus on low-ventilation exercises that do not trigger exercise-induced asthma.",
        "• Always keep your quick-relief rescue inhaler close by during workouts.",
        "• Avoid exercising outdoors on days with high pollen or extreme cold/dry air."
      ],
      afternoon: [
        "• Light chest expansion stretches and slow, rhythmic deep breathing.",
        "• Gentle walking inside to keep blood circulating without airway stress.",
        "• Maintains cardiovascular health safely during high-temperature hours."
      ],
      evening: [
        "• 15-20 minutes of gentle stretching or slow indoor walking.",
        "• Relaxation yoga and meditation to lower stress (stress is a major asthma trigger).",
        "• Avoid intensive cardiorespiratory workouts close to bedtime."
      ],
      tips: [
        "• Never exercise without carrying your prescribed fast-acting rescue inhaler.",
        "• Exercise in warm, humidified indoor environments to protect airways.",
        "• Stop instantly if you feel wheezing, coughing, chest tightness, or shortness of breath."
      ]
    },
    medicines: [
      "• Montelukast 10mg – Once daily, after dinner to prevent asthma attacks",
      "• Fluticasone Inhaler 125mcg – Two puffs twice daily (if prescribed for maintenance control)",
      "• Albuterol Inhaler (Rescue) – 2 puffs as needed for sudden wheezing or shortness of breath"
    ]
  },
  Arthritis: {
    diet: {
      breakfast: [
        "• 1 bowl of warm oatmeal cooked with almond milk, chia seeds, and walnuts.",
        "• A side of 100g grilled tofu or scrambled egg whites cooked in virgin olive oil.",
        "• 1 cup of warm ginger-turmeric tea (potent natural anti-inflammatory).",
        "• Avoid gluten-heavy white bread, margarine, processed sausage, and sugar.",
        "• Turmeric and Omega-3 fats help reduce morning joint stiffness and swelling."
      ],
      midMorning: [
        "• 1 cup of fresh pineapple chunks (rich in bromelain, a joint-soothing enzyme).",
        "• A handful of raw walnuts or soaked almonds (high in Vitamin E).",
        "• Avoid sugary drinks, processed cookies, and high-fructose food items.",
        "• Soluble antioxidants help prevent joint tissue damage and oxidative stress."
      ],
      lunch: [
        "• 2 whole-grain rotis or 1 bowl of wild brown rice/quinoa.",
        "• 1 bowl of yellow lentil dal cooked with extra garlic, ginger, and turmeric.",
        "• A generous side of steamed broccoli, Brussels sprouts, and carrots.",
        "• Fresh green salad dressed with extra virgin olive oil and lemon.",
        "• Strictly avoid deep-fried foods, red meat, and processed table salt."
      ],
      eveningSnack: [
        "• A small bowl of boiled sprout salad or plain roasted foxnuts (makhana).",
        "• 1 cup of high-catechin green tea or warm ginger water.",
        "• Avoid bakery biscuits, packaged namkeens, and carbonated beverages.",
        "• Anti-inflammatory antioxidants help reduce systemic joint pain and swelling."
      ],
      dinner: [
        "• 100g of grilled salmon, sardines, or mackerel, or baked paneer/tofu in olive oil.",
        "• Generous side of steamed asparagus, spinach, and mushrooms with garlic.",
        "• 1 bowl of warm vegetable bone broth or low-sodium clear vegetable soup.",
        "• Keep dinner anti-inflammatory, easily digestible, and rich in calcium.",
        "• Eat early and avoid nightshade vegetables (tomatoes, eggplants) if sensitive."
      ],
      tips: [
        "• Strictly follow a Mediterranean anti-inflammatory diet rich in olive oil and fish.",
        "• Cook food using anti-inflammatory spices like turmeric, garlic, ginger, and black pepper.",
        "• Drink plenty of water to keep your joint cartilages hydrated and lubricated.",
        "• Limit intake of refined sugars, red meats, processed grains, and saturated fats."
      ],
      supplements: "Glucosamine & Chondroitin, Vitamin D3, Calcium, Curcumin (Turmeric)"
    },
    exercise: {
      morning: [
        "• 30 minutes of low-impact physical activity such as swimming or water aerobics.",
        "• 15 minutes of thorough, gentle joint mobility stretches to relieve morning stiffness.",
        "• Move every joint gently through its full pain-free range of motion.",
        "• Helps lubricate joint capsules and reduces chronic arthritis discomfort.",
        "• Never perform sudden, jerky, or high-impact jumping exercises."
      ],
      afternoon: [
        "• 5-10 minutes of gentle seated stretches and leg extensions.",
        "• Avoid sitting in the same posture for more than 45 minutes to prevent lock-ups.",
        "• Light walks around the office to maintain synovial fluid circulation."
      ],
      evening: [
        "• 20 minutes of restorative yoga, tai chi, or slow conversational walking.",
        "• Focus on balance and flexibility to prevent joint falls and stiffness.",
        "• Rhythmic muscle-strengthening exercises to support the surrounding joint tissues."
      ],
      tips: [
        "• Protect your joints; do not perform high-impact exercises (running, jumping).",
        "• Stop immediately if you experience sharp, stabbing pain in any joint.",
        "• Apply warm compress before exercise to relax stiff muscles, cold compress after to reduce inflammation."
      ]
    },
    medicines: [
      "• Naproxen 250mg – Once or twice daily after major meals for pain and inflammation relief",
      "• Glucosamine Sulfate 1500mg – Once daily after breakfast to support joint cartilage health",
      "• Topical Diclofenac Gel – Apply to affected joints 3-4 times daily for localized relief"
    ]
  }
};

const getRecommendations = (selectedDiseases) => {
  if (!selectedDiseases || selectedDiseases.length === 0) {
    return {
      diet: { breakfast: "", midMorning: "", lunch: "", eveningSnack: "", dinner: "", tips: "", supplements: "" },
      exercise: { morning: "", afternoon: "", evening: "", tips: "" },
      medicines: ""
    };
  }

  const diet = { breakfast: [], midMorning: [], lunch: [], eveningSnack: [], dinner: [], tips: [], supplements: [] };
  const exercise = { morning: [], afternoon: [], evening: [], tips: [] };
  const medicines = [];

  selectedDiseases.forEach(disease => {
    const template = DISEASE_TEMPLATES[disease];
    if (template) {
      if (template.diet) {
        Object.keys(diet).forEach(key => {
          if (Array.isArray(template.diet[key])) {
            diet[key].push(...template.diet[key]);
          } else if (typeof template.diet[key] === 'string' && template.diet[key]) {
            diet[key].push(template.diet[key]);
          }
        });
      }
      if (template.exercise) {
        Object.keys(exercise).forEach(key => {
          if (Array.isArray(template.exercise[key])) {
            exercise[key].push(...template.exercise[key]);
          }
        });
      }
      if (Array.isArray(template.medicines)) {
        medicines.push(...template.medicines);
      }
    }
  });

  const formatSection = (list) => {
    const unique = Array.from(new Set(list));
    const limited = unique.slice(0, 5);
    return limited.join("\n");
  };

  return {
    diet: {
      breakfast: formatSection(diet.breakfast),
      midMorning: formatSection(diet.midMorning),
      lunch: formatSection(diet.lunch),
      eveningSnack: formatSection(diet.eveningSnack),
      dinner: formatSection(diet.dinner),
      tips: formatSection(diet.tips),
      supplements: Array.from(new Set(diet.supplements)).join(", ")
    },
    exercise: {
      morning: formatSection(exercise.morning),
      afternoon: formatSection(exercise.afternoon),
      evening: formatSection(exercise.evening),
      tips: formatSection(exercise.tips)
    },
    medicines: formatSection(medicines)
  };
};

export default function RecommendationsView({ doctor, addToast, saveRecommendation }) {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [activeTab, setActiveTab] = useState("diet");
  
  const [dietForm, setDietForm] = useState({
    dietType: "Veg",
    diseases: [],
    breakfast: "",
    midMorning: "",
    lunch: "",
    eveningSnack: "",
    dinner: "",
    waterIntake: "2-3 Liters",
    supplements: "",
    tips: ""
  });

  const [exerciseForm, setExerciseForm] = useState({
    morning: "",
    afternoon: "",
    evening: "",
    duration: "30 mins",
    intensity: "Moderate",
    tips: "",
    medicines: ""
  });

  useEffect(() => {
    const apps = JSON.parse(localStorage.getItem('appointments') || '[]');
    const myPatients = apps.filter(a => a.doctor.name === doctor.name).map(a => ({ email: a.email, name: a.patientName }));
    const unique = Array.from(new Set(myPatients.map(p => p.email))).map(email => myPatients.find(p => p.email === email));
    setPatients(unique);
  }, [doctor]);

  const toggleDisease = (disease) => {
    setDietForm(prev => {
      const exists = prev.diseases.includes(disease);
      const newDiseases = exists 
        ? prev.diseases.filter(d => d !== disease) 
        : [...prev.diseases, disease];
      
      const recommendations = getRecommendations(newDiseases);

      setExerciseForm(exPrev => ({
        ...exPrev,
        morning: recommendations.exercise.morning,
        afternoon: recommendations.exercise.afternoon,
        evening: recommendations.exercise.evening,
        tips: recommendations.exercise.tips,
        medicines: recommendations.medicines
      }));

      return {
        ...prev,
        diseases: newDiseases,
        breakfast: recommendations.diet.breakfast,
        midMorning: recommendations.diet.midMorning,
        lunch: recommendations.diet.lunch,
        eveningSnack: recommendations.diet.eveningSnack,
        dinner: recommendations.diet.dinner,
        tips: recommendations.diet.tips,
        supplements: recommendations.diet.supplements
      };
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!selectedPatient) {
      addToast("Please select a patient first", "err");
      return;
    }
    const data = activeTab === "diet" ? dietForm : exerciseForm;
    const planPayload = {
      patientEmail: selectedPatient.email,
      doctorEmail: doctor.email,
      doctorName: doctor.name,
      data,
      date: new Date().toISOString()
    };
    saveRecommendation(activeTab, planPayload);

    // Build a human-readable summary of the plan
    let planSummary = "";
    if (activeTab === "diet") {
      const d = dietForm;
      const lines = [];
      if (d.dietType)     lines.push(`Diet Type: ${d.dietType}`);
      if (d.diseases?.length) lines.push(`Conditions: ${d.diseases.join(", ")}`);
      if (d.breakfast)    lines.push(`Breakfast: ${d.breakfast}`);
      if (d.midMorning)   lines.push(`Mid-Morning: ${d.midMorning}`);
      if (d.lunch)        lines.push(`Lunch: ${d.lunch}`);
      if (d.eveningSnack) lines.push(`Evening Snack: ${d.eveningSnack}`);
      if (d.dinner)       lines.push(`Dinner: ${d.dinner}`);
      if (d.waterIntake)  lines.push(`Water Intake: ${d.waterIntake}`);
      if (d.supplements)  lines.push(`Supplements: ${d.supplements}`);
      if (d.tips)         lines.push(`Doctor's Advice: ${d.tips}`);
      planSummary = lines.join("\n");
    } else {
      const ex = exerciseForm;
      const lines = [];
      if (ex.morning)   lines.push(`Morning Routine: ${ex.morning}`);
      if (ex.afternoon) lines.push(`Afternoon Activity: ${ex.afternoon}`);
      if (ex.evening)   lines.push(`Evening Routine: ${ex.evening}`);
      if (ex.duration)  lines.push(`Duration: ${ex.duration}`);
      if (ex.intensity) lines.push(`Intensity: ${ex.intensity}`);
      if (ex.tips)      lines.push(`Safety Tips: ${ex.tips}`);
      if (ex.medicines) lines.push(`Recommended Medicines:\n${ex.medicines}`);
      planSummary = lines.join("\n");
    }

    // Push doctorPrescription notification to patient
    const notifs = JSON.parse(localStorage.getItem("shs_notifications") || "[]");
    notifs.push({
      id: Date.now(),
      to: selectedPatient.email,
      type: "doctorPrescription",
      planType: activeTab,
      doctorName: doctor.name,
      doctorSpec: doctor.spec || "",
      planDate: new Date().toISOString(),
      doctorPrescription: planSummary,
      planData: data,
      msg: `Dr. ${doctor.name} has shared a new ${activeTab === "diet" ? "Diet Plan 🥗" : "Exercise Plan 🏃"} for you.`,
      time: new Date().toISOString(),
    });
    localStorage.setItem("shs_notifications", JSON.stringify(notifs));

    addToast(`${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} plan saved & sent to ${selectedPatient.name}!`, "ok");
  };

  return (
    <div className="recommendations-container fade-up">
      <div className="rec-header">
        <div>
          <h2 className="rec-title">Smart Health Recommendations</h2>
          <p className="rec-subtitle">Create personalized diet and exercise plans for your patients</p>
        </div>
        <div className="rec-stats">
          <div className="rec-stat-card">
            <span className="stat-val">{patients.length}</span>
            <span className="stat-label">Total Patients</span>
          </div>
        </div>
      </div>

      <div className="rec-layout">
        {/* Patient Sidebar */}
        <div className="patient-sidebar card">
          <div className="sidebar-search">
            <input type="text" placeholder="Search patients..." />
          </div>
          <div className="patient-list">
            {patients.length === 0 ? (
              <div className="empty-state">No patients assigned yet.</div>
            ) : (
              patients.map(p => (
                <div 
                  key={p.email} 
                  className={`patient-item ${selectedPatient?.email === p.email ? 'active' : ''}`}
                  onClick={() => setSelectedPatient(p)}
                >
                  <div className="patient-avatar">{p.name.charAt(0)}</div>
                  <div className="patient-info">
                    <div className="patient-name">{p.name}</div>
                    <div className="patient-email">{p.email}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Main Content Form */}
        <div className="rec-content card">
          {selectedPatient ? (
            <div className="form-wrapper">
              <div className="selected-patient-badge">
                <span className="label">Recommending for:</span>
                <span className="name">{selectedPatient.name}</span>
              </div>

              <div className="tabs">
                <button 
                  className={`tab-btn ${activeTab === 'diet' ? 'active' : ''}`}
                  onClick={() => setActiveTab('diet')}
                >
                  🥗 Diet Plan
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'exercise' ? 'active' : ''}`}
                  onClick={() => setActiveTab('exercise')}
                >
                  🏃 Exercise Plan
                </button>
              </div>

              <form onSubmit={handleSave} className="plan-form">
                {activeTab === 'diet' ? (
                  <div className="form-sections">
                    <div className="form-section">
                      <h3>Diet Preferences & Conditions</h3>
                      <div className="input-group">
                        <label>Dietary Preference</label>
                        <div className="radio-group">
                          {["Veg", "Non-Veg", "Vegan", "Keto"].map(type => (
                            <label key={type} className={`radio-label ${dietForm.dietType === type ? 'checked' : ''}`}>
                              <input 
                                type="radio" 
                                name="dietType" 
                                value={type} 
                                checked={dietForm.dietType === type}
                                onChange={e => setDietForm({...dietForm, dietType: e.target.value})}
                              />
                              {type}
                            </label>
                          ))}
                        </div>
                      </div>
                      
                      <div className="input-group">
                        <label>Target Diseases / Conditions</label>
                        <div className="chip-group">
                          {DISEASES.map(d => (
                            <div 
                              key={d} 
                              className={`chip ${dietForm.diseases.includes(d) ? 'active' : ''}`}
                              onClick={() => toggleDisease(d)}
                            >
                              {d}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="form-section">
                      <h3>Meal Schedule</h3>
                      <div className="grid-2">
                        <div className="input-field">
                          <label>Breakfast</label>
                          <textarea 
                            placeholder="Breakfast details..."
                            value={dietForm.breakfast}
                            onChange={e => setDietForm({...dietForm, breakfast: e.target.value})}
                          />
                        </div>
                        <div className="input-field">
                          <label>Mid-Morning</label>
                          <textarea 
                            placeholder="Mid-morning snack..."
                            value={dietForm.midMorning}
                            onChange={e => setDietForm({...dietForm, midMorning: e.target.value})}
                          />
                        </div>
                        <div className="input-field">
                          <label>Lunch</label>
                          <textarea 
                            placeholder="Lunch details..."
                            value={dietForm.lunch}
                            onChange={e => setDietForm({...dietForm, lunch: e.target.value})}
                          />
                        </div>
                        <div className="input-field">
                          <label>Evening Snack</label>
                          <textarea 
                            placeholder="Evening snack..."
                            value={dietForm.eveningSnack}
                            onChange={e => setDietForm({...dietForm, eveningSnack: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="input-field full">
                        <label>Dinner</label>
                        <textarea 
                          placeholder="Dinner details..."
                          value={dietForm.dinner}
                          onChange={e => setDietForm({...dietForm, dinner: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="form-section">
                      <h3>Additional Guidelines</h3>
                      <div className="grid-2">
                        <div className="input-field">
                          <label>Daily Water Intake</label>
                          <select 
                            value={dietForm.waterIntake}
                            onChange={e => setDietForm({...dietForm, waterIntake: e.target.value})}
                          >
                            <option>1-2 Liters</option>
                            <option>2-3 Liters</option>
                            <option>3-4 Liters</option>
                            <option>4+ Liters</option>
                          </select>
                        </div>
                        <div className="input-field">
                          <label>Supplements (if any)</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Vitamin D, Omega 3"
                            value={dietForm.supplements}
                            onChange={e => setDietForm({...dietForm, supplements: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="input-field full">
                        <label>Doctor's Advice / Tips</label>
                        <textarea 
                          placeholder="General lifestyle advice..."
                          value={dietForm.tips}
                          onChange={e => setDietForm({...dietForm, tips: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="form-sections">
                    <div className="form-section">
                      <h3>Exercise Preferences & Conditions</h3>
                      <div className="input-group">
                        <label>Target Diseases / Conditions</label>
                        <div className="chip-group">
                          {DISEASES.map(d => (
                            <div 
                              key={d} 
                              className={`chip ${dietForm.diseases.includes(d) ? 'active' : ''}`}
                              onClick={() => toggleDisease(d)}
                            >
                              {d}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="form-section">
                      <h3>Workout Schedule</h3>
                      <div className="input-field full">
                        <label>Morning Routine</label>
                        <textarea 
                          placeholder="e.g. 20 mins Yoga, 15 mins Walking"
                          value={exerciseForm.morning}
                          onChange={e => setExerciseForm({...exerciseForm, morning: e.target.value})}
                        />
                      </div>
                      <div className="input-field full">
                        <label>Afternoon Activity</label>
                        <textarea 
                          placeholder="e.g. Light stretches, avoiding sitting"
                          value={exerciseForm.afternoon}
                          onChange={e => setExerciseForm({...exerciseForm, afternoon: e.target.value})}
                        />
                      </div>
                      <div className="input-field full">
                        <label>Evening Routine</label>
                        <textarea 
                          placeholder="e.g. Gym session, Swimming"
                          value={exerciseForm.evening}
                          onChange={e => setExerciseForm({...exerciseForm, evening: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="form-section">
                      <h3>Intensity & Duration</h3>
                      <div className="grid-2">
                        <div className="input-field">
                          <label>Total Duration</label>
                          <select 
                            value={exerciseForm.duration}
                            onChange={e => setExerciseForm({...exerciseForm, duration: e.target.value})}
                          >
                            <option>15 mins</option>
                            <option>30 mins</option>
                            <option>45 mins</option>
                            <option>1 hour</option>
                            <option>1.5 hours+</option>
                          </select>
                        </div>
                        <div className="input-field">
                          <label>Intensity Level</label>
                          <select 
                            value={exerciseForm.intensity}
                            onChange={e => setExerciseForm({...exerciseForm, intensity: e.target.value})}
                          >
                            <option>Sedentary/Very Light</option>
                            <option>Light</option>
                            <option>Moderate</option>
                            <option>High</option>
                            <option>Very High/Athlete</option>
                          </select>
                        </div>
                      </div>
                      <div className="input-field full">
                        <label>Safety Tips & Advice</label>
                        <textarea 
                          placeholder="e.g. Warm up before start, stay hydrated..."
                          value={exerciseForm.tips}
                          onChange={e => setExerciseForm({...exerciseForm, tips: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="form-section">
                      <h3>Recommended Medicines</h3>
                      <div className="medicine-warning" style={{
                        background: "#fffbeb",
                        border: "1px solid #fef3c7",
                        borderRadius: "12px",
                        padding: "12px 16px",
                        color: "#b45309",
                        fontSize: "13px",
                        fontWeight: "600",
                        marginBottom: "16px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px"
                      }}>
                        ⚠️ Medicines should only be prescribed or confirmed by a licensed doctor.
                      </div>
                      <div className="input-field full">
                        <label>Medicines & Dosage</label>
                        <textarea 
                          placeholder="Recommended medicines, dosage, and instructions..."
                          value={exerciseForm.medicines}
                          onChange={e => setExerciseForm({...exerciseForm, medicines: e.target.value})}
                          style={{ minHeight: "120px" }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="form-actions">
                  <button type="submit" className="submit-btn">
                    Save & Recommend Plan
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="no-selection">
              <div className="icon">🏥</div>
              <h3>No Patient Selected</h3>
              <p>Please select a patient from the left sidebar to start creating a personalized health plan.</p>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .recommendations-container {
          padding: 20px;
          max-width: 1200px;
          margin: 0 auto;
          color: #1e293b;
        }

        .rec-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }

        .rec-title {
          font-size: 28px;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 4px;
        }

        .rec-subtitle {
          color: #64748b;
          font-size: 15px;
        }

        .rec-stat-card {
          background: white;
          padding: 15px 25px;
          border-radius: 16px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .stat-val {
          font-size: 24px;
          font-weight: 800;
          color: #0ea5e9;
        }

        .stat-label {
          font-size: 12px;
          font-weight: 600;
          color: #94a3b8;
          text-transform: uppercase;
        }

        .rec-layout {
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: 24px;
          min-height: calc(100vh - 200px);
        }

        .card {
          background: white;
          border-radius: 24px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
          border: 1px solid #f1f5f9;
          overflow: hidden;
        }

        .patient-sidebar {
          display: flex;
          flex-direction: column;
        }

        .sidebar-search {
          padding: 20px;
          border-bottom: 1px solid #f1f5f9;
        }

        .sidebar-search input {
          width: 100%;
          padding: 10px 16px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
          outline: none;
          font-size: 14px;
        }

        .patient-list {
          flex: 1;
          overflow-y: auto;
          padding: 10px;
        }

        .patient-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 4px;
        }

        .patient-item:hover {
          background: #f1f5f9;
        }

        .patient-item.active {
          background: #f0f9ff;
          border: 1px solid rgba(14, 165, 233, 0.2);
          box-shadow: 0 4px 12px rgba(14, 165, 233, 0.05);
        }

        .patient-avatar {
          width: 40px;
          height: 40px;
          background: #0ea5e9;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 16px;
        }

        .patient-name {
          font-weight: 600;
          font-size: 14px;
          color: #1e293b;
        }

        .patient-email {
          font-size: 12px;
          color: #64748b;
        }

        .rec-content {
          display: flex;
          flex-direction: column;
          background: white;
          padding: 0;
        }

        .form-wrapper {
          padding: 30px;
        }

        .selected-patient-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #f0f9ff;
          padding: 10px 16px;
          border-radius: 40px;
          width: fit-content;
          margin-bottom: 24px;
          border: 1px solid #bae6fd;
        }

        .selected-patient-badge .label {
          font-size: 13px;
          color: #0369a1;
          font-weight: 600;
        }

        .selected-patient-badge .name {
          font-size: 14px;
          color: #0ea5e9;
          font-weight: 800;
        }

        .tabs {
          display: flex;
          gap: 8px;
          background: #f1f5f9;
          padding: 6px;
          border-radius: 16px;
          margin-bottom: 30px;
        }

        .tab-btn {
          flex: 1;
          padding: 12px;
          border-radius: 12px;
          border: none;
          background: transparent;
          color: #64748b;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .tab-btn.active {
          background: linear-gradient(135deg, #0ea5e9 0%, #0d9488 100%);
          color: white;
          box-shadow: 0 4px 12px rgba(14, 165, 233, 0.25);
        }

        .form-sections {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }

        .form-section h3 {
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 20px;
          padding-bottom: 8px;
          border-bottom: 2px solid #f1f5f9;
          color: #334155;
        }

        .input-group {
          margin-bottom: 24px;
        }

        .input-group label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #64748b;
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .radio-group {
          display: flex;
          gap: 12px;
        }

        .radio-label {
          padding: 10px 20px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.2s;
        }

        .radio-label.checked {
          background: #0ea5e9;
          color: white;
          border-color: #0ea5e9;
        }

        .radio-label input {
          display: none;
        }

        .chip-group {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .chip {
          padding: 8px 16px;
          background: #f1f5f9;
          border-radius: 30px;
          font-size: 13px;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
          transition: all 0.2s;
          border: 1px solid transparent;
        }

        .chip:hover {
          background: #e2e8f0;
        }

        .chip.active {
          background: #dcfce7;
          color: #166534;
          border-color: #bbf7d0;
        }

        .grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .input-field {
          margin-bottom: 16px;
        }

        .input-field label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: #475569;
          margin-bottom: 8px;
        }

        .input-field textarea, .input-field select, .input-field input {
          width: 100%;
          padding: 12px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
          font-size: 14px;
          outline: none;
          transition: border 0.2s;
        }

        .input-field textarea {
          min-height: 80px;
          resize: vertical;
        }

        .input-field textarea:focus, .input-field select:focus, .input-field input:focus {
          border-color: #0ea5e9;
          background: white;
        }

        .form-actions {
          margin-top: 40px;
          padding-top: 30px;
          border-top: 1px solid #f1f5f9;
        }

        .submit-btn {
          width: 100%;
          padding: 16px;
          background: linear-gradient(135deg, #0ea5e9, #0d9488);
          color: white;
          border: none;
          border-radius: 16px;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
          box-shadow: 0 8px 20px rgba(14, 165, 233, 0.2);
        }

        .submit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 30px rgba(14, 165, 233, 0.3);
        }

        .no-selection {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 60px;
          color: #94a3b8;
        }

        .no-selection .icon {
          font-size: 64px;
          margin-bottom: 20px;
        }

        .no-selection h3 {
          color: #475569;
          margin-bottom: 10px;
        }
      `}</style>
    </div>
  );
}

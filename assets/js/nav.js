/* ============================================================
   CookingCalcs — nav.js
   헤더/푸터/GA 자동 삽입
   툴 또는 블로그 추가 시 아래 배열만 수정하면 됨
   ============================================================ */

// ── GA ──────────────────────────────────────────────────────
// GA_ID는 Google Analytics 연결 후 교체
const GA_ID = 'G-QZT8PVVY5E';
if (typeof document !== 'undefined') {
  (function () {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  })();

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);
}

// ── 툴 목록 (추가 시 여기만 수정) ───────────────────────────
const TOOLS = [
  { name: "Cups to Grams", url: "/tools/cups-to-grams.html" },
  { name: "Oven Temperature Converter", url: "/tools/oven-temp-converter.html" },
  { name: "Weight Converter", url: "/tools/weight-converter.html" },
  { name: "Egg Size Converter", url: "/tools/egg-converter.html" },
  { name: "Egg Weight & Volume Converter", url: "/tools/egg-weight-converter.html" },
  { name: "Recipe Multiplier", url: "/tools/recipe-multiplier.html" },
  { name: "Cooking Time Calculator", url: "/tools/cooking-time-calculator.html" },
  { name: "Meat Temperature Guide", url: "/tools/meat-temperature-guide.html" },
  { name: "Meal Cost Calculator", url: "/tools/meal-cost-calculator.html" },
  { name: "Cost Per Serving", url: "/tools/cost-per-serving.html" },
  { name: "Liquid Converter", url: "/tools/liquid-converter.html" },
  { name: "Butter Converter", url: "/tools/butter-converter.html" },
  { name: "Baking Substitutions", url: "/tools/baking-substitutions.html" },
  { name: "Cups to Tablespoons", url: "/tools/cups-to-tablespoons.html" },
  { name: "Raw to Cooked Weight", url: "/tools/raw-to-cooked-weight.html" },
  { name: "Weekly Meal Prep Cost Calculator", url: "/tools/weekly-meal-prep-cost-calculator.html" },
  { name: "Slow Cooker Time Converter", url: "/tools/slow-cooker-converter.html" },
  { name: "Fresh to Dried Herb Converter", url: "/tools/herb-converter.html" },
  { name: "Kitchen Math Practice Problem Generator", url: "/tools/kitchen-math-generator.html" },
  { name: "Grill Temperature & Time Calculator", url: "/blog/grill-temperature-calculator.html" },
  { name: "Baking Pan Size Converter", url: "/tools/pan-size-converter.html" },
  { name: "Can Size Converter", url: "/tools/can-size-converter.html" },
  { name: "Slow Cooker to Pressure Cooker Converter", url: "/blog/pressure-cooker-converter.html" },
  { name: "High Altitude Cooking Calculator", url: "/blog/altitude-cooking-calculator.html" },
  { name: "Vegetable Roasting Calculator", url: "/blog/vegetable-roasting-calculator.html" },
  { name: "Oven Sharing Calculator", url: "/tools/oven-sharing-calculator.html" },
  { name: "Meal Timeline Planner", url: "/blog/meal-timeline-planner.html" },
  { name: "Deep Frying Batch Calculator", url: "/blog/deep-frying-calculator.html" },
  { name: "Pot Size Calculator", url: "/blog/pot-size-calculator.html" },
  { name: "Batch Cooking Planner", url: "/blog/batch-cooking-planner.html" },
  { name: "Leftover Reheating Calculator", url: "/blog/reheating-calculator.html" },
  { name: "Air Fryer Cooking Times by Food", url: "/blog/air-fryer-cooking-times.html" },
  { name: "Candy & Sugar Stage Temperature Calculator", url: "/tools/candy-temperature-calculator.html" },
  { name: "Yield Percentage Calculator", url: "/blog/yield-percentage-calculator.html" },
  { name: "Catering Pan Calculator", url: "/tools/catering-pan-calculator.html" },
  { name: "Baker's Percentage Calculator", url: "/blog/bakers-percentage-calculator.html" },
  { name: "Cake to Cupcake Converter", url: "/tools/cake-to-cupcake-converter.html" },
];

// ── 툴 검색 키워드 (메인·툴 목록 검색용, 툴 이름에 없는 단어만) ─────────
const TOOL_KW = {
  "/tools/cups-to-grams.html": "flour sugar rice oats grams cup weight baking ingredient",
  "/tools/oven-temp-converter.html": "celsius fahrenheit gas mark 350 oven",
  "/tools/weight-converter.html": "ounces pounds grams kg oz lb",
  "/tools/egg-converter.html": "eggs large medium jumbo substitute",
  "/tools/egg-weight-converter.html": "eggs grams ml whites yolks",
  "/tools/recipe-multiplier.html": "scale scaling double half servings resize recipe",
  "/tools/cooking-time-calculator.html": "roast chicken turkey beef pork ham minutes per pound",
  "/tools/meat-temperature-guide.html": "chicken steak beef pork turkey fish safe internal doneness thermometer",
  "/tools/meal-cost-calculator.html": "price budget money recipe cost",
  "/tools/cost-per-serving.html": "price budget money portion",
  "/tools/liquid-converter.html": "ml liters fluid ounces quarts gallons milk water",
  "/tools/butter-converter.html": "stick grams tablespoons",
  "/tools/baking-substitutions.html": "buttermilk baking soda powder replace swap",
  "/tools/cups-to-tablespoons.html": "tbsp cup spoon",
  "/tools/raw-to-cooked-weight.html": "rice pasta meat chicken shrink yield dry",
  "/tools/weekly-meal-prep-cost-calculator.html": "budget grocery money week",
  "/tools/slow-cooker-converter.html": "crockpot crock pot low high",
  "/tools/herb-converter.html": "basil parsley oregano dried fresh spices",
  "/tools/kitchen-math-generator.html": "restaurant bill tip tax bakers percentage inventory worksheet practice problems culinary school",
  "/blog/grill-temperature-calculator.html": "bbq barbecue charcoal gas grill steak burger",
  "/tools/pan-size-converter.html": "cake pan baking dish 9x13 round square",
  "/tools/cake-to-cupcake-converter.html": "cupcakes muffins mini jumbo frosting how many batter",
  "/tools/can-size-converter.html": "tin can number 10 ounces",
  "/blog/pressure-cooker-converter.html": "instant pot",
  "/blog/altitude-cooking-calculator.html": "high altitude elevation boiling baking",
  "/blog/vegetable-roasting-calculator.html": "vegetables potatoes carrots broccoli roast",
  "/tools/oven-sharing-calculator.html": "two dishes different temperatures same oven",
  "/blog/meal-timeline-planner.html": "schedule dinner timing thanksgiving",
  "/blog/deep-frying-calculator.html": "oil fry fryer temperature",
  "/blog/pot-size-calculator.html": "quarts stock pot soup pasta",
  "/blog/batch-cooking-planner.html": "freezer meal prep batch",
  "/blog/reheating-calculator.html": "leftovers microwave oven reheat",
  "/blog/air-fryer-cooking-times.html": "airfryer fries wings chicken",
  "/tools/candy-temperature-calculator.html": "sugar syrup soft ball hard crack caramel fudge",
  "/blog/yield-percentage-calculator.html": "trim waste produce chef",
  "/tools/catering-pan-calculator.html": "party crowd buffet half pan hotel pan servings people guests",
  "/blog/bakers-percentage-calculator.html": "bread dough hydration pizza flour formula bakers math sourdough poolish"
};
function ccToolMatch(t, q) {
  // 단어 앞부분 일치(예: "rice"가 "price"에 걸리지 않게)
  const words = (t.name + ' ' + (TOOL_KW[t.url] || '')).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  return q.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).every(w => words.some(h => h.startsWith(w)));
}

const BLOGS = [
  { name: "Cups to Grams Guide", url: "/blog/cups-to-grams-guide.html", desc: "Convert cups to grams for flour, sugar, butter, and more with our complete reference guide.", date: "2026-07-09" },
  { name: "Why Weigh Ingredients When Baking", url: "/blog/why-weigh-ingredients-baking.html", desc: "Discover why professional bakers always use a scale — and how it makes your recipes more consistent.", date: "2026-07-09" },
  { name: "Oven Temperature Conversion Guide", url: "/blog/oven-temperature-conversion-guide.html", desc: "Quickly convert between Fahrenheit, Celsius, and Gas Mark oven temperatures for any recipe.", date: "2026-07-09" },
  { name: "How to Scale a Recipe", url: "/blog/how-to-scale-a-recipe.html", desc: "Learn how to double, halve, or multiply any recipe without ruining the proportions.", date: "2026-07-09" },
  { name: "Baking Measurement Mistakes", url: "/blog/baking-measurement-mistakes.html", desc: "The most common measurement errors home bakers make — and how to avoid them every time.", date: "2026-07-09" },
  { name: "How to Cut Your Grocery Bill", url: "/blog/how-to-cut-grocery-bill.html", desc: "Practical strategies to spend less at the grocery store without sacrificing meal quality.", date: "2026-05-07" },
  { name: "Average Cost of a Home-Cooked Meal", url: "/blog/average-cost-of-a-home-cooked-meal.html", desc: "Real US benchmarks for what a home-cooked meal costs per person, by meal type and budget level, plus how to calculate your own.", date: "2026-07-10" },
  { name: "How Long to Cook Chicken Breast", url: "/blog/how-long-to-cook-chicken-breast.html", desc: "Oven, stovetop, or air fryer — exact cook times for perfectly juicy chicken breast every time.", date: "2026-07-09" },
  { name: "Cooking Measurement Guide", url: "/blog/cooking-measurement-guide.html", desc: "A complete reference for cups, tablespoons, teaspoons, ounces, and metric conversions.", date: "2026-07-09" },
  { name: "How to Meal Prep on a Budget", url: "/blog/how-to-meal-prep-on-a-budget.html", desc: "Plan and prep a week of meals for under $50 with these budget-friendly meal prep tips.", date: "2026-07-09" },
  { name: "How Many Cups in a Pound of Flour?", url: "/blog/how-many-cups-in-a-pound-of-flour.html", desc: "Exact cup counts for all-purpose, bread, cake, and whole wheat flour — plus why the number varies.", date: "2026-07-09" },
  { name: "How Long to Cook Salmon", url: "/blog/how-long-to-cook-salmon.html", desc: "Exact cook times for salmon by method — oven, pan, air fryer, and poached. Plus the internal temperature that tells you it's done.", date: "2026-07-09" },
  { name: "How Many Grams in a Cup of Rice?", url: "/blog/how-many-grams-in-a-cup-of-rice.html", desc: "Exact gram weights for white, brown, basmati, jasmine, and sushi rice — dry and cooked. Plus how much cooked rice one cup of dry yields.", date: "2026-07-09" },
  { name: "How Long to Cook Shrimp", url: "/blog/how-long-to-cook-shrimp.html", desc: "Exact cook times for shrimp by method and size — boiled, sautéed, baked, and grilled. Plus visual cues and internal temperature guidance.", date: "2026-07-09" },
  { name: "How to Calculate Meal Prep Cost for a Week", url: "/blog/how-to-calculate-meal-prep-cost-for-a-week.html", desc: "Step-by-step guide to calculating exactly how much your weekly meal prep costs, with a cost per serving formula and tips to reduce spend.", date: "2026-07-09" },
  { name: "Grocery Budget Tips That Actually Work", url: "/blog/grocery-budget-tips.html", desc: "Practical grocery budgeting strategies to cut your food bill without eating badly.", date: "2026-07-09" },
  { name: "How to Substitute Egg Sizes in Recipes", url: "/blog/how-to-substitute-egg-sizes.html", desc: "Learn how to substitute small, medium, large, extra-large, and jumbo eggs in any recipe — full 1 to 12 egg tables in both directions, plus UK vs US size differences.", date: "2026-10-12" },
  { name: "How Long to Cook Ground Beef", url: "/blog/how-long-to-cook-ground-beef.html", desc: "Exact cook times for ground beef on the stovetop, in the oven, and in the air fryer.", date: "2026-06-07" },
  { name: "What Is a Serving Size? A Practical Guide", url: "/blog/what-is-a-serving-size.html", desc: "What does a serving size actually mean? Learn how to estimate serving sizes and how it affects your cost per serving.", date: "2026-06-07" },
  { name: "How Many Teaspoons in a Tablespoon?", url: "/blog/tablespoon-to-teaspoon-guide.html", desc: "1 tablespoon = 3 teaspoons. Both directions, every fraction from ⅛ to 2 tbsp, decimals, cups and millilitres.", date: "2026-09-07" },
  { name: "How Many Grams in a Cup of Sugar?", url: "/blog/how-many-grams-in-a-cup-of-sugar.html", desc: "Exact gram weights for granulated, brown, powdered, and coconut sugar by cup. Includes a full conversion table for every common sugar type.", date: "2026-06-18" },
  { name: "How Long to Cook Bacon", url: "/blog/how-long-to-cook-bacon.html", desc: "Exact cook times for bacon by method and thickness — oven, stovetop, and air fryer. Includes temperature guide and tips for crispy or chewy results.", date: "2026-06-18" },
  { name: "How Long to Cook Steak", url: "/blog/how-long-to-cook-steak.html", desc: "Exact steak cook times by thickness, doneness level, and method — pan-sear, oven, and grill. Includes internal temperature guide for rare through well-done.", date: "2026-06-18" },
  { name: "How Many Eggs in a Cup?", url: "/blog/how-many-eggs-in-a-cup.html", desc: "About 5 large eggs = 1 cup. Exact egg counts by size for whole eggs, whites, and yolks — plus how to measure eggs by volume.", date: "2026-07-09" },
  { name: "How to Cut a Recipe in Half", url: "/blog/how-to-reduce-a-recipe-by-half.html", desc: "How to halve any recipe: exact amounts for eggs, leavening, spices, and canned goods. With a complete halving chart.", date: "2026-06-12" },
  { name: "How Long to Cook Pork Chops", url: "/blog/how-long-to-cook-pork-chops.html", desc: "Exact cook times for pork chops by thickness and method — oven, pan, air fryer, and grill. Plus the safe internal temperature.", date: "2026-06-12" },
  { name: "How Many Grams in a Cup of Oats?", url: "/blog/how-many-grams-in-a-cup-of-oats.html", desc: "1 cup of rolled oats = 90g. Exact gram weights for rolled, quick, steel-cut, and instant oats — dry, cooked, and cups per pound.", date: "2026-07-09" },
  { name: "How Many Cups in a Pound of Sugar?", url: "/blog/how-many-cups-in-a-pound-of-sugar.html", desc: "1 pound of granulated sugar = 2¼ cups. Exact cup counts for brown, powdered, and coconut sugar per pound, with a full conversion table for baking.", date: "2026-07-09" },
  { name: "How Long to Cook Lamb Chops", url: "/blog/how-long-to-cook-lamb-chops.html", desc: "Exact lamb chop cook times by method and doneness — pan-sear, oven, grill, and air fryer. Internal temperature guide for rare through well-done.", date: "2026-07-10" },
  { name: "How Long to Cook Turkey Breast", url: "/blog/how-long-to-cook-turkey-breast.html", desc: "Turkey breast cook times by weight, bone-in or boneless, oven and air fryer. Plan 20 minutes per pound at 325°F. Internal temperature guide included.", date: "2026-07-10" },
  { name: "How Many Cups in a Quart, Pint, and Gallon?", url: "/blog/how-many-cups-in-a-quart-pint-gallon.html", desc: "1 quart = 4 cups, 1 pint = 2 cups, 1 gallon = 16 cups. Complete US liquid measurement conversion table with an interactive calculator.", date: "2026-07-07" },
  { name: "How to Convert a Recipe to Metric", url: "/blog/how-to-convert-a-recipe-to-metric.html", desc: "Convert any US recipe to metric measurements step by step. Cups to grams, Fahrenheit to Celsius, and why weight beats volume for accurate metric conversion.", date: "2026-07-07" },
  { name: "How Long to Cook Chicken Thighs", url: "/blog/how-long-to-cook-chicken-thighs.html", desc: "Exact cook times for chicken thighs by method — oven, pan, air fryer, and grill. Bone-in and boneless, plus the internal temperature that tells you they're done.", date: "2026-07-07" },
  { name: "How to Calculate Cooking Time for Meat", url: "/blog/how-to-calculate-cooking-time.html", desc: "The formula for calculating cooking time by weight, cut, and method — plus why time alone isn't enough and what to check instead.", date: "2026-07-07" },
  { name: "Is Your Oven Running Hot or Cold? How to Test It", url: "/blog/is-your-oven-running-hot-or-cold.html", desc: "Most home ovens are 25-50°F off their dial setting. How to test with a thermometer or a simple sugar test, and what to do once you know the offset.", date: "2026-07-18" },
  { name: "How Long Can Food Sit Out? The 2-Hour Rule Explained", url: "/blog/how-long-can-food-sit-out.html", desc: "The USDA 2-hour rule, the 1-hour hot-weather exception, and what actually happens in the food safety danger zone.", date: "2026-07-18" },
  { name: "Fresh vs Dried Herbs: When to Use Each and How to Swap Them", url: "/blog/fresh-vs-dried-herbs.html", desc: "When fresh herbs work better than dried, when dried actually wins, and exactly how to substitute one for the other without wrecking the flavor balance.", date: "2026-07-20" },
  { name: "Unit Price Word Problems: How to Find the Better Grocery Deal", url: "/blog/unit-price-word-problems.html", desc: "Step-by-step unit price word problems for groceries — rice, oil, coffee, eggs, and more. Learn to compare price per ounce, pound, and liter.", date: "2026-07-24" },
  { name: "Recipe Scaling Word Problems: Doubling, Halving & Fractions", url: "/blog/recipe-scaling-word-problems.html", desc: "Step-by-step recipe scaling word problems — doubling, halving, tripling, gram-based scaling, and scaling with fractions and mixed numbers.", date: "2026-08-10" },
  { name: "Lamb Chops vs Pork Chops: Cooking Time & Temperature Differences", url: "/blog/lamb-chops-vs-pork-chops.html", desc: "Lamb chops and pork chops cook to different target temperatures and different speeds. Side-by-side times for pan-searing, grilling, and air frying.", date: "2026-07-24" },
  { name: "High Altitude Baking Adjustments by Elevation", url: "/blog/high-altitude-baking-adjustments.html", desc: "Above 3,000 ft cakes rise fast then collapse. What to change to leavening, liquid, sugar, flour and oven temperature at 3,000, 5,000 and 7,000+ feet.", date: "2026-08-14" },
  { name: "How Long to Reheat Leftovers", url: "/blog/how-long-to-reheat-leftovers.html", desc: "Reheating times for 15 foods across oven, air fryer, microwave and stovetop side by side, with the method that gives the best result marked for each.", date: "2026-08-31" },
  { name: "How to Time a Meal So Everything Finishes Together", url: "/blog/how-to-time-a-meal.html", desc: "Serving at 6:30? Subtract rest, then cook, then prep for each dish. The backwards method, the roast's resting window, and where plans break.", date: "2026-09-14" },
  { name: "Baking Two Things at Different Temperatures", url: "/blog/baking-two-things-at-different-temperatures.html", desc: "400°F and 450°F? Set 425°F and adjust both times. The compromise rule, the time formula, and the 50°F gap where sharing stops working.", date: "2026-09-07" },
  { name: "Oven Rack Positions Explained", url: "/blog/oven-rack-positions-explained.html", desc: "Some sources say the top rack is hottest, others the bottom. Both are right — ovens give two kinds of heat. What goes where, and why.", date: "2026-09-07" },
  { name: "How Long Do Freezer Meals Last?", url: "/blog/how-long-do-freezer-meals-last.html", desc: "Frozen at 0°F, food is safe indefinitely — the clock is on quality. Best-quality windows by food, freezer burn, what freezes badly, and refreezing rules.", date: "2026-10-05" },
  { name: "What Size Pot Do I Need?", url: "/blog/what-size-pot-do-i-need.html", desc: "A pot's stated size is measured to the rim — you can only use about two-thirds. Sizes by dish and servings, why pasta breaks the rule, and how far a recipe can scale.", date: "2026-09-28" },
  { name: "Deep Frying Temperatures and Times by Food", url: "/blog/deep-frying-temperature-chart.html", desc: "Oil temperatures and times for 16 fried foods, the three temperature bands and what each is for, and why some foods are fried twice.", date: "2026-09-21" },
  { name: "How Much Oil Do You Need for Deep Frying?", url: "/blog/how-much-oil-for-deep-frying.html", desc: "2-3 inches deep, pot no more than half full. Pot sizes, oil amounts, which oils work, how long oil lasts, and how to dispose of it.", date: "2026-09-21" },
  { name: "How Long to Roast Vegetables", url: "/blog/how-long-to-roast-vegetables.html", desc: "Roasting times for 20 vegetables at 425°F with the cut size each assumes, the four density groups, and adjustments for 400°F, 450°F and convection.", date: "2026-08-24" },
  { name: "Roasting Vegetables Together: When to Add Each One", url: "/blog/roasting-vegetables-together.html", desc: "Potatoes need 35 minutes, asparagus 12 — so add the asparagus at minute 23. The subtraction that makes mixed sheet-pan vegetables finish together.", date: "2026-08-24" },
  { name: "Slow Cooker vs Pressure Cooker: Which to Use for What", url: "/blog/slow-cooker-vs-pressure-cooker.html", desc: "Both break down tough cuts with moist heat, but one takes 8 hours and the other 25 minutes. Which dishes suit each, what converts cleanly, and what doesn't.", date: "2026-08-14" },
  { name: "Air Fryer vs Oven: When Each One Wins", url: "/blog/air-fryer-vs-oven.html", desc: "An air fryer is a small convection oven with a strong fan. What that changes: batch size, crisping, preheat, and when the oven is still the better call.", date: "2026-08-14" },
  { name: "Salmon vs Shrimp: Cooking Time Differences", url: "/blog/salmon-vs-shrimp.html", desc: "Salmon and shrimp cook to the same safe temperature but at very different speeds. Side-by-side cook times by method, plus cooking from frozen.", date: "2026-08-10" },
  { name: "Bacon vs Sausage: Cooking Time & Temperature Differences", url: "/blog/bacon-vs-sausage.html", desc: "Bacon and sausage cook by completely different logic — one is thin and cured, the other is thick and raw. Side-by-side cook times, target temperatures, frozen cooking, and what 'uncured' labeling actually means.", date: "2026-08-10" },
  { name: "Turkey Breast vs Chicken Breast: Cooking Time & Temperature Differences", url: "/blog/turkey-breast-vs-chicken-breast.html", desc: "Turkey breast and chicken breast both cook to 165°F, but the similarity ends there. Why one needs a hot, fast oven and the other needs a slow, gentle one.", date: "2026-07-24" },
  { name: "Turkey Breast vs Whole Chicken: Which Cooks Faster?", url: "/blog/turkey-breast-vs-whole-chicken.html", desc: "Side-by-side cook times, servings, and cost for turkey breast vs whole chicken — plus the oven temperature habit that decides which finishes first.", date: "2026-07-27" },
  { name: "Direct vs Indirect Heat: When to Use Each", url: "/blog/direct-vs-indirect-heat-grilling.html", desc: "Direct heat sears, indirect heat cooks through. Which foods need which zone, how to set up both, flare-up handling, and what happens if you use the wrong one.", date: "2026-08-10" },
  { name: "Charcoal vs Gas Grill: Temperature Differences", url: "/blog/charcoal-vs-gas-grill-temperature.html", desc: "Charcoal and gas reach similar temperatures but behave very differently — how fast each heats up, how precisely you can control it, lump vs briquette peak temps, and what BTU ratings actually mean.", date: "2026-08-10" },
  { name: "How to Check Grill Temperature Without a Thermometer", url: "/blog/how-to-check-grill-temperature-without-a-thermometer.html", desc: "The hand test estimates grate temperature in seconds — how to do it, the full seconds-to-degrees chart, and how wind or cold weather throws it off.", date: "2026-08-10" },
  { name: "Vintage Recipe Measurements Decoded", url: "/blog/vintage-recipe-measurements.html", desc: "What is a gill, a teacup, a peck, or 'butter the size of an egg' in modern measurements? Decode every common vintage recipe term.", date: "2026-08-10" },
  { name: "Vintage & British Ingredient Names Decoded", url: "/blog/vintage-ingredient-names.html", desc: "What is caster sugar, self-raising flour, courgette, or saleratus in modern American terms? Decode old and British ingredient names.", date: "2026-08-10" },
  { name: "How Long to Cook Brisket", url: "/blog/how-long-to-cook-brisket.html", desc: "Exact brisket cook times by weight and oven temperature, why it needs a much higher internal temp than other beef, and how to tell when it's done.", date: "2026-07-27" },
  { name: "Measurement Conversion Word Problems", url: "/blog/measurement-conversion-word-problems.html", desc: "Step-by-step measurement conversion word problems for cooking — cups to tablespoons, grams to cups, milliliters to cups, Celsius to Fahrenheit, and more.", date: "2026-08-10" },
  { name: "How Long to Cook Ribs", url: "/blog/how-long-to-cook-ribs.html", desc: "Cook times for baby back, spare, St. Louis, and country-style ribs by oven temperature, plus why ribs need 190-203°F internal.", date: "2026-07-27" },
  { name: "How Long to Cook Chicken Wings", url: "/blog/how-long-to-cook-chicken-wings.html", desc: "Wing cook times at 350, 400, 425, and 450°F, why wings are better above 165°F, and the baking powder trick for crisp skin.", date: "2026-07-27" },
  { name: "How Long to Cook Chicken Drumsticks", url: "/blog/how-long-to-cook-chicken-drumsticks.html", desc: "Drumstick cook times at 375, 400, 425, and 450°F, why dark meat is better past 165°F, and how drumsticks compare to thighs and wings.", date: "2026-07-27" },
  { name: "How Long to Cook Meatballs", url: "/blog/how-long-to-cook-meatballs.html", desc: "Meatball cook times by size and oven temperature, why some recipes say 160°F and others 165°F, and what causes dry meatballs.", date: "2026-07-27" },
  { name: "How Long to Cook Pork Tenderloin", url: "/blog/how-long-to-cook-pork-tenderloin.html", desc: "Pork tenderloin cook times by weight, oven temperature, and searing method, plus the tenderloin vs loin mix-up that causes most timing problems.", date: "2026-07-27" },
  { name: "How Long to Bake White Fish", url: "/blog/how-long-to-bake-white-fish.html", desc: "Bake times for cod, tilapia, haddock, halibut, and other white fish by thickness, plus the 10-minute-per-inch rule explained.", date: "2026-07-27" },
  { name: "How Long to Cook Pork Shoulder", url: "/blog/how-long-to-cook-pork-shoulder.html", desc: "Pork shoulder cook times by weight and oven temperature, why estimates range so widely, and slicing vs pulling temperature.", date: "2026-07-27" },
  { name: "How Long to Cook Gammon & Ham", url: "/blog/how-long-to-cook-ham.html", desc: "Gammon and ham cook times by weight, boiling vs roasting vs slow cooker, and why safe internal temperature differs between raw gammon, fresh ham, and fully cooked ham.", date: "2026-08-03" },
  { name: "How Long to Cook Tempeh and Seitan", url: "/blog/how-long-to-cook-tempeh-seitan.html", desc: "Tempeh and seitan cook times for pan-searing, baking, air frying, and steaming, plus freezing/reheating and matching the method to the dish — no recipe, just the times and temperatures you need.", date: "2026-08-10" },
  { name: "Recipe Says 2 Pounds Trimmed — How Much Do I Buy?", url: "/blog/how-much-to-buy-for-a-recipe.html", desc: "Recipes list prepped weights but shops sell whole vegetables. Divide by the yield percentage, then round to units you can actually buy.", date: "2026-09-28" },
  { name: "Culinary Math Formulas You Actually Need", url: "/blog/culinary-math-formulas.html", desc: "Recipe conversion factor, yield percentage, edible portion cost, portion cost and food cost percentage — each with a worked example and the common mistake.", date: "2026-09-28" },
  { name: "Cost Per Serving Word Problems (With Answers)", url: "/blog/cost-per-serving-word-problems.html", desc: "Worked answers for price-per-pound and ounces-per-serving problems, plus yield-adjusted cost, recipe costing and food cost percentage.", date: "2026-10-05" },
  { name: "Recipe Conversion Factor (RCF) Word Problems", url: "/blog/recipe-conversion-factor-word-problems.html", desc: "Worked RCF problems: new yield ÷ old yield, portion size changes, turning decimals into measurable amounts, and what an RCF never scales.", date: "2026-10-12" },
  { name: "How Many People Does a Half Pan Feed?", url: "/blog/how-many-servings-in-a-half-pan.html", desc: "A deep half pan feeds about 25 as a side and 17 as a main. Servings by food, pan depth and number of dishes, plus half pans needed for 20 to 100 guests.", date: "2026-10-13" },
  { name: "Portion Scoop Sizes: What #8, #12 and #16 Mean", url: "/blog/portion-scoop-sizes.html", desc: "Disher numbers decoded with the full USDA chart from #6 to #100, which scoop to use for what, and how many servings a batch gives.", date: "2026-10-13" },
  { name: "Baker's Percentage Word Problems", url: "/blog/bakers-percentage-word-problems.html", desc: "Worked baker's math problems: percentages from grams, grams from percentages, flour from a dough weight, two flours, a poolish and milk hydration.", date: "2026-10-19" },
  { name: "Food Cost Percentage Word Problems", url: "/blog/food-cost-percentage-word-problems.html", desc: "Plate cost ÷ menu price, pricing from a target, cost of food sold from inventory, staff meals and transfers — worked answers for each.", date: "2026-10-19" },
  { name: "Duck Eggs Instead of Chicken Eggs: How Many to Use", url: "/blog/duck-eggs-in-baking.html", desc: "A 1–12 chart for swapping duck, quail and goose eggs by USDA weight, when the 2-for-3 rule is close enough, and how duck eggs bake.", date: "2026-10-19" },
  { name: "How Long to Cook a Turkey", url: "/blog/how-long-to-cook-a-turkey.html", desc: "Whole turkey roasting times by weight at 325°F, stuffed and unstuffed, plus kilogram times, convection, spatchcocked, thawing and resting.", date: "2026-10-26" },
  { name: "Restaurant Math Word Problems", url: "/blog/restaurant-math-word-problems.html", desc: "Adding the bill, sales tax, tips, splitting evenly or by what each person ordered, coupons, combo deals and catering per person — worked answers.", date: "2026-11-02" },
  { name: "Yield Percentage Word Problems", url: "/blog/yield-percentage-word-problems.html", desc: "Worked AP, EP and edible portion cost problems with a printable worksheet.", date: "2026-11-06" },
  { name: "Kitchen Ratio Word Problems", url: "/blog/kitchen-ratio-word-problems.html", desc: "Recipe ratio problems — vinaigrette, mirepoix, pie dough — with a printable worksheet.", date: "2026-11-06" },
  { name: "Labor Cost Percentage Word Problems", url: "/blog/labor-cost-percentage-word-problems.html", desc: "Restaurant labor cost %, overtime and prime cost problems with a printable worksheet.", date: "2026-11-06" },
  { name: "Egg Whites and Yolks by Size", url: "/blog/egg-whites-and-yolks-by-size.html", desc: "Grams, ml and tablespoons of white and yolk for every egg size, how many to swap, and storing leftovers.", date: "2026-11-09" },
  { name: "Menu Pricing Word Problems", url: "/blog/menu-pricing-word-problems.html", desc: "Food cost %, markup factor, contribution margin and prime cost pricing, with a printable worksheet.", date: "2026-11-09" },
  { name: "Banana Bread to Muffins (and Back)", url: "/blog/quick-bread-to-muffins.html", desc: "How many muffins a loaf recipe makes, what temperature and how long — standard, mini, jumbo and mini loaves.", date: "2026-11-10" },
  { name: "How to Turn Cookie Dough Into Bars", url: "/blog/cookie-dough-into-bars.html", desc: "Pick the pan from the dough volume, bake at 350°F for about 2½ times the cookie time, and cut clean bars.", date: "2026-11-10" },
  { name: "Old UK Egg Sizes 1–7", url: "/blog/old-uk-egg-sizes.html", desc: "What a size 3 (or size 1, 2, 4) egg from an old British recipe weighs, and which UK or US egg to buy today.", date: "2026-11-16" },
  { name: "Egg Sizes by Country", url: "/blog/egg-sizes-by-country.html", desc: "What a large egg weighs in the US, UK, Canada, Australia and Japan, and which eggs to buy for a foreign recipe.", date: "2026-11-23" },
  { name: "How Long to Cook Prime Rib", url: "/blog/how-long-to-cook-prime-rib.html", desc: "Prime rib minutes per pound at 225°F, 325°F and 350°F, pull temperatures by doneness, how much per person and a holiday timing calculator.", date: "2026-11-30" },
  { name: "How Long to Cook Pork Loin Roast", url: "/blog/how-long-to-cook-pork-loin.html", desc: "About 20 minutes per pound at 350°F to 145°F. Times for 2–5 lb loins, loin vs tenderloin vs crown roast, portions and a calculator.", date: "2026-11-30" },
  { name: "How Long to Cook a Whole Chicken", url: "/blog/how-long-to-cook-a-whole-chicken.html", desc: "USDA roasting times by weight at 350°F, 425°F hot-oven roasting, Cornish hen and capon times, where to check 165°F, and a calculator.", date: "2026-11-30" },
  { name: "How Long to Heat a Spiral Ham", url: "/blog/how-long-to-heat-a-spiral-ham.html", desc: "About 10 minutes per pound at 325°F, covered, to 140°F. USDA times for every kind of ham, glazing, servings and a calculator.", date: "2026-12-07" },
  { name: "How Long to Cook a Turkey Crown", url: "/blog/how-long-to-cook-a-turkey-crown.html", desc: "20 min per kg plus 70 or 90 minutes at 190°C (170°C fan, gas 5). Times for 1.5–5 kg, resting, servings and a Christmas calculator.", date: "2026-12-07" },
  { name: "How Long to Cook Leg of Lamb", url: "/blog/how-long-to-cook-leg-of-lamb.html", desc: "20–25 min per lb at 325°F to 145°F for a 5–7 lb bone-in leg. Times by weight and per kg, boneless vs bone-in, and a calculator.", date: "2026-12-07" },
  { name: "How Long to Cook Beef Tenderloin", url: "/blog/how-long-to-cook-beef-tenderloin.html", desc: "A whole 4–6 lb tenderloin roasts in 45–60 minutes total at 425°F; 2–3 lb in 35–45. Pull temps, servings per pound and a calculator.", date: "2026-12-14" },
  { name: "How Long to Roast Potatoes", url: "/blog/how-long-to-roast-potatoes.html", desc: "Parboil 5–15 minutes, roast 40–60 minutes at 200–220°C. Potatoes per person, tins needed, make-ahead and a Christmas planner.", date: "2026-12-14" },
  { name: "How Long to Cook a Duck or Goose", url: "/blog/how-long-to-cook-a-duck-or-goose.html", desc: "Duck 30–35 min per lb at 350°F; young goose 8–12 lb 2½–3 hours at 325°F; done at 165°F. Servings per person and a calculator.", date: "2026-12-14" },
];

// ── 가이드 목록 (Tools/Blog와 별개 — 여러 툴/블로그를 묶는 종합 허브 페이지) ──
const GUIDES = [
  { name: "The Complete Meal Prep & Grocery Budget Guide", url: "/guides/complete-meal-prep-budget-guide.html", desc: "Every cost-per-serving benchmark, weekly budget formula, and grocery-saving tactic on the site, pulled into one reference — with links to the calculators and deep-dive guides behind each number.", date: "2026-07-18" },
  { name: "The Complete Meat Cooking & Temperature Guide", url: "/guides/complete-meat-cooking-temperature-guide.html", desc: "Every safe internal temperature, cook time chart, and doneness troubleshooting tip on the site, organized by protein — with links to the exact calculator or guide behind each number.", date: "2026-07-18" },
  { name: "The Complete Baking Measurement & Conversion Guide", url: "/guides/complete-baking-conversion-guide.html", desc: "Every cups-to-grams table, tablespoon-to-teaspoon chart, oven temperature, egg size, and butter conversion on the site, organized in one reference.", date: "2026-07-18" },
  { name: "The Complete Recipe Scaling & Serving Guide", url: "/guides/complete-recipe-scaling-guide.html", desc: "Everything about scaling a recipe up or down, halving, converting to metric, and figuring out real serving sizes, plus a full worked example, organized in one reference.", date: "2026-08-10" },
  { name: "The Complete Protein Comparison & Swap Guide", url: "/guides/complete-protein-comparison-guide.html", desc: "Every protein-vs-protein comparison on the site in one place, plus the one rule that decides whether you can swap two proteins 1:1 or need to start over.", date: "2026-07-27" },
  { name: "The Complete Grilling Guide", url: "/guides/complete-grilling-guide.html", desc: "Every grill zone, temperature, hand-test count, and time on the site in one reference — direct vs indirect heat, charcoal vs gas, a fuel-choice guide, and checking temperature without a thermometer.", date: "2026-08-10" },
  { name: "The Complete Leftover Reheating Guide", url: "/guides/complete-leftover-reheating-guide.html", desc: "Why reheating is not re-cooking, the 165°F vs oven-setting confusion, which method suits which food, and the safety rules reheating cannot undo.", date: "2026-08-31" },
  { name: "The Complete Deep Frying Guide", url: "/guides/complete-deep-frying-guide.html", desc: "Temperature, batch size, oil volume and safety in one reference — why greasy fried food is a temperature problem, and the 1:6 ratio that fixes it.", date: "2026-09-21" },
  { name: "The Complete Meal Timing Guide", url: "/guides/complete-meal-timing-guide.html", desc: "Getting four dishes hot at once: the backwards schedule, the resting window, oven conflicts, what holds and what doesn't, and where every plan breaks.", date: "2026-09-14" },
  { name: "The Complete Oven Sharing Guide", url: "/guides/complete-oven-sharing-guide.html", desc: "One oven, a whole meal. Compromise temperatures, adjusted times, rack positions, what can't share, and how to schedule backwards from serving time.", date: "2026-09-07" },
  { name: "The Complete Vegetable Roasting Guide", url: "/guides/complete-vegetable-roasting-guide.html", desc: "Times for 20 vegetables, the four density groups, staggering for one pan, cut size, temperature, and the crowding rule — every roasting variable in one reference.", date: "2026-08-24" },
  { name: "The Complete Egg Conversion Guide", url: "/guides/complete-egg-conversion-guide.html", desc: "Every egg conversion in one place: sizes, weights, cups, whites and yolks, UK vs US, and what to do when the recipe wants a size you don't have.", date: "2026-08-17" },
  { name: "The Complete Appliance Cooking Guide", url: "/guides/complete-appliance-cooking-guide.html", desc: "Slow cooker, pressure cooker, air fryer, and oven in one reference — what each does to food, how times convert between them, and which to reach for tonight.", date: "2026-08-14" },
  { name: "The Complete Vintage Recipe Guide", url: "/guides/complete-vintage-recipe-guide.html", desc: "Decode any old family recipe or vintage cookbook — can sizes, measurement terms, old oven temperatures, and British/vintage ingredient names, all in one reference, with a full worked example.", date: "2026-08-10" },
  { name: "The Complete Culinary Math Guide", url: "/guides/complete-culinary-math-guide.html", desc: "Scaling, yield percentage, cooking shrinkage and costing in one reference — the four questions culinary math answers, the order they have to be answered in, and every calculator for each.", date: "2026-09-28" },
  { name: "The Complete Cooking for a Crowd Guide", url: "/guides/complete-cooking-for-a-crowd-guide.html", desc: "Portions, recipe scaling, pots, pans, scoops and buffet safety in one reference — the order to plan a party meal in, with the calculator for each step.", date: "2026-10-13" },
];


/* ── 공용 마크업 빌더 ────────────────────────────────────────
   헤더/모바일메뉴/푸터는 이제 빌드 스크립트(tools/build-static.js)가
   각 HTML 파일에 정적으로 구워 넣는다. 아래 함수들이 그 단일 소스이며,
   브라우저에서는 정적 마크업이 없는 경우에만 폴백으로 주입된다.
   → 정적 마크업을 바꾸려면 이 함수를 고치고 빌드 스크립트를 다시 돌릴 것.
   ──────────────────────────────────────────────────────────── */
function ccBuildHeader() {
  return `
  <header class="site-header">
    <div class="header-inner">
      <a href="/" class="logo">🍳 CookingCalcs</a>
      <nav class="main-nav" id="mainNav">
        <ul class="nav-list">
          <li><a href="/" class="nav-link">Home</a></li>
          <li><a href="/tools/" class="nav-link">Tools</a></li>
          <li><a href="/blog/" class="nav-link">Blog</a></li>
          <li><a href="/guides/" class="nav-link">Guides</a></li>
          <li><a href="/about.html" class="nav-link">About</a></li>
        </ul>
      </nav>
      <button class="hamburger" id="hamburger" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>`;
}

function ccBuildMobileNav() {
  // 2026-10-21: 전체 목록(140여 개) 대신 섹션별 고정 대표 페이지만 — 모든 페이지에 같은 텍스트 900단어가 붙던 문제 해결.
  const li = (arr) => arr.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join('');
  const tools = [
    ['Cups to Grams', '/tools/cups-to-grams.html'],
    ['Oven Temperature Converter', '/tools/oven-temp-converter.html'],
    ['Recipe Multiplier', '/tools/recipe-multiplier.html'],
    ['Meat Temperature Guide', '/tools/meat-temperature-guide.html'],
    ['Egg Size Converter', '/tools/egg-converter.html'],
    ['Butter Converter', '/tools/butter-converter.html'],
    ['Catering Pan Calculator', '/tools/catering-pan-calculator.html'],
    ["Baker's Percentage Calculator", '/blog/bakers-percentage-calculator.html']
  ];
  const blogs = [
    ['How to Substitute Egg Sizes', '/blog/how-to-substitute-egg-sizes.html'],
    ['How Long Can Food Sit Out?', '/blog/how-long-can-food-sit-out.html'],
    ['Average Cost of a Home-Cooked Meal', '/blog/average-cost-of-a-home-cooked-meal.html'],
    ['How Long to Cook Steak', '/blog/how-long-to-cook-steak.html'],
    ['Culinary Math Formulas', '/blog/culinary-math-formulas.html']
  ];
  const guides = [
    ['Baking Measurement & Conversion', '/guides/complete-baking-conversion-guide.html'],
    ['Meat Cooking & Temperature', '/guides/complete-meat-cooking-temperature-guide.html'],
    ['Recipe Scaling & Serving', '/guides/complete-recipe-scaling-guide.html'],
    ['Culinary Math', '/guides/complete-culinary-math-guide.html'],
    ['Cooking for a Crowd', '/guides/complete-cooking-for-a-crowd-guide.html']
  ];
  return `
  <nav class="mobile-nav" id="mobileNav">
    <ul class="nav-list">
      <li><a href="/" class="nav-link">Home</a></li>
      <li class="nav-has-dropdown">
        <button class="nav-link nav-btn" aria-expanded="false">Tools ▾</button>
        <ul class="nav-dropdown">
          <li><a href="/tools/" class="nav-dropdown-all">All ${TOOLS.length} Tools →</a></li>
          ${li(tools)}
        </ul>
      </li>
      <li class="nav-has-dropdown">
        <button class="nav-link nav-btn" aria-expanded="false">Blog ▾</button>
        <ul class="nav-dropdown">
          <li><a href="/blog/" class="nav-dropdown-all">All ${BLOGS.length} Posts →</a></li>
          ${li(blogs)}
        </ul>
      </li>
      <li class="nav-has-dropdown">
        <button class="nav-link nav-btn" aria-expanded="false">Guides ▾</button>
        <ul class="nav-dropdown">
          <li><a href="/guides/" class="nav-dropdown-all">All ${GUIDES.length} Guides →</a></li>
          ${li(guides)}
        </ul>
      </li>
      <li><a href="/about.html" class="nav-link">About</a></li>
    </ul>
  </nav>
  <div class="nav-overlay" id="navOverlay"></div>`;
}

function ccBuildFooter() {
  // 2026-10-14 개편: 전체 목록 나열 대신 고정 인기 툴 5개 + 탐색 링크만 (사이트 전역 링크가 매주 바뀌지 않게)
  const popular = [
    ['Cups to Grams', '/tools/cups-to-grams.html'],
    ['Oven Temperature Converter', '/tools/oven-temp-converter.html'],
    ['Meat Temperature Guide', '/tools/meat-temperature-guide.html'],
    ['Recipe Multiplier', '/tools/recipe-multiplier.html'],
    ['Catering Pan Calculator', '/tools/catering-pan-calculator.html']
  ];
  return `
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <a href="/" class="logo">🍳 CookingCalcs</a>
        <p>Calculators, charts and step-by-step guides for everyday cooking. Every formula is shown, with figures from USDA and published sources.</p>
        <a class="footer-mail" href="mailto:contact@cookingcalcs.com">contact@cookingcalcs.com</a>
      </div>
      <nav class="footer-nav" aria-label="Footer">
        <div class="footer-col">
          <h4>Popular</h4>
          <ul>
            ${popular.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join('')}
          </ul>
        </div>
        <div class="footer-col">
          <h4>Explore</h4>
          <ul>
            <li><a href="/tools/">All ${TOOLS.length} Tools</a></li>
            <li><a href="/blog/">Blog</a></li>
            <li><a href="/guides/">Guides</a></li>
            <li><a href="/about.html">About</a></li>
            <li><a href="/contact.html">Contact</a></li>
          </ul>
        </div>
      </nav>
    </div>
    <div class="footer-bottom">
      <div class="footer-bottom-inner">
        <p>© ${new Date().getFullYear()} CookingCalcs · For informational purposes only.</p>
        <p class="footer-legal"><a href="/privacy-policy.html">Privacy Policy</a><a href="/terms.html">Terms of Use</a><a href="/contact.html">Contact</a></p>
      </div>
    </div>
  </footer>`;
}

// Node(빌드 스크립트)에서 정적 마크업 생성용으로 사용
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TOOLS, BLOGS, GUIDES, ccBuildHeader, ccBuildMobileNav, ccBuildFooter };
}

// ── 메뉴 렌더링 ─────────────────────────────────────────────
if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', function () {

  // 정적 마크업이 이미 있으면 주입하지 않는다(중복 방지).
  // 빌드 스크립트를 안 돌린 페이지에서만 폴백으로 주입된다.
  if (!document.querySelector('.site-header')) {
    document.body.insertAdjacentHTML('afterbegin', ccBuildHeader());
    document.querySelector('.site-header').insertAdjacentHTML('afterend', ccBuildMobileNav());
  }
  if (!document.querySelector('.site-footer')) {
    document.body.insertAdjacentHTML('beforeend', ccBuildFooter());
  }

  // 현재 페이지 경로
  const currentPath = window.location.pathname;

  // 블로그 카드 자동 렌더링 (id="blog-grid" 또는 id="blog-list" 있는 페이지)
  const blogGrid = document.getElementById('blog-grid') || document.getElementById('blog-list');
  if (blogGrid && BLOGS.length > 0) {
    const sorted = [...BLOGS].sort((a, b) => (b.date || '') > (a.date || '') ? 1 : -1);
    const isMainPage = blogGrid.id === 'blog-grid' && (currentPath === '/' || currentPath === '/index.html');
    const list = isMainPage ? sorted.slice(0, 6) : sorted;
    blogGrid.innerHTML = list.map(b => {
      const dateStr = b.date ? new Date(b.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '';
      return `
      <a href="${b.url}" class="blog-card">
        <div class="blog-card-body">
          <h3>${b.name}</h3>
          ${b.desc ? `<p class="blog-card-desc">${b.desc}</p>` : ''}
        </div>
        ${dateStr ? `<div class="blog-card-footer"><time>${dateStr}</time></div>` : ''}
      </a>
    `;
    }).join('');
  }

  // 가이드 카드 자동 렌더링 (id="guides-grid" 있는 페이지) — blog-card 스타일 재사용
  const guidesGrid = document.getElementById('guides-grid');
  if (guidesGrid && GUIDES.length > 0) {
    const sorted = [...GUIDES].sort((a, b) => (b.date || '') > (a.date || '') ? 1 : -1);
    guidesGrid.innerHTML = sorted.map(g => {
      const dateStr = g.date ? new Date(g.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '';
      return `
      <a href="${g.url}" class="blog-card">
        <div class="blog-card-body">
          <h3>${g.name}</h3>
          ${g.desc ? `<p class="blog-card-desc">${g.desc}</p>` : ''}
        </div>
        ${dateStr ? `<div class="blog-card-footer"><time>${dateStr}</time></div>` : ''}
      </a>
    `;
    }).join('');
  }

  // 1차 메뉴 a 태그
  document.querySelectorAll('a.nav-link').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPath || (href === '/' && (currentPath === '/' || currentPath === '/index.html'))) {
      a.classList.add('active');
    }
  });

  // Tools 버튼 (nav-btn) — 하위 드롭다운에 현재 페이지 있으면 active
  document.querySelectorAll('.nav-has-dropdown').forEach(li => {
    const hasActiveChild = Array.from(li.querySelectorAll('.nav-dropdown a')).some(
      a => a.getAttribute('href') === currentPath
    );
    if (hasActiveChild) {
      const btn = li.querySelector('.nav-btn');
      if (btn) btn.classList.add('active');
      const parentLink = li.querySelector('a.nav-link');
      if (parentLink) parentLink.classList.add('active');
    }
  });

  // 2차 메뉴 (드롭다운 안 링크) active
  document.querySelectorAll('.nav-dropdown a').forEach(a => {
    if (a.getAttribute('href') === currentPath) {
      a.classList.add('active');
    }
  });

  // 드롭다운 토글 (Tools: nav-btn, Blog: nav-arrow)
  document.querySelectorAll('.nav-has-dropdown').forEach(li => {
    const trigger = li.querySelector('.nav-btn') || li.querySelector('.nav-arrow');
    if (!trigger) return;
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = li.classList.contains('open');
      document.querySelectorAll('.nav-has-dropdown').forEach(el => el.classList.remove('open'));
      if (!isOpen) {
        li.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      } else {
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });
  // 외부 클릭 시 닫기
  document.addEventListener('click', function () {
    document.querySelectorAll('.nav-has-dropdown').forEach(el => el.classList.remove('open'));
  });

  // 햄버거
  const hamburger = document.getElementById('hamburger');
  const mobileNavEl = document.getElementById('mobileNav');
  const overlay = document.getElementById('navOverlay');

  function openNav() {
    mobileNavEl.classList.add('nav-open');
    hamburger.classList.add('active');
    overlay.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    mobileNavEl.classList.remove('nav-open');
    hamburger.classList.remove('active');
    overlay.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function () {
    mobileNavEl.classList.contains('nav-open') ? closeNav() : openNav();
  });

  overlay.addEventListener('click', closeNav);

  // ── RESPONSIVE TABLES: wrap every table in a scrollable container
  // with a left-pinned "scroll to see more" hint on narrow screens ──
  (function () {
    var tables = document.querySelectorAll('main table');
    var narrowMQ = window.matchMedia('(max-width: 640px)');
    tables.forEach(function (table) {
      if (table.closest('.table-scroll-wrap')) return; // already wrapped

      var wrap = document.createElement('div');
      wrap.className = 'table-scroll-wrap';

      var hint = document.createElement('div');
      hint.className = 'table-scroll-hint';
      hint.textContent = '⇄ Scroll to see more';

      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(hint);
      wrap.appendChild(table);

      // Give the table room to breathe instead of letting it cram every
      // column into whatever narrow width the container happens to be.
      // width:100% lets it stretch to fill wide containers; min-width in
      // px (scaled by column count) guarantees comfortable per-column
      // space, so on narrow screens it genuinely overflows and scrolls
      // rather than squeezing padding down to fit.
      // Only on narrow screens: on a wide screen the table fits, so cells may
      // wrap normally and no horizontal scroll appears.
      var colCount = table.querySelectorAll('thead th').length || table.rows[0].cells.length;
      table.style.width = '100%';
      var autoCells = [];
      table.querySelectorAll('th, td').forEach(function (cell) {
        if (!cell.style.whiteSpace) autoCells.push(cell);
      });
      function applyNarrow() {
        var narrow = narrowMQ.matches;
        table.style.minWidth = narrow ? Math.max(colCount * 90, 360) + 'px' : '';
        autoCells.forEach(function (cell) { cell.style.whiteSpace = narrow ? 'nowrap' : ''; });
      }
      applyNarrow();
      if (narrowMQ.addEventListener) narrowMQ.addEventListener('change', function () { applyNarrow(); updateHint(); });
      else if (narrowMQ.addListener) narrowMQ.addListener(function () { applyNarrow(); updateHint(); });

      // Default value columns (everything after the first) to center
      // alignment when no alignment was already set inline — bare <td>s
      // otherwise default to left, which reads poorly for numbers/units
      // packed tightly next to each other.
      table.querySelectorAll('tr').forEach(function (row) {
        Array.prototype.forEach.call(row.children, function (cell, i) {
          if (i > 0 && !cell.style.textAlign) cell.style.textAlign = 'center';
        });
      });

      function updateHint() {
        var overflowing = table.scrollWidth > wrap.clientWidth + 1;
        hint.style.display = overflowing ? 'inline-block' : 'none';
      }
      updateHint();
      window.addEventListener('resize', updateHint);

      // Re-measure after layout settles and after web fonts finish loading —
      // an early measurement (before fonts swap in) can read a stale, wider
      // scrollWidth and show the hint even when the table actually fits.
      requestAnimationFrame(function () { requestAnimationFrame(updateHint); });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(updateHint);
      }
      setTimeout(updateHint, 400);
    });
  })();
});

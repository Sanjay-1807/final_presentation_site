/* Project content used by the interactive sections. All figures come from the team's deliverables
   (DPAD, Research Report, KPI deck, Enterprise Architecture, Project Charter, RACI, Simulation Report). */
var GK = window.GK = window.GK || {};

GK.links = {
  app: 'https://sanjay-1807.github.io/ghost-kitchen-app/',
  dashboard: 'https://sanjay-1807.github.io/ghost-kitchen-app/dashboard.html',
  code: 'https://github.com/Sanjay-1807/ghost-kitchen-app'
};

/* ---------------------------------------------------------------- stakeholders */
GK.stakeholders = [
  { id: 'owner', name: 'Owner', icon: 'briefcase', pain: 'Needs profit by brand, item and platform to decide on menu, staffing and growth, but today decides by instinct.', gets: 'Profit Tracker and KPI view: profit after commission, food cost and refunds by brand, platform and item.' },
  { id: 'leads', name: 'Shift leads', icon: 'clipboard-list', pain: 'Run the rush with three order sources to watch and a fixed staff schedule, and cannot see when the line is falling behind.', gets: 'Unified Order Hub and Peak-Hour Staffing Alert: one queue, and a red alert above two orders per person.' },
  { id: 'staff', name: 'Kitchen staff', icon: 'chef-hat', pain: 'Pack bags for three brands at one counter, where wrong-brand bags and missing items are most common at peak.', gets: 'Packing Check: every line marked Correct or Wrong before the bag leaves.' },
  { id: 'customers', name: 'Customers', icon: 'user-round', pain: 'Receive late or wrong orders; 66% blame the restaurant rather than the delivery platform (Kelso, 2022).', gets: 'Brand storefronts with live order tracking, and fewer wrong or late orders.' },
  { id: 'platforms', name: 'Delivery platforms', icon: 'bike', pain: 'Charge 15% to 30% commission per order (Ahuja et al., 2021) and rank restaurants partly on ratings, so errors also cut visibility.', gets: 'Higher ratings (4.02 to 4.22 in the simulation) improve ranking inside the apps.' },
  { id: 'investors', name: 'Investors and partners', icon: 'trending-up', pain: 'Want proof of efficient operations before funding a fourth brand or a second kitchen.', gets: 'A monthly KPI record that shows efficiency with evidence instead of claims.' }
];

/* ---------------------------------------------------------------- research */
GK.insights = [
  { kind: 'Trend', icon: 'alert-triangle', big: '9 of 10', text: 'customers had a delivery order go wrong; more than half asked for a refund.', src: 'Restaurant Business (n.d.)' },
  { kind: 'Trend', icon: 'layers', big: '1 view', text: 'Kitchens are moving from one tablet per delivery app to one consolidated order view.', src: 'RestaurantTools.ai (n.d.)' },
  { kind: 'Trend', icon: 'calendar-clock', big: '52%', text: 'of U.S. restaurants use automation for scheduling and forecasting.', src: 'TimeForge (n.d.)' },
  { kind: 'Benchmark', icon: 'target', big: '85–98%', text: 'is the industry range for order accuracy.', src: 'Plainsight (n.d.)' },
  { kind: 'Benchmark', icon: 'percent', big: '28–35%', text: 'of sales is a normal food cost.', src: 'NetSuite (n.d.)' },
  { kind: 'Evidence', icon: 'package-check', big: '−40%', text: 'bagging mistakes and −50% refunds in Acrelec Double-Check pilots; ratings +0.2 to 0.3.', src: 'Acrelec (2022)' },
  { kind: 'Evidence', icon: 'monitor', big: '−20%', text: 'ticket times at Park Burger after putting all orders on one kitchen display.', src: 'Toast (n.d.-b)' },
  { kind: 'Evidence', icon: 'users', big: '+12%', text: 'peak labor efficiency by matching schedules to forecast demand.', src: 'Hogan (2025)' },
  { kind: 'Need', icon: 'piggy-bank', big: '$0', text: 'Cost is the main barrier to new technology for independent restaurants, so we built only with free tools.', src: 'Hospitality Technology (n.d.)' }
];

GK.sources = [
  ['Ordering in: The rapid evolution of food delivery', 'McKinsey & Company, 2021', 'Platforms charge restaurants roughly 15% to 30% commission per order.', 'Justifies tracking profit per brand and per platform.'],
  ['Food delivery mishaps are alarmingly common, study finds', 'Restaurant Business (Circuit survey)', '9 of 10 customers had a delivery order go wrong; over half asked for a refund.', 'Confirms the scale of the wrong-order problem seen in reviews.'],
  ['Study: Inaccurate delivery order can erode diner loyalty', 'Restaurant Dive, 2022', '63% had a wrong delivery order since 2021; 66% blame the restaurant.', 'Order accuracy must be split by brand and platform to find the cause.'],
  ['What is restaurant order accuracy?', 'Plainsight', 'Accuracy benchmarks run 85% to 98%; accuracy = (orders − incorrect) ÷ orders.', 'Gives the formula and benchmark for KPI 1.'],
  ['Forecasting for restaurants', 'Toast', 'Comparing forecast to actual demand through the day lets managers adjust staffing and prep.', 'Model for one staffing view across all order sources.'],
  ['Manage your quote time strategy (SmartQuote)', 'Toast Support', 'Quote time adjusts by channel but excludes third-party delivery apps.', 'Even leading POS tools cannot unify delivery prep data automatically.'],
  ['AI-driven forecasting refines restaurant labor planning', 'TimeForge (National Restaurant Association data)', '52% of U.S. restaurants use automation for scheduling and forecasting.', 'Staffing-to-demand tracking is a mainstream expectation.'],
  ['Best POS and tech stack for ghost kitchens in 2026', 'RestaurantTools.ai', 'Consolidation tools cut manual re-keying errors; commissions matter more than software cost.', 'Describes our kitchen\'s "tablet farm" and realistic fixes.'],
  ['Restaurant order management software', 'Otter', 'Combines DoorDash, Uber Eats, Grubhub and more into one order list.', 'The paid tool category our free prototype simulates.'],
  ['Introducing DoorDash\'s Reporting API', 'DoorDash', 'Built because restaurants said portal-only reporting was not enough.', 'Fragmented delivery data is an industry problem, not only ours.'],
  ['Understanding customer and order data in Uber Eats Manager', 'Uber', 'Reports are separate CSV downloads, 31 days at a time, with no way to combine platforms.', 'Confirms the CSV-versus-dashboard mismatch between our two apps.'],
  ['Resilient and sustainable restaurant supply chain operations considering multi-brand strategies', 'Systems (MDPI), 2025, peer-reviewed', 'Multi-brand kitchens raise profit potential but show larger profit swings.', 'Supports measuring each brand separately.'],
  ['Understanding digital business models: virtual restaurants and ghost kitchens', 'Forbes Business Council, 2022', 'Many kitchens use only about 30% of productive capacity before adding brands.', 'Explains why one kitchen runs three brands.'],
  ['Menu engineering: strategies for creating a profitable menu', 'NetSuite (Oracle)', 'Classifies items by contribution margin and popularity; food cost 28% to 35%.', 'Method for the per-item profit view.'],
  ['7 tips for maintaining PCI compliance for restaurants', 'Restaurant365', 'Every restaurant accepting cards must follow PCI DSS.', 'Sets the security baseline: our app keeps no card data.'],
  ['Looker Studio', 'Google', 'Free BI tool with unlimited reports.', 'Part of the $0 stack we first planned.'],
  ['Study: 75% of independent restaurants plan to adopt new technology in 2023', 'Hospitality Technology / SpotOn', 'Cost is the number-one barrier to adopting new technology.', 'Justifies a $0-cost prototype.']
];

/* ---------------------------------------------------------------- synthetic data rules */
GK.rulesD1 = [
  ['Order volume peaks at lunch and dinner', 'About 68% of orders in 11:00–13:59 or 18:00–20:59', 'Toast (n.d.-a)'],
  ['Delivery orders pay a commission; phone/text orders do not', '15% to 30% per order; 0% for phone/text', 'Ahuja et al. (2021)'],
  ['Accuracy sits in the industry range and drops under strain', 'Baseline near 85% (benchmark 85% to 98%)', 'Plainsight (n.d.)'],
  ['Delivery mistakes are common and often refunded', '9 of 10 had an order go wrong; over half asked for a refund', 'Restaurant Business (n.d.)'],
  ['Customers blame the restaurant for wrong orders', '63% had a wrong order; 66% blame the restaurant', 'Kelso (2022)'],
  ['Quoted prep time is fixed by category; actual runs longer under strain', 'Quoted 3 to 18 min; longer at peak and on app orders', 'Toast Support (n.d.)'],
  ['Staff follow a fixed hourly schedule, not demand', '1 staff overnight, up to 5 at peaks', 'TimeForge (n.d.)'],
  ['Each brand has its own volume and accuracy level', 'No two brands perform the same', 'Lee et al. (2025)'],
  ['Kitchens add brands to use idle capacity', 'Kitchens often use about 30% of capacity', 'Forbes Business Council (2022)'],
  ['Food cost is a share of the order subtotal', '28% to 35% of subtotal', 'NetSuite (n.d.)'],
  ['Rating falls as accuracy and prep-time problems rise', 'Strong negative link to errors and delays', 'Kelso (2022)'],
  ['Friday and Saturday are busier than weekdays', '35% to 40% above the weekday average', 'Toast (n.d.-a)']
];
GK.rulesD2 = [
  ['Packing Check', 'order_accuracy', '40% of wrong orders become correct', 'Acrelec (2022)'],
  ['Packing Check', 'refund_issued', 'Refunds −50%, still only on wrong orders', 'Acrelec (2022)'],
  ['Unified Order Hub', 'prep_time_variance_minutes', 'Delay on late orders × 0.70 to 0.90 (−20% on average)', 'Toast (n.d.-b)'],
  ['Unified Order Hub', 'orders_in_queue', 'Queue × 0.70 to 0.90 (−20% on average)', 'Toast (n.d.-b)'],
  ['Peak-Hour Staffing Alert', 'staff_on_shift', '+1 staff at 11, 13 and 20 h, −1 at 10, 17 and 21 h; same 58 staff-hours a day', 'Hogan (2025)'],
  ['Packing Check', 'customer_rating', '+0.20 on average in random 0.1 steps (low end of 0.2 to 0.3)', 'Acrelec (2022)']
];

/* ---------------------------------------------------------------- KPIs (targets from the KPI deck) */
GK.kpis = [
  { key: 'acc', name: 'Order accuracy rate', formula: 'Correct orders ÷ all orders', target: 90, dir: 'up', unit: '%', dec: 1, targetText: '≥ 90%', why: 'Wrong orders drive refunds and low ratings. Measures the Packing Check.' },
  { key: 'par', name: 'Avg profit per order after refunds', formula: '(Profit − refunded subtotal) ÷ orders', target: 8.5, dir: 'up', unit: '$', dec: 2, targetText: '≥ $8.50', why: 'What the kitchen really keeps per order after commission, food cost and refunds.' },
  { key: 'ratio', name: 'Peak staffing ratio', formula: 'Orders waiting ÷ staff, peak hours', target: 2, dir: 'down', unit: '', dec: 2, targetText: '≤ 2.0', why: 'Shows whether the rush has enough hands. Measures the Staffing Alert.' },
  { key: 'var', name: 'Prep-time variance', formula: 'Avg actual − quoted prep time (min)', target: 5, dir: 'down', unit: ' min', dec: 2, targetText: '≤ 5.0 min', why: 'How late orders run against the time promised to customers.' },
  { key: 'rt', name: 'Customer rating', formula: 'Average rating (1 to 5)', target: 4.2, dir: 'up', unit: '', dec: 2, targetText: '≥ 4.2', why: 'Platform ranking and repeat orders depend on it.' },
  { key: 'rf', name: 'Refund rate', formula: 'Refunded orders ÷ all orders', target: 4, dir: 'down', unit: '%', dec: 1, targetText: '≤ 4%', why: 'Each refund loses the full order value.' }
];

/* ---------------------------------------------------------------- enterprise architecture nodes
   layer: b = business, d = data, a = application, t = technology, s = security */
GK.ea = {
  rows: [
    { cap: 'Order intake', proc: '2 delivery apps, phone/text, web', data: 'Standardized order data', app: 'Unified Order Hub' },
    { cap: 'Packing and hand-off', proc: 'Packing checklist', data: 'Accuracy and mistake log', app: 'Packing Check' },
    { cap: 'Staffing', proc: 'Lunch and dinner peaks', data: 'Staffing and queue data', app: 'Peak-Hour Staffing Alert' },
    { cap: 'Owner decisions', proc: 'Menu and platform choices', data: 'Menu, cost and commission data', app: 'Profit Tracker' },
    { cap: 'Performance review', proc: 'Track 6 KPIs', data: 'KPI data (Dataset 1 and 2)', app: 'KPI Dashboard' },
    { cap: 'Customer ordering', proc: 'Order and pay on brand website', data: 'Web orders and payment ref', app: 'Brand storefronts + payment' }
  ],
  tech: ['Cloud hosting (GitHub Pages)', 'Web app (HTML, CSS, JS)', 'Browser local storage', 'Internet and web browser', 'Mobile, tablet or computer', 'Python, Colab, CSV/Excel'],
  sec: ['Owner, shift lead and customer roles', 'PIN login (prototype)', 'HTTPS via GitHub Pages', 'Payment provider: no card data kept', 'Weekly CSV backup', 'Data governance by role'],
  desc: {
    'Order intake': 'Orders arrive from Delivery App 1, Delivery App 2, phone/text and the brand websites.',
    'Packing and hand-off': 'Staff check every bag before it leaves the kitchen.',
    'Staffing': 'Shift leads decide when to call in help during the lunch and dinner rush.',
    'Owner decisions': 'The owner decides on menu, prices, platforms and growth.',
    'Performance review': 'Owner and shift leads review the six KPIs monthly and weekly.',
    'Customer ordering': 'Customers order directly from each brand\'s own storefront.',
    '2 delivery apps, phone/text, web': 'Existing process. Four channels with different formats: CSV export, dashboard only, paper notebook, web.',
    'Packing checklist': 'New process: five checks per order (items, brand bag, sauces and cutlery, special request, seal).',
    'Lunch and dinner peaks': 'Existing pattern: 68% of orders fall in the two rush windows.',
    'Menu and platform choices': 'Existing decisions, now made with profit evidence.',
    'Track 6 KPIs': 'New routine: the six KPIs with targets.',
    'Order and pay on brand website': 'New process: direct orders with a 3% payment fee instead of 15% to 30% commission.',
    'Standardized order data': 'Every order mapped to the same ten fields: brand, platform, item, quantity, time, price, commission, prep time, status, customer.',
    'Accuracy and mistake log': 'One record per packing check with the reason for each mistake.',
    'Staffing and queue data': 'Staff on shift and orders waiting, entered by the shift lead.',
    'Menu, cost and commission data': 'Existing data, now joined: menu prices, 28% to 35% food cost and platform commission rates.',
    'KPI data (Dataset 1 and 2)': 'Monthly KPI values from Dataset 1 (2025) and Dataset 2 (2026).',
    'Web orders and payment ref': 'Customer web orders with a payment reference; no card numbers stored.',
    'Unified Order Hub': 'One table for all four channels, with CSV import, quick entry forms and error checks.',
    'Packing Check': 'Correct or Wrong per line, reason picker and mistake chart by day, week or month.',
    'Peak-Hour Staffing Alert': 'Turns red above two orders per staff member and says how many people to call in.',
    'Profit Tracker': 'Profit after commission, food cost and refunds by brand, platform and item, with a 3-month rolling average.',
    'KPI Dashboard': 'Six KPI line charts against targets, plus the before vs after dashboard.',
    'Brand storefronts + payment': 'Three separate brand sites with menu, basket, demo payment and live order status.',
    'Cloud hosting (GitHub Pages)': 'Free static hosting with HTTPS for the app and the dashboard.',
    'Web app (HTML, CSS, JS)': 'Runs in any browser; nothing to install.',
    'Browser local storage': 'Prototype data store. Production would use a cloud database.',
    'Internet and web browser': 'The only network requirement for staff and customers.',
    'Mobile, tablet or computer': 'Kitchen tablet for staff, phone for customers, laptop for the owner.',
    'Python, Colab, CSV/Excel': 'Used to generate, check and package Datasets 1 and 2.',
    'Owner, shift lead and customer roles': 'Each role sees only its own screens.',
    'PIN login (prototype)': 'Shift leads sign in with a PIN; profit screens stay owner-only.',
    'HTTPS via GitHub Pages': 'Encrypted connection for every page.',
    'Payment provider: no card data kept': 'A real provider would handle PCI DSS; the app keeps only a payment reference.',
    'Weekly CSV backup': 'Export of all orders and checks so local data is not lost.',
    'Data governance by role': 'Owner, shift leads and customers have different access to data.'
  }
};

/* ---------------------------------------------------------------- RACI (Responsibility_Matrix_Updated_Nov7.xlsx; final rows updated) */
GK.team = [
  { name: 'Nithin Reddy Gurram', role: 'IT Architect' },
  { name: 'Sanjay Gaviriboina', role: 'Data Analyst / Data Scientist' },
  { name: 'Haripriya Dommeti', role: 'Dashboard Developer' },
  { name: 'Nithinkumar Kanugula', role: 'Business Process Analyst (PM)' }
];
GK.raci = [
  { phase: 'Planning and foundation (weeks 2–6)', rows: [
    ['Problem Definition and Scope table', 'RCIA', 'Done'],
    ['Final Problem Statement', 'ARCI', 'Done'],
    ['Research Summary table (17 verified sources)', 'IARC', 'Done'],
    ['Trends, Needs and Risks table', 'CIAR', 'Done'],
    ['Insights Summary', 'RCIA', 'Done'],
    ['AI Use Reflection', 'ARCI', 'Done'],
    ['Responsibility Matrix and team roles', 'ACIR', 'Done'],
    ['DPAD: analysis definition and 6 questions', 'IARC', 'Done'],
    ['DPAD: variables table (23 variables)', 'IARC', 'Done'],
    ['DPAD: ERD', 'IARC', 'Done'],
    ['DPAD: 12 data generation rules with sources', 'IARC', 'Done'],
    ['Synthetic Dataset 1 (2,500 rows × 23 columns)', 'IARC', 'Done'],
    ['Data preparation and quality checklist', 'IARC', 'Done'],
    ['Dashboard Part 1 (7 storytelling charts)', 'IARC', 'Done'],
    ['Dashboard Part 1 insights and conclusions', 'IARC', 'Done'],
    ['Storytelling presentation and speaker script', 'IARC', 'Done'],
    ['Solution Statement', 'CIAR', 'Done'],
    ['KPI deck (6 KPIs)', 'RCIA', 'Done'],
    ['Project Charter (sections A to K)', 'RCIA', 'Done'],
    ['Stakeholder approval presentation', 'RCIA', 'Done']
  ] },
  { phase: 'Development and iteration (weeks 7–13)', rows: [
    ['EA: main company goals', 'ARCI', 'Done'],
    ['EA: strategies and selected strategy', 'ARCI', 'Done'],
    ['EA: strategy implementation changes', 'ARCI', 'Done'],
    ['EA: target architecture diagram', 'ARCI', 'Done'],
    ['EA: solution building blocks', 'ARCI', 'Done'],
    ['App prototype on GitHub Pages', 'IARC', 'Done'],
    ['Data integration: forms and CSV import with checks', 'IARC', 'Done'],
    ['Customer ordering interface (brand storefronts)', 'IARC', 'Done'],
    ['Customer orders flow into all staff screens', 'IARC', 'Done'],
    ['Prototype screens and tutorial document', 'IARC', 'Done'],
    ['Dataset 2 with research-based improvements', 'CIAR', 'Done'],
    ['Dashboard Part 2 (future state)', 'CIAR', 'Done'],
    ['Before vs after comparison and method table', 'RCIA', 'Done']
  ] },
  { phase: 'Finalization and delivery (weeks 14–15)', rows: [
    ['Package dashboards and app prototype', 'ARCI', 'Done'],
    ['Publish app and dashboard on GitHub Pages', 'ARCI', 'Done'],
    ['Final presentation website', 'IARC', 'In progress'],
    ['Final written report', 'CIAR', 'Done']
  ] }
];

/* ---------------------------------------------------------------- data dictionary */
GK.dict = [
  ['order_id', 'ORDERS', 'Text', 'Unique order identifier (PK)'],
  ['order_date', 'ORDERS', 'Date', 'Date the order was placed (2025 or 2026)'],
  ['day_of_week', 'ORDERS', 'Text', 'Monday to Sunday'],
  ['hour_of_day', 'ORDERS', 'Numeric', 'Hour the order was placed, 0 to 23'],
  ['is_peak_hour', 'ORDERS', 'Boolean', 'Lunch 11:00–13:59 or dinner 18:00–20:59'],
  ['brand_name', 'BRAND', 'Text', 'Brand that received the order (FK)'],
  ['platform_name', 'PLATFORM', 'Text', 'Delivery App 1, Delivery App 2 or Phone/Text (FK)'],
  ['primary_item', 'MENU_ITEM', 'Text', 'Main menu item, 18 items (FK)'],
  ['item_category', 'MENU_ITEM', 'Text', 'Entree, Side, Dessert or Beverage'],
  ['num_items', 'ORDERS', 'Numeric', 'Units of the item, 1 to 4'],
  ['order_subtotal_usd', 'ORDERS', 'Numeric', 'Order value before commission'],
  ['platform_commission_usd', 'ORDERS', 'Numeric', 'Commission paid; 0 for Phone/Text'],
  ['net_revenue_usd', 'ORDERS', 'Numeric', 'Subtotal minus commission'],
  ['estimated_profit_usd', 'ORDERS', 'Numeric', 'Net revenue minus food cost'],
  ['quoted_prep_time_minutes', 'ORDERS', 'Numeric', 'Promised prep time, 3 to 18 min'],
  ['actual_prep_time_minutes', 'ORDERS', 'Numeric', 'Time the kitchen took'],
  ['prep_time_variance_minutes', 'ORDERS', 'Numeric', 'Actual minus quoted prep time'],
  ['staff_on_shift', 'ORDERS', 'Numeric', 'Staff working that hour'],
  ['orders_in_queue', 'ORDERS', 'Numeric', 'Orders waiting that hour'],
  ['staffing_ratio', 'ORDERS', 'Numeric', 'Orders in queue ÷ staff on shift'],
  ['order_accuracy', 'ORDERS', 'Text', 'Correct or Incorrect'],
  ['refund_issued', 'ORDERS', 'Boolean', 'Refund given (only on incorrect orders)'],
  ['customer_rating', 'ORDERS', 'Numeric', 'Customer rating, 1.0 to 5.0']
];

/* ---------------------------------------------------------------- references (APA 7) */
GK.refs = [
  ['Acrelec. (2022, May 9). Acrelec launches Double-Check, a breakthrough AI-powered "smart scale" for restaurant delivery and drive-thru [Press release]. PR Newswire.', 'https://www.prnewswire.com/news-releases/acrelec-launches-double-check-a-breakthrough-ai-powered-smart-scale-for-restaurant-delivery-and-drive-thru-301542288.html'],
  ['Ahuja, K., Chandra, V., Lord, V., & Peens, C. (2021, September 22). Ordering in: The rapid evolution of food delivery. McKinsey & Company.', 'https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/ordering-in-the-rapid-evolution-of-food-delivery'],
  ['DoorDash. (n.d.). Introducing DoorDash\'s Reporting API.', 'https://about.doordash.com/en-us/news/doordash-reporting-api'],
  ['Forbes Business Council. (2022, January 20). Understanding digital business models: Virtual restaurants and ghost kitchens. Forbes.', 'https://www.forbes.com/councils/forbesbusinesscouncil/2022/01/20/understanding-digital-business-models-virtual-restaurants-and-ghost-kitchens/'],
  ['Hogan, A. (2025, November 9). Restaurant chains turn to demand forecasting for staffing accuracy. TimeForge.', 'https://timeforge.com/?p=39766'],
  ['Hospitality Technology. (n.d.). Study: 75% of independent restaurants plan to adopt new technology in 2023.', 'https://hospitalitytech.com/study-75-independent-restaurants-plan-adopt-new-technology-2023'],
  ['Kelso, A. (2022, May 9). Study: Inaccurate delivery order can erode diner loyalty. Restaurant Dive.', 'https://www.restaurantdive.com/news/study-diners-are-dependent-on-food-delivery-but-are-sensitive-to-order-inaccuracies/623372/'],
  ['Lee, S., Kang, B., & Yoo, S. H. (2025). Resilient and sustainable restaurant supply chain operations considering multi-brand strategies. Systems, 13(12), 1101.', 'https://doi.org/10.3390/systems13121101'],
  ['NetSuite. (n.d.). Menu engineering: Strategies for creating a profitable restaurant menu. Oracle NetSuite.', 'https://www.netsuite.com/portal/resource/articles/business-strategy/menu-engineering-your-way-to-restaurant-profitability.shtml'],
  ['Plainsight. (n.d.). What is restaurant order accuracy? A guide for multi-location operators.', 'https://plainsight.ai/blog/what-is-restaurant-order-accuracy-a-guide-for-multi-location-operators'],
  ['Restaurant Business. (n.d.). Food delivery mishaps are alarmingly common, study finds.', 'https://www.restaurantbusinessonline.com/technology/food-delivery-mishaps-are-alarmingly-common-study-finds'],
  ['Restaurant365. (n.d.). 7 tips for maintaining PCI compliance for restaurants.', 'https://www.restaurant365.com/blog/7-tips-for-maintaining-pci-compliance-for-restaurants/'],
  ['RestaurantTools.ai. (n.d.). Best POS and tech stack for ghost kitchens in 2026: Kill the tablet farm.', 'https://restauranttools.ai/blog/best-pos-for-ghost-kitchens-2026'],
  ['TimeForge. (n.d.). AI-driven forecasting refines restaurant labor planning.', 'https://timeforge.com/industry-news/ai-driven-forecasting-refines-restaurant-labor-planning/'],
  ['Toast. (n.d.-a). Forecasting for restaurants: How to predict and prepare.', 'https://pos.toasttab.com/blog/on-the-line/forecasting-for-restaurants'],
  ['Toast. (n.d.-b). Park Burger teams up with Toast to improve efficiency and innovate on the guest experience [Customer case study].', 'https://www.casestudies.com/company/toast/case-study/park-burger-teams-up-with-toast-to-improve-efficiency-and-innovate-on-the-guest-experience'],
  ['Uber. (n.d.). Understanding customer and order data in Uber Eats Manager.', 'https://help.uber.com/merchants-and-restaurants/article/understanding-customer-and-order-data-in-uber-eats-manager']
];

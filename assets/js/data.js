/* ==========================================================================
   VerveFit Studio â€” Expanded 24-Garment Catalog across 6 Categories
   Brand-new V2 HCI Design Project (separate from previous FitLoom project)
   ========================================================================== */

window.VERVE_DATA = {
  brand: {
    name: "VerveFit",
    tagline: "Elevated Style, Precisely Measured.",
    supportEmail: "hello@vervefit.store",
    freeShippingThreshold: 120
  },

  categories: [
    { id: "all", label: "All" },
    { id: "tops", label: "Tops" },
    { id: "outerwear", label: "Outerwear" },
    { id: "knitwear", label: "Knitwear" },
    { id: "bottoms", label: "Bottoms" },
    { id: "dresses", label: "Dresses" },
    { id: "activewear", label: "Activewear" }
  ],

  sizeCharts: {
    tops: {
      label: "Shirts, Tees, Knitwear & Active Tops",
      sizes: [
        { size: "XS", chest: [82, 87], waist: [66, 71], hip: [88, 93], shoulder: [40, 41.5], height: [155, 165], weight: [46, 55] },
        { size: "S",  chest: [88, 93], waist: [72, 77], hip: [94, 99], shoulder: [42, 43.5], height: [162, 172], weight: [55, 65] },
        { size: "M",  chest: [94, 100], waist: [78, 84], hip: [100, 106], shoulder: [44, 45.5], height: [168, 179], weight: [65, 76] },
        { size: "L",  chest: [101, 108], waist: [85, 92], hip: [107, 113], shoulder: [46, 48], height: [174, 185], weight: [76, 87] },
        { size: "XL", chest: [109, 116], waist: [93, 101], hip: [114, 121], shoulder: [48.5, 50.5], height: [178, 190], weight: [87, 99] },
        { size: "XXL",chest: [117, 125], waist: [102, 111], hip: [122, 130], shoulder: [51, 53.5], height: [182, 196], weight: [99, 114] }
      ]
    },
    outerwear: {
      label: "Blazers, Coats & Structured Jackets",
      sizes: [
        { size: "XS", chest: [84, 89], waist: [68, 73], hip: [90, 95], shoulder: [41, 42.5], height: [155, 165], weight: [46, 56] },
        { size: "S",  chest: [90, 95], waist: [74, 79], hip: [96, 101], shoulder: [43, 44.5], height: [162, 173], weight: [56, 66] },
        { size: "M",  chest: [96, 102], waist: [80, 86], hip: [102, 108], shoulder: [45, 46.5], height: [169, 180], weight: [66, 77] },
        { size: "L",  chest: [103, 110], waist: [87, 94], hip: [109, 115], shoulder: [47, 49], height: [175, 186], weight: [77, 88] },
        { size: "XL", chest: [111, 118], waist: [95, 103], hip: [116, 123], shoulder: [49.5, 51.5], height: [179, 191], weight: [88, 100] },
        { size: "XXL",chest: [119, 127], waist: [104, 113], hip: [124, 132], shoulder: [52, 54.5], height: [183, 196], weight: [100, 115] }
      ]
    },
    bottoms: {
      label: "Trousers, Chinos & Active Pants",
      sizes: [
        { size: "XS", chest: [82, 87], waist: [65, 70], hip: [89, 94], shoulder: [39, 41], height: [155, 165], weight: [46, 55] },
        { size: "S",  chest: [88, 93], waist: [71, 76], hip: [95, 100], shoulder: [41, 43], height: [162, 172], weight: [55, 65] },
        { size: "M",  chest: [94, 100], waist: [77, 83], hip: [101, 107], shoulder: [43, 45.5], height: [168, 179], weight: [65, 76] },
        { size: "L",  chest: [101, 108], waist: [84, 91], hip: [108, 114], shoulder: [45.5, 48], height: [174, 185], weight: [76, 87] },
        { size: "XL", chest: [109, 116], waist: [92, 100], hip: [115, 122], shoulder: [48, 50.5], height: [178, 190], weight: [87, 99] },
        { size: "XXL",chest: [117, 125], waist: [101, 110], hip: [123, 131], shoulder: [50.5, 53], height: [182, 196], weight: [99, 114] }
      ]
    },
    dresses: {
      label: "Wrap, Slip & Midi Dresses",
      sizes: [
        { size: "XS", chest: [80, 85], waist: [62, 67], hip: [88, 93], shoulder: [37.5, 39], height: [154, 164], weight: [45, 53] },
        { size: "S",  chest: [86, 91], waist: [68, 73], hip: [94, 99], shoulder: [39.5, 41], height: [160, 170], weight: [53, 62] },
        { size: "M",  chest: [92, 98], waist: [74, 80], hip: [100, 106], shoulder: [41.5, 43], height: [165, 176], weight: [62, 72] },
        { size: "L",  chest: [99, 106], waist: [81, 88], hip: [107, 114], shoulder: [43.5, 45], height: [170, 182], weight: [72, 83] },
        { size: "XL", chest: [107, 114], waist: [89, 97], hip: [115, 122], shoulder: [45.5, 47.5], height: [173, 186], weight: [83, 95] },
        { size: "XXL",chest: [115, 123], waist: [98, 107], hip: [123, 131], shoulder: [48, 50], height: [176, 190], weight: [95, 110] }
      ]
    }
  },

  products: [
    // TOPS (4)
    { id: "vf-001", name: "Relaxed European Linen Shirt", category: "tops", chartType: "tops", price: 78, compareAt: 96, fit: "Relaxed", rating: 4.9, reviews: 214, trueToSizePct: 86, image: "assets/img/prod-linen-shirt.png", colors: [{name:"Ivory Chalk",hex:"#F1ECE2"},{name:"Sage Mist",hex:"#8CA091"},{name:"Obsidian",hex:"#1E2326"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "Bestseller", fabric: "100% Certified European Flax Linen (175 gsm)", care: "Machine wash cold gentle. Hang dry.", description: "Soft-shouldered tailored linen shirt pre-washed for effortless drape and zero unexpected shrinkage.", garmentEase: {chest:7,waist:6,hip:6}, featured: true },
    { id: "vf-002", name: "Heavyweight Organic Cotton Tee", category: "tops", chartType: "tops", price: 42, compareAt: null, fit: "Relaxed", rating: 4.8, reviews: 348, trueToSizePct: 88, image: "assets/img/prod-cotton-tee.png", colors: [{name:"Sage Green",hex:"#7B9382"},{name:"Warm Chalk",hex:"#F5F3EE"},{name:"Charcoal",hex:"#31353A"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "Essential", fabric: "100% GOTS Organic Combed Cotton (260 gsm)", care: "Wash cold inside out. Lay flat.", description: "Crisp heavyweight jersey engineered with a stay-flat mock-rib collar that holds shape wash after wash.", garmentEase: {chest:6,waist:5,hip:5}, featured: true },
    { id: "vf-003", name: "Crisp Supima Oxford Shirt", category: "tops", chartType: "tops", price: 84, compareAt: 102, fit: "Regular", rating: 4.8, reviews: 156, trueToSizePct: 84, image: "assets/img/prod-oxford-blue.png", colors: [{name:"Coastal Blue",hex:"#7C9CB5"},{name:"Pearl White",hex:"#F6F4EF"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "New Arrival", fabric: "100% Long-Staple Supima Cotton Oxford", care: "Machine wash warm, hang promptly.", description: "Refined button-down collar shirt with curved hem tailored to wear smartly tucked or relaxed untucked.", garmentEase: {chest:5,waist:4,hip:5}, featured: false },
    { id: "vf-004", name: "Sandstone Utility Overshirt", category: "tops", chartType: "tops", price: 94, compareAt: null, fit: "Relaxed", rating: 4.7, reviews: 92, trueToSizePct: 81, image: "assets/img/prod-utility-shirt.png", colors: [{name:"Warm Sandstone",hex:"#C5B49A"},{name:"Forest Moss",hex:"#3E4E43"}], sizes: ["S","M","L","XL","XXL"], badge: "Layer Pick", fabric: "100% Brushed Organic Cotton Twill (290 gsm)", care: "Machine wash cold. Warm iron.", description: "Structured overshirt-jacket hybrid with twin chest pockets sized cleanly for tees or light knits underneath.", garmentEase: {chest:8,waist:7,hip:7}, featured: false },

    // OUTERWEAR (4)
    { id: "vf-005", name: "Tailored Emerald Wool Blazer", category: "outerwear", chartType: "outerwear", price: 225, compareAt: null, fit: "Regular", rating: 4.9, reviews: 164, trueToSizePct: 89, image: "assets/img/prod-wool-blazer.png", colors: [{name:"Deep Emerald",hex:"#143628"},{name:"Slate Charcoal",hex:"#3B4045"},{name:"Camel",hex:"#C0A074"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "Signature", fabric: "72% RWS Merino Wool, 25% Recycled Poly, 3% Elastane", care: "Dry clean recommended. Steam gently.", description: "Single-breasted tailored blazer with breathable cupro lining and soft natural shoulder shaping.", garmentEase: {chest:6,waist:5,hip:4}, featured: true },
    { id: "vf-006", name: "Belted Gabardine Trench Coat", category: "outerwear", chartType: "outerwear", price: 278, compareAt: 325, fit: "Relaxed", rating: 4.9, reviews: 207, trueToSizePct: 91, image: "assets/img/prod-trench-coat.png", colors: [{name:"Warm Camel",hex:"#C2A680"},{name:"Stone Olive",hex:"#6B7060"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "Top Rated", fabric: "Water-Repellent 100% Organic Cotton Gabardine", care: "Dry clean only.", description: "Timeless double-breasted rain coat with raglan sleeves sized to layer effortlessly over blazers.", garmentEase: {chest:9,waist:8,hip:8}, featured: true },
    { id: "vf-007", name: "Structured Indigo Denim Jacket", category: "outerwear", chartType: "outerwear", price: 148, compareAt: null, fit: "Slim", rating: 4.7, reviews: 128, trueToSizePct: 73, image: "assets/img/prod-denim-jacket.png", colors: [{name:"Washed Indigo",hex:"#425E7C"},{name:"Ecru Raw",hex:"#EAE4D9"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "Runs Slim", fabric: "98% Organic 13oz Selvedge Denim, 2% Elastane", care: "Spot clean or wash cold sparingly.", description: "Classic tailored trucker jacket with comfort stretch. Our Virtual Size Guide suggests sizing up for thick knit layering.", garmentEase: {chest:4,waist:3,hip:3}, featured: false },
    { id: "vf-008", name: "Espresso Double-Faced Overcoat", category: "outerwear", chartType: "outerwear", price: 310, compareAt: null, fit: "Relaxed", rating: 4.9, reviews: 84, trueToSizePct: 87, image: "assets/img/prod-espresso-coat.png", colors: [{name:"Dark Espresso",hex:"#3E3028"},{name:"Charcoal Ink",hex:"#232528"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "Limited", fabric: "80% Recycled Italian Wool, 20% Cashmere", care: "Dry clean only.", description: "Unlined hand-finished wool-cashmere coat engineered for weightless winter warmth and fluid movement.", garmentEase: {chest:10,waist:9,hip:9}, featured: false },

    // KNITWEAR (4)
    { id: "vf-009", name: "Oatmeal Merino Crewneck Sweater", category: "knitwear", chartType: "tops", price: 118, compareAt: 145, fit: "Regular", rating: 4.9, reviews: 268, trueToSizePct: 83, image: "assets/img/prod-knit-sweater.png", colors: [{name:"Oatmeal Heather",hex:"#D9CCBA"},{name:"Deep Emerald",hex:"#143628"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "Bestseller", fabric: "100% Extra-Fine 19.5 Micron Merino Wool", care: "Hand wash cold. Dry flat.", description: "Breathable itch-free merino knit featuring reinforced ribbed cuffs that layer cleanly under tailored outerwear.", garmentEase: {chest:5,waist:4,hip:4}, featured: true },
    { id: "vf-010", name: "Fine-Gauge Navy Knit Polo", category: "knitwear", chartType: "tops", price: 88, compareAt: null, fit: "Slim", rating: 4.7, reviews: 95, trueToSizePct: 80, image: "assets/img/prod-polo.png", colors: [{name:"Midnight Navy",hex:"#1E2D45"},{name:"Cream",hex:"#EFEAE0"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "Member Pick", fabric: "80% Organic Cotton, 20% Mulberry Silk", care: "Gentle cold wash. Dry flat.", description: "Open-collar short-sleeve knit polo combining cool organic cotton with understated mulberry silk sheen.", garmentEase: {chest:3,waist:2,hip:2}, featured: false },
    { id: "vf-011", name: "Camel Ribbed Cashmere Cardigan", category: "knitwear", chartType: "tops", price: 168, compareAt: 195, fit: "Regular", rating: 4.9, reviews: 112, trueToSizePct: 87, image: "assets/img/prod-cashmere-cardigan.png", colors: [{name:"Warm Camel",hex:"#C5A275"},{name:"Moss Slate",hex:"#4D5E52"}], sizes: ["XS","S","M","L","XL"], badge: "Luxury Edit", fabric: "100% Grade-A Traceable Cashmere", care: "Hand wash cold. Dry flat.", description: "Soft V-neck cardigan with tortoiseshell buttons and balanced shoulder drop for three-season layering.", garmentEase: {chest:6,waist:5,hip:5}, featured: true },
    { id: "vf-012", name: "Burgundy Merino Rollneck", category: "knitwear", chartType: "tops", price: 124, compareAt: null, fit: "Slim", rating: 4.8, reviews: 79, trueToSizePct: 79, image: "assets/img/prod-burgundy-knit.png", colors: [{name:"Mulberry Wine",hex:"#6B2D39"},{name:"Noir Black",hex:"#191B1E"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "Winter Edit", fabric: "100% Fine Ribbed Merino Wool", care: "Cold gentle hand wash.", description: "Sleek lightweight turtleneck crafted to sit smoothly beneath wool blazers or structured coats.", garmentEase: {chest:3,waist:2,hip:3}, featured: false },

    // BOTTOMS (4)
    { id: "vf-013", name: "Pleated Wide-Leg Wool Trousers", category: "bottoms", chartType: "bottoms", price: 138, compareAt: null, fit: "Relaxed", rating: 4.8, reviews: 118, trueToSizePct: 82, image: "assets/img/prod-trousers.png", colors: [{name:"Charcoal",hex:"#3E4146"},{name:"Warm Sand",hex:"#C7BAA6"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "Virtual Fit Pick", fabric: "60% Virgin Wool, 38% Tencel Lyocell, 2% Elastane", care: "Dry clean or delicate cold wash.", description: "High-waisted pleated trouser engineered via virtual ease mapping so the waistband stays flat without gapping.", garmentEase: {chest:0,waist:2,hip:8}, featured: true },
    { id: "vf-014", name: "Khaki Tailored Stretch Chinos", category: "bottoms", chartType: "bottoms", price: 96, compareAt: 115, fit: "Regular", rating: 4.7, reviews: 184, trueToSizePct: 85, image: "assets/img/prod-chinos-sand.png", colors: [{name:"Desert Sand",hex:"#BFA98A"},{name:"Olive Drab",hex:"#5C624D"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "Everyday", fabric: "97% Organic Cotton Twill, 3% Elastane", care: "Machine wash cold.", description: "Clean tapered chinos with four-way stretch waistband comfort and refined trouser pocketing.", garmentEase: {chest:0,waist:2,hip:5}, featured: false },
    { id: "vf-015", name: "Noir Fluid Tapered Pants", category: "bottoms", chartType: "bottoms", price: 126, compareAt: null, fit: "Regular", rating: 4.8, reviews: 103, trueToSizePct: 83, image: "assets/img/prod-noir-pants.png", colors: [{name:"Noir Black",hex:"#1A1C1E"},{name:"Slate",hex:"#4C5358"}], sizes: ["XS","S","M","L","XL"], badge: "Travel Ready", fabric: "70% Tencel Lyocell, 30% Linen", care: "Cold gentle wash. Hang dry.", description: "Wrinkle-resistant tailored pant featuring a hidden back flex tab for 2 cm of forgiving sitting comfort.", garmentEase: {chest:0,waist:3,hip:7}, featured: false },
    { id: "vf-016", name: "Forest Drawcord Linen Trousers", category: "bottoms", chartType: "bottoms", price: 108, compareAt: null, fit: "Relaxed", rating: 4.8, reviews: 91, trueToSizePct: 90, image: "assets/img/prod-forest-pants.png", colors: [{name:"Pine Green",hex:"#284738"},{name:"Oat",hex:"#D9CFC0"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "Weekend Edit", fabric: "100% Washed European Linen", care: "Machine wash cold.", description: "Breathable straight-leg trousers with an internal tailored drawstring and clean pressed front.", garmentEase: {chest:0,waist:4,hip:9}, featured: false },

    // DRESSES (4)
    { id: "vf-017", name: "Terracotta Linen Wrap Midi Dress", category: "dresses", chartType: "dresses", price: 152, compareAt: 180, fit: "Regular", rating: 4.9, reviews: 176, trueToSizePct: 87, image: "assets/img/prod-midi-dress.png", colors: [{name:"Terracotta Rust",hex:"#B85630"},{name:"Olive Leaf",hex:"#55644C"}], sizes: ["XS","S","M","L","XL"], badge: "Top Rated", fabric: "100% Washed Organic Linen", care: "Machine wash cold inside out.", description: "True wrap bodice adjusts comfortably across body proportions with deep hidden side pockets.", garmentEase: {chest:3,waist:3,hip:9}, featured: true },
    { id: "vf-018", name: "Champagne Bias Silk Slip Dress", category: "dresses", chartType: "dresses", price: 192, compareAt: null, fit: "Regular", rating: 4.9, reviews: 89, trueToSizePct: 84, image: "assets/img/prod-slip-dress.png", colors: [{name:"Champagne Gold",hex:"#D5B98A"},{name:"Midnight",hex:"#1F242A"}], sizes: ["XS","S","M","L","XL"], badge: "Evening Edit", fabric: "100% Heavyweight Mulberry Silk Charmeuse", care: "Dry clean or gentle cold silk wash.", description: "Cut on the true bias so the liquid drape skims the body cleanly without pulling at hips or bust.", garmentEase: {chest:2,waist:3,hip:6}, featured: false },
    { id: "vf-019", name: "Emerald Pleated Shirt Dress", category: "dresses", chartType: "dresses", price: 164, compareAt: null, fit: "Relaxed", rating: 4.8, reviews: 114, trueToSizePct: 88, image: "assets/img/prod-emerald-dress.png", colors: [{name:"Deep Emerald",hex:"#1A4331"},{name:"Stone",hex:"#CFC7B8"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "New Arrival", fabric: "65% Lyocell, 35% Organic Cotton Poplin", care: "Machine wash cold gentle.", description: "Crisp belted shirt dress pairing structured cuffs with a flowing pleated midi skirt.", garmentEase: {chest:5,waist:5,hip:11}, featured: false },
    { id: "vf-020", name: "Slate Ribbed Knit Midi Dress", category: "dresses", chartType: "dresses", price: 144, compareAt: null, fit: "Slim", rating: 4.7, reviews: 67, trueToSizePct: 79, image: "assets/img/prod-slate-dress.png", colors: [{name:"Slate Blue",hex:"#53687E"},{name:"Espresso",hex:"#47372E"}], sizes: ["XS","S","M","L","XL"], badge: "Stretchy Knit", fabric: "72% Viscose Lenzing, 28% Recycled Nylon", care: "Hand wash cold. Dry flat.", description: "Sculpting ribbed sweater dress with gentle stretch recovery built for comfort from desk to dinner.", garmentEase: {chest:2,waist:2,hip:4}, featured: false },

    // ACTIVEWEAR (4)
    { id: "vf-021", name: "Cloud-Soft Training Tee", category: "activewear", chartType: "tops", price: 54, compareAt: null, fit: "Regular", rating: 4.8, reviews: 192, trueToSizePct: 89, image: "assets/img/prod-active-tee.png", colors: [{name:"Steel Blue",hex:"#4D6B82"},{name:"Sage",hex:"#7B9382"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "Moisture-Wick", fabric: "84% Recycled Performance Poly, 16% Elastane", care: "Machine wash cold.", description: "Anti-odor breathable studio tee with underarm gussets for unrestricted overhead mobility.", garmentEase: {chest:4,waist:3,hip:4}, featured: false },
    { id: "vf-022", name: "Aero-Flex Zip Track Jacket", category: "activewear", chartType: "outerwear", price: 112, compareAt: 132, fit: "Slim", rating: 4.8, reviews: 108, trueToSizePct: 81, image: "assets/img/prod-active-jacket.png", colors: [{name:"Pine Forest",hex:"#204837"},{name:"Carbon",hex:"#2A2E31"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "Studio Pick", fabric: "78% Recycled Nylon, 22% Lycra Sport", care: "Wash cold gentle. Air dry.", description: "Four-way stretch warm-up jacket with thumbholes, zip pockets, and zero-chafe flatlock seams.", garmentEase: {chest:3,waist:2,hip:3}, featured: false },
    { id: "vf-023", name: "Sculpt High-Rise Studio Pant", category: "activewear", chartType: "bottoms", price: 86, compareAt: null, fit: "Slim", rating: 4.9, reviews: 231, trueToSizePct: 86, image: "assets/img/prod-active-pant.png", colors: [{name:"Charcoal Matte",hex:"#33373B"},{name:"Forest",hex:"#1F3E30"}], sizes: ["XS","S","M","L","XL"], badge: "Top Rated", fabric: "75% Recycled Nylon, 25% Spandex", care: "Wash cold inside out.", description: "Squat-proof matte performance pant with stay-put waistband mapped directly to waist-to-hip ratio.", garmentEase: {chest:0,waist:-1,hip:-1}, featured: false },
    { id: "vf-024", name: "Merino Travel Pullover Hoodie", category: "activewear", chartType: "tops", price: 136, compareAt: null, fit: "Relaxed", rating: 4.8, reviews: 121, trueToSizePct: 88, image: "assets/img/prod-active-hoodie.png", colors: [{name:"Warm Stone",hex:"#B8AEA0"},{name:"Ink Black",hex:"#1E2022"}], sizes: ["XS","S","M","L","XL","XXL"], badge: "Bestseller", fabric: "62% Organic Cotton, 38% Merino Wool Terry", care: "Machine wash cold gentle.", description: "Temperature-regulating travel hoodie with clean double-layered hood and hidden passport pocket.", garmentEase: {chest:8,waist:7,hip:7}, featured: false }
  ],

  defaultProfiles: [
    { id: "prof-primary", name: "My Everyday Profile", role: "Primary", unit: "cm", height: 174, weight: 70, chest: 96, waist: 80, hip: 102, shoulder: 44.5, bodyShape: "straight", fitPref: "regular", updatedAt: "2026-12-22" },
    { id: "prof-gift", name: "Gift Profile (Alex)", role: "Saved Gift", unit: "cm", height: 165, weight: 59, chest: 89, waist: 72, hip: 96, shoulder: 41.5, bodyShape: "hourglass", fitPref: "snug", updatedAt: "2026-12-10" }
  ],

  defaultOrders: [
    {
      id: "VF-2026-9041", date: "2026-12-14", status: "Delivered", step: 4, total: 225, shipping: 0, discount: 0,
      deliveryMethod: "Standard Free Delivery", address: "42 Orchard Lane, Apt 4B, Austin, TX 78701",
      items: [{ productId: "vf-005", name: "Tailored Emerald Wool Blazer", color: "Deep Emerald", size: "M", recommendedSize: "M", fitScore: 96, qty: 1, price: 225, image: "assets/img/prod-wool-blazer.png" }]
    },
    {
      id: "VF-2026-9188", date: "2026-12-22", status: "Shipped", step: 3, total: 120, shipping: 0, discount: 0,
      deliveryMethod: "Express 2-Day Delivery", address: "42 Orchard Lane, Apt 4B, Austin, TX 78701",
      items: [
        { productId: "vf-001", name: "Relaxed European Linen Shirt", color: "Ivory Chalk", size: "M", recommendedSize: "M", fitScore: 95, qty: 1, price: 78, image: "assets/img/prod-linen-shirt.png" },
        { productId: "vf-002", name: "Heavyweight Organic Cotton Tee", color: "Sage Green", size: "M", recommendedSize: "M", fitScore: 94, qty: 1, price: 42, image: "assets/img/prod-cotton-tee.png" }
      ]
    }
  ]
};
window.FITLOOM_DATA = window.VERVE_DATA;

window.VerveFit_DATA = window.VERVE_DATA;


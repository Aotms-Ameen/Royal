/**
 * ROYAL ACCESSORIES (RACEX) — Official Catalogue Selection (279 Curated Products)
 * Sourced directly from ACC CATLOGUE.pdf with verified names, catalogue prices,
 * specifications, variants, and vehicle compatibility.
 * Merged cleanly with live backend SKUs from `GET /api/v1/products` without duplication.
 */

window.RACEX_PRODUCTS = [];

window.RACEX_LEGACY_IMAGE_MAP = {
  "/products/alloy-wheels.png": "assets/images/products/alloy-wheels-17-flowform.jpg",
  "/products/seat-covers.png": "assets/images/products/interior-nappa-seat-covers.jpg",
  "/products/ambient-light.png": "assets/images/products/led-projector-fog-kit.jpg",
  "/products/android-stereo.png": "assets/images/products/speaker-pioneer-ts-a1670f.png",
  "/products/dash-camera.png": "assets/images/products/dashcam-70mai-a400.png",
  "/products/floor-mats.png": "assets/images/products/acoustic-soundproofing-kit.jpg",
  "/services/paint-protection-film.png": "assets/images/services/ppf.jpg",
  "/services/ceramic-coating.png": "assets/images/services/ceramic.jpg"
};

window.RACEX_CATALOGUE_SEED = [
  // ---- LED Headlight Bulbs (2) ----
  {
    id: "racex-x1-led-6000k",
    slug: "racex-x1-led-headlight-6000k",
    name: "RACEX X1 Series 220W LED Headlight — 6000K Pure White",
    brand: "RACEX",
    category: "LED Headlight Bulbs",
    summary: "220W Pure White 6000K · 24,000 Lumens · IP67 Waterproof · 2-Year Warranty",
    description:
      "High-performance RACEX X1 Series LED headlight conversion bulb pair producing 24,000 Lumens at 6000K Pure White with a 25,000-hour lifespan, DC 9–32V operating range and IP67 waterproof construction.",
    price: 1099900,
    mrpPaise: 1099900,
    stock: 12,
    featured: false,
    recommended: false,
    variants: ["6000K Pure White"],
    specs: ["Power: 220 Watts", "Color Temp: 6000K Pure White", "Output: 24,000 Lumens", "Lifespan: 25,000 Hours", "Waterproof: IP67 · DC 9–32V", "Warranty: 2 Years"],
    compatibility: "Multi-socket car headlight housings (verified at fitment)",
    images: ["assets/images/catalogue/led-headlight-6000k.png"]
  },
  {
    id: "racex-x1-led-4500k",
    slug: "racex-x1-led-headlight-4500k",
    name: "RACEX X1 Series 220W LED Headlight — 4500K Warm White",
    brand: "RACEX",
    category: "LED Headlight Bulbs",
    summary: "220W Warm White 4500K · 24,000 Lumens · IP67 All-Weather · 2-Year Warranty",
    description:
      "RACEX X1 Series 4500K Warm White LED headlight bulb kit engineered for enhanced wet-road & fog visibility with 24,000 Lumens output, IP67 protection and 2-year warranty.",
    price: 1099900,
    mrpPaise: 1099900,
    stock: 10,
    featured: false,
    recommended: false,
    variants: ["4500K Warm White"],
    specs: ["Power: 220 Watts", "Color Temp: 4500K Warm White", "Output: 24,000 Lumens", "Lifespan: 25,000 Hours", "Waterproof: IP67 · DC 9–32V", "Warranty: 2 Years"],
    compatibility: "Multi-socket car headlight housings (verified at fitment)",
    images: ["assets/images/catalogue/led-headlight-4500k.png"]
  },

  // ---- LED Projectors (8) ----
  {
    id: "racex-biled-single-3in",
    slug: "racex-3-inch-single-colour-bi-led-projector",
    name: "RACEX 3\" Single Colour Bi-LED Projector",
    brand: "RACEX",
    category: "LED Projectors",
    summary: "3-Inch Single Colour 6000K · 300m Range · IP68 · Hi-Low Beam",
    description:
      "RACEX 3-inch Single Colour Bi-LED projector engineered for sharp low-beam cut-off and powerful 6000K high-beam distance illumination up to 300m with IP68 water resistance and active cooling.",
    price: 1349000,
    mrpPaise: 1349000,
    stock: 10,
    featured: false,
    recommended: false,
    variants: ["6000K Single Colour"],
    specs: ["Lens Size: 3 Inches", "Color Temp: 6000K Single Colour", "Beam Range: 300m", "Mode: Hi-Low Beam", "Protection: IP68 Water Resistant"],
    compatibility: "Universal 3-inch projector retrofit & fog mounts",
    images: ["assets/images/catalogue/biled-single-colour.jpg"]
  },
  {
    id: "racex-biled-tricolour-3in",
    slug: "racex-3-inch-tri-colour-bi-led-projector",
    name: "RACEX 3\" Tri-Colour Bi-LED Projector",
    brand: "RACEX",
    category: "LED Projectors",
    summary: "3-Inch Tri-Colour Lens · 6000K / 4500K / 3000K · 300m Range · IP68",
    description:
      "RACEX 3-inch Tri-Colour Bi-LED projector kit with switchable White, Yellow and Warm White output, 300m beam throw, IP68 water resistance, high-speed active cooling and intelligent driver control.",
    price: 1499000,
    mrpPaise: 1499000,
    stock: 8,
    featured: true,
    recommended: false,
    variants: ["White / Yellow / Warm White Tri-Colour"],
    specs: ["Lens Size: 3 Inches", "Color Temp: Tri-Colour (6000K / 4500K / 3000K)", "Beam Range: 300m", "Beam Mode: Hi-Low Beam", "Protection: IP68 Water Resistant"],
    compatibility: "Universal 3-inch projector retrofit & fog mounts",
    images: ["assets/images/catalogue/biled-tri-colour.jpg"]
  },
  {
    id: "racex-biled-single-laser-3in",
    slug: "racex-3-inch-single-laser-bi-led-projector",
    name: "RACEX 3\" Single Laser Bi-LED Projector",
    brand: "RACEX",
    category: "LED Projectors",
    summary: "3-Inch Single Laser · 6000K High-Intensity Beam · IP68 · Hi-Low",
    description:
      "RACEX 3-inch Single Laser assisted Bi-LED projector delivering a razor-sharp low-beam cut-off paired with a focused laser high-beam core for extended highway visibility and IP68 weather sealing.",
    price: 1549000,
    mrpPaise: 1549000,
    stock: 8,
    featured: false,
    recommended: false,
    variants: ["6000K Single Laser"],
    specs: ["Lens Size: 3 Inches", "Optics: Single Laser Bi-LED", "Color Temp: 6000K Pure White", "Beam Mode: Hi-Low with Laser High Beam", "Protection: IP68 Water Resistant"],
    compatibility: "Universal 3-inch projector retrofit & fog mounts",
    images: ["assets/images/catalogue/biled-single-laser.jpg"]
  },
  {
    id: "racex-biled-single-laser-tri-3in",
    slug: "racex-3-inch-single-laser-tri-colour-bi-led-projector",
    name: "RACEX 3\" Single Laser Tri-Colour Bi-LED Projector",
    brand: "RACEX",
    category: "LED Projectors",
    summary: "Single Laser Tri-Colour · White / Yellow / Warm White · IP68 · Hi-Low",
    description:
      "RACEX 3-inch Single Laser Tri-Colour Bi-LED projector combining focused laser long-throw optics with switchable White, Yellow and Warm White output for all-weather night driving.",
    price: 1599000,
    mrpPaise: 1599000,
    stock: 7,
    featured: false,
    recommended: false,
    variants: ["White / Yellow / Warm White"],
    specs: ["Lens Size: 3 Inches", "Optics: Single Laser Bi-LED", "Color Temp: Tri-Colour (6000K / 4500K / 3000K)", "Beam Mode: Hi-Low Beam", "Protection: IP68 Water Resistant"],
    compatibility: "Universal 3-inch projector retrofit & fog mounts",
    images: ["assets/images/catalogue/biled-single-laser-tri.jpg"]
  },
  {
    id: "racex-biled-double-laser-3in",
    slug: "racex-3-inch-double-laser-bi-led-projector",
    name: "RACEX 3\" Double Laser Bi-LED Projector",
    brand: "RACEX",
    category: "LED Projectors",
    summary: "3-Inch Double Laser · Dual-Eye High-Intensity Optics · IP68 · Hi-Low",
    description:
      "RACEX 3-inch Double Laser Bi-LED projector featuring dual laser modules for extreme highway reach, crisp optical cut-off, finned aluminium heat sink cooling and IP68 sealed construction.",
    price: 1649000,
    mrpPaise: 1649000,
    stock: 6,
    featured: false,
    recommended: false,
    variants: ["6000K Double Laser"],
    specs: ["Lens Size: 3 Inches", "Optics: Double Laser Bi-LED", "Color Temp: 6000K Pure White", "Cooling: Heavy-Duty Active Heat Sink", "Protection: IP68 Water Resistant"],
    compatibility: "Car projector headlight & fog housing upgrades",
    images: ["assets/images/catalogue/biled-double-laser.jpg"]
  },
  {
    id: "racex-biled-double-laser-tri",
    slug: "racex-3-inch-double-laser-tri-colour-bi-led",
    name: "RACEX 3\" Double Laser Tri-Colour Bi-LED Projector",
    brand: "RACEX",
    category: "LED Projectors",
    summary: "Double Laser Bi-LED · White/Yellow/Warm White · 300m Throw · IP68",
    description:
      "Dual-laser assisted 3-inch Tri-Colour Bi-LED projector lens delivering White, Yellow and Warm White beams up to 300m with IP68 weather sealing and precision cut-off optics.",
    price: 1699000,
    mrpPaise: 1699000,
    stock: 6,
    featured: false,
    recommended: true,
    variants: ["White / Yellow / Warm White"],
    specs: ["Optics: 3\" Double Laser Bi-LED", "Color Temp: 6000K / Tri-Colour", "Range: 300m", "Beam: Hi-Low with High-Speed Cooling", "Rating: IP68 Water Resistant"],
    compatibility: "Car projector headlight & fog housing upgrades",
    images: ["assets/images/catalogue/biled-double-laser-tri.jpg"]
  },
  {
    id: "racex-biled-double-laser-app-3in",
    slug: "racex-3-inch-double-laser-with-app-bi-led-projector",
    name: "RACEX 3\" Double Laser with App Bi-LED Projector",
    brand: "RACEX",
    category: "LED Projectors",
    summary: "Double Laser Bi-LED · Mobile App Control · Custom Modes · IP68",
    description:
      "Smart RACEX 3-inch Double Laser Bi-LED projector with Bluetooth mobile app control for convenient beam mode and colour switching, powered by dual laser long-range optics and active cooling.",
    price: 1799000,
    mrpPaise: 1799000,
    stock: 5,
    featured: true,
    recommended: false,
    variants: ["App-Controlled Double Laser"],
    specs: ["Lens Size: 3 Inches", "Optics: Double Laser Bi-LED", "Control: Smartphone App Integration", "Beam Mode: Hi-Low Beam", "Protection: IP68 Water Resistant"],
    compatibility: "Car projector headlight & fog housing upgrades",
    images: ["assets/images/catalogue/biled-double-laser-app.jpg"]
  },
  {
    id: "racex-biled-triple-laser-tri-3in",
    slug: "racex-3-inch-triple-laser-tri-colour-bi-led-projector",
    name: "RACEX 3\" Triple Laser Tri-Colour Bi-LED Projector",
    brand: "RACEX",
    category: "LED Projectors",
    summary: "Triple Laser Flagship · Tri-Colour Optics · Max Range · IP68 · Hi-Low",
    description:
      "Flagship RACEX 3-inch Triple Laser Tri-Colour Bi-LED projector featuring three dedicated laser emitters for unmatched long-distance throw, sharp low-beam cutoff and switchable all-weather colour modes.",
    price: 1849000,
    mrpPaise: 1849000,
    stock: 4,
    featured: true,
    recommended: true,
    variants: ["White / Yellow / Warm White Triple Laser"],
    specs: ["Lens Size: 3 Inches", "Optics: Triple Laser Bi-LED", "Color Temp: Tri-Colour (6000K / 4500K / 3000K)", "Cooling: Precision Die-Cast Heat Sink", "Protection: IP68 Water Resistant"],
    compatibility: "Car projector headlight & fog housing upgrades",
    images: ["assets/images/catalogue/biled-triple-laser-tri.jpg"]
  },

  // ---- Android Systems (2) ----
  {
    id: "racex-android-x1-4-64",
    slug: "racex-x1-android-system-4gb-64gb",
    name: "RACEX X1 Series 4GB+64GB Car Android System",
    brand: "RACEX",
    category: "Android Systems",
    summary: "4GB RAM · 64GB ROM · Apple CarPlay & Android Auto · Wi-Fi & GPS",
    description:
      "RACEX X1 Series touchscreen infotainment head unit powered by Japanese technology with 4GB RAM, 64GB storage, licensed Wireless Apple CarPlay and Android Auto, GPS navigation, Wi-Fi and rear-camera support.",
    price: 1500000,
    mrpPaise: 1500000,
    stock: 7,
    featured: false,
    recommended: false,
    variants: ["4GB RAM / 64GB ROM"],
    specs: ["Memory: 4GB RAM / 64GB ROM", "Connectivity: Wireless Apple CarPlay & Android Auto", "Built-in: Wi-Fi, Bluetooth, GPS Navigation", "Warranty: 2-Year Guarantee"],
    compatibility: "Fits 9\" / 10\" vehicle-specific RACEX fascia frames",
    images: ["assets/images/catalogue/android-4-64.png"]
  },
  {
    id: "racex-android-x1-2-32",
    slug: "racex-x1-android-system-2gb-32gb",
    name: "RACEX X1 Series 2GB+32GB Car Android System",
    brand: "RACEX",
    category: "Android Systems",
    summary: "2GB RAM · 32GB ROM · Apple CarPlay & Android Auto · GPS & Bluetooth",
    description:
      "RACEX X1 Series smart infotainment display with 2GB RAM, 32GB ROM, Apple CarPlay & Android Auto support, GPS navigation, Wi-Fi internet access and Bluetooth calling.",
    price: 1000000,
    mrpPaise: 1000000,
    stock: 11,
    featured: false,
    recommended: false,
    variants: ["2GB RAM / 32GB ROM"],
    specs: ["Memory: 2GB RAM / 32GB ROM", "Integration: Apple CarPlay & Android Auto", "Features: Wi-Fi, Bluetooth, GPS Navigation", "Warranty: 2-Year Guarantee"],
    compatibility: "Fits 9\" / 10\" vehicle-specific RACEX fascia frames",
    images: ["assets/images/catalogue/android-2-32.jpg"]
  },

  // ---- Android Frames (3 featured + 215 from PDF Glossy Frames Price List = 218 total) ----
  {
    "id": "racex-frame-creta-2020",
    "slug": "racex-glossy-android-frame-creta-2020",
    "name": "RACEX 9\" Glossy Android Frame — Hyundai Creta (2020)",
    "brand": "RACEX",
    "category": "Android Frames",
    "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-CRT-20-020",
    "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Creta (2020). Part No: PM-HY-CRT-20-020.",
    "price": 180000,
    "mrpPaise": 180000,
    "stock": 14,
    "featured": false,
    "recommended": false,
    "variants": [
      "9-Inch Glossy Black"
    ],
    "specs": [
      "Part No: PM-HY-CRT-20-020",
      "Vehicle Make: Hyundai",
      "Model(s): Creta",
      "Screen Size: 9 Inch (22.8 cm)",
      "Finish: Piano Glossy Black — OEM-Fit",
      "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
    ],
    "compatibility": "Verified Fit: Hyundai Creta (2020)",
    "images": [
      "assets/images/catalogue/frames/racex-frame-creta-2020.jpg"
    ],
    "vehicleMake": [
      "Hyundai"
    ],
    "vehicleModels": [
      "Creta"
    ],
    "screenSize": "9\"",
    "frameType": "Standard Fascia + Harness",
    "hasCanbus": false,
    "partNo": "PM-HY-CRT-20-020",
    "yearRange": "2020",
    "searchKeywords": "hyundai creta creta (2020) pm-hy-crt-20-020 pmhycrt20020 9\" 9 inch 9in 9-inch"
  },
  {
    "id": "racex-frame-swift-dzire-2018",
    "slug": "racex-glossy-android-frame-swift-dzire-2018",
    "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Swift / Dzire (2018)",
    "brand": "RACEX",
    "category": "Android Frames",
    "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-SWF-DZR-18-003",
    "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Swift / Dzire (2018). Part No: PM-MS-SWF-DZR-18-003.",
    "price": 175000,
    "mrpPaise": 175000,
    "stock": 16,
    "featured": false,
    "recommended": false,
    "variants": [
      "9-Inch Glossy Black"
    ],
    "specs": [
      "Part No: PM-MS-SWF-DZR-18-003",
      "Vehicle Make: Maruti Suzuki",
      "Model(s): Swift, Dzire",
      "Screen Size: 9 Inch (22.8 cm)",
      "Finish: Piano Glossy Black — OEM-Fit",
      "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
    ],
    "compatibility": "Verified Fit: Maruti Suzuki Swift / Dzire (2018)",
    "images": [
      "assets/images/catalogue/frames/racex-frame-swift-dzire-2018.jpg"
    ],
    "vehicleMake": [
      "Maruti Suzuki"
    ],
    "vehicleModels": [
      "Swift",
      "Dzire"
    ],
    "screenSize": "9\"",
    "frameType": "Standard Fascia + Harness",
    "hasCanbus": false,
    "partNo": "PM-MS-SWF-DZR-18-003",
    "yearRange": "2018",
    "searchKeywords": "maruti suzuki suzuki maruti ms swift dzire swift / dzire (2018) pm-ms-swf-dzr-18-003 pmmsswfdzr18003 9\" 9 inch 9in 9-inch"
  },
  {
    "id": "racex-frame-thar-2020",
    "slug": "racex-glossy-android-frame-thar-2020",
    "name": "RACEX 9\" Glossy Android Frame — Mahindra Thar (2020+)",
    "brand": "RACEX",
    "category": "Android Frames",
    "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MH-THR-20-014",
    "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra Thar (2020+). Part No: PM-MH-THR-20-014.",
    "price": 185000,
    "mrpPaise": 185000,
    "stock": 12,
    "featured": false,
    "recommended": false,
    "variants": [
      "9-Inch Glossy Black"
    ],
    "specs": [
      "Part No: PM-MH-THR-20-014",
      "Vehicle Make: Mahindra",
      "Model(s): Thar",
      "Screen Size: 9 Inch (22.8 cm)",
      "Finish: Piano Glossy Black — OEM-Fit",
      "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
    ],
    "compatibility": "Verified Fit: Mahindra Thar (2020+)",
    "images": [
      "assets/images/catalogue/frames/racex-frame-thar-2020.jpg"
    ],
    "vehicleMake": [
      "Mahindra"
    ],
    "vehicleModels": [
      "Thar"
    ],
    "screenSize": "9\"",
    "frameType": "Standard Fascia + Harness",
    "hasCanbus": false,
    "partNo": "PM-MH-THR-20-014",
    "yearRange": "2020+",
    "searchKeywords": "mahindra thar thar (2020+) pm-mh-thr-20-014 pmmhthr20014 9\" 9 inch 9in 9-inch"
  },

  // ---- Car Glass Films (2) ----
  {
    id: "racex-film-rxc-5yr",
    slug: "racex-rxc-performance-glass-film-5yr",
    name: "RACEX RXC Performance Glass Film (5-Year)",
    brand: "RACEX",
    category: "Car Glass Films",
    summary: "99% UVR · 89% IRR · Variants RXC 80 & RXC 50 · 5-Year Warranty",
    description:
      "RACEX RXC ceramic heat-rejection automotive window film offering 99% UV rejection and 89% infrared heat rejection across RXC 80 and RXC 50 shade grades (medium car package).",
    price: 750000,
    mrpPaise: 750000,
    stock: 15,
    featured: false,
    recommended: true,
    variants: ["RXC 80 (76% VLT, 51% TSER)", "RXC 50 (50% VLT, 59% TSER)"],
    specs: ["UV Rejection (UVR): 99%", "IR Rejection (IRR): 89%", "TSER: 51% (RXC 80) / 59% (RXC 50)", "Warranty: 5 Years", "Coverage: Medium Car Set"],
    compatibility: "Hatchbacks & Sedans (Medium Car catalogue specification)",
    images: ["assets/images/catalogue/film-rxc-5yr.png"]
  },
  {
    id: "racex-film-rxg-3yr",
    slug: "racex-rxg-performance-glass-film-3yr",
    name: "RACEX RXG Performance Glass Film (3-Year)",
    brand: "RACEX",
    category: "Car Glass Films",
    summary: "99% UVR · Variants RXG 70 & RXG 50 · 3-Year Warranty",
    description:
      "RACEX RXG performance window glazing film blocking 99% harmful UV rays with balanced solar energy rejection across RXG 70 and RXG 50 variants (medium car package).",
    price: 550000,
    mrpPaise: 550000,
    stock: 18,
    featured: true,
    recommended: false,
    variants: ["RXG 70 (70% VLT, 54% IRR, 42% TSER)", "RXG 50 (51% VLT, 47% IRR, 50% TSER)"],
    specs: ["UV Rejection (UVR): 99%", "IR Rejection: 54% (RXG 70) / 47% (RXG 50)", "TSER: 42% / 50%", "Warranty: 3 Years"],
    compatibility: "Hatchbacks & Sedans (Medium Car catalogue specification)",
    images: ["assets/images/catalogue/film-rxg-3yr.png"]
  },

  // ---- Car Speakers (4) ----
  {
    id: "racex-speaker-3way",
    slug: "racex-3-way-components-speaker-system",
    name: "RACEX 3-Way Components Speaker System (120W RMS)",
    brand: "RACEX",
    category: "Car Speakers",
    summary: "6.5\" Glass Fibre Woofers · 3\" Mid-Range · 25mm Tweeters · Crossovers",
    description:
      "Flagship RACEX 3-Way component audio system featuring dual 6.5\" Glass Fibre Cone woofers (120W RMS), dual 3\" mid-range drivers (80W RMS), 25mm silk-dome tweeters (20W RMS) and 12dB crossovers.",
    price: 1750000,
    mrpPaise: 1750000,
    stock: 5,
    featured: true,
    recommended: false,
    variants: ["3-Way Full System (Pair)"],
    specs: ["Woofer: 6.5\" (166.5mm), 120W RMS, 89 dB", "Mid Range: 3\" (89mm), 80W RMS, 83 dB", "Tweeter: 25mm, 20W RMS, 88 dB", "Crossover: 146 × 96 × 39mm · 12 dB Slope", "Impedance: 4 Ohm"],
    compatibility: "Vehicles with 6.5\" door speaker mounts + A-pillar/dash mids",
    images: ["assets/images/catalogue/speaker-3way-components.jpg"]
  },
  {
    id: "racex-speaker-2way-62c",
    slug: "racex-model-62c-2-way-component-speakers",
    name: "RACEX Model 62C 2-Way Component Speakers (100W RMS)",
    brand: "RACEX",
    category: "Car Speakers",
    summary: "Model 62C · 6.5\" Glass Fibre Woofer · 25mm Tweeters · 12dB Crossovers",
    description:
      "RACEX Model 62C 2-Way component speaker kit with 100W RMS 6.5\" Glass Fibre Cone woofers, 25mm tweeters and 12dB passive crossover networks.",
    price: 800000,
    mrpPaise: 800000,
    stock: 9,
    featured: true,
    recommended: false,
    variants: ["Model 62C (6.5\" Component Set)"],
    specs: ["Output Power: 100W RMS (Woofer) / 20W RMS (Tweeter)", "Cone: 6.5\" Glass Fibre · Butyl Rubber Surround", "Sensitivity: 89 dB · Impedance: 4 Ohm", "Frequency: 65 – 13,000 Hz (Woofer) / 1350 – 20,000 Hz (Tweeter)"],
    compatibility: "Standard 6.5\" car door speaker openings",
    images: ["assets/images/catalogue/speaker-2way-62c.jpg"]
  },
  {
    id: "racex-speaker-2way-60c",
    slug: "racex-model-60c-2-way-coaxial-speakers",
    name: "RACEX Model 60C 2-Way Coaxial Speakers (100W RMS)",
    brand: "RACEX",
    category: "Car Speakers",
    summary: "Model 60C · 6.5\" Coaxial · Silk Dome Tweeter · 100W RMS · 4 Ohms",
    description:
      "RACEX Model 60C 6.5-inch (165mm) 2-way coaxial door speakers with integrated Silk Dome tweeter, 100W RMS output power and 100–20,000 Hz response.",
    price: 450000,
    mrpPaise: 450000,
    stock: 14,
    featured: false,
    recommended: true,
    variants: ["Model 60C (6.5\" Coaxial Pair)"],
    specs: ["Size: 6.5\" (165mm) Coaxial", "Power: 100W RMS · 4 Ohms", "Tweeter: Integrated Silk Dome", "Response: 100 – 20,000 Hz · Sensitivity: 83 dB"],
    compatibility: "Direct-fit 6.5\" front and rear car door doors",
    images: ["assets/images/catalogue/speaker-2way-60c.jpg"]
  },
  {
    id: "racex-speaker-dynamat-killer",
    slug: "racex-dynamat-killer-series-speakers",
    name: "RACEX Dynamat Killer Series Speakers",
    brand: "RACEX",
    category: "Car Speakers",
    summary: "6.5\" High-Efficiency Coaxial · Red Accent Tweeter · Acoustic Surround · 4 Ohms",
    description:
      "RACEX Dynamat Killer Series car door speakers engineered for punchy mid-bass and crisp vocals with an integrated red-ring tweeter, reinforced acoustic foam mounting gasket and universal 4-ohm compatibility.",
    price: 250000,
    mrpPaise: 250000,
    stock: 16,
    featured: false,
    recommended: true,
    variants: ["Dynamat Killer Series (6.5\" Pair)"],
    specs: ["Size: 6.5\" Coaxial Door Speaker", "Impedance: 4 Ohms", "Tweeter: Integrated Red-Accent Dome", "Surround: Acoustic Foam Gasket Ring"],
    compatibility: "Direct-fit 6.5\" front and rear car door mounts",
    images: ["assets/images/catalogue/speaker-dynamat-65zx.jpg"]
  },

  // ---- Horns (1) ----
  {
    id: "racex-horn-118db",
    slug: "racex-118db-dual-tone-auto-horn",
    name: "RACEX 118dB Dual-Tone Auto Horn Set (12V)",
    brand: "RACEX",
    category: "Horns",
    summary: "118dB(A) · 400Hz / 500Hz Dual Tone · E9 Approved · 3-Year Warranty",
    description:
      "E9-certified RACEX 12V Dual-Tone Snail Auto Horn pair rated at 118dB(A) across 400Hz/500Hz frequencies with water & dust proof housing and 3-year warranty.",
    price: 300000,
    mrpPaise: 300000,
    stock: 20,
    featured: true,
    recommended: false,
    variants: ["400Hz / 500Hz Dual-Tone Pair"],
    specs: ["Voltage: 12V · 80mm Horn", "Frequencies: 400Hz Low / 500Hz High", "Loudness: 118dB(A) · E9 Approved", "Weatherproofing: Water & Dust Proof · 3-Year Warranty"],
    compatibility: "Universal 12V passenger cars & SUVs",
    images: ["assets/images/catalogue/horn-auto-118db.jpg"]
  },

  // ---- Headrests & Cushions (2) ----
  {
    id: "racex-neck-headrest-set",
    slug: "racex-neck-headrest-pillow-set",
    name: "RACEX Suede Neck Head Rest Set (Pair)",
    brand: "RACEX",
    category: "Headrests & Cushions",
    summary: "Contoured Memory Support · Set of 2 · 5 Interior Colour Finishes",
    description:
      "Ergonomic contours stitched with signature RACEX branding in soft suede upholstery, sold as a matched pair for front or rear cabin headrests.",
    price: 80000,
    mrpPaise: 80000,
    stock: 24,
    featured: false,
    recommended: true,
    variants: ["Black", "Beige", "Grey", "Brown", "Tan"],
    specs: ["Pack: Set of 2 Neck Pillows", "Finish: Soft-Touch Quilted Suede", "Colours: Black, Beige, Grey, Brown, Tan"],
    compatibility: "Universal elastic strap fitment on car headrests",
    images: ["assets/images/catalogue/pillow-neck-set.png"]
  },
  {
    id: "racex-seat-cushion-set",
    slug: "racex-seat-cushion-set-pair",
    name: "RACEX Ergonomic Seat Cushion Set (Pair)",
    brand: "RACEX",
    category: "Headrests & Cushions",
    summary: "Pressure-Relief Seat Base Cushions · Set of 2 · 5 Suede Finishes",
    description:
      "RACEX ergonomic coccyx-cutout seat cushions designed to reduce long-drive fatigue, supplied as a matched pair across five interior shades.",
    price: 120000,
    mrpPaise: 120000,
    stock: 18,
    featured: false,
    recommended: false,
    variants: ["Black", "Beige", "Tan", "Grey", "Brown"],
    specs: ["Pack: Set of 2 Seat Cushions", "Design: Contoured Coccyx Relief Cutout", "Colours: Black, Beige, Tan, Grey, Brown"],
    compatibility: "Universal fit for hatchback, sedan & SUV front seats",
    images: ["assets/images/catalogue/pillow-cushion-set.png"]
  },

  // ---- General Products (4) ----
  {
    id: "racex-general-seat-covers",
    slug: "racex-general-seat-covers",
    name: "RACEX Leatherette Seat Covers",
    brand: "RACEX",
    category: "General Products",
    summary: "Full Cabin Custom-Fit · Soft-Touch Cushioning · Easy-Clean Finish",
    description:
      "Premium quilted leatherette seat covers engineered for snug OEM-style fitment, breathable comfort and long-lasting cabin protection across hatchbacks, sedans and SUVs.",
    price: 800000,
    mrpPaise: 800000,
    stock: 12,
    featured: false,
    recommended: false,
    variants: ["Black Quilted", "Tan", "Beige", "Dual-Tone"],
    specs: ["Coverage: Complete Front & Rear Set", "Material: Soft-Touch Automotive Leatherette", "Fitment: Vehicle-Specific Custom Stitching"],
    compatibility: "Hatchbacks, Sedans & SUVs",
    images: ["assets/images/catalogue/general-seat-covers.jpg"]
  },
  {
    id: "racex-general-neck-pillows",
    slug: "racex-general-neck-pillows",
    name: "RACEX Memory-Foam Neck Pillows (Pair)",
    brand: "RACEX",
    category: "General Products",
    summary: "Ergonomic Bone-Style Support · Set of 2 · Universal Elastic Strap",
    description:
      "Contoured memory-foam car neck pillows designed to relieve cervical fatigue on daily commutes and highway drives, with soft breathable covers and secure headrest straps.",
    price: 80000,
    mrpPaise: 80000,
    stock: 30,
    featured: false,
    recommended: false,
    variants: ["Black (Pair)", "Tan (Pair)", "Beige (Pair)"],
    specs: ["Pack: Set of 2 Neck Pillows", "Core: High-Density Memory Foam", "Mount: Adjustable Elastic Strap"],
    compatibility: "Universal fit for car headrests",
    images: ["assets/images/catalogue/general-neck-pillows.jpg"]
  },
  {
    id: "racex-general-back-pillows",
    slug: "racex-general-back-pillows",
    name: "RACEX Ergonomic Back Pillows (Lumbar Support)",
    brand: "RACEX",
    category: "General Products",
    summary: "Contoured Lumbar Curve · Memory Foam · Breathable Mesh Cover",
    description:
      "Sculpted lumbar back support cushion that cradles the lower spine to reduce back strain during long journeys while keeping a sleek matte black interior finish.",
    price: 120000,
    mrpPaise: 120000,
    stock: 22,
    featured: false,
    recommended: false,
    variants: ["Matte Black", "Charcoal Grey"],
    specs: ["Support: Full Lower-Back & Lumbar Contour", "Core: Slow-Rebound Memory Foam", "Cover: Removable Washable Fabric"],
    compatibility: "Universal fit for front car seats",
    images: ["assets/images/catalogue/general-back-pillows.jpg"]
  },
  {
    id: "racex-general-floor-mats",
    slug: "racex-general-floor-mats",
    name: "RACEX 7D Diamond-Stitched Floor Mats",
    brand: "RACEX",
    category: "General Products",
    summary: "Waterproof Multi-Layer · Raised Edges · Anti-Slip Heel Pad",
    description:
      "Custom-contour 7D diamond-stitched leatherette floor mats featuring high-edge spill protection, reinforced driver heel pad and easy wipe-clean maintenance.",
    price: 350000,
    mrpPaise: 350000,
    stock: 15,
    featured: false,
    recommended: false,
    variants: ["Black / Silver Stitch", "Black / Gold Stitch", "Tan / Black"],
    specs: ["Coverage: Front & Rear Cabin Footwells", "Pattern: Diamond-Quilted 7D Leatherette", "Features: Waterproof, Anti-Slip & Reinforced Heel Pad"],
    compatibility: "Hatchbacks, Sedans & SUVs",
    images: ["assets/images/catalogue/general-floor-mats.jpg"]
  }
];


// ---- Full Glossy Android Frames Collection from PDF (215 additional unique priced listings) ----
(function () {
  const ACCURATE_ANDROID_FRAMES = [
    {
      "id": "racex-frame-pdf-001",
      "slug": "racex-frame-pdf-001-suzuki-9-a-star",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki A-Star",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki A-Star.",
      "price": 187000,
      "mrpPaise": 187000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki",
        "Model(s): A-Star",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki A-Star",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-001.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "A-Star"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "maruti suzuki suzuki maruti ms a-star astar 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-002",
      "slug": "racex-frame-pdf-002-suzuki-9-wagon-r-2010-18",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Wagon R 2010–2018",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-WGR-10-18-006",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Wagon R 2010–2018. Part No: PM-MS-WGR-10-18-006.",
      "price": 175000,
      "mrpPaise": 175000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-WGR-10-18-006",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Wagon R",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Wagon R 2010–2018",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-002.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Wagon R"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-WGR-10-18-006",
      "yearRange": "2010–2018",
      "searchKeywords": "maruti suzuki suzuki maruti ms wagon r wagonr wagon r 2010-18 wagon r 2010–2018 pm-ms-wgr-10-18-006 pmmswgr1018006 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-003",
      "slug": "racex-frame-pdf-003-suzuki-9-wagon-r-2019-tm",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Wagon R 2019 (Top Model)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-WGR-19-007",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Wagon R 2019 (Top Model). Part No: PM-MS-WGR-19-007.",
      "price": 175000,
      "mrpPaise": 175000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-WGR-19-007",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Wagon R",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Wagon R 2019 (Top Model)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-003.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Wagon R"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-WGR-19-007",
      "yearRange": "2019",
      "searchKeywords": "maruti suzuki suzuki maruti ms wagon r wagonr wagon r 2019 (tm) wagon r 2019 (top model) pm-ms-wgr-19-007 pmmswgr19007 9\" 9 inch 9in 9-inch tm t/m top model"
    },
    {
      "id": "racex-frame-pdf-004",
      "slug": "racex-frame-pdf-004-suzuki-9-swift-dzire-2005-10",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Swift / Dzire 2005–2010",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Swift / Dzire 2005–2010.",
      "price": 182500,
      "mrpPaise": 182500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Swift, Dzire",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Swift / Dzire 2005–2010",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-004.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Swift",
        "Dzire"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2005–2010",
      "searchKeywords": "maruti suzuki suzuki maruti ms swift dzire swift / dzire 2005-10 swift / dzire 2005–2010 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-005",
      "slug": "racex-frame-pdf-005-suzuki-10-swift-dzire-2005-10",
      "name": "RACEX 10\" Glossy Android Frame — Maruti Suzuki Swift / Dzire 2005–2010",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Swift / Dzire 2005–2010.",
      "price": 182500,
      "mrpPaise": 182500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Swift, Dzire",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Swift / Dzire 2005–2010",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-005.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Swift",
        "Dzire"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2005–2010",
      "searchKeywords": "maruti suzuki suzuki maruti ms swift dzire swift / dzire 2005-10 swift / dzire 2005–2010 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-006",
      "slug": "racex-frame-pdf-006-suzuki-9-swift-dzire-2011-17",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Swift / Dzire 2011–2017",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-SWF-DZR-12-17-002",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Swift / Dzire 2011–2017. Part No: PM-MS-SWF-DZR-12-17-002.",
      "price": 175000,
      "mrpPaise": 175000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-SWF-DZR-12-17-002",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Swift, Dzire",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Swift / Dzire 2011–2017",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-006.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Swift",
        "Dzire"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-SWF-DZR-12-17-002",
      "yearRange": "2011–2017",
      "searchKeywords": "maruti suzuki suzuki maruti ms swift dzire swift / dzire 2011-17 swift / dzire 2011–2017 pm-ms-swf-dzr-12-17-002 pmmsswfdzr1217002 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-008",
      "slug": "racex-frame-pdf-008-suzuki-10-swift-dzire-2018",
      "name": "RACEX 10\" Glossy Android Frame — Maruti Suzuki Swift / Dzire 2018",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Swift / Dzire 2018.",
      "price": 185000,
      "mrpPaise": 185000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Swift, Dzire",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Swift / Dzire 2018",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-008.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Swift",
        "Dzire"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2018",
      "searchKeywords": "maruti suzuki suzuki maruti ms swift dzire swift / dzire 2018 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-009",
      "slug": "racex-frame-pdf-009-suzuki-9-swift-2024-b-m",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Swift 2024 Base Model",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Swift 2024 Base Model.",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Swift",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Swift 2024 Base Model",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-009.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Swift"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2024",
      "searchKeywords": "maruti suzuki suzuki maruti ms swift swift 2024 b/m swift 2024 base model 9\" 9 inch 9in 9-inch bm b/m base model"
    },
    {
      "id": "racex-frame-pdf-010",
      "slug": "racex-frame-pdf-010-suzuki-9-s-cross",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki S-Cross",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki S-Cross.",
      "price": 182000,
      "mrpPaise": 182000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki",
        "Model(s): S-Cross",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki S-Cross",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-010.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "S-Cross"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "maruti suzuki suzuki maruti ms s-cross scross 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-011",
      "slug": "racex-frame-pdf-011-suzuki-9-s-presso",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki S-Presso",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-SPRS-018",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki S-Presso. Part No: PM-MS-SPRS-018.",
      "price": 182500,
      "mrpPaise": 182500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-SPRS-018",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): S-Presso",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki S-Presso",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-011.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "S-Presso"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-SPRS-018",
      "yearRange": "",
      "searchKeywords": "maruti suzuki suzuki maruti ms s-presso spresso pm-ms-sprs-018 pmmssprs018 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-012",
      "slug": "racex-frame-pdf-012-suzuki-9-ignis",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Ignis",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-IGNIS-004",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Ignis. Part No: PM-MS-IGNIS-004.",
      "price": 175000,
      "mrpPaise": 175000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-IGNIS-004",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Ignis",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Ignis",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-012.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Ignis"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-IGNIS-004",
      "yearRange": "",
      "searchKeywords": "maruti suzuki suzuki maruti ms ignis pm-ms-ignis-004 pmmsignis004 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-013",
      "slug": "racex-frame-pdf-013-suzuki-9-old-ertiga",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Old Ertiga",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Old Ertiga.",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Ertiga",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Old Ertiga",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-013.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Ertiga"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "maruti suzuki suzuki maruti ms ertiga old ertiga 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-014",
      "slug": "racex-frame-pdf-014-suzuki-9-ertiga-2018-xl6",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Ertiga 2018 / XL6",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-N.ERT-18-011",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Ertiga 2018 / XL6. Part No: PM-MS-N.ERT-18-011.",
      "price": 175000,
      "mrpPaise": 175000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-N.ERT-18-011",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Ertiga, XL6",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Ertiga 2018 / XL6",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-014.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Ertiga",
        "XL6"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-N.ERT-18-011",
      "yearRange": "2018",
      "searchKeywords": "maruti suzuki suzuki maruti ms ertiga xl6 ertiga 2018 / xl6 pm-ms-n.ert-18-011 pmmsn.ert18011 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-015",
      "slug": "racex-frame-pdf-015-suzuki-10-ertiga-2018-2025-xl6",
      "name": "RACEX 10\" Glossy Android Frame — Maruti Suzuki Ertiga 2018–2025 / XL6",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Ertiga 2018–2025 / XL6.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Ertiga, XL6",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Ertiga 2018–2025 / XL6",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-015.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Ertiga",
        "XL6"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2018–2025",
      "searchKeywords": "maruti suzuki suzuki maruti ms ertiga xl6 ertiga 2018-2025 / xl6 ertiga 2018–2025 / xl6 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-016",
      "slug": "racex-frame-pdf-016-suzuki-9-ciaz-2016",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Ciaz 2016",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-CIA-012",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Ciaz 2016. Part No: PM-MS-CIA-012.",
      "price": 175000,
      "mrpPaise": 175000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-CIA-012",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Ciaz",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Ciaz 2016",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-016.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Ciaz"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-CIA-012",
      "yearRange": "2016",
      "searchKeywords": "maruti suzuki suzuki maruti ms ciaz ciaz 2016 pm-ms-cia-012 pmmscia012 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-017",
      "slug": "racex-frame-pdf-017-suzuki-9-celerio-small-old",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Celerio Small Old",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-CLR-S-016",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Celerio Small Old. Part No: PM-MS-CLR-S-016.",
      "price": 175000,
      "mrpPaise": 175000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-CLR-S-016",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Celerio",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Celerio Small Old",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-017.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Celerio"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-CLR-S-016",
      "yearRange": "",
      "searchKeywords": "maruti suzuki suzuki maruti ms celerio celerio small old pm-ms-clr-s-016 pmmsclrs016 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-018",
      "slug": "racex-frame-pdf-018-suzuki-9-celerio-big-old",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Celerio Big Old",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-CLR-F-015",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Celerio Big Old. Part No: PM-MS-CLR-F-015.",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-CLR-F-015",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Celerio",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Celerio Big Old",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-018.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Celerio"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-CLR-F-015",
      "yearRange": "",
      "searchKeywords": "maruti suzuki suzuki maruti ms celerio celerio big old pm-ms-clr-f-015 pmmsclrf015 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-019",
      "slug": "racex-frame-pdf-019-suzuki-9-celerio-2021-t-m-b-m",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Celerio 2021 Top Model / Base Model",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Celerio 2021 Top Model / Base Model.",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Celerio",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Celerio 2021 Top Model / Base Model",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-019.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Celerio"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2021",
      "searchKeywords": "maruti suzuki suzuki maruti ms celerio celerio 2021 t.m / b.m celerio 2021 top model / base model 9\" 9 inch 9in 9-inch bm b/m base model tm t/m top model"
    },
    {
      "id": "racex-frame-pdf-020",
      "slug": "racex-frame-pdf-020-suzuki-9-old-brezza-2015",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Old Brezza 2015",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-BRZ-16-21-001",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Old Brezza 2015. Part No: PM-MS-BRZ-16-21-001.",
      "price": 175000,
      "mrpPaise": 175000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-BRZ-16-21-001",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Brezza",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Old Brezza 2015",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-020.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Brezza"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-BRZ-16-21-001",
      "yearRange": "2015",
      "searchKeywords": "maruti suzuki suzuki maruti ms brezza old brezza 2015 pm-ms-brz-16-21-001 pmmsbrz1621001 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-021",
      "slug": "racex-frame-pdf-021-suzuki-9-brezza-2022-b-m-lxi",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Brezza 2022 Base Model (LXI)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Brezza 2022 Base Model (LXI).",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Brezza",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Brezza 2022 Base Model (LXI)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-021.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Brezza"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2022",
      "searchKeywords": "maruti suzuki suzuki maruti ms brezza brezza 2022 b.m (lxi) brezza 2022 base model (lxi) 9\" 9 inch 9in 9-inch bm b/m base model"
    },
    {
      "id": "racex-frame-pdf-022",
      "slug": "racex-frame-pdf-022-suzuki-9-brezza-2022-t-m",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Brezza 2022 Top Model",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Brezza 2022 Top Model.",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Brezza",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Brezza 2022 Top Model",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-022.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Brezza"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2022",
      "searchKeywords": "maruti suzuki suzuki maruti ms brezza brezza 2022 t.m brezza 2022 top model 9\" 9 inch 9in 9-inch tm t/m top model"
    },
    {
      "id": "racex-frame-pdf-023",
      "slug": "racex-frame-pdf-023-suzuki-10-brezza-2022-b-m",
      "name": "RACEX 10\" Glossy Android Frame — Maruti Suzuki Brezza 2022 Base Model",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Brezza 2022 Base Model.",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Brezza",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Brezza 2022 Base Model",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-023.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Brezza"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2022",
      "searchKeywords": "maruti suzuki suzuki maruti ms brezza brezza 2022 b/m brezza 2022 base model 10\" 10 inch 10in 10-inch bm b/m base model"
    },
    {
      "id": "racex-frame-pdf-024",
      "slug": "racex-frame-pdf-024-suzuki-9-grand-vitara-2022-b-m-glossy",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Grand Vitara 2022 Base Model",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Grand Vitara 2022 Base Model.",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki / Toyota",
        "Model(s): Grand Vitara",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Grand Vitara 2022 Base Model (Also fits Toyota Urban Cruiser Hyryder)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-024.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki",
        "Toyota"
      ],
      "vehicleModels": [
        "Grand Vitara",
        "Urban Cruiser Hyryder"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2022",
      "searchKeywords": "maruti suzuki toyota suzuki maruti ms grand vitara grandvitara urban cruiser hyryder urbancruiserhyryder grand vitara 2022 b/m glossy grand vitara 2022 base model 9\" 9 inch 9in 9-inch bm b/m base model"
    },
    {
      "id": "racex-frame-pdf-025",
      "slug": "racex-frame-pdf-025-suzuki-10-grand-vitara-2022-b-m-glossy",
      "name": "RACEX 10\" Glossy Android Frame — Maruti Suzuki Grand Vitara 2022 Base Model",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Grand Vitara 2022 Base Model.",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki / Toyota",
        "Model(s): Grand Vitara",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Grand Vitara 2022 Base Model (Also fits Toyota Urban Cruiser Hyryder)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-025.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki",
        "Toyota"
      ],
      "vehicleModels": [
        "Grand Vitara",
        "Urban Cruiser Hyryder"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2022",
      "searchKeywords": "maruti suzuki toyota suzuki maruti ms grand vitara grandvitara urban cruiser hyryder urbancruiserhyryder grand vitara 2022 b/m glossy grand vitara 2022 base model 10\" 10 inch 10in 10-inch bm b/m base model"
    },
    {
      "id": "racex-frame-pdf-026",
      "slug": "racex-frame-pdf-026-suzuki-9-old-baleno-glanza-2015-2021",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Old Baleno / Glanza 2015–2021",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-BLN-12-15-010",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Old Baleno / Glanza 2015–2021. Part No: PM-MS-BLN-12-15-010.",
      "price": 175000,
      "mrpPaise": 175000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-BLN-12-15-010",
        "Vehicle Make: Maruti Suzuki / Toyota",
        "Model(s): Baleno, Glanza",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Old Baleno / Glanza 2015–2021 (Also fits Toyota Glanza)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-026.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki",
        "Toyota"
      ],
      "vehicleModels": [
        "Baleno",
        "Glanza"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-BLN-12-15-010",
      "yearRange": "2015–2021",
      "searchKeywords": "maruti suzuki toyota suzuki maruti ms baleno glanza old baleno / glanza 2015-2021 old baleno / glanza 2015–2021 pm-ms-bln-12-15-010 pmmsbln1215010 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-027",
      "slug": "racex-frame-pdf-027-suzuki-10-baleno-glanza-2022-fronx",
      "name": "RACEX 10\" Glossy Android Frame — Maruti Suzuki Baleno / Glanza 2022 / Fronx",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Baleno / Glanza 2022 / Fronx.",
      "price": 202500,
      "mrpPaise": 202500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki / Toyota",
        "Model(s): Baleno, Glanza, Fronx",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Baleno / Glanza 2022 / Fronx (Also fits Toyota Glanza)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-027.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki",
        "Toyota"
      ],
      "vehicleModels": [
        "Baleno",
        "Glanza",
        "Fronx"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2022",
      "searchKeywords": "maruti suzuki toyota suzuki maruti ms baleno glanza fronx baleno / glanza 2022 / fronx 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-028",
      "slug": "racex-frame-pdf-028-suzuki-9-baleno-glanza-2022-fronx",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Baleno / Glanza 2022 / Fronx",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-BLN-22-020",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Baleno / Glanza 2022 / Fronx. Part No: PM-MS-BLN-22-020.",
      "price": 182500,
      "mrpPaise": 182500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-BLN-22-020",
        "Vehicle Make: Maruti Suzuki / Toyota",
        "Model(s): Baleno, Glanza, Fronx",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Baleno / Glanza 2022 / Fronx (Also fits Toyota Glanza)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-028.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki",
        "Toyota"
      ],
      "vehicleModels": [
        "Baleno",
        "Glanza",
        "Fronx"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-BLN-22-020",
      "yearRange": "2022",
      "searchKeywords": "maruti suzuki toyota suzuki maruti ms baleno glanza fronx baleno / glanza 2022 / fronx pm-ms-bln-22-020 pmmsbln22020 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-029",
      "slug": "racex-frame-pdf-029-suzuki-9-ritz",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Ritz",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-RTZ-019",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Ritz. Part No: PM-MS-RTZ-019.",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-RTZ-019",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Ritz",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Ritz",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-029.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Ritz"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-RTZ-019",
      "yearRange": "",
      "searchKeywords": "maruti suzuki suzuki maruti ms ritz pm-ms-rtz-019 pmmsrtz019 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-030",
      "slug": "racex-frame-pdf-030-suzuki-9-alto-k10",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Alto K10",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-ALT-K-10-009",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Alto K10. Part No: PM-MS-ALT-K-10-009.",
      "price": 182500,
      "mrpPaise": 182500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-ALT-K-10-009",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Alto K10",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Alto K10",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-030.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Alto K10"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-ALT-K-10-009",
      "yearRange": "",
      "searchKeywords": "maruti suzuki suzuki maruti ms alto k10 altok10 pm-ms-alt-k-10-009 pmmsaltk10009 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-031",
      "slug": "racex-frame-pdf-031-suzuki-9-alto-k10-2022",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Alto K10 2022",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-ALT-K-10-22-013",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Alto K10 2022. Part No: PM-MS-ALT-K-10-22-013.",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-ALT-K-10-22-013",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Alto K10",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Alto K10 2022",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-031.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Alto K10"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-ALT-K-10-22-013",
      "yearRange": "2022",
      "searchKeywords": "maruti suzuki suzuki maruti ms alto k10 altok10 alto k10 2022 pm-ms-alt-k-10-22-013 pmmsaltk1022013 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-032",
      "slug": "racex-frame-pdf-032-suzuki-9-alto-800",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Alto 800",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-ALT-800-017",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Alto 800. Part No: PM-MS-ALT-800-017.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-ALT-800-017",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Alto 800",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Alto 800",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-032.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Alto 800"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-ALT-800-017",
      "yearRange": "",
      "searchKeywords": "maruti suzuki suzuki maruti ms alto 800 alto800 pm-ms-alt-800-017 pmmsalt800017 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-033",
      "slug": "racex-frame-pdf-033-suzuki-9-ecco",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Eeco",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-ECCO-008",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Eeco. Part No: PM-MS-ECCO-008.",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-ECCO-008",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Eeco",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Eeco",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-033.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Eeco"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-ECCO-008",
      "yearRange": "",
      "searchKeywords": "maruti suzuki suzuki maruti ms eeco ecco pm-ms-ecco-008 pmmsecco008 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-034",
      "slug": "racex-frame-pdf-034-suzuki-9-sx4",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki SX4",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-SX4-005",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki SX4. Part No: PM-MS-SX4-005.",
      "price": 182000,
      "mrpPaise": 182000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-SX4-005",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): SX4",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki SX4",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-034.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "SX4"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-SX4-005",
      "yearRange": "",
      "searchKeywords": "maruti suzuki suzuki maruti ms sx4 pm-ms-sx4-005 pmmssx4005 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-035",
      "slug": "racex-frame-pdf-035-suzuki-9-jimny",
      "name": "RACEX 9\" Glossy Android Frame — Maruti Suzuki Jimny",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MS-JMY-23-014",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Maruti Suzuki Jimny. Part No: PM-MS-JMY-23-014.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MS-JMY-23-014",
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Jimny",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Jimny",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-035.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Jimny"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MS-JMY-23-014",
      "yearRange": "",
      "searchKeywords": "maruti suzuki suzuki maruti ms jimny pm-ms-jmy-23-014 pmmsjmy23014 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-036",
      "slug": "racex-frame-pdf-036-hyundai-9-i-20-2008-2011-auto",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai i20 2008–2011 (Auto)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-I20-2008-002",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai i20 2008–2011 (Auto). Part No: PM-HY-I20-2008-002.",
      "price": 197500,
      "mrpPaise": 197500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-I20-2008-002",
        "Vehicle Make: Hyundai",
        "Model(s): i20",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai i20 2008–2011 (Auto)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-036.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "i20"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-I20-2008-002",
      "yearRange": "2008–2011",
      "searchKeywords": "hyundai i20 i-20 2008-2011 (auto) i20 2008–2011 (auto) pm-hy-i20-2008-002 pmhyi202008002 9\" 9 inch 9in 9-inch i-20"
    },
    {
      "id": "racex-frame-pdf-037",
      "slug": "racex-frame-pdf-037-hyundai-9-i-20-2008-2011-manual",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai i20 2008–2011 (Manual)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-I20-2008-002",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai i20 2008–2011 (Manual). Part No: PM-HY-I20-2008-002.",
      "price": 197500,
      "mrpPaise": 197500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-I20-2008-002",
        "Vehicle Make: Hyundai",
        "Model(s): i20",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai i20 2008–2011 (Manual)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-037.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "i20"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-I20-2008-002",
      "yearRange": "2008–2011",
      "searchKeywords": "hyundai i20 i-20 2008-2011 (manual) i20 2008–2011 (manual) pm-hy-i20-2008-002 pmhyi202008002 9\" 9 inch 9in 9-inch i-20"
    },
    {
      "id": "racex-frame-pdf-038",
      "slug": "racex-frame-pdf-038-hyundai-9-i-20-2012-14-auto-manual",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai i20 2012–2014 Auto / Manual",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-I20-12-14-001",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai i20 2012–2014 Auto / Manual. Part No: PM-HY-I20-12-14-001.",
      "price": 197500,
      "mrpPaise": 197500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-I20-12-14-001",
        "Vehicle Make: Hyundai",
        "Model(s): i20",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai i20 2012–2014 Auto / Manual",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-038.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "i20"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-I20-12-14-001",
      "yearRange": "2012–2014",
      "searchKeywords": "hyundai i20 i-20 2012-14 auto / manual i20 2012–2014 auto / manual pm-hy-i20-12-14-001 pmhyi201214001 9\" 9 inch 9in 9-inch i-20"
    },
    {
      "id": "racex-frame-pdf-039",
      "slug": "racex-frame-pdf-039-hyundai-9-i-20-elite-2014-17",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai i20 Elite 2014–2017",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-I20-ELT-003",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai i20 Elite 2014–2017. Part No: PM-HY-I20-ELT-003.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-I20-ELT-003",
        "Vehicle Make: Hyundai",
        "Model(s): i20",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai i20 Elite 2014–2017",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-039.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "i20"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-I20-ELT-003",
      "yearRange": "2014–2017",
      "searchKeywords": "hyundai i20 i-20 elite 2014-17 i20 elite 2014–2017 pm-hy-i20-elt-003 pmhyi20elt003 9\" 9 inch 9in 9-inch i-20"
    },
    {
      "id": "racex-frame-pdf-040",
      "slug": "racex-frame-pdf-040-hyundai-9-i-20-elite-2018-19",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai i20 Elite 2018–2019",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-I20-ELT-18-004",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai i20 Elite 2018–2019. Part No: PM-HY-I20-ELT-18-004.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-I20-ELT-18-004",
        "Vehicle Make: Hyundai",
        "Model(s): i20",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai i20 Elite 2018–2019",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-040.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "i20"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-I20-ELT-18-004",
      "yearRange": "2018–2019",
      "searchKeywords": "hyundai i20 i-20 elite 2018-19 i20 elite 2018–2019 pm-hy-i20-elt-18-004 pmhyi20elt18004 9\" 9 inch 9in 9-inch i-20"
    },
    {
      "id": "racex-frame-pdf-041",
      "slug": "racex-frame-pdf-041-hyundai-9-i-20-2020",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai i20 2020",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-I20-2020-005",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai i20 2020. Part No: PM-HY-I20-2020-005.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-I20-2020-005",
        "Vehicle Make: Hyundai",
        "Model(s): i20",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai i20 2020",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-041.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "i20"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-I20-2020-005",
      "yearRange": "2020",
      "searchKeywords": "hyundai i20 i-20 2020 i20 2020 pm-hy-i20-2020-005 pmhyi202020005 9\" 9 inch 9in 9-inch i-20"
    },
    {
      "id": "racex-frame-pdf-042",
      "slug": "racex-frame-pdf-042-hyundai-9-old-creta-2015-2018",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Old Creta 2015–2018",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-CRT-O-009",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Old Creta 2015–2018. Part No: PM-HY-CRT-O-009.",
      "price": 200000,
      "mrpPaise": 200000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-CRT-O-009",
        "Vehicle Make: Hyundai",
        "Model(s): Creta",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Old Creta 2015–2018",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-042.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Creta"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-CRT-O-009",
      "yearRange": "2015–2018",
      "searchKeywords": "hyundai creta old creta 2015-2018 old creta 2015–2018 pm-hy-crt-o-009 pmhycrto009 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-043",
      "slug": "racex-frame-pdf-043-hyundai-10-old-creta-2015-2018",
      "name": "RACEX 10\" Glossy Android Frame — Hyundai Old Creta 2015–2018",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Old Creta 2015–2018.",
      "price": 200000,
      "mrpPaise": 200000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Hyundai",
        "Model(s): Creta",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Old Creta 2015–2018",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-043.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Creta"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2015–2018",
      "searchKeywords": "hyundai creta old creta 2015-2018 old creta 2015–2018 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-044",
      "slug": "racex-frame-pdf-044-hyundai-9-verna-2006-11",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Verna 2006–2011",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-O.VRN-6-11-010",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Verna 2006–2011. Part No: PM-HY-O.VRN-6-11-010.",
      "price": 202000,
      "mrpPaise": 202000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-O.VRN-6-11-010",
        "Vehicle Make: Hyundai",
        "Model(s): Verna",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Verna 2006–2011",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-044.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Verna"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-O.VRN-6-11-010",
      "yearRange": "2006–2011",
      "searchKeywords": "hyundai verna verna 2006-11 verna 2006–2011 pm-hy-o.vrn-6-11-010 pmhyo.vrn611010 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-045",
      "slug": "racex-frame-pdf-045-hyundai-9-verna-fluidic-2012-17",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Verna Fluidic 2012–2017",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-VRN-FLD-011",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Verna Fluidic 2012–2017. Part No: PM-HY-VRN-FLD-011.",
      "price": 192500,
      "mrpPaise": 192500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-VRN-FLD-011",
        "Vehicle Make: Hyundai",
        "Model(s): Verna",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Verna Fluidic 2012–2017",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-045.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Verna"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-VRN-FLD-011",
      "yearRange": "2012–2017",
      "searchKeywords": "hyundai verna verna fluidic 2012-17 verna fluidic 2012–2017 pm-hy-vrn-fld-011 pmhyvrnfld011 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-046",
      "slug": "racex-frame-pdf-046-hyundai-9-verna-2017",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Verna 2017",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Verna 2017.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Hyundai",
        "Model(s): Verna",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Verna 2017",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-046.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Verna"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2017",
      "searchKeywords": "hyundai verna verna 2017 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-047",
      "slug": "racex-frame-pdf-047-hyundai-9-verna-2021",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Verna 2021",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Verna 2021.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Hyundai",
        "Model(s): Verna",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Verna 2021",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-047.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Verna"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2021",
      "searchKeywords": "hyundai verna verna 2021 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-048",
      "slug": "racex-frame-pdf-048-hyundai-9-verna-23-full-t-m",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Verna 2023 Full Top Model",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-VRN-23-022",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Verna 2023 Full Top Model. Part No: PM-HY-VRN-23-022.",
      "price": 245000,
      "mrpPaise": 245000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-VRN-23-022",
        "Vehicle Make: Hyundai",
        "Model(s): Verna",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Verna 2023 Full Top Model",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-048.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Verna"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-VRN-23-022",
      "yearRange": "2023",
      "searchKeywords": "hyundai verna verna 23 full t/m verna 2023 full top model pm-hy-vrn-23-022 pmhyvrn23022 9\" 9 inch 9in 9-inch tm t/m top model"
    },
    {
      "id": "racex-frame-pdf-049",
      "slug": "racex-frame-pdf-049-hyundai-9-i-10-old",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai i10 Old",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-O.I-10GRN-012",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai i10 Old. Part No: PM-HY-O.I-10GRN-012.",
      "price": 187000,
      "mrpPaise": 187000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-O.I-10GRN-012",
        "Vehicle Make: Hyundai",
        "Model(s): i10",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai i10 Old",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-049.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "i10"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-O.I-10GRN-012",
      "yearRange": "",
      "searchKeywords": "hyundai i10 i-10 old i10 old pm-hy-o.i-10grn-012 pmhyo.i10grn012 9\" 9 inch 9in 9-inch i-10"
    },
    {
      "id": "racex-frame-pdf-050",
      "slug": "racex-frame-pdf-050-hyundai-9-i-10-grand-2024",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai i10 Grand 2024",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-I-10.GRN-013",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai i10 Grand 2024. Part No: PM-HY-I-10.GRN-013.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-I-10.GRN-013",
        "Vehicle Make: Hyundai",
        "Model(s): Grand i10 Nios",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai i10 Grand 2024",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-050.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Grand i10 Nios"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-I-10.GRN-013",
      "yearRange": "2024",
      "searchKeywords": "hyundai grand i10 nios grandi10nios i-10 grand 2024 i10 grand 2024 pm-hy-i-10.grn-013 pmhyi10.grn013 9\" 9 inch 9in 9-inch i-10"
    },
    {
      "id": "racex-frame-pdf-051",
      "slug": "racex-frame-pdf-051-hyundai-9-tucson",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Tucson",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-TUC-019",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Tucson. Part No: PM-HY-TUC-019.",
      "price": 222500,
      "mrpPaise": 222500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-TUC-019",
        "Vehicle Make: Hyundai",
        "Model(s): Tucson",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Tucson",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-051.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Tucson"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-TUC-019",
      "yearRange": "",
      "searchKeywords": "hyundai tucson pm-hy-tuc-019 pmhytuc019 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-052",
      "slug": "racex-frame-pdf-052-hyundai-9-elantra-2007-13",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Elantra 2007–2013",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Elantra 2007–2013.",
      "price": 220000,
      "mrpPaise": 220000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Hyundai",
        "Model(s): Elantra",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Elantra 2007–2013",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-052.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Elantra"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2007–2013",
      "searchKeywords": "hyundai elantra elantra 2007-13 elantra 2007–2013 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-053",
      "slug": "racex-frame-pdf-053-hyundai-9-elantra-2013-16",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Elantra 2013–2016",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-ELN-14-16-007",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Elantra 2013–2016. Part No: PM-HY-ELN-14-16-007.",
      "price": 222500,
      "mrpPaise": 222500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-ELN-14-16-007",
        "Vehicle Make: Hyundai",
        "Model(s): Elantra",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Elantra 2013–2016",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-053.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Elantra"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-ELN-14-16-007",
      "yearRange": "2013–2016",
      "searchKeywords": "hyundai elantra elantra 2013-16 elantra 2013–2016 pm-hy-eln-14-16-007 pmhyeln1416007 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-054",
      "slug": "racex-frame-pdf-054-hyundai-9-elantra-2017",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Elantra 2017",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-ELN-17-008",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Elantra 2017. Part No: PM-HY-ELN-17-008.",
      "price": 222500,
      "mrpPaise": 222500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-ELN-17-008",
        "Vehicle Make: Hyundai",
        "Model(s): Elantra",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Elantra 2017",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-054.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Elantra"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-ELN-17-008",
      "yearRange": "2017",
      "searchKeywords": "hyundai elantra elantra 2017 pm-hy-eln-17-008 pmhyeln17008 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-055",
      "slug": "racex-frame-pdf-055-hyundai-9-santafe-2006-10",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Santa Fe 2006–2010",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Santa Fe 2006–2010.",
      "price": 220000,
      "mrpPaise": 220000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Hyundai",
        "Model(s): Santa Fe",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Santa Fe 2006–2010",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-055.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Santa Fe"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2006–2010",
      "searchKeywords": "hyundai santa fe santafe santafe 2006-10 santa fe 2006–2010 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-056",
      "slug": "racex-frame-pdf-056-hyundai-9-santafe-2011-14",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Santa Fe 2011–2014",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-N.SNT-016",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Santa Fe 2011–2014. Part No: PM-HY-N.SNT-016.",
      "price": 220000,
      "mrpPaise": 220000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-N.SNT-016",
        "Vehicle Make: Hyundai",
        "Model(s): Santa Fe",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Santa Fe 2011–2014",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-056.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Santa Fe"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-N.SNT-016",
      "yearRange": "2011–2014",
      "searchKeywords": "hyundai santa fe santafe santafe 2011-14 santa fe 2011–2014 pm-hy-n.snt-016 pmhyn.snt016 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-057",
      "slug": "racex-frame-pdf-057-hyundai-9-old-santro-xing",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Old Santro Xing",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-O.SNT-XNG-015",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Old Santro Xing. Part No: PM-HY-O.SNT-XNG-015.",
      "price": 188000,
      "mrpPaise": 188000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-O.SNT-XNG-015",
        "Vehicle Make: Hyundai",
        "Model(s): Santro",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Old Santro Xing",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-057.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Santro"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-O.SNT-XNG-015",
      "yearRange": "",
      "searchKeywords": "hyundai santro old santro xing pm-hy-o.snt-xng-015 pmhyo.sntxng015 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-058",
      "slug": "racex-frame-pdf-058-hyundai-9-new-santro-2018",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai New Santro 2018",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-N.SNT-014",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai New Santro 2018. Part No: PM-HY-N.SNT-014.",
      "price": 202500,
      "mrpPaise": 202500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-N.SNT-014",
        "Vehicle Make: Hyundai",
        "Model(s): Santro",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai New Santro 2018",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-058.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Santro"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-N.SNT-014",
      "yearRange": "2018",
      "searchKeywords": "hyundai santro new santro 2018 pm-hy-n.snt-014 pmhyn.snt014 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-059",
      "slug": "racex-frame-pdf-059-hyundai-9-eon",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Eon",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-EON-017",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Eon. Part No: PM-HY-EON-017.",
      "price": 202500,
      "mrpPaise": 202500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-EON-017",
        "Vehicle Make: Hyundai",
        "Model(s): Eon",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Eon",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-059.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Eon"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-EON-017",
      "yearRange": "",
      "searchKeywords": "hyundai eon pm-hy-eon-017 pmhyeon017 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-060",
      "slug": "racex-frame-pdf-060-hyundai-10-venue",
      "name": "RACEX 10\" Glossy Android Frame — Hyundai Venue",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Venue.",
      "price": 195000,
      "mrpPaise": 195000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Hyundai",
        "Model(s): Venue",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Venue",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-060.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Venue"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "hyundai venue 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-061",
      "slug": "racex-frame-pdf-061-hyundai-9-venue",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Venue",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-VNU-021",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Venue. Part No: PM-HY-VNU-021.",
      "price": 195000,
      "mrpPaise": 195000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-VNU-021",
        "Vehicle Make: Hyundai",
        "Model(s): Venue",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Venue",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-061.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Venue"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-VNU-021",
      "yearRange": "",
      "searchKeywords": "hyundai venue pm-hy-vnu-021 pmhyvnu021 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-062",
      "slug": "racex-frame-pdf-062-hyundai-9-exter-nios-aura-full-2020",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Exter / Nios / Aura Full 2020",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-NOS/AUR-018",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Exter / Nios / Aura Full 2020. Part No: PM-HY-NOS/AUR-018.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-NOS/AUR-018",
        "Vehicle Make: Hyundai",
        "Model(s): Grand i10 Nios, Aura, Exter",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Exter / Nios / Aura Full 2020",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-062.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Grand i10 Nios",
        "Aura",
        "Exter"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-NOS/AUR-018",
      "yearRange": "2020",
      "searchKeywords": "hyundai grand i10 nios grandi10nios aura exter exter / nios / aura full 2020 pm-hy-nos/aur-018 pmhynos/aur018 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-063",
      "slug": "racex-frame-pdf-063-hyundai-9-exter-nios-aura-small",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Exter / Nios / Aura Small",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Exter / Nios / Aura Small.",
      "price": 185000,
      "mrpPaise": 185000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Hyundai",
        "Model(s): Grand i10 Nios, Aura, Exter",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Exter / Nios / Aura Small",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-063.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Grand i10 Nios",
        "Aura",
        "Exter"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "hyundai grand i10 nios grandi10nios aura exter exter / nios / aura small 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-065",
      "slug": "racex-frame-pdf-065-hyundai-10-creta-2020",
      "name": "RACEX 10\" Glossy Android Frame — Hyundai Creta 2020",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Creta 2020.",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Hyundai",
        "Model(s): Creta",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Creta 2020",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-065.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Creta"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2020",
      "searchKeywords": "hyundai creta creta 2020 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-066",
      "slug": "racex-frame-pdf-066-hyundai-9-creta-2024-alcazar",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Creta 2024 / Alcazar",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HY-N.CRT-24-023",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Creta 2024 / Alcazar. Part No: PM-HY-N.CRT-24-023.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HY-N.CRT-24-023",
        "Vehicle Make: Hyundai",
        "Model(s): Creta, Alcazar",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Creta 2024 / Alcazar",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-066.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Creta",
        "Alcazar"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HY-N.CRT-24-023",
      "yearRange": "2024",
      "searchKeywords": "hyundai creta alcazar creta 2024 / alcazar pm-hy-n.crt-24-023 pmhyn.crt24023 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-067",
      "slug": "racex-frame-pdf-067-hyundai-10-creta-2024-alcazar",
      "name": "RACEX 10\" Glossy Android Frame — Hyundai Creta 2024 / Alcazar",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Creta 2024 / Alcazar.",
      "price": 240000,
      "mrpPaise": 240000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Hyundai",
        "Model(s): Creta, Alcazar",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Creta 2024 / Alcazar",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-067.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Creta",
        "Alcazar"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2024",
      "searchKeywords": "hyundai creta alcazar creta 2024 / alcazar 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-068",
      "slug": "racex-frame-pdf-068-hyundai-creta-sony-8000",
      "name": "RACEX Sony 8000 Android Frame — Hyundai Creta",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "Sony XAV-AX8000 / 8100 Fitment · With Harness Coupler",
      "description": "Custom-moulded glossy black fascia frame engineered for Sony XAV-AX8000 / AX8100 head units in Hyundai Creta.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "Sony 8000/8100 Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Hyundai",
        "Model(s): Creta",
        "Screen Size: Sony XAV-AX8000 / AX8100",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Custom Glossy Fascia Frame for Sony XAV-AX8000 / AX8100"
      ],
      "compatibility": "Verified Fit: Hyundai Creta (Sony XAV-AX8000)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-068.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Creta"
      ],
      "screenSize": "Sony 8000/8100",
      "frameType": "Sony 8000 / 8100 Frame",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "hyundai creta creta sony 8000 sony 8000/8100 sony 8000 8100 ax8000 ax8100"
    },
    {
      "id": "racex-frame-pdf-069",
      "slug": "racex-frame-pdf-069-hyundai-9-xcent",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Xcent",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Xcent.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Hyundai",
        "Model(s): Xcent",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Xcent",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-069.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Xcent"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "hyundai xcent 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-070",
      "slug": "racex-frame-pdf-070-hyundai-9-old-accent",
      "name": "RACEX 9\" Glossy Android Frame — Hyundai Old Accent",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Hyundai Old Accent.",
      "price": 242500,
      "mrpPaise": 242500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Hyundai",
        "Model(s): Accent",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Hyundai Old Accent",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-070.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Accent"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "hyundai accent old accent 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-071",
      "slug": "racex-frame-pdf-071-honda-10-civic-2006-11",
      "name": "RACEX 10\" Glossy Android Frame — Honda Civic 2006–2011",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-HO-CVC-003",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Honda Civic 2006–2011. Part No: PM-HO-CVC-003.",
      "price": 212500,
      "mrpPaise": 212500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HO-CVC-003",
        "Vehicle Make: Honda",
        "Model(s): Civic",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Honda Civic 2006–2011",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-071.jpg"
      ],
      "vehicleMake": [
        "Honda"
      ],
      "vehicleModels": [
        "Civic"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HO-CVC-003",
      "yearRange": "2006–2011",
      "searchKeywords": "honda civic civic 2006-11 civic 2006–2011 pm-ho-cvc-003 pmhocvc003 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-072",
      "slug": "racex-frame-pdf-072-honda-9-civic-2018",
      "name": "RACEX 9\" Glossy Android Frame — Honda Civic 2018",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Honda Civic 2018.",
      "price": 200000,
      "mrpPaise": 200000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Honda",
        "Model(s): Civic",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Honda Civic 2018",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-072.jpg"
      ],
      "vehicleMake": [
        "Honda"
      ],
      "vehicleModels": [
        "Civic"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2018",
      "searchKeywords": "honda civic civic 2018 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-073",
      "slug": "racex-frame-pdf-073-honda-9-city-zx-2004-08",
      "name": "RACEX 9\" Glossy Android Frame — Honda City ZX 2004–2008",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Honda City ZX 2004–2008.",
      "price": 205000,
      "mrpPaise": 205000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Honda",
        "Model(s): City",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Honda City ZX 2004–2008",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-073.jpg"
      ],
      "vehicleMake": [
        "Honda"
      ],
      "vehicleModels": [
        "City"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2004–2008",
      "searchKeywords": "honda city city zx 2004-08 city zx 2004–2008 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-074",
      "slug": "racex-frame-pdf-074-honda-10-city-i-vtec-2008-2013",
      "name": "RACEX 10\" Glossy Android Frame — Honda City i-VTEC 2008–2013",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-HO-CTY-08-13-010",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Honda City i-VTEC 2008–2013. Part No: PM-HO-CTY-08-13-010.",
      "price": 207500,
      "mrpPaise": 207500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HO-CTY-08-13-010",
        "Vehicle Make: Honda",
        "Model(s): City",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Honda City i-VTEC 2008–2013",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-074.jpg"
      ],
      "vehicleMake": [
        "Honda"
      ],
      "vehicleModels": [
        "City"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HO-CTY-08-13-010",
      "yearRange": "2008–2013",
      "searchKeywords": "honda city city i-vtec 2008-2013 city i-vtec 2008–2013 pm-ho-cty-08-13-010 pmhocty0813010 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-075",
      "slug": "racex-frame-pdf-075-honda-9-brio-mobilio-amaze-2012",
      "name": "RACEX 9\" Glossy Android Frame — Honda Brio / Mobilio / Amaze 2012",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HO-O.AMZ-007",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Honda Brio / Mobilio / Amaze 2012. Part No: PM-HO-O.AMZ-007.",
      "price": 185000,
      "mrpPaise": 185000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HO-O.AMZ-007",
        "Vehicle Make: Honda",
        "Model(s): Brio, Mobilio, Amaze",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Honda Brio / Mobilio / Amaze 2012",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-075.jpg"
      ],
      "vehicleMake": [
        "Honda"
      ],
      "vehicleModels": [
        "Brio",
        "Mobilio",
        "Amaze"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HO-O.AMZ-007",
      "yearRange": "2012",
      "searchKeywords": "honda brio mobilio amaze brio / mobilio / amaze 2012 pm-ho-o.amz-007 pmhoo.amz007 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-076",
      "slug": "racex-frame-pdf-076-honda-10-old-jazz",
      "name": "RACEX 10\" Glossy Android Frame — Honda Old Jazz",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-HO-O.JAZ-004",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Honda Old Jazz. Part No: PM-HO-O.JAZ-004.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HO-O.JAZ-004",
        "Vehicle Make: Honda",
        "Model(s): Jazz",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Honda Old Jazz",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-076.jpg"
      ],
      "vehicleMake": [
        "Honda"
      ],
      "vehicleModels": [
        "Jazz"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HO-O.JAZ-004",
      "yearRange": "",
      "searchKeywords": "honda jazz old jazz pm-ho-o.jaz-004 pmhoo.jaz004 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-077",
      "slug": "racex-frame-pdf-077-honda-9-old-crv",
      "name": "RACEX 9\" Glossy Android Frame — Honda Old CR-V",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HO-O.CRV-002",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Honda Old CR-V. Part No: PM-HO-O.CRV-002.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HO-O.CRV-002",
        "Vehicle Make: Honda",
        "Model(s): CR-V",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Honda Old CR-V",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-077.jpg"
      ],
      "vehicleMake": [
        "Honda"
      ],
      "vehicleModels": [
        "CR-V"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HO-O.CRV-002",
      "yearRange": "",
      "searchKeywords": "honda cr-v crv old crv old cr-v pm-ho-o.crv-002 pmhoo.crv002 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-078",
      "slug": "racex-frame-pdf-078-honda-10-new-crv",
      "name": "RACEX 10\" Glossy Android Frame — Honda New CR-V",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-HO-N.CRV-001",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Honda New CR-V. Part No: PM-HO-N.CRV-001.",
      "price": 212500,
      "mrpPaise": 212500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HO-N.CRV-001",
        "Vehicle Make: Honda",
        "Model(s): CR-V",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Honda New CR-V",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-078.jpg"
      ],
      "vehicleMake": [
        "Honda"
      ],
      "vehicleModels": [
        "CR-V"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HO-N.CRV-001",
      "yearRange": "",
      "searchKeywords": "honda cr-v crv new crv new cr-v pm-ho-n.crv-001 pmhon.crv001 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-079",
      "slug": "racex-frame-pdf-079-honda-9-old-accord-canbus",
      "name": "RACEX 9\" Glossy Android Frame — Honda Old Accord (+ CANBUS)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · CANBUS Included · Part PM-HO-O.ACRD-04-07-011",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring harness and CANBUS decoder box tailored for Honda Old Accord. Part No: PM-HO-O.ACRD-04-07-011.",
      "price": 362500,
      "mrpPaise": 362500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black + CANBUS"
      ],
      "specs": [
        "Part No: PM-HO-O.ACRD-04-07-011",
        "Vehicle Make: Honda",
        "Model(s): Accord",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame, Wiring Harness & CANBUS Decoder Box",
        "CANBUS Decoder: Included"
      ],
      "compatibility": "Verified Fit: Honda Old Accord",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-079.jpg"
      ],
      "vehicleMake": [
        "Honda"
      ],
      "vehicleModels": [
        "Accord"
      ],
      "screenSize": "9\"",
      "frameType": "With CANBUS Decoder",
      "hasCanbus": true,
      "partNo": "PM-HO-O.ACRD-04-07-011",
      "yearRange": "",
      "searchKeywords": "honda accord old accord + canbus old accord pm-ho-o.acrd-04-07-011 pmhoo.acrd0407011 9\" 9 inch 9in 9-inch canbus can bus"
    },
    {
      "id": "racex-frame-pdf-080",
      "slug": "racex-frame-pdf-080-honda-10-new-accord-canbus",
      "name": "RACEX 10\" Glossy Android Frame — Honda New Accord (+ CANBUS)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · CANBUS Included · Part PM-HO-N.ACRD-18-012",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring harness and CANBUS decoder box tailored for Honda New Accord. Part No: PM-HO-N.ACRD-18-012.",
      "price": 307500,
      "mrpPaise": 307500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black + CANBUS"
      ],
      "specs": [
        "Part No: PM-HO-N.ACRD-18-012",
        "Vehicle Make: Honda",
        "Model(s): Accord",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame, Wiring Harness & CANBUS Decoder Box",
        "CANBUS Decoder: Included"
      ],
      "compatibility": "Verified Fit: Honda New Accord",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-080.jpg"
      ],
      "vehicleMake": [
        "Honda"
      ],
      "vehicleModels": [
        "Accord"
      ],
      "screenSize": "10\"",
      "frameType": "With CANBUS Decoder",
      "hasCanbus": true,
      "partNo": "PM-HO-N.ACRD-18-012",
      "yearRange": "",
      "searchKeywords": "honda accord new accord + canbus new accord pm-ho-n.acrd-18-012 pmhon.acrd18012 10\" 10 inch 10in 10-inch canbus can bus"
    },
    {
      "id": "racex-frame-pdf-081",
      "slug": "racex-frame-pdf-081-honda-10-city-i-dtec-2014-glossy",
      "name": "RACEX 10\" Glossy Android Frame — Honda City i-DTEC 2014",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-HO-CTY-14-19-008",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Honda City i-DTEC 2014. Part No: PM-HO-CTY-14-19-008.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HO-CTY-14-19-008",
        "Vehicle Make: Honda",
        "Model(s): City",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Honda City i-DTEC 2014",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-081.jpg"
      ],
      "vehicleMake": [
        "Honda"
      ],
      "vehicleModels": [
        "City"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HO-CTY-14-19-008",
      "yearRange": "2014",
      "searchKeywords": "honda city city i-dtec 2014 glossy city i-dtec 2014 pm-ho-cty-14-19-008 pmhocty1419008 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-082",
      "slug": "racex-frame-pdf-082-honda-9-brv-amaze-2016-glossy",
      "name": "RACEX 9\" Glossy Android Frame — Honda BR-V / Amaze 2016",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HO-BRV-006",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Honda BR-V / Amaze 2016. Part No: PM-HO-BRV-006.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HO-BRV-006",
        "Vehicle Make: Honda",
        "Model(s): Amaze, BR-V",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Honda BR-V / Amaze 2016",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-082.jpg"
      ],
      "vehicleMake": [
        "Honda"
      ],
      "vehicleModels": [
        "Amaze",
        "BR-V"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HO-BRV-006",
      "yearRange": "2016",
      "searchKeywords": "honda amaze br-v brv brv / amaze 2016 glossy br-v / amaze 2016 pm-ho-brv-006 pmhobrv006 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-083",
      "slug": "racex-frame-pdf-083-honda-9-amaze-2018-2019-glossy",
      "name": "RACEX 9\" Glossy Android Frame — Honda Amaze 2018–2019",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HO-AMZ-18-009",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Honda Amaze 2018–2019. Part No: PM-HO-AMZ-18-009.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HO-AMZ-18-009",
        "Vehicle Make: Honda",
        "Model(s): Amaze",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Honda Amaze 2018–2019",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-083.jpg"
      ],
      "vehicleMake": [
        "Honda"
      ],
      "vehicleModels": [
        "Amaze"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HO-AMZ-18-009",
      "yearRange": "2018–2019",
      "searchKeywords": "honda amaze amaze 2018-2019 glossy amaze 2018–2019 pm-ho-amz-18-009 pmhoamz18009 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-084",
      "slug": "racex-frame-pdf-084-honda-9-new-jazz-wrv-glossy",
      "name": "RACEX 9\" Glossy Android Frame — Honda New Jazz / WR-V",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-HO-N.JAZ-005",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Honda New Jazz / WR-V. Part No: PM-HO-N.JAZ-005.",
      "price": 195000,
      "mrpPaise": 195000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-HO-N.JAZ-005",
        "Vehicle Make: Honda",
        "Model(s): Jazz, WR-V",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Honda New Jazz / WR-V",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-084.jpg"
      ],
      "vehicleMake": [
        "Honda"
      ],
      "vehicleModels": [
        "Jazz",
        "WR-V"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-HO-N.JAZ-005",
      "yearRange": "",
      "searchKeywords": "honda jazz wr-v wrv new jazz / wrv glossy new jazz / wr-v pm-ho-n.jaz-005 pmhon.jaz005 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-086",
      "slug": "racex-frame-pdf-086-toyota-9-innova-manual-auto-2007-11-ind",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Innova (Manual/Auto) 2007–2011 (Indian Spec)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-O.INV-08-11-003",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Innova (Manual/Auto) 2007–2011 (Indian Spec). Part No: PM-TYT-O.INV-08-11-003.",
      "price": 197500,
      "mrpPaise": 197500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-O.INV-08-11-003",
        "Vehicle Make: Toyota",
        "Model(s): Innova",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Innova (Manual/Auto) 2007–2011 (Indian Spec)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-086.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Innova"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-O.INV-08-11-003",
      "yearRange": "2007–2011",
      "searchKeywords": "toyota innova innova (manual/auto) 2007-11 ind innova (manual/auto) 2007–2011 (indian spec) pm-tyt-o.inv-08-11-003 pmtyto.inv0811003 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-087",
      "slug": "racex-frame-pdf-087-toyota-9-innova-manual-auto-2012-14-ind",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Innova (Manual/Auto) 2012–2014 (Indian Spec)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-O.INV-12-15-004",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Innova (Manual/Auto) 2012–2014 (Indian Spec). Part No: PM-TYT-O.INV-12-15-004.",
      "price": 197500,
      "mrpPaise": 197500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-O.INV-12-15-004",
        "Vehicle Make: Toyota",
        "Model(s): Innova",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Innova (Manual/Auto) 2012–2014 (Indian Spec)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-087.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Innova"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-O.INV-12-15-004",
      "yearRange": "2012–2014",
      "searchKeywords": "toyota innova innova (manual/auto) 2012-14 ind innova (manual/auto) 2012–2014 (indian spec) pm-tyt-o.inv-12-15-004 pmtyto.inv1215004 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-088",
      "slug": "racex-frame-pdf-088-toyota-9-innova-ac-side-vent",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Innova AC Side Vent",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Innova AC Side Vent.",
      "price": 185000,
      "mrpPaise": 185000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Toyota",
        "Model(s): Innova",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Innova AC Side Vent",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-088.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Innova"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "toyota innova innova ac side vent 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-089",
      "slug": "racex-frame-pdf-089-toyota-9-innova-manual-auto-2007-11-imp",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Innova (Manual/Auto) 2007–2011 (Imported Spec)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Innova (Manual/Auto) 2007–2011 (Imported Spec).",
      "price": 212500,
      "mrpPaise": 212500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Toyota",
        "Model(s): Innova",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Innova (Manual/Auto) 2007–2011 (Imported Spec)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-089.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Innova"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2007–2011",
      "searchKeywords": "toyota innova innova (manual/auto) 2007-11 imp innova (manual/auto) 2007–2011 (imported spec) 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-090",
      "slug": "racex-frame-pdf-090-toyota-9-innova-manual-auto-2012-14-imp",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Innova (Manual/Auto) 2012–2014 (Imported Spec)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Innova (Manual/Auto) 2012–2014 (Imported Spec).",
      "price": 212500,
      "mrpPaise": 212500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Toyota",
        "Model(s): Innova",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Innova (Manual/Auto) 2012–2014 (Imported Spec)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-090.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Innova"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2012–2014",
      "searchKeywords": "toyota innova innova (manual/auto) 2012-14 imp innova (manual/auto) 2012–2014 (imported spec) 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-091",
      "slug": "racex-frame-pdf-091-toyota-9-innova-crysta",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Innova Crysta",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-INV-CRY-005",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Innova Crysta. Part No: PM-TYT-INV-CRY-005.",
      "price": 195000,
      "mrpPaise": 195000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-INV-CRY-005",
        "Vehicle Make: Toyota",
        "Model(s): Innova Crysta",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Innova Crysta",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-091.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Innova Crysta"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-INV-CRY-005",
      "yearRange": "",
      "searchKeywords": "toyota innova crysta innovacrysta pm-tyt-inv-cry-005 pmtytinvcry005 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-092",
      "slug": "racex-frame-pdf-092-toyota-10-innova-crysta",
      "name": "RACEX 10\" Glossy Android Frame — Toyota Innova Crysta",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Innova Crysta.",
      "price": 200000,
      "mrpPaise": 200000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Toyota",
        "Model(s): Innova Crysta",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Innova Crysta",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-092.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Innova Crysta"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "toyota innova crysta innovacrysta 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-093",
      "slug": "racex-frame-pdf-093-toyota-9-corolla-2003-08-small",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Corolla 2003–2008 (Small)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-O.CRL-008",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Corolla 2003–2008 (Small). Part No: PM-TYT-O.CRL-008.",
      "price": 195000,
      "mrpPaise": 195000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-O.CRL-008",
        "Vehicle Make: Toyota",
        "Model(s): Corolla",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Corolla 2003–2008 (Small)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-093.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Corolla"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-O.CRL-008",
      "yearRange": "2003–2008",
      "searchKeywords": "toyota corolla corolla 2003-08 (small) corolla 2003–2008 (small) pm-tyt-o.crl-008 pmtyto.crl008 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-094",
      "slug": "racex-frame-pdf-094-toyota-10-corolla-2003-08-full",
      "name": "RACEX 10\" Glossy Android Frame — Toyota Corolla 2003–2008 Full",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Corolla 2003–2008 Full.",
      "price": 212500,
      "mrpPaise": 212500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Toyota",
        "Model(s): Corolla",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Corolla 2003–2008 Full",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-094.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Corolla"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2003–2008",
      "searchKeywords": "toyota corolla corolla 2003-08 full corolla 2003–2008 full 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-095",
      "slug": "racex-frame-pdf-095-toyota-9-corolla-altis-2008-12-t-1",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Corolla Altis 2008–2012 T-1",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-ALTS-2008-12-020",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Corolla Altis 2008–2012 T-1. Part No: PM-TYT-ALTS-2008-12-020.",
      "price": 200000,
      "mrpPaise": 200000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-ALTS-2008-12-020",
        "Vehicle Make: Toyota",
        "Model(s): Corolla Altis",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Corolla Altis 2008–2012 T-1",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-095.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Corolla Altis"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-ALTS-2008-12-020",
      "yearRange": "2008–2012",
      "searchKeywords": "toyota corolla altis corollaaltis corolla altis 2008-12 t-1 corolla altis 2008–2012 t-1 pm-tyt-alts-2008-12-020 pmtytalts200812020 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-096",
      "slug": "racex-frame-pdf-096-toyota-9-prius",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Prius",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-PRS-015",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Prius. Part No: PM-TYT-PRS-015.",
      "price": 215000,
      "mrpPaise": 215000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-PRS-015",
        "Vehicle Make: Toyota",
        "Model(s): Prius",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Prius",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-096.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Prius"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-PRS-015",
      "yearRange": "",
      "searchKeywords": "toyota prius pm-tyt-prs-015 pmtytprs015 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-097",
      "slug": "racex-frame-pdf-097-toyota-9-camry-2003-06",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Camry 2003–2006",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-O.CMRY-007",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Camry 2003–2006. Part No: PM-TYT-O.CMRY-007.",
      "price": 215000,
      "mrpPaise": 215000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-O.CMRY-007",
        "Vehicle Make: Toyota",
        "Model(s): Camry",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Camry 2003–2006",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-097.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Camry"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-O.CMRY-007",
      "yearRange": "2003–2006",
      "searchKeywords": "toyota camry camry 2003-06 camry 2003–2006 pm-tyt-o.cmry-007 pmtyto.cmry007 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-098",
      "slug": "racex-frame-pdf-098-toyota-9-camry-2006-12",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Camry 2006–2012",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-CMR-2009-019",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Camry 2006–2012. Part No: PM-TYT-CMR-2009-019.",
      "price": 215000,
      "mrpPaise": 215000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-CMR-2009-019",
        "Vehicle Make: Toyota",
        "Model(s): Camry",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Camry 2006–2012",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-098.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Camry"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-CMR-2009-019",
      "yearRange": "2006–2012",
      "searchKeywords": "toyota camry camry 2006-12 camry 2006–2012 pm-tyt-cmr-2009-019 pmtytcmr2009019 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-099",
      "slug": "racex-frame-pdf-099-toyota-10-camry-2014",
      "name": "RACEX 10\" Glossy Android Frame — Toyota Camry 2014",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-TYT-N.CMRY-006",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Camry 2014. Part No: PM-TYT-N.CMRY-006.",
      "price": 215000,
      "mrpPaise": 215000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-N.CMRY-006",
        "Vehicle Make: Toyota",
        "Model(s): Camry",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Camry 2014",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-099.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Camry"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-N.CMRY-006",
      "yearRange": "2014",
      "searchKeywords": "toyota camry camry 2014 pm-tyt-n.cmry-006 pmtytn.cmry006 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-100",
      "slug": "racex-frame-pdf-100-toyota-9-etios-liva",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Etios / Liva",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-ETS-016",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Etios / Liva. Part No: PM-TYT-ETS-016.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-ETS-016",
        "Vehicle Make: Toyota",
        "Model(s): Etios, Liva",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Etios / Liva",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-100.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Etios",
        "Liva"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-ETS-016",
      "yearRange": "",
      "searchKeywords": "toyota etios liva etios / liva pm-tyt-ets-016 pmtytets016 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-101",
      "slug": "racex-frame-pdf-101-toyota-9-old-glanza-urban-cruiser",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Old Glanza / Urban Cruiser",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-O.GLNZ-013",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Old Glanza / Urban Cruiser. Part No: PM-TYT-O.GLNZ-013.",
      "price": 175000,
      "mrpPaise": 175000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-O.GLNZ-013",
        "Vehicle Make: Toyota / Maruti Suzuki",
        "Model(s): Glanza, Urban Cruiser",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Old Glanza / Urban Cruiser (Also fits Maruti Suzuki Baleno)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-101.jpg"
      ],
      "vehicleMake": [
        "Toyota",
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Glanza",
        "Urban Cruiser",
        "Baleno"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-O.GLNZ-013",
      "yearRange": "",
      "searchKeywords": "toyota maruti suzuki glanza urban cruiser urbancruiser baleno old glanza / urban cruiser pm-tyt-o.glnz-013 pmtyto.glnz013 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-102",
      "slug": "racex-frame-pdf-102-toyota-9-new-glanza-2022",
      "name": "RACEX 9\" Glossy Android Frame — Toyota New Glanza 2022",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota New Glanza 2022.",
      "price": 182500,
      "mrpPaise": 182500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Toyota / Maruti Suzuki",
        "Model(s): Glanza",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota New Glanza 2022 (Also fits Maruti Suzuki Baleno)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-102.jpg"
      ],
      "vehicleMake": [
        "Toyota",
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Glanza",
        "Baleno"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2022",
      "searchKeywords": "toyota maruti suzuki glanza baleno new glanza 2022 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-103",
      "slug": "racex-frame-pdf-103-toyota-9-hyryder",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Hyryder",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-HYRY-018",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Hyryder. Part No: PM-TYT-HYRY-018.",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-HYRY-018",
        "Vehicle Make: Toyota / Maruti Suzuki",
        "Model(s): Urban Cruiser Hyryder",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Hyryder (Also fits Maruti Suzuki Grand Vitara)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-103.jpg"
      ],
      "vehicleMake": [
        "Toyota",
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Urban Cruiser Hyryder",
        "Grand Vitara"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-HYRY-018",
      "yearRange": "",
      "searchKeywords": "toyota maruti suzuki urban cruiser hyryder urbancruiserhyryder grand vitara grandvitara hyryder pm-tyt-hyry-018 pmtythyry018 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-104",
      "slug": "racex-frame-pdf-104-toyota-10-hyryder",
      "name": "RACEX 10\" Glossy Android Frame — Toyota Hyryder",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Hyryder.",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Toyota / Maruti Suzuki",
        "Model(s): Urban Cruiser Hyryder",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Hyryder (Also fits Maruti Suzuki Grand Vitara)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-104.jpg"
      ],
      "vehicleMake": [
        "Toyota",
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Urban Cruiser Hyryder",
        "Grand Vitara"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "toyota maruti suzuki urban cruiser hyryder urbancruiserhyryder grand vitara grandvitara hyryder 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-105",
      "slug": "racex-frame-pdf-105-toyota-9-prado",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Prado",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-PRD-014",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Prado. Part No: PM-TYT-PRD-014.",
      "price": 215000,
      "mrpPaise": 215000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-PRD-014",
        "Vehicle Make: Toyota",
        "Model(s): Prado",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Prado",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-105.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Prado"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-PRD-014",
      "yearRange": "",
      "searchKeywords": "toyota prado pm-tyt-prd-014 pmtytprd014 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-106",
      "slug": "racex-frame-pdf-106-toyota-9-innova-hycross-2023",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Innova Hycross 2023",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-HYC-017",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Innova Hycross 2023. Part No: PM-TYT-HYC-017.",
      "price": 202500,
      "mrpPaise": 202500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-HYC-017",
        "Vehicle Make: Toyota",
        "Model(s): Innova Hycross",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Innova Hycross 2023",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-106.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Innova Hycross"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-HYC-017",
      "yearRange": "2023",
      "searchKeywords": "toyota innova hycross innovahycross innova hycross 2023 pm-tyt-hyc-017 pmtythyc017 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-107",
      "slug": "racex-frame-pdf-107-toyota-10-camry-2006-12",
      "name": "RACEX 10\" Glossy Android Frame — Toyota Camry 2006–2012",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Camry 2006–2012.",
      "price": 215000,
      "mrpPaise": 215000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Toyota",
        "Model(s): Camry",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Camry 2006–2012",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-107.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Camry"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2006–2012",
      "searchKeywords": "toyota camry camry 2006-12 camry 2006–2012 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-108",
      "slug": "racex-frame-pdf-108-toyota-9-yaris-manual-glossy",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Yaris Manual",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-YRS-MAN-011",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Yaris Manual. Part No: PM-TYT-YRS-MAN-011.",
      "price": 212500,
      "mrpPaise": 212500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-YRS-MAN-011",
        "Vehicle Make: Toyota",
        "Model(s): Yaris",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Yaris Manual",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-108.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Yaris"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-YRS-MAN-011",
      "yearRange": "",
      "searchKeywords": "toyota yaris yaris manual glossy yaris manual pm-tyt-yrs-man-011 pmtytyrsman011 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-109",
      "slug": "racex-frame-pdf-109-toyota-9-yaris-auto-glossy",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Yaris Auto",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-YRS-AM-AC-012",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Yaris Auto. Part No: PM-TYT-YRS-AM-AC-012.",
      "price": 212500,
      "mrpPaise": 212500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-YRS-AM-AC-012",
        "Vehicle Make: Toyota",
        "Model(s): Yaris",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Yaris Auto",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-109.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Yaris"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-YRS-AM-AC-012",
      "yearRange": "",
      "searchKeywords": "toyota yaris yaris auto glossy yaris auto pm-tyt-yrs-am-ac-012 pmtytyrsamac012 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-110",
      "slug": "racex-frame-pdf-110-toyota-9-fortuner-auto-manual-ac-2008-2014-glossy",
      "name": "RACEX 9\" Glossy Android Frame — Toyota Fortuner Auto/Manual AC 2008–2014",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-O.FRTN-001",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Fortuner Auto/Manual AC 2008–2014. Part No: PM-TYT-O.FRTN-001.",
      "price": 212500,
      "mrpPaise": 212500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-O.FRTN-001",
        "Vehicle Make: Toyota",
        "Model(s): Fortuner",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Fortuner Auto/Manual AC 2008–2014",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-110.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Fortuner"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-O.FRTN-001",
      "yearRange": "2008–2014",
      "searchKeywords": "toyota fortuner fortuner auto/manual ac 2008-2014 glossy fortuner auto/manual ac 2008–2014 pm-tyt-o.frtn-001 pmtyto.frtn001 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-111",
      "slug": "racex-frame-pdf-111-toyota-9-new-fortuner-glossy",
      "name": "RACEX 9\" Glossy Android Frame — Toyota New Fortuner",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TYT-N.FRTN-002",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota New Fortuner. Part No: PM-TYT-N.FRTN-002.",
      "price": 220000,
      "mrpPaise": 220000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-N.FRTN-002",
        "Vehicle Make: Toyota",
        "Model(s): Fortuner",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota New Fortuner",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-111.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Fortuner"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-N.FRTN-002",
      "yearRange": "",
      "searchKeywords": "toyota fortuner new fortuner glossy new fortuner pm-tyt-n.frtn-002 pmtytn.frtn002 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-112",
      "slug": "racex-frame-pdf-112-toyota-10-corolla-altis-2014-2017-glossy",
      "name": "RACEX 10\" Glossy Android Frame — Toyota Corolla Altis 2014–2017",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-TYT-ALTS-2014-009",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Corolla Altis 2014–2017. Part No: PM-TYT-ALTS-2014-009.",
      "price": 225000,
      "mrpPaise": 225000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-ALTS-2014-009",
        "Vehicle Make: Toyota",
        "Model(s): Corolla Altis",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Corolla Altis 2014–2017",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-112.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Corolla Altis"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-ALTS-2014-009",
      "yearRange": "2014–2017",
      "searchKeywords": "toyota corolla altis corollaaltis corolla altis 2014-2017 glossy corolla altis 2014–2017 pm-tyt-alts-2014-009 pmtytalts2014009 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-113",
      "slug": "racex-frame-pdf-113-toyota-10-corolla-altis-2017-glossy",
      "name": "RACEX 10\" Glossy Android Frame — Toyota Corolla Altis 2017",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-TYT-ALTS-2017-010",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Toyota Corolla Altis 2017. Part No: PM-TYT-ALTS-2017-010.",
      "price": 217500,
      "mrpPaise": 217500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TYT-ALTS-2017-010",
        "Vehicle Make: Toyota",
        "Model(s): Corolla Altis",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Toyota Corolla Altis 2017",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-113.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Corolla Altis"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TYT-ALTS-2017-010",
      "yearRange": "2017",
      "searchKeywords": "toyota corolla altis corollaaltis corolla altis 2017 glossy corolla altis 2017 pm-tyt-alts-2017-010 pmtytalts2017010 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-114",
      "slug": "racex-frame-pdf-114-chevrolet-9-sail-uva",
      "name": "RACEX 9\" Glossy Android Frame — Chevrolet Sail / UVA",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-CHV-SAL-004",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Chevrolet Sail / UVA. Part No: PM-CHV-SAL-004.",
      "price": 199500,
      "mrpPaise": 199500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-CHV-SAL-004",
        "Vehicle Make: Chevrolet",
        "Model(s): Sail, U-VA",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Chevrolet Sail / UVA",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-114.jpg"
      ],
      "vehicleMake": [
        "Chevrolet"
      ],
      "vehicleModels": [
        "Sail",
        "U-VA"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-CHV-SAL-004",
      "yearRange": "",
      "searchKeywords": "chevrolet sail u-va uva sail / uva pm-chv-sal-004 pmchvsal004 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-115",
      "slug": "racex-frame-pdf-115-chevrolet-9-beat",
      "name": "RACEX 9\" Glossy Android Frame — Chevrolet Beat",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-CHV-BT-001",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Chevrolet Beat. Part No: PM-CHV-BT-001.",
      "price": 204500,
      "mrpPaise": 204500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-CHV-BT-001",
        "Vehicle Make: Chevrolet",
        "Model(s): Beat",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Chevrolet Beat",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-115.jpg"
      ],
      "vehicleMake": [
        "Chevrolet"
      ],
      "vehicleModels": [
        "Beat"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-CHV-BT-001",
      "yearRange": "",
      "searchKeywords": "chevrolet beat pm-chv-bt-001 pmchvbt001 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-116",
      "slug": "racex-frame-pdf-116-chevrolet-9-old-captiva",
      "name": "RACEX 9\" Glossy Android Frame — Chevrolet Old Captiva",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-CHV-O.CPTV-006",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Chevrolet Old Captiva. Part No: PM-CHV-O.CPTV-006.",
      "price": 214500,
      "mrpPaise": 214500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-CHV-O.CPTV-006",
        "Vehicle Make: Chevrolet",
        "Model(s): Captiva",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Chevrolet Old Captiva",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-116.jpg"
      ],
      "vehicleMake": [
        "Chevrolet"
      ],
      "vehicleModels": [
        "Captiva"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-CHV-O.CPTV-006",
      "yearRange": "",
      "searchKeywords": "chevrolet captiva old captiva pm-chv-o.cptv-006 pmchvo.cptv006 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-117",
      "slug": "racex-frame-pdf-117-chevrolet-10-new-captiva",
      "name": "RACEX 10\" Glossy Android Frame — Chevrolet New Captiva",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-CHV-CAP-002",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Chevrolet New Captiva. Part No: PM-CHV-CAP-002.",
      "price": 229500,
      "mrpPaise": 229500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-CHV-CAP-002",
        "Vehicle Make: Chevrolet",
        "Model(s): Captiva",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Chevrolet New Captiva",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-117.jpg"
      ],
      "vehicleMake": [
        "Chevrolet"
      ],
      "vehicleModels": [
        "Captiva"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-CHV-CAP-002",
      "yearRange": "",
      "searchKeywords": "chevrolet captiva new captiva pm-chv-cap-002 pmchvcap002 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-118",
      "slug": "racex-frame-pdf-118-chevrolet-10-enjoy",
      "name": "RACEX 10\" Glossy Android Frame — Chevrolet Enjoy",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-CHV-ENJ-003",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Chevrolet Enjoy. Part No: PM-CHV-ENJ-003.",
      "price": 214500,
      "mrpPaise": 214500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-CHV-ENJ-003",
        "Vehicle Make: Chevrolet",
        "Model(s): Enjoy",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Chevrolet Enjoy",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-118.jpg"
      ],
      "vehicleMake": [
        "Chevrolet"
      ],
      "vehicleModels": [
        "Enjoy"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-CHV-ENJ-003",
      "yearRange": "",
      "searchKeywords": "chevrolet enjoy pm-chv-enj-003 pmchvenj003 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-119",
      "slug": "racex-frame-pdf-119-chevrolet-9-cruze-2013-15-with-canbus",
      "name": "RACEX 9\" Glossy Android Frame — Chevrolet Cruze 2013–2015 (+ CANBUS)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · CANBUS Included · Part PM-CHV-CRZ-005",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring harness and CANBUS decoder box tailored for Chevrolet Cruze 2013–2015. Part No: PM-CHV-CRZ-005.",
      "price": 272500,
      "mrpPaise": 272500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black + CANBUS"
      ],
      "specs": [
        "Part No: PM-CHV-CRZ-005",
        "Vehicle Make: Chevrolet",
        "Model(s): Cruze",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame, Wiring Harness & CANBUS Decoder Box",
        "CANBUS Decoder: Included"
      ],
      "compatibility": "Verified Fit: Chevrolet Cruze 2013–2015",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-119.jpg"
      ],
      "vehicleMake": [
        "Chevrolet"
      ],
      "vehicleModels": [
        "Cruze"
      ],
      "screenSize": "9\"",
      "frameType": "With CANBUS Decoder",
      "hasCanbus": true,
      "partNo": "PM-CHV-CRZ-005",
      "yearRange": "2013–2015",
      "searchKeywords": "chevrolet cruze cruze 2013-15 with canbus cruze 2013–2015 pm-chv-crz-005 pmchvcrz005 9\" 9 inch 9in 9-inch canbus can bus"
    },
    {
      "id": "racex-frame-pdf-120",
      "slug": "racex-frame-pdf-120-ford-9-endeavour-old",
      "name": "RACEX 9\" Glossy Android Frame — Ford Endeavour Old",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-FRD-END-004",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Ford Endeavour Old. Part No: PM-FRD-END-004.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-FRD-END-004",
        "Vehicle Make: Ford",
        "Model(s): Endeavour",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Ford Endeavour Old",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-120.jpg"
      ],
      "vehicleMake": [
        "Ford"
      ],
      "vehicleModels": [
        "Endeavour"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-FRD-END-004",
      "yearRange": "",
      "searchKeywords": "ford endeavour endeavour old pm-frd-end-004 pmfrdend004 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-121",
      "slug": "racex-frame-pdf-121-ford-9-endeavour-new",
      "name": "RACEX 9\" Glossy Android Frame — Ford Endeavour New",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-FRD-N.ENDV-009",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Ford Endeavour New. Part No: PM-FRD-N.ENDV-009.",
      "price": 220000,
      "mrpPaise": 220000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-FRD-N.ENDV-009",
        "Vehicle Make: Ford",
        "Model(s): Endeavour",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Ford Endeavour New",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-121.jpg"
      ],
      "vehicleMake": [
        "Ford"
      ],
      "vehicleModels": [
        "Endeavour"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-FRD-N.ENDV-009",
      "yearRange": "",
      "searchKeywords": "ford endeavour endeavour new pm-frd-n.endv-009 pmfrdn.endv009 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-122",
      "slug": "racex-frame-pdf-122-ford-9-freestyle-glossy",
      "name": "RACEX 9\" Glossy Android Frame — Ford Freestyle",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-FRD-FSTY-006",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Ford Freestyle. Part No: PM-FRD-FSTY-006.",
      "price": 207500,
      "mrpPaise": 207500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-FRD-FSTY-006",
        "Vehicle Make: Ford",
        "Model(s): Freestyle",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Ford Freestyle",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-122.jpg"
      ],
      "vehicleMake": [
        "Ford"
      ],
      "vehicleModels": [
        "Freestyle"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-FRD-FSTY-006",
      "yearRange": "",
      "searchKeywords": "ford freestyle freestyle glossy pm-frd-fsty-006 pmfrdfsty006 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-123",
      "slug": "racex-frame-pdf-123-ford-9-figo-aspire-glossy",
      "name": "RACEX 9\" Glossy Android Frame — Ford Figo / Aspire",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-FRD-FIG-ASP-003",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Ford Figo / Aspire. Part No: PM-FRD-FIG-ASP-003.",
      "price": 207500,
      "mrpPaise": 207500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-FRD-FIG-ASP-003",
        "Vehicle Make: Ford",
        "Model(s): Figo, Aspire",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Ford Figo / Aspire",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-123.jpg"
      ],
      "vehicleMake": [
        "Ford"
      ],
      "vehicleModels": [
        "Figo",
        "Aspire"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-FRD-FIG-ASP-003",
      "yearRange": "",
      "searchKeywords": "ford figo aspire figo / aspire glossy figo / aspire pm-frd-fig-asp-003 pmfrdfigasp003 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-124",
      "slug": "racex-frame-pdf-124-ford-9-ecosport-2013-17-trend-ambient",
      "name": "RACEX 9\" Glossy Android Frame — Ford EcoSport 2013–2017 (Trend/Ambient)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-FRD-O.ECSPT-TM-008",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Ford EcoSport 2013–2017 (Trend/Ambient). Part No: PM-FRD-O.ECSPT-TM-008.",
      "price": 207500,
      "mrpPaise": 207500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-FRD-O.ECSPT-TM-008",
        "Vehicle Make: Ford",
        "Model(s): EcoSport",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Ford EcoSport 2013–2017 (Trend/Ambient)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-124.jpg"
      ],
      "vehicleMake": [
        "Ford"
      ],
      "vehicleModels": [
        "EcoSport"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-FRD-O.ECSPT-TM-008",
      "yearRange": "2013–2017",
      "searchKeywords": "ford ecosport ecosport 2013-17 (trend/ambient) ecosport 2013–2017 (trend/ambient) pm-frd-o.ecspt-tm-008 pmfrdo.ecspttm008 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-125",
      "slug": "racex-frame-pdf-125-ford-10-ecosport-2017-titanium",
      "name": "RACEX 10\" Glossy Android Frame — Ford EcoSport 2017 Titanium",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-FRD-O.ECSPT-002",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Ford EcoSport 2017 Titanium. Part No: PM-FRD-O.ECSPT-002.",
      "price": 207500,
      "mrpPaise": 207500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-FRD-O.ECSPT-002",
        "Vehicle Make: Ford",
        "Model(s): EcoSport",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Ford EcoSport 2017 Titanium",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-125.jpg"
      ],
      "vehicleMake": [
        "Ford"
      ],
      "vehicleModels": [
        "EcoSport"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-FRD-O.ECSPT-002",
      "yearRange": "2017",
      "searchKeywords": "ford ecosport ecosport 2017 titanium pm-frd-o.ecspt-002 pmfrdo.ecspt002 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-126",
      "slug": "racex-frame-pdf-126-ford-10-ecosport-new-2018-19",
      "name": "RACEX 10\" Glossy Android Frame — Ford EcoSport New 2018–2019",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-FRD-N.ECSPT-18-007",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Ford EcoSport New 2018–2019. Part No: PM-FRD-N.ECSPT-18-007.",
      "price": 207500,
      "mrpPaise": 207500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-FRD-N.ECSPT-18-007",
        "Vehicle Make: Ford",
        "Model(s): EcoSport",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Ford EcoSport New 2018–2019",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-126.jpg"
      ],
      "vehicleMake": [
        "Ford"
      ],
      "vehicleModels": [
        "EcoSport"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-FRD-N.ECSPT-18-007",
      "yearRange": "2018–2019",
      "searchKeywords": "ford ecosport ecosport new 2018-19 ecosport new 2018–2019 pm-frd-n.ecspt-18-007 pmfrdn.ecspt18007 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-127",
      "slug": "racex-frame-pdf-127-ford-9-old-figo-fiesta-classic-2008-16",
      "name": "RACEX 9\" Glossy Android Frame — Ford Old Figo / Fiesta Classic (2008–2016)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-FRD-FST-CLS-005",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Ford Old Figo / Fiesta Classic (2008–2016). Part No: PM-FRD-FST-CLS-005.",
      "price": 187000,
      "mrpPaise": 187000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-FRD-FST-CLS-005",
        "Vehicle Make: Ford",
        "Model(s): Figo, Fiesta",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Ford Old Figo / Fiesta Classic (2008–2016)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-127.jpg"
      ],
      "vehicleMake": [
        "Ford"
      ],
      "vehicleModels": [
        "Figo",
        "Fiesta"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-FRD-FST-CLS-005",
      "yearRange": "2008–2016",
      "searchKeywords": "ford figo fiesta old figo / fiesta classic (2008-16) old figo / fiesta classic (2008–2016) pm-frd-fst-cls-005 pmfrdfstcls005 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-128",
      "slug": "racex-frame-pdf-128-ford-9-fiesta-old-2004-09",
      "name": "RACEX 9\" Glossy Android Frame — Ford Fiesta Old (2004–2009)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-FRD-O.FST-001",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Ford Fiesta Old (2004–2009). Part No: PM-FRD-O.FST-001.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-FRD-O.FST-001",
        "Vehicle Make: Ford",
        "Model(s): Fiesta",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Ford Fiesta Old (2004–2009)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-128.jpg"
      ],
      "vehicleMake": [
        "Ford"
      ],
      "vehicleModels": [
        "Fiesta"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-FRD-O.FST-001",
      "yearRange": "2004–2009",
      "searchKeywords": "ford fiesta fiesta old (2004-09) fiesta old (2004–2009) pm-frd-o.fst-001 pmfrdo.fst001 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-132",
      "slug": "racex-frame-pdf-132-renault-9-triber",
      "name": "RACEX 9\" Glossy Android Frame — Renault Triber",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-RNT-TRB-002",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Renault Triber. Part No: PM-RNT-TRB-002.",
      "price": 195000,
      "mrpPaise": 195000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-RNT-TRB-002",
        "Vehicle Make: Renault",
        "Model(s): Triber",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Renault Triber",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-132.jpg"
      ],
      "vehicleMake": [
        "Renault"
      ],
      "vehicleModels": [
        "Triber"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-RNT-TRB-002",
      "yearRange": "",
      "searchKeywords": "renault triber pm-rnt-trb-002 pmrnttrb002 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-133",
      "slug": "racex-frame-pdf-133-renault-9-kwid-old",
      "name": "RACEX 9\" Glossy Android Frame — Renault Kwid (Old)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-RNT-O.KWD-003",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Renault Kwid (Old). Part No: PM-RNT-O.KWD-003.",
      "price": 197500,
      "mrpPaise": 197500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-RNT-O.KWD-003",
        "Vehicle Make: Renault",
        "Model(s): Kwid",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Renault Kwid (Old)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-133.jpg"
      ],
      "vehicleMake": [
        "Renault"
      ],
      "vehicleModels": [
        "Kwid"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-RNT-O.KWD-003",
      "yearRange": "",
      "searchKeywords": "renault kwid kwid (old) pm-rnt-o.kwd-003 pmrnto.kwd003 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-134",
      "slug": "racex-frame-pdf-134-renault-9-kwid-2020",
      "name": "RACEX 9\" Glossy Android Frame — Renault Kwid 2020",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-RNT-N.KWD-20-008",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Renault Kwid 2020. Part No: PM-RNT-N.KWD-20-008.",
      "price": 197500,
      "mrpPaise": 197500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-RNT-N.KWD-20-008",
        "Vehicle Make: Renault",
        "Model(s): Kwid",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Renault Kwid 2020",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-134.jpg"
      ],
      "vehicleMake": [
        "Renault"
      ],
      "vehicleModels": [
        "Kwid"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-RNT-N.KWD-20-008",
      "yearRange": "2020",
      "searchKeywords": "renault kwid kwid 2020 pm-rnt-n.kwd-20-008 pmrntn.kwd20008 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-135",
      "slug": "racex-frame-pdf-135-renault-9-lodgy",
      "name": "RACEX 9\" Glossy Android Frame — Renault Lodgy",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-RNT-LDG-F-007",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Renault Lodgy. Part No: PM-RNT-LDG-F-007.",
      "price": 222500,
      "mrpPaise": 222500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-RNT-LDG-F-007",
        "Vehicle Make: Renault",
        "Model(s): Lodgy",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Renault Lodgy",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-135.jpg"
      ],
      "vehicleMake": [
        "Renault"
      ],
      "vehicleModels": [
        "Lodgy"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-RNT-LDG-F-007",
      "yearRange": "",
      "searchKeywords": "renault lodgy pm-rnt-ldg-f-007 pmrntldgf007 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-136",
      "slug": "racex-frame-pdf-136-renault-9-old-duster-3-brkt",
      "name": "RACEX 9\" Glossy Android Frame — Renault Old Duster (3-bracket)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-RNT-O.DST.F-009",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Renault Old Duster (3-bracket). Part No: PM-RNT-O.DST.F-009.",
      "price": 207500,
      "mrpPaise": 207500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-RNT-O.DST.F-009",
        "Vehicle Make: Renault",
        "Model(s): Duster",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Renault Old Duster (3-bracket)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-136.jpg"
      ],
      "vehicleMake": [
        "Renault"
      ],
      "vehicleModels": [
        "Duster"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-RNT-O.DST.F-009",
      "yearRange": "",
      "searchKeywords": "renault duster old duster 3 brkt old duster (3-bracket) pm-rnt-o.dst.f-009 pmrnto.dst.f009 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-137",
      "slug": "racex-frame-pdf-137-renault-9-new-duster-full-2015",
      "name": "RACEX 9\" Glossy Android Frame — Renault New Duster Full 2015",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-RNT-N.DSTR.F-004",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Renault New Duster Full 2015. Part No: PM-RNT-N.DSTR.F-004.",
      "price": 232500,
      "mrpPaise": 232500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-RNT-N.DSTR.F-004",
        "Vehicle Make: Renault",
        "Model(s): Duster",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Renault New Duster Full 2015",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-137.jpg"
      ],
      "vehicleMake": [
        "Renault"
      ],
      "vehicleModels": [
        "Duster"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-RNT-N.DSTR.F-004",
      "yearRange": "2015",
      "searchKeywords": "renault duster new duster full 2015 pm-rnt-n.dstr.f-004 pmrntn.dstr.f004 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-138",
      "slug": "racex-frame-pdf-138-renault-9-universal-duster-2015-20-small",
      "name": "RACEX 9\" Glossy Android Frame — Renault Universal Duster (2015–2020) Small",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-RNT-UVL-DST.S-005",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Renault Universal Duster (2015–2020) Small. Part No: PM-RNT-UVL-DST.S-005.",
      "price": 195000,
      "mrpPaise": 195000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-RNT-UVL-DST.S-005",
        "Vehicle Make: Renault",
        "Model(s): Duster",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Renault Universal Duster (2015–2020) Small",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-138.jpg"
      ],
      "vehicleMake": [
        "Renault"
      ],
      "vehicleModels": [
        "Duster"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-RNT-UVL-DST.S-005",
      "yearRange": "2015–2020",
      "searchKeywords": "renault duster universal duster (2015-20) small universal duster (2015–2020) small pm-rnt-uvl-dst.s-005 pmrntuvldst.s005 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-139",
      "slug": "racex-frame-pdf-139-renault-9-old-pulse",
      "name": "RACEX 9\" Glossy Android Frame — Renault Old Pulse",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-RNT-O.PLS-001",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Renault Old Pulse. Part No: PM-RNT-O.PLS-001.",
      "price": 222500,
      "mrpPaise": 222500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-RNT-O.PLS-001",
        "Vehicle Make: Renault",
        "Model(s): Pulse",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Renault Old Pulse",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-139.jpg"
      ],
      "vehicleMake": [
        "Renault"
      ],
      "vehicleModels": [
        "Pulse"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-RNT-O.PLS-001",
      "yearRange": "",
      "searchKeywords": "renault pulse old pulse pm-rnt-o.pls-001 pmrnto.pls001 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-140",
      "slug": "racex-frame-pdf-140-renault-9-captur",
      "name": "RACEX 9\" Glossy Android Frame — Renault Captur",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Renault Captur.",
      "price": 220000,
      "mrpPaise": 220000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Renault",
        "Model(s): Captur",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Renault Captur",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-140.jpg"
      ],
      "vehicleMake": [
        "Renault"
      ],
      "vehicleModels": [
        "Captur"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "renault captur 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-141",
      "slug": "racex-frame-pdf-141-renault-9-kiger",
      "name": "RACEX 9\" Glossy Android Frame — Renault Kiger",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-RNT-KGR-006",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Renault Kiger. Part No: PM-RNT-KGR-006.",
      "price": 195000,
      "mrpPaise": 195000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-RNT-KGR-006",
        "Vehicle Make: Renault",
        "Model(s): Kiger",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Renault Kiger",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-141.jpg"
      ],
      "vehicleMake": [
        "Renault"
      ],
      "vehicleModels": [
        "Kiger"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-RNT-KGR-006",
      "yearRange": "",
      "searchKeywords": "renault kiger pm-rnt-kgr-006 pmrntkgr006 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-142",
      "slug": "racex-frame-pdf-142-volkswagen-9-polo-vento-ameo-rapid",
      "name": "RACEX 9\" Glossy Android Frame — Volkswagen Polo / Vento / Ameo / Rapid",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-VLW-POL-001",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Volkswagen Polo / Vento / Ameo / Rapid. Part No: PM-VLW-POL-001.",
      "price": 191000,
      "mrpPaise": 191000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-VLW-POL-001",
        "Vehicle Make: Volkswagen / Skoda",
        "Model(s): Polo, Vento, Ameo, Rapid",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Volkswagen Polo / Vento / Ameo / Rapid (Also fits Skoda Rapid)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-142.jpg"
      ],
      "vehicleMake": [
        "Volkswagen",
        "Skoda"
      ],
      "vehicleModels": [
        "Polo",
        "Vento",
        "Ameo",
        "Rapid"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-VLW-POL-001",
      "yearRange": "",
      "searchKeywords": "volkswagen skoda polo vento ameo rapid polo / vento / ameo / rapid pm-vlw-pol-001 pmvlwpol001 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-143",
      "slug": "racex-frame-pdf-143-volkswagen-10-polo-vento-ameo-rapid",
      "name": "RACEX 10\" Glossy Android Frame — Volkswagen Polo / Vento / Ameo / Rapid",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-VLW-POL-10\"-002",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Volkswagen Polo / Vento / Ameo / Rapid. Part No: PM-VLW-POL-10\"-002.",
      "price": 191000,
      "mrpPaise": 191000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-VLW-POL-10\"-002",
        "Vehicle Make: Volkswagen / Skoda",
        "Model(s): Polo, Vento, Ameo, Rapid",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Volkswagen Polo / Vento / Ameo / Rapid (Also fits Skoda Rapid)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-143.jpg"
      ],
      "vehicleMake": [
        "Volkswagen",
        "Skoda"
      ],
      "vehicleModels": [
        "Polo",
        "Vento",
        "Ameo",
        "Rapid"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-VLW-POL-10\"-002",
      "yearRange": "",
      "searchKeywords": "volkswagen skoda polo vento ameo rapid polo / vento / ameo / rapid pm-vlw-pol-10\"-002 pmvlwpol10\"002 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-144",
      "slug": "racex-frame-pdf-144-volkswagen-9-virtus-canbus",
      "name": "RACEX 9\" Glossy Android Frame — Volkswagen Virtus (+ CANBUS)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · CANBUS Included",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring harness and CANBUS decoder box tailored for Volkswagen Virtus.",
      "price": 290000,
      "mrpPaise": 290000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black + CANBUS"
      ],
      "specs": [
        "Vehicle Make: Volkswagen",
        "Model(s): Virtus",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame, Wiring Harness & CANBUS Decoder Box",
        "CANBUS Decoder: Included"
      ],
      "compatibility": "Verified Fit: Volkswagen Virtus",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-144.jpg"
      ],
      "vehicleMake": [
        "Volkswagen"
      ],
      "vehicleModels": [
        "Virtus"
      ],
      "screenSize": "9\"",
      "frameType": "With CANBUS Decoder",
      "hasCanbus": true,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "volkswagen virtus virtus + canbus 9\" 9 inch 9in 9-inch canbus can bus"
    },
    {
      "id": "racex-frame-pdf-145",
      "slug": "racex-frame-pdf-145-volkswagen-9-taigun-canbus",
      "name": "RACEX 9\" Glossy Android Frame — Volkswagen Taigun (+ CANBUS)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · CANBUS Included · Part PM-VLW-TIA-003",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring harness and CANBUS decoder box tailored for Volkswagen Taigun. Part No: PM-VLW-TIA-003.",
      "price": 290000,
      "mrpPaise": 290000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black + CANBUS"
      ],
      "specs": [
        "Part No: PM-VLW-TIA-003",
        "Vehicle Make: Volkswagen",
        "Model(s): Taigun",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame, Wiring Harness & CANBUS Decoder Box",
        "CANBUS Decoder: Included"
      ],
      "compatibility": "Verified Fit: Volkswagen Taigun",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-145.jpg"
      ],
      "vehicleMake": [
        "Volkswagen"
      ],
      "vehicleModels": [
        "Taigun"
      ],
      "screenSize": "9\"",
      "frameType": "With CANBUS Decoder",
      "hasCanbus": true,
      "partNo": "PM-VLW-TIA-003",
      "yearRange": "",
      "searchKeywords": "volkswagen taigun taigun + canbus pm-vlw-tia-003 pmvlwtia003 9\" 9 inch 9in 9-inch canbus can bus"
    },
    {
      "id": "racex-frame-pdf-146",
      "slug": "racex-frame-pdf-146-nissan-9-old-sunny",
      "name": "RACEX 9\" Glossy Android Frame — Nissan Old Sunny",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Nissan Old Sunny.",
      "price": 217500,
      "mrpPaise": 217500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Nissan",
        "Model(s): Sunny",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Nissan Old Sunny",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-146.jpg"
      ],
      "vehicleMake": [
        "Nissan"
      ],
      "vehicleModels": [
        "Sunny"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "nissan sunny old sunny 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-147",
      "slug": "racex-frame-pdf-147-nissan-9-old-micra",
      "name": "RACEX 9\" Glossy Android Frame — Nissan Old Micra",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Nissan Old Micra.",
      "price": 217500,
      "mrpPaise": 217500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Nissan",
        "Model(s): Micra",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Nissan Old Micra",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-147.jpg"
      ],
      "vehicleMake": [
        "Nissan"
      ],
      "vehicleModels": [
        "Micra"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "nissan micra old micra 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-148",
      "slug": "racex-frame-pdf-148-nissan-9-magnite-b-m",
      "name": "RACEX 9\" Glossy Android Frame — Nissan Magnite Base Model",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Nissan Magnite Base Model.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Nissan",
        "Model(s): Magnite",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Nissan Magnite Base Model",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-148.jpg"
      ],
      "vehicleMake": [
        "Nissan"
      ],
      "vehicleModels": [
        "Magnite"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "nissan magnite magnite b/m magnite base model 9\" 9 inch 9in 9-inch bm b/m base model"
    },
    {
      "id": "racex-frame-pdf-149",
      "slug": "racex-frame-pdf-149-nissan-9-new-sunny",
      "name": "RACEX 9\" Glossy Android Frame — Nissan New Sunny",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Nissan New Sunny.",
      "price": 217500,
      "mrpPaise": 217500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Nissan",
        "Model(s): Sunny",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Nissan New Sunny",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-149.jpg"
      ],
      "vehicleMake": [
        "Nissan"
      ],
      "vehicleModels": [
        "Sunny"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "nissan sunny new sunny 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-150",
      "slug": "racex-frame-pdf-150-nissan-10-new-micra",
      "name": "RACEX 10\" Glossy Android Frame — Nissan New Micra",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Nissan New Micra.",
      "price": 217500,
      "mrpPaise": 217500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Nissan",
        "Model(s): Micra",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Nissan New Micra",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-150.jpg"
      ],
      "vehicleMake": [
        "Nissan"
      ],
      "vehicleModels": [
        "Micra"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "nissan micra new micra 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-151",
      "slug": "racex-frame-pdf-151-nissan-9-terrano-3-brkt",
      "name": "RACEX 9\" Glossy Android Frame — Nissan Terrano (3-bracket)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Nissan Terrano (3-bracket).",
      "price": 207500,
      "mrpPaise": 207500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Nissan",
        "Model(s): Terrano",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Nissan Terrano (3-bracket)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-151.jpg"
      ],
      "vehicleMake": [
        "Nissan"
      ],
      "vehicleModels": [
        "Terrano"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "nissan terrano terrano 3 brkt terrano (3-bracket) 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-152",
      "slug": "racex-frame-pdf-152-tata-9-tiago-tigor",
      "name": "RACEX 9\" Glossy Android Frame — Tata Tiago / Tigor",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TA-TIG/TGR-003",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Tata Tiago / Tigor. Part No: PM-TA-TIG/TGR-003.",
      "price": 197500,
      "mrpPaise": 197500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TA-TIG/TGR-003",
        "Vehicle Make: Tata",
        "Model(s): Tiago, Tigor",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Tata Tiago / Tigor",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-152.jpg"
      ],
      "vehicleMake": [
        "Tata"
      ],
      "vehicleModels": [
        "Tiago",
        "Tigor"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TA-TIG/TGR-003",
      "yearRange": "",
      "searchKeywords": "tata tiago tigor tiago / tigor pm-ta-tig/tgr-003 pmtatig/tgr003 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-153",
      "slug": "racex-frame-pdf-153-tata-9-nexon",
      "name": "RACEX 9\" Glossy Android Frame — Tata Nexon",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TA-NXN-002",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Tata Nexon. Part No: PM-TA-NXN-002.",
      "price": 187000,
      "mrpPaise": 187000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TA-NXN-002",
        "Vehicle Make: Tata",
        "Model(s): Nexon",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Tata Nexon",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-153.jpg"
      ],
      "vehicleMake": [
        "Tata"
      ],
      "vehicleModels": [
        "Nexon"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TA-NXN-002",
      "yearRange": "",
      "searchKeywords": "tata nexon pm-ta-nxn-002 pmtanxn002 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-154",
      "slug": "racex-frame-pdf-154-tata-10-nexon",
      "name": "RACEX 10\" Glossy Android Frame — Tata Nexon",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Tata Nexon.",
      "price": 192000,
      "mrpPaise": 192000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Tata",
        "Model(s): Nexon",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Tata Nexon",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-154.jpg"
      ],
      "vehicleMake": [
        "Tata"
      ],
      "vehicleModels": [
        "Nexon"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "tata nexon 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-155",
      "slug": "racex-frame-pdf-155-tata-9-hexa",
      "name": "RACEX 9\" Glossy Android Frame — Tata Hexa",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TA-HXA-004",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Tata Hexa. Part No: PM-TA-HXA-004.",
      "price": 202000,
      "mrpPaise": 202000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TA-HXA-004",
        "Vehicle Make: Tata",
        "Model(s): Hexa",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Tata Hexa",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-155.jpg"
      ],
      "vehicleMake": [
        "Tata"
      ],
      "vehicleModels": [
        "Hexa"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TA-HXA-004",
      "yearRange": "",
      "searchKeywords": "tata hexa pm-ta-hxa-004 pmtahxa004 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-156",
      "slug": "racex-frame-pdf-156-tata-9-altroz-b-m",
      "name": "RACEX 9\" Glossy Android Frame — Tata Altroz Base Model",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TA-ATR-BM-006",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Tata Altroz Base Model. Part No: PM-TA-ATR-BM-006.",
      "price": 212500,
      "mrpPaise": 212500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TA-ATR-BM-006",
        "Vehicle Make: Tata",
        "Model(s): Altroz",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Tata Altroz Base Model",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-156.jpg"
      ],
      "vehicleMake": [
        "Tata"
      ],
      "vehicleModels": [
        "Altroz"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TA-ATR-BM-006",
      "yearRange": "",
      "searchKeywords": "tata altroz altroz b/m altroz base model pm-ta-atr-bm-006 pmtaatrbm006 9\" 9 inch 9in 9-inch bm b/m base model"
    },
    {
      "id": "racex-frame-pdf-157",
      "slug": "racex-frame-pdf-157-tata-9-altroz-t-m",
      "name": "RACEX 9\" Glossy Android Frame — Tata Altroz Top Model",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Tata Altroz Top Model.",
      "price": 212500,
      "mrpPaise": 212500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Tata",
        "Model(s): Altroz",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Tata Altroz Top Model",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-157.jpg"
      ],
      "vehicleMake": [
        "Tata"
      ],
      "vehicleModels": [
        "Altroz"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "tata altroz altroz t/m altroz top model 9\" 9 inch 9in 9-inch tm t/m top model"
    },
    {
      "id": "racex-frame-pdf-158",
      "slug": "racex-frame-pdf-158-tata-9-zest-bolt-t-m",
      "name": "RACEX 9\" Glossy Android Frame — Tata Zest / Bolt Top Model",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Tata Zest / Bolt Top Model.",
      "price": 205000,
      "mrpPaise": 205000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Tata",
        "Model(s): Zest, Bolt",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Tata Zest / Bolt Top Model",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-158.jpg"
      ],
      "vehicleMake": [
        "Tata"
      ],
      "vehicleModels": [
        "Zest",
        "Bolt"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "tata zest bolt zest / bolt t/m zest / bolt top model 9\" 9 inch 9in 9-inch tm t/m top model"
    },
    {
      "id": "racex-frame-pdf-159",
      "slug": "racex-frame-pdf-159-tata-9-zest-bolt-b-m",
      "name": "RACEX 9\" Glossy Android Frame — Tata Zest / Bolt Base Model",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TA-ZST-BLT-005",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Tata Zest / Bolt Base Model. Part No: PM-TA-ZST-BLT-005.",
      "price": 187000,
      "mrpPaise": 187000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TA-ZST-BLT-005",
        "Vehicle Make: Tata",
        "Model(s): Zest, Bolt",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Tata Zest / Bolt Base Model",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-159.jpg"
      ],
      "vehicleMake": [
        "Tata"
      ],
      "vehicleModels": [
        "Zest",
        "Bolt"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TA-ZST-BLT-005",
      "yearRange": "",
      "searchKeywords": "tata zest bolt zest / bolt b/m zest / bolt base model pm-ta-zst-blt-005 pmtazstblt005 9\" 9 inch 9in 9-inch bm b/m base model"
    },
    {
      "id": "racex-frame-pdf-160",
      "slug": "racex-frame-pdf-160-tata-9-tata-punch",
      "name": "RACEX 9\" Glossy Android Frame — Tata Punch",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TA-PNCH-007",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Tata Punch. Part No: PM-TA-PNCH-007.",
      "price": 188000,
      "mrpPaise": 188000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TA-PNCH-007",
        "Vehicle Make: Tata",
        "Model(s): Punch",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Tata Punch",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-160.jpg"
      ],
      "vehicleMake": [
        "Tata"
      ],
      "vehicleModels": [
        "Punch"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TA-PNCH-007",
      "yearRange": "",
      "searchKeywords": "tata punch tata punch pm-ta-pnch-007 pmtapnch007 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-161",
      "slug": "racex-frame-pdf-161-tata-9-indica-vista-manza",
      "name": "RACEX 9\" Glossy Android Frame — Tata Indica Vista / Manza",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-TA-MNZ-VST-001",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Tata Indica Vista / Manza. Part No: PM-TA-MNZ-VST-001.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TA-MNZ-VST-001",
        "Vehicle Make: Tata",
        "Model(s): Indica Vista, Manza",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Tata Indica Vista / Manza",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-161.jpg"
      ],
      "vehicleMake": [
        "Tata"
      ],
      "vehicleModels": [
        "Indica Vista",
        "Manza"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TA-MNZ-VST-001",
      "yearRange": "",
      "searchKeywords": "tata indica vista indicavista manza indica vista / manza pm-ta-mnz-vst-001 pmtamnzvst001 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-162",
      "slug": "racex-frame-pdf-162-tata-10-safari-harrier-2022",
      "name": "RACEX 10\" Glossy Android Frame — Tata Safari / Harrier 2022",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-TA-SFR-008",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Tata Safari / Harrier 2022. Part No: PM-TA-SFR-008.",
      "price": 232500,
      "mrpPaise": 232500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TA-SFR-008",
        "Vehicle Make: Tata",
        "Model(s): Safari, Harrier",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Tata Safari / Harrier 2022",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-162.jpg"
      ],
      "vehicleMake": [
        "Tata"
      ],
      "vehicleModels": [
        "Safari",
        "Harrier"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TA-SFR-008",
      "yearRange": "2022",
      "searchKeywords": "tata safari harrier safari / harrier 2022 pm-ta-sfr-008 pmtasfr008 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-163",
      "slug": "racex-frame-pdf-163-tata-10-safari-harrier-2024",
      "name": "RACEX 10\" Glossy Android Frame — Tata Safari / Harrier 2024",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-TA-N.SFR-24-009",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Tata Safari / Harrier 2024. Part No: PM-TA-N.SFR-24-009.",
      "price": 232500,
      "mrpPaise": 232500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-TA-N.SFR-24-009",
        "Vehicle Make: Tata",
        "Model(s): Safari, Harrier",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Tata Safari / Harrier 2024",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-163.jpg"
      ],
      "vehicleMake": [
        "Tata"
      ],
      "vehicleModels": [
        "Safari",
        "Harrier"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-TA-N.SFR-24-009",
      "yearRange": "2024",
      "searchKeywords": "tata safari harrier safari / harrier 2024 pm-ta-n.sfr-24-009 pmtan.sfr24009 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-164",
      "slug": "racex-frame-pdf-164-mahindra-9-marazzo",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra Marazzo",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MH-MRZ-001",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra Marazzo. Part No: PM-MH-MRZ-001.",
      "price": 188000,
      "mrpPaise": 188000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MH-MRZ-001",
        "Vehicle Make: Mahindra",
        "Model(s): Marazzo",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra Marazzo",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-164.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "Marazzo"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MH-MRZ-001",
      "yearRange": "",
      "searchKeywords": "mahindra marazzo pm-mh-mrz-001 pmmhmrz001 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-165",
      "slug": "racex-frame-pdf-165-mahindra-9-xuv-500",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra XUV500",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra XUV500.",
      "price": 217500,
      "mrpPaise": 217500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Mahindra",
        "Model(s): XUV500",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra XUV500",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-165.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "XUV500"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "mahindra xuv500 xuv 500 9\" 9 inch 9in 9-inch xuv-500"
    },
    {
      "id": "racex-frame-pdf-166",
      "slug": "racex-frame-pdf-166-mahindra-9-xuv-500-imp",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra XUV500 (Imported Spec)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MH-XUV-500-IMP-004",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra XUV500 (Imported Spec). Part No: PM-MH-XUV-500-IMP-004.",
      "price": 222500,
      "mrpPaise": 222500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MH-XUV-500-IMP-004",
        "Vehicle Make: Mahindra",
        "Model(s): XUV500",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra XUV500 (Imported Spec)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-166.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "XUV500"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MH-XUV-500-IMP-004",
      "yearRange": "",
      "searchKeywords": "mahindra xuv500 xuv 500 (imp) xuv500 (imported spec) pm-mh-xuv-500-imp-004 pmmhxuv500imp004 9\" 9 inch 9in 9-inch xuv 500 xuv-500"
    },
    {
      "id": "racex-frame-pdf-167",
      "slug": "racex-frame-pdf-167-mahindra-10-old-scorpio-2006-12",
      "name": "RACEX 10\" Glossy Android Frame — Mahindra Old Scorpio (2006–2012)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra Old Scorpio (2006–2012).",
      "price": 187000,
      "mrpPaise": 187000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Mahindra",
        "Model(s): Scorpio Classic",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra Old Scorpio (2006–2012)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-167.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "Scorpio Classic"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2006–2012",
      "searchKeywords": "mahindra scorpio classic scorpioclassic old scorpio (2006-12) old scorpio (2006–2012) 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-168",
      "slug": "racex-frame-pdf-168-mahindra-9-bolero-maxx-pickup",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra Bolero Maxx Pickup",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MH-BLR-MAX-PCK-003",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra Bolero Maxx Pickup. Part No: PM-MH-BLR-MAX-PCK-003.",
      "price": 200000,
      "mrpPaise": 200000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MH-BLR-MAX-PCK-003",
        "Vehicle Make: Mahindra",
        "Model(s): Bolero Maxx Pickup",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra Bolero Maxx Pickup",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-168.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "Bolero Maxx Pickup"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MH-BLR-MAX-PCK-003",
      "yearRange": "",
      "searchKeywords": "mahindra bolero maxx pickup boleromaxxpickup pm-mh-blr-max-pck-003 pmmhblrmaxpck003 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-169",
      "slug": "racex-frame-pdf-169-mahindra-9-bolero-small",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra Bolero Small",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MH-BLR-S-007",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra Bolero Small. Part No: PM-MH-BLR-S-007.",
      "price": 185000,
      "mrpPaise": 185000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MH-BLR-S-007",
        "Vehicle Make: Mahindra",
        "Model(s): Bolero",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra Bolero Small",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-169.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "Bolero"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MH-BLR-S-007",
      "yearRange": "",
      "searchKeywords": "mahindra bolero bolero small pm-mh-blr-s-007 pmmhblrs007 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-170",
      "slug": "racex-frame-pdf-170-mahindra-9-old-bolero-full",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra Old Bolero Full",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra Old Bolero Full.",
      "price": 252500,
      "mrpPaise": 252500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Mahindra",
        "Model(s): Bolero",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra Old Bolero Full",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-170.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "Bolero"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "mahindra bolero old bolero full 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-171",
      "slug": "racex-frame-pdf-171-mahindra-9-bolero-neo-2021-tuv-300-2015",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra Bolero Neo (2021) / TUV300 2015",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MH-BLR.NEO-008",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra Bolero Neo (2021) / TUV300 2015. Part No: PM-MH-BLR.NEO-008.",
      "price": 192500,
      "mrpPaise": 192500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MH-BLR.NEO-008",
        "Vehicle Make: Mahindra",
        "Model(s): Bolero Neo, TUV300",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra Bolero Neo (2021) / TUV300 2015",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-171.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "Bolero Neo",
        "TUV300"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MH-BLR.NEO-008",
      "yearRange": "2021",
      "searchKeywords": "mahindra bolero neo boleroneo tuv300 bolero neo (2021) / tuv-300 2015 bolero neo (2021) / tuv300 2015 pm-mh-blr.neo-008 pmmhblr.neo008 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-172",
      "slug": "racex-frame-pdf-172-mahindra-9-kuv-100-small",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra KUV100 Small",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra KUV100 Small.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Mahindra",
        "Model(s): KUV100",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra KUV100 Small",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-172.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "KUV100"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "mahindra kuv100 kuv-100 small kuv100 small 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-173",
      "slug": "racex-frame-pdf-173-mahindra-9-kuv-100-full",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra KUV100 Full",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MH-KUV-100-F-010",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra KUV100 Full. Part No: PM-MH-KUV-100-F-010.",
      "price": 222500,
      "mrpPaise": 222500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MH-KUV-100-F-010",
        "Vehicle Make: Mahindra",
        "Model(s): KUV100",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra KUV100 Full",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-173.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "KUV100"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MH-KUV-100-F-010",
      "yearRange": "",
      "searchKeywords": "mahindra kuv100 kuv-100 full kuv100 full pm-mh-kuv-100-f-010 pmmhkuv100f010 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-174",
      "slug": "racex-frame-pdf-174-mahindra-9-thar-old",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra Thar Old",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MH-THR.O-013",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra Thar Old. Part No: PM-MH-THR.O-013.",
      "price": 185000,
      "mrpPaise": 185000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MH-THR.O-013",
        "Vehicle Make: Mahindra",
        "Model(s): Thar",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra Thar Old",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-174.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "Thar"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MH-THR.O-013",
      "yearRange": "",
      "searchKeywords": "mahindra thar thar old pm-mh-thr.o-013 pmmhthr.o013 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-176",
      "slug": "racex-frame-pdf-176-mahindra-9-xuv-300-b-m",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra XUV300 Base Model",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra XUV300 Base Model.",
      "price": 190000,
      "mrpPaise": 190000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Mahindra",
        "Model(s): XUV300",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra XUV300 Base Model",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-176.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "XUV300"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "mahindra xuv300 xuv 300 b/m xuv300 base model 9\" 9 inch 9in 9-inch bm b/m base model xuv 300 xuv-300"
    },
    {
      "id": "racex-frame-pdf-177",
      "slug": "racex-frame-pdf-177-mahindra-9-xuv-300-t-m",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra XUV300 Top Model",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra XUV300 Top Model.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Mahindra",
        "Model(s): XUV300",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra XUV300 Top Model",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-177.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "XUV300"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "mahindra xuv300 xuv 300 t/m xuv300 top model 9\" 9 inch 9in 9-inch tm t/m top model xuv 300 xuv-300"
    },
    {
      "id": "racex-frame-pdf-178",
      "slug": "racex-frame-pdf-178-mahindra-9-xuv-700-full",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra XUV700 Full",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MH-XUV-700-005",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra XUV700 Full. Part No: PM-MH-XUV-700-005.",
      "price": 245000,
      "mrpPaise": 245000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MH-XUV-700-005",
        "Vehicle Make: Mahindra",
        "Model(s): XUV700",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra XUV700 Full",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-178.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "XUV700"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MH-XUV-700-005",
      "yearRange": "",
      "searchKeywords": "mahindra xuv700 xuv 700 full xuv700 full pm-mh-xuv-700-005 pmmhxuv700005 9\" 9 inch 9in 9-inch xuv 700 xuv-700"
    },
    {
      "id": "racex-frame-pdf-179",
      "slug": "racex-frame-pdf-179-mahindra-10-scorpio-2018",
      "name": "RACEX 10\" Glossy Android Frame — Mahindra Scorpio 2018",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-MH-SCR-2016-18-MAN-009",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra Scorpio 2018. Part No: PM-MH-SCR-2016-18-MAN-009.",
      "price": 207500,
      "mrpPaise": 207500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MH-SCR-2016-18-MAN-009",
        "Vehicle Make: Mahindra",
        "Model(s): Scorpio Classic",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra Scorpio 2018",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-179.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "Scorpio Classic"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MH-SCR-2016-18-MAN-009",
      "yearRange": "2018",
      "searchKeywords": "mahindra scorpio classic scorpioclassic scorpio 2018 pm-mh-scr-2016-18-man-009 pmmhscr201618man009 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-180",
      "slug": "racex-frame-pdf-180-mahindra-10-scorpio-s11",
      "name": "RACEX 10\" Glossy Android Frame — Mahindra Scorpio S11",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra Scorpio S11.",
      "price": 207500,
      "mrpPaise": 207500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Mahindra",
        "Model(s): Scorpio Classic",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra Scorpio S11",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-180.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "Scorpio Classic"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "mahindra scorpio classic scorpioclassic scorpio s11 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-181",
      "slug": "racex-frame-pdf-181-mahindra-9-scorpio-n-new-2022-full",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra Scorpio N (New 2022) Full",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MH-SCR.NF-22-011",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra Scorpio N (New 2022) Full. Part No: PM-MH-SCR.NF-22-011.",
      "price": 255000,
      "mrpPaise": 255000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MH-SCR.NF-22-011",
        "Vehicle Make: Mahindra",
        "Model(s): Scorpio N",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra Scorpio N (New 2022) Full",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-181.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "Scorpio N"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MH-SCR.NF-22-011",
      "yearRange": "2022",
      "searchKeywords": "mahindra scorpio n scorpion scorpio n (new 2022) full pm-mh-scr.nf-22-011 pmmhscr.nf22011 9\" 9 inch 9in 9-inch scorpio-n"
    },
    {
      "id": "racex-frame-pdf-182",
      "slug": "racex-frame-pdf-182-mahindra-9-scorpio-n-new-2022-small-t-m",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra Scorpio N (New 2022) Small Top Model",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MH-SCR.N-22-012",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra Scorpio N (New 2022) Small Top Model. Part No: PM-MH-SCR.N-22-012.",
      "price": 222500,
      "mrpPaise": 222500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MH-SCR.N-22-012",
        "Vehicle Make: Mahindra",
        "Model(s): Scorpio N",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra Scorpio N (New 2022) Small Top Model",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-182.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "Scorpio N"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MH-SCR.N-22-012",
      "yearRange": "2022",
      "searchKeywords": "mahindra scorpio n scorpion scorpio n (new 2022) small t/m scorpio n (new 2022) small top model pm-mh-scr.n-22-012 pmmhscr.n22012 9\" 9 inch 9in 9-inch tm t/m top model scorpio-n"
    },
    {
      "id": "racex-frame-pdf-183",
      "slug": "racex-frame-pdf-183-mahindra-9-xuv-3xo-mx1",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra XUV 3XO MX1",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra XUV 3XO MX1.",
      "price": 230000,
      "mrpPaise": 230000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Mahindra",
        "Model(s): XUV 3XO",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra XUV 3XO MX1",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-183.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "XUV 3XO"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "mahindra xuv 3xo xuv3xo xuv 3xo mx1 9\" 9 inch 9in 9-inch 3xo"
    },
    {
      "id": "racex-frame-pdf-184",
      "slug": "racex-frame-pdf-184-mahindra-9-xylo",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra Xylo",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra Xylo.",
      "price": 185000,
      "mrpPaise": 185000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Mahindra",
        "Model(s): Xylo",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra Xylo",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-184.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "Xylo"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "mahindra xylo 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-185",
      "slug": "racex-frame-pdf-185-mahindra-9-thar-roxx-mx1-mx3-mx5",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra Thar Roxx MX1 / MX3 / MX5",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-MH-THR-RX-MX1-015",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra Thar Roxx MX1 / MX3 / MX5. Part No: PM-MH-THR-RX-MX1-015.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-MH-THR-RX-MX1-015",
        "Vehicle Make: Mahindra",
        "Model(s): Thar Roxx",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra Thar Roxx MX1 / MX3 / MX5",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-185.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "Thar Roxx"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-MH-THR-RX-MX1-015",
      "yearRange": "",
      "searchKeywords": "mahindra thar roxx tharroxx thar roxx mx1 / mx3 / mx5 pm-mh-thr-rx-mx1-015 pmmhthrrxmx1015 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-186",
      "slug": "racex-frame-pdf-186-mahindra-9-thar-roxx-mx1-mx3-mx5-canbus",
      "name": "RACEX 9\" Glossy Android Frame — Mahindra Thar Roxx MX1 / MX3 / MX5 (+ CANBUS)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · CANBUS Included · Part PM-MH-THR-RX-MX3-016",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring harness and CANBUS decoder box tailored for Mahindra Thar Roxx MX1 / MX3 / MX5. Part No: PM-MH-THR-RX-MX3-016.",
      "price": 360000,
      "mrpPaise": 360000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black + CANBUS"
      ],
      "specs": [
        "Part No: PM-MH-THR-RX-MX3-016",
        "Vehicle Make: Mahindra",
        "Model(s): Thar Roxx",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame, Wiring Harness & CANBUS Decoder Box",
        "CANBUS Decoder: Included"
      ],
      "compatibility": "Verified Fit: Mahindra Thar Roxx MX1 / MX3 / MX5",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-186.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "Thar Roxx"
      ],
      "screenSize": "9\"",
      "frameType": "With CANBUS Decoder",
      "hasCanbus": true,
      "partNo": "PM-MH-THR-RX-MX3-016",
      "yearRange": "",
      "searchKeywords": "mahindra thar roxx tharroxx thar roxx mx1 / mx3 / mx5 + canbus thar roxx mx1 / mx3 / mx5 pm-mh-thr-rx-mx3-016 pmmhthrrxmx3016 9\" 9 inch 9in 9-inch canbus can bus"
    },
    {
      "id": "racex-frame-pdf-187",
      "slug": "racex-frame-pdf-187-mahindra-xuv-700-glossy",
      "name": "RACEX Glossy Android Frame — Mahindra XUV700",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit Glossy Frame · With Harness Coupler",
      "description": "Factory-finish piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mahindra XUV700.",
      "price": 300000,
      "mrpPaise": 300000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "OEM-Fit Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Mahindra",
        "Model(s): XUV700",
        "Screen Size: OEM-Fit Screen Opening",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mahindra XUV700",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-187.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "XUV700"
      ],
      "screenSize": "OEM Fit",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "mahindra xuv700 xuv-700 glossy oem fit xuv 700 xuv-700"
    },
    {
      "id": "racex-frame-pdf-188",
      "slug": "racex-frame-pdf-188-mg-9-hector",
      "name": "RACEX 9\" Glossy Android Frame — MG Hector",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for MG Hector.",
      "price": 214500,
      "mrpPaise": 214500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: MG",
        "Model(s): Hector",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: MG Hector",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-188.jpg"
      ],
      "vehicleMake": [
        "MG"
      ],
      "vehicleModels": [
        "Hector"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "mg hector 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-189",
      "slug": "racex-frame-pdf-189-skoda-10-old-laura-old-superb",
      "name": "RACEX 10\" Glossy Android Frame — Skoda Old Laura / Old Superb",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-SKD-OCT-SPB-003",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Skoda Old Laura / Old Superb. Part No: PM-SKD-OCT-SPB-003.",
      "price": 212000,
      "mrpPaise": 212000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-SKD-OCT-SPB-003",
        "Vehicle Make: Skoda",
        "Model(s): Aura, Laura, Superb",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Skoda Old Laura / Old Superb",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-189.jpg"
      ],
      "vehicleMake": [
        "Skoda"
      ],
      "vehicleModels": [
        "Aura",
        "Laura",
        "Superb"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-SKD-OCT-SPB-003",
      "yearRange": "",
      "searchKeywords": "skoda aura laura superb old laura / old superb pm-skd-oct-spb-003 pmskdoctspb003 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-190",
      "slug": "racex-frame-pdf-190-skoda-10-yeti",
      "name": "RACEX 10\" Glossy Android Frame — Skoda Yeti",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-RNT-YTI-004",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Skoda Yeti. Part No: PM-RNT-YTI-004.",
      "price": 212000,
      "mrpPaise": 212000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-RNT-YTI-004",
        "Vehicle Make: Skoda",
        "Model(s): Yeti",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Skoda Yeti",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-190.jpg"
      ],
      "vehicleMake": [
        "Skoda"
      ],
      "vehicleModels": [
        "Yeti"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-RNT-YTI-004",
      "yearRange": "",
      "searchKeywords": "skoda yeti pm-rnt-yti-004 pmrntyti004 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-191",
      "slug": "racex-frame-pdf-191-skoda-10-new-octavia",
      "name": "RACEX 10\" Glossy Android Frame — Skoda New Octavia",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-SKD-OCT-005",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Skoda New Octavia. Part No: PM-SKD-OCT-005.",
      "price": 212000,
      "mrpPaise": 212000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-SKD-OCT-005",
        "Vehicle Make: Skoda",
        "Model(s): Octavia",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Skoda New Octavia",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-191.jpg"
      ],
      "vehicleMake": [
        "Skoda"
      ],
      "vehicleModels": [
        "Octavia"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-SKD-OCT-005",
      "yearRange": "",
      "searchKeywords": "skoda octavia new octavia pm-skd-oct-005 pmskdoct005 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-192",
      "slug": "racex-frame-pdf-192-skoda-10-new-superb",
      "name": "RACEX 10\" Glossy Android Frame — Skoda New Superb",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-SKD-SUPB-006",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Skoda New Superb. Part No: PM-SKD-SUPB-006.",
      "price": 212000,
      "mrpPaise": 212000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-SKD-SUPB-006",
        "Vehicle Make: Skoda",
        "Model(s): Superb",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Skoda New Superb",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-192.jpg"
      ],
      "vehicleMake": [
        "Skoda"
      ],
      "vehicleModels": [
        "Superb"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-SKD-SUPB-006",
      "yearRange": "",
      "searchKeywords": "skoda superb new superb pm-skd-supb-006 pmskdsupb006 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-193",
      "slug": "racex-frame-pdf-193-skoda-9-slavia",
      "name": "RACEX 9\" Glossy Android Frame — Skoda Slavia",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Skoda Slavia.",
      "price": 205000,
      "mrpPaise": 205000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Skoda",
        "Model(s): Slavia",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Skoda Slavia",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-193.jpg"
      ],
      "vehicleMake": [
        "Skoda"
      ],
      "vehicleModels": [
        "Slavia"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "skoda slavia 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-194",
      "slug": "racex-frame-pdf-194-skoda-9-new-fabia",
      "name": "RACEX 9\" Glossy Android Frame — Skoda New Fabia",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Skoda New Fabia.",
      "price": 189000,
      "mrpPaise": 189000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Skoda",
        "Model(s): Fabia",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Skoda New Fabia",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-194.jpg"
      ],
      "vehicleMake": [
        "Skoda"
      ],
      "vehicleModels": [
        "Fabia"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "skoda fabia new fabia 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-195",
      "slug": "racex-frame-pdf-195-skoda-9-rapid",
      "name": "RACEX 9\" Glossy Android Frame — Skoda Rapid",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-SKD-RPD-001",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Skoda Rapid. Part No: PM-SKD-RPD-001.",
      "price": 189000,
      "mrpPaise": 189000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-SKD-RPD-001",
        "Vehicle Make: Skoda",
        "Model(s): Rapid",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Skoda Rapid",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-195.jpg"
      ],
      "vehicleMake": [
        "Skoda"
      ],
      "vehicleModels": [
        "Rapid"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-SKD-RPD-001",
      "yearRange": "",
      "searchKeywords": "skoda rapid pm-skd-rpd-001 pmskdrpd001 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-196",
      "slug": "racex-frame-pdf-196-skoda-9-kushaq-only-frame",
      "name": "RACEX 9\" Glossy Android Frame — Skoda Kushaq (Frame Only)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · Frame Only · Part PM-SKD-KUS-002",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame (fascia frame only — harness not included) tailored for Skoda Kushaq. Part No: PM-SKD-KUS-002.",
      "price": 200000,
      "mrpPaise": 200000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black (Frame Only)"
      ],
      "specs": [
        "Part No: PM-SKD-KUS-002",
        "Vehicle Make: Skoda",
        "Model(s): Kushaq",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame Only (No Harness / CANBUS)"
      ],
      "compatibility": "Verified Fit: Skoda Kushaq",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-196.jpg"
      ],
      "vehicleMake": [
        "Skoda"
      ],
      "vehicleModels": [
        "Kushaq"
      ],
      "screenSize": "9\"",
      "frameType": "Frame Only",
      "hasCanbus": false,
      "partNo": "PM-SKD-KUS-002",
      "yearRange": "",
      "searchKeywords": "skoda kushaq kushaq (only frame) pm-skd-kus-002 pmskdkus002 9\" 9 inch 9in 9-inch only frame"
    },
    {
      "id": "racex-frame-pdf-197",
      "slug": "racex-frame-pdf-197-isuzu-9-d-max-up",
      "name": "RACEX 9\" Glossy Android Frame — Isuzu D-Max Up",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-ISZ-DMX-UP-001",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Isuzu D-Max Up. Part No: PM-ISZ-DMX-UP-001.",
      "price": 195000,
      "mrpPaise": 195000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-ISZ-DMX-UP-001",
        "Vehicle Make: Isuzu",
        "Model(s): D-Max",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Isuzu D-Max Up",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-197.jpg"
      ],
      "vehicleMake": [
        "Isuzu"
      ],
      "vehicleModels": [
        "D-Max"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-ISZ-DMX-UP-001",
      "yearRange": "",
      "searchKeywords": "isuzu d-max dmax d-max up pm-isz-dmx-up-001 pmiszdmxup001 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-198",
      "slug": "racex-frame-pdf-198-isuzu-9-d-max-down",
      "name": "RACEX 9\" Glossy Android Frame — Isuzu D-Max Down",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-ISZ-DMX-DWN-002",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Isuzu D-Max Down. Part No: PM-ISZ-DMX-DWN-002.",
      "price": 195000,
      "mrpPaise": 195000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-ISZ-DMX-DWN-002",
        "Vehicle Make: Isuzu",
        "Model(s): D-Max",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Isuzu D-Max Down",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-198.jpg"
      ],
      "vehicleMake": [
        "Isuzu"
      ],
      "vehicleModels": [
        "D-Max"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-ISZ-DMX-DWN-002",
      "yearRange": "",
      "searchKeywords": "isuzu d-max dmax d-max down pm-isz-dmx-dwn-002 pmiszdmxdwn002 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-199",
      "slug": "racex-frame-pdf-199-kia-10-seltos-full-indian",
      "name": "RACEX 10\" Glossy Android Frame — Kia Seltos Full Indian",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler · Part PM-KIA-SLT-001",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Kia Seltos Full Indian. Part No: PM-KIA-SLT-001.",
      "price": 235000,
      "mrpPaise": 235000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-KIA-SLT-001",
        "Vehicle Make: Kia",
        "Model(s): Seltos",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Kia Seltos Full Indian",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-199.jpg"
      ],
      "vehicleMake": [
        "Kia"
      ],
      "vehicleModels": [
        "Seltos"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-KIA-SLT-001",
      "yearRange": "",
      "searchKeywords": "kia seltos seltos full indian pm-kia-slt-001 pmkiaslt001 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-200",
      "slug": "racex-frame-pdf-200-kia-9-sonet-small",
      "name": "RACEX 9\" Glossy Android Frame — Kia Sonet Small",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-KIA-SNT-S-003",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Kia Sonet Small. Part No: PM-KIA-SNT-S-003.",
      "price": 185000,
      "mrpPaise": 185000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-KIA-SNT-S-003",
        "Vehicle Make: Kia",
        "Model(s): Sonet",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Kia Sonet Small",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-200.jpg"
      ],
      "vehicleMake": [
        "Kia"
      ],
      "vehicleModels": [
        "Sonet"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-KIA-SNT-S-003",
      "yearRange": "",
      "searchKeywords": "kia sonet sonet small pm-kia-snt-s-003 pmkiasnts003 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-201",
      "slug": "racex-frame-pdf-201-kia-9-carens",
      "name": "RACEX 9\" Glossy Android Frame — Kia Carens",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-KIA-CRN-005",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Kia Carens. Part No: PM-KIA-CRN-005.",
      "price": 197500,
      "mrpPaise": 197500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-KIA-CRN-005",
        "Vehicle Make: Kia",
        "Model(s): Carens",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Kia Carens",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-201.jpg"
      ],
      "vehicleMake": [
        "Kia"
      ],
      "vehicleModels": [
        "Carens"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-KIA-CRN-005",
      "yearRange": "",
      "searchKeywords": "kia carens pm-kia-crn-005 pmkiacrn005 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-202",
      "slug": "racex-frame-pdf-202-kia-10-carens",
      "name": "RACEX 10\" Glossy Android Frame — Kia Carens",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Kia Carens.",
      "price": 202500,
      "mrpPaise": 202500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Kia",
        "Model(s): Carens",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Kia Carens",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-202.jpg"
      ],
      "vehicleMake": [
        "Kia"
      ],
      "vehicleModels": [
        "Carens"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "kia carens 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-203",
      "slug": "racex-frame-pdf-203-kia-10-seltos-old-glossy",
      "name": "RACEX 10\" Glossy Android Frame — Kia Seltos Old",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 10\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 10-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Kia Seltos Old.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Kia",
        "Model(s): Seltos",
        "Screen Size: 10 Inch (25.4 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Kia Seltos Old",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-203.jpg"
      ],
      "vehicleMake": [
        "Kia"
      ],
      "vehicleModels": [
        "Seltos"
      ],
      "screenSize": "10\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "kia seltos seltos old glossy seltos old 10\" 10 inch 10in 10-inch"
    },
    {
      "id": "racex-frame-pdf-204",
      "slug": "racex-frame-pdf-204-kia-9-seltos-2023-glossy",
      "name": "RACEX 9\" Glossy Android Frame — Kia Seltos 2023",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-KIA-SLT-23-004",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Kia Seltos 2023. Part No: PM-KIA-SLT-23-004.",
      "price": 200000,
      "mrpPaise": 200000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-KIA-SLT-23-004",
        "Vehicle Make: Kia",
        "Model(s): Seltos",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Kia Seltos 2023",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-204.jpg"
      ],
      "vehicleMake": [
        "Kia"
      ],
      "vehicleModels": [
        "Seltos"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-KIA-SLT-23-004",
      "yearRange": "2023",
      "searchKeywords": "kia seltos seltos 2023 glossy seltos 2023 pm-kia-slt-23-004 pmkiaslt23004 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-205",
      "slug": "racex-frame-pdf-205-kia-9-sonet-full-glossy",
      "name": "RACEX 9\" Glossy Android Frame — Kia Sonet Full",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-KIA-SNT-F-002",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Kia Sonet Full. Part No: PM-KIA-SNT-F-002.",
      "price": 220000,
      "mrpPaise": 220000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-KIA-SNT-F-002",
        "Vehicle Make: Kia",
        "Model(s): Sonet",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Kia Sonet Full",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-205.jpg"
      ],
      "vehicleMake": [
        "Kia"
      ],
      "vehicleModels": [
        "Sonet"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-KIA-SNT-F-002",
      "yearRange": "",
      "searchKeywords": "kia sonet sonet full glossy sonet full pm-kia-snt-f-002 pmkiasntf002 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-206",
      "slug": "racex-frame-pdf-206-fiat-9-punto-old",
      "name": "RACEX 9\" Glossy Android Frame — Fiat Punto Old",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler · Part PM-FIA-O.PNT-003",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Fiat Punto Old. Part No: PM-FIA-O.PNT-003.",
      "price": 200000,
      "mrpPaise": 200000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Part No: PM-FIA-O.PNT-003",
        "Vehicle Make: Fiat",
        "Model(s): Punto",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Fiat Punto Old",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-206.jpg"
      ],
      "vehicleMake": [
        "Fiat"
      ],
      "vehicleModels": [
        "Punto"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "PM-FIA-O.PNT-003",
      "yearRange": "",
      "searchKeywords": "fiat punto punto old pm-fia-o.pnt-003 pmfiao.pnt003 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-208",
      "slug": "racex-frame-pdf-208-jeep-9-compass-with-canbus",
      "name": "RACEX 9\" Glossy Android Frame — Jeep Compass (+ CANBUS)",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · CANBUS Included",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring harness and CANBUS decoder box tailored for Jeep Compass.",
      "price": 290000,
      "mrpPaise": 290000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black + CANBUS"
      ],
      "specs": [
        "Vehicle Make: Jeep",
        "Model(s): Compass",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame, Wiring Harness & CANBUS Decoder Box",
        "CANBUS Decoder: Included"
      ],
      "compatibility": "Verified Fit: Jeep Compass",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-208.jpg"
      ],
      "vehicleMake": [
        "Jeep"
      ],
      "vehicleModels": [
        "Compass"
      ],
      "screenSize": "9\"",
      "frameType": "With CANBUS Decoder",
      "hasCanbus": true,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "jeep compass compass with canbus 9\" 9 inch 9in 9-inch canbus can bus"
    },
    {
      "id": "racex-frame-pdf-209",
      "slug": "racex-frame-pdf-209-mitsubishi-9-old-pajero-montero",
      "name": "RACEX 9\" Glossy Android Frame — Mitsubishi Old Pajero Montero",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mitsubishi Old Pajero Montero.",
      "price": 237000,
      "mrpPaise": 237000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Mitsubishi",
        "Model(s): Pajero Montero",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mitsubishi Old Pajero Montero",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-209.jpg"
      ],
      "vehicleMake": [
        "Mitsubishi"
      ],
      "vehicleModels": [
        "Pajero Montero"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "mitsubishi pajero montero pajeromontero old pajero montero 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-210",
      "slug": "racex-frame-pdf-210-mitsubishi-9-pajero-sport",
      "name": "RACEX 9\" Glossy Android Frame — Mitsubishi Pajero Sport",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mitsubishi Pajero Sport.",
      "price": 239500,
      "mrpPaise": 239500,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Mitsubishi",
        "Model(s): Pajero Sport",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mitsubishi Pajero Sport",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-210.jpg"
      ],
      "vehicleMake": [
        "Mitsubishi"
      ],
      "vehicleModels": [
        "Pajero Sport"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "mitsubishi pajero sport pajerosport 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-211",
      "slug": "racex-frame-pdf-211-mitsubishi-9-outlander",
      "name": "RACEX 9\" Glossy Android Frame — Mitsubishi Outlander",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Mitsubishi Outlander.",
      "price": 237000,
      "mrpPaise": 237000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Mitsubishi",
        "Model(s): Outlander",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Mitsubishi Outlander",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-211.jpg"
      ],
      "vehicleMake": [
        "Mitsubishi"
      ],
      "vehicleModels": [
        "Outlander"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "mitsubishi outlander 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-212",
      "slug": "racex-frame-pdf-212-citroen-9-citroen-c3",
      "name": "RACEX 9\" Glossy Android Frame — Citroën C3",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Factory-finish 9-inch piano-glossy black dashboard fascia frame complete with plug-and-play wiring coupler harness tailored for Citroën C3.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Citroën",
        "Model(s): C3",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Verified Fit: Citroën C3",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-212.jpg"
      ],
      "vehicleMake": [
        "Citroën"
      ],
      "vehicleModels": [
        "C3"
      ],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "citroën citroen c3 citroen c3 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-213",
      "slug": "racex-frame-pdf-213-sony-frame-creta-old-sony-8000-8100",
      "name": "RACEX Sony 8000/8100 Android Frame — Hyundai Creta Old",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "Sony XAV-AX8000 / 8100 Fitment · With Harness Coupler",
      "description": "Custom-moulded glossy black fascia frame engineered for Sony XAV-AX8000 / AX8100 head units in Hyundai Creta Old.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "Sony 8000/8100 Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Hyundai",
        "Model(s): Creta",
        "Screen Size: Sony XAV-AX8000 / AX8100",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Custom Glossy Fascia Frame for Sony XAV-AX8000 / AX8100"
      ],
      "compatibility": "Verified Fit: Hyundai Creta Old (Sony XAV-AX8000 / AX8100)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-213.jpg"
      ],
      "vehicleMake": [
        "Hyundai"
      ],
      "vehicleModels": [
        "Creta"
      ],
      "screenSize": "Sony 8000/8100",
      "frameType": "Sony 8000 / 8100 Frame",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "hyundai creta creta old sony 8000 / 8100 sony 8000/8100 sony 8000 8100 ax8000 ax8100"
    },
    {
      "id": "racex-frame-pdf-214",
      "slug": "racex-frame-pdf-214-sony-frame-baleno-2022-sony-8000-8100",
      "name": "RACEX Sony 8000/8100 Android Frame — Maruti Suzuki Baleno 2022",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "Sony XAV-AX8000 / 8100 Fitment · With Harness Coupler",
      "description": "Custom-moulded glossy black fascia frame engineered for Sony XAV-AX8000 / AX8100 head units in Maruti Suzuki Baleno 2022.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "Sony 8000/8100 Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Baleno",
        "Screen Size: Sony XAV-AX8000 / AX8100",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Custom Glossy Fascia Frame for Sony XAV-AX8000 / AX8100"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Baleno 2022 (Sony XAV-AX8000 / AX8100)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-214.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Baleno"
      ],
      "screenSize": "Sony 8000/8100",
      "frameType": "Sony 8000 / 8100 Frame",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2022",
      "searchKeywords": "maruti suzuki suzuki maruti ms baleno baleno 2022 sony 8000 / 8100 sony 8000/8100 sony 8000 8100 ax8000 ax8100"
    },
    {
      "id": "racex-frame-pdf-215",
      "slug": "racex-frame-pdf-215-sony-frame-scorpio-old-2018-sony-8000-8100",
      "name": "RACEX Sony 8000/8100 Android Frame — Mahindra Scorpio Old 2018",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "Sony XAV-AX8000 / 8100 Fitment · With Harness Coupler",
      "description": "Custom-moulded glossy black fascia frame engineered for Sony XAV-AX8000 / AX8100 head units in Mahindra Scorpio Old 2018.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "Sony 8000/8100 Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Mahindra",
        "Model(s): Scorpio Classic",
        "Screen Size: Sony XAV-AX8000 / AX8100",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Custom Glossy Fascia Frame for Sony XAV-AX8000 / AX8100"
      ],
      "compatibility": "Verified Fit: Mahindra Scorpio Old 2018 (Sony XAV-AX8000 / AX8100)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-215.jpg"
      ],
      "vehicleMake": [
        "Mahindra"
      ],
      "vehicleModels": [
        "Scorpio Classic"
      ],
      "screenSize": "Sony 8000/8100",
      "frameType": "Sony 8000 / 8100 Frame",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2018",
      "searchKeywords": "mahindra scorpio classic scorpioclassic scorpio old 2018 sony 8000 / 8100 sony 8000/8100 sony 8000 8100 ax8000 ax8100"
    },
    {
      "id": "racex-frame-pdf-216",
      "slug": "racex-frame-pdf-216-sony-frame-swift-old-2008-sony-8000-8100",
      "name": "RACEX Sony 8000/8100 Android Frame — Maruti Suzuki Swift Old 2008",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "Sony XAV-AX8000 / 8100 Fitment · With Harness Coupler",
      "description": "Custom-moulded glossy black fascia frame engineered for Sony XAV-AX8000 / AX8100 head units in Maruti Suzuki Swift Old 2008.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "Sony 8000/8100 Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Swift",
        "Screen Size: Sony XAV-AX8000 / AX8100",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Custom Glossy Fascia Frame for Sony XAV-AX8000 / AX8100"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Swift Old 2008 (Sony XAV-AX8000 / AX8100)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-216.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Swift"
      ],
      "screenSize": "Sony 8000/8100",
      "frameType": "Sony 8000 / 8100 Frame",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2008",
      "searchKeywords": "maruti suzuki suzuki maruti ms swift swift old 2008 sony 8000 / 8100 sony 8000/8100 sony 8000 8100 ax8000 ax8100"
    },
    {
      "id": "racex-frame-pdf-217",
      "slug": "racex-frame-pdf-217-sony-frame-crysta-8000",
      "name": "RACEX Sony 8000 Android Frame — Toyota Innova Crysta",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "Sony XAV-AX8000 / 8100 Fitment · With Harness Coupler",
      "description": "Custom-moulded glossy black fascia frame engineered for Sony XAV-AX8000 / AX8100 head units in Toyota Crysta.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "Sony 8000/8100 Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Toyota",
        "Model(s): Innova Crysta",
        "Screen Size: Sony XAV-AX8000 / AX8100",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Custom Glossy Fascia Frame for Sony XAV-AX8000 / AX8100"
      ],
      "compatibility": "Verified Fit: Toyota Innova Crysta (Sony XAV-AX8000)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-217.jpg"
      ],
      "vehicleMake": [
        "Toyota"
      ],
      "vehicleModels": [
        "Innova Crysta"
      ],
      "screenSize": "Sony 8000/8100",
      "frameType": "Sony 8000 / 8100 Frame",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "toyota innova crysta innovacrysta crysta 8000 sony 8000/8100 sony 8000 8100 ax8000 ax8100"
    },
    {
      "id": "racex-frame-pdf-218",
      "slug": "racex-frame-pdf-218-sony-frame-swift-2018-sony-8000-8100",
      "name": "RACEX Sony 8000/8100 Android Frame — Maruti Suzuki Swift 2018",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "Sony XAV-AX8000 / 8100 Fitment · With Harness Coupler",
      "description": "Custom-moulded glossy black fascia frame engineered for Sony XAV-AX8000 / AX8100 head units in Maruti Suzuki Swift 2018.",
      "price": 210000,
      "mrpPaise": 210000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "Sony 8000/8100 Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Maruti Suzuki",
        "Model(s): Swift",
        "Screen Size: Sony XAV-AX8000 / AX8100",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Custom Glossy Fascia Frame for Sony XAV-AX8000 / AX8100"
      ],
      "compatibility": "Verified Fit: Maruti Suzuki Swift 2018 (Sony XAV-AX8000 / AX8100)",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-218.jpg"
      ],
      "vehicleMake": [
        "Maruti Suzuki"
      ],
      "vehicleModels": [
        "Swift"
      ],
      "screenSize": "Sony 8000/8100",
      "frameType": "Sony 8000 / 8100 Frame",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "2018",
      "searchKeywords": "maruti suzuki suzuki maruti ms swift swift 2018 sony 8000 / 8100 sony 8000/8100 sony 8000 8100 ax8000 ax8100"
    },
    {
      "id": "racex-frame-pdf-219",
      "slug": "racex-frame-pdf-219-universal-10-to-9-converter",
      "name": "RACEX Universal 10\" → 9\" Android Frame Converter",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "Universal 10\" → 9\" Adapter Bezel",
      "description": "Precision-moulded universal 10\" → 9\" glossy black dashboard reducer/adapter bezel designed to seamlessly mount 9\"-inch Android head units inside 10\"-inch OEM fascia frames.",
      "price": 158000,
      "mrpPaise": 158000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10\" → 9\" Universal Adapter"
      ],
      "specs": [
        "Vehicle Make: Universal",
        "Screen Size: Converts 10 Inch Frame to 9 Inch Head Unit",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Universal Size-Reduction Adapter Bezel"
      ],
      "compatibility": "Universal Fit: Converts 10 Inch Frame to 9 Inch Head Unit",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-219.jpg"
      ],
      "vehicleMake": [
        "Universal"
      ],
      "vehicleModels": [],
      "screenSize": "10\" → 9\"",
      "frameType": "Size Converter",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "universal 10\" to 9\" converter 10\" to 9\" size converter 10\" → 9\" converter convertor adapter reducer"
    },
    {
      "id": "racex-frame-pdf-220",
      "slug": "racex-frame-pdf-220-universal-9-to-7-converter",
      "name": "RACEX Universal 9\" → 7\" Android Frame Converter",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "Universal 9\" → 7\" Adapter Bezel",
      "description": "Precision-moulded universal 9\" → 7\" glossy black dashboard reducer/adapter bezel designed to seamlessly mount 7\"-inch Android head units inside 9\"-inch OEM fascia frames.",
      "price": 158000,
      "mrpPaise": 158000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9\" → 7\" Universal Adapter"
      ],
      "specs": [
        "Vehicle Make: Universal",
        "Screen Size: Converts 9 Inch Frame to 7 Inch Head Unit",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Universal Size-Reduction Adapter Bezel"
      ],
      "compatibility": "Universal Fit: Converts 9 Inch Frame to 7 Inch Head Unit",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-220.jpg"
      ],
      "vehicleMake": [
        "Universal"
      ],
      "vehicleModels": [],
      "screenSize": "9\" → 7\"",
      "frameType": "Size Converter",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "universal 9\" to 7\" converter 9\" to 7\" size converter 9\" → 7\" converter convertor adapter reducer"
    },
    {
      "id": "racex-frame-pdf-221",
      "slug": "racex-frame-pdf-221-universal-10-to-7-converter",
      "name": "RACEX Universal 10\" → 7\" Android Frame Converter",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "Universal 10\" → 7\" Adapter Bezel",
      "description": "Precision-moulded universal 10\" → 7\" glossy black dashboard reducer/adapter bezel designed to seamlessly mount 7\"-inch Android head units inside 10\"-inch OEM fascia frames.",
      "price": 158000,
      "mrpPaise": 158000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "10\" → 7\" Universal Adapter"
      ],
      "specs": [
        "Vehicle Make: Universal",
        "Screen Size: Converts 10 Inch Frame to 7 Inch Head Unit",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Universal Size-Reduction Adapter Bezel"
      ],
      "compatibility": "Universal Fit: Converts 10 Inch Frame to 7 Inch Head Unit",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-221.jpg"
      ],
      "vehicleMake": [
        "Universal"
      ],
      "vehicleModels": [],
      "screenSize": "10\" → 7\"",
      "frameType": "Size Converter",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "universal 10\" to 7\" converter 10\" to 7\" size converter 10\" → 7\" converter convertor adapter reducer"
    },
    {
      "id": "racex-frame-pdf-223",
      "slug": "racex-frame-pdf-223-universal-9-universal-frame",
      "name": "RACEX 9\" Glossy Universal Android Frame",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "OEM-Fit 9\" Glossy Frame · With Harness Coupler",
      "description": "Precision-moulded universal 9-inch piano-glossy black Android fascia frame with mounting brackets and wiring coupler for custom dashboard installations.",
      "price": 180000,
      "mrpPaise": 180000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9-Inch Glossy Black"
      ],
      "specs": [
        "Vehicle Make: Universal",
        "Screen Size: 9 Inch (22.8 cm)",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Dashboard Fascia Frame & Plug-and-Play Wiring Coupler"
      ],
      "compatibility": "Universal Fit: 9-Inch Dashboard Android Stereo Installations",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-223.jpg"
      ],
      "vehicleMake": [
        "Universal"
      ],
      "vehicleModels": [],
      "screenSize": "9\"",
      "frameType": "Standard Fascia + Harness",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "universal universal frame 9\" 9 inch 9in 9-inch"
    },
    {
      "id": "racex-frame-pdf-225",
      "slug": "racex-frame-pdf-225-universal-9-to-10-converter",
      "name": "RACEX Universal 9\" → 10\" Android Frame Converter",
      "brand": "RACEX",
      "category": "Android Frames",
      "summary": "Universal 9\" → 10\" Adapter Bezel",
      "description": "Precision-moulded universal 9\" → 10\" glossy black dashboard reducer/adapter bezel designed to seamlessly mount 10\"-inch Android head units inside 9\"-inch OEM fascia frames.",
      "price": 170000,
      "mrpPaise": 170000,
      "stock": 10,
      "featured": false,
      "recommended": false,
      "variants": [
        "9\" → 10\" Universal Adapter"
      ],
      "specs": [
        "Vehicle Make: Universal",
        "Screen Size: Converts 9 Inch Frame to 10 Inch Head Unit",
        "Finish: Piano Glossy Black — OEM-Fit",
        "Includes: Universal Size-Reduction Adapter Bezel"
      ],
      "compatibility": "Universal Fit: Converts 9 Inch Frame to 10 Inch Head Unit",
      "images": [
        "assets/images/catalogue/frames/racex-frame-pdf-225.jpg"
      ],
      "vehicleMake": [
        "Universal"
      ],
      "vehicleModels": [],
      "screenSize": "9\" → 10\"",
      "frameType": "Size Converter",
      "hasCanbus": false,
      "partNo": "",
      "yearRange": "",
      "searchKeywords": "universal 9\" to 10\" converter 9\" to 10\" size converter 9\" → 10\" converter convertor adapter reducer"
    }
  ];
  for (const frame of ACCURATE_ANDROID_FRAMES) {
    window.RACEX_CATALOGUE_SEED.push(frame);
  }
})();


// ---- Remaining 36 General Products from ROYAL ACCESSORIES sheet (#05..#40) ----
(function () {
  // Format: [num, id, slug, title, tag, desc, priceINR, image, variants]
  const EXTRA_GENERAL = [
    ["05", "racex-general-split-mat", "racex-split-floor-mat", "Split Mat", "DUAL-LAYER MAT SET", "Dual-layer split floor mat set with removable textured top layer for effortless cleaning.", 2200, "gen-05-split-mat.jpg", ["Black / Charcoal", "Tan / Black"]],
    ["06", "racex-general-7d-mat", "racex-7d-diamond-mat", "7D Mat", "7D QUILTED PROTECTION", "7D diamond-stitched leatherette floor mat set with raised edges and reinforced heel pad.", 3800, "gen-06-7d-mat.jpg", ["Black / Silver Stitch", "Black / Gold Stitch"]],
    ["07", "racex-general-9d-mat", "racex-9d-luxury-mat", "9D Mat", "9D DEEP-DISH LAYERED", "Multi-layer 9D deep-dish floor mat featuring removable anti-slip coil top layer.", 4500, "gen-07-9d-mat.jpg", ["Black", "Beige", "Tan"]],
    ["08", "racex-general-11d-mat", "racex-11d-ultra-mat", "11D Mat", "11D FULL COVERAGE", "Ultra-plush 11D full-cabin quilted leatherette mat engineered for maximum floor protection.", 5500, "gen-08-11d-mat.jpg", ["Black / Gold Stitch", "Tan / Black"]],
    ["09", "racex-general-llm", "racex-llm-lamination-mat", "LLM", "FLOOR LAMINATION MAT", "Full-cabin waterproof leatherette lamination mat protecting original carpet from spills and dust.", 3500, "gen-09-llm.jpg", ["Black", "Beige", "Grey"]],
    ["10", "racex-general-llm-pro", "racex-llm-pro-mat", "LLM Pro", "PRO LAMINATION SERIES", "Heavy-duty carbon-textured pro floor lamination mat with raised sill seal and heel pad.", 4800, "gen-10-llm-pro.jpg", ["Carbon Black", "Tan Pro"]],
    ["11", "racex-general-film", "racex-car-glass-film", "Film", "UV & HEAT REJECTION", "Ceramic solar window film blocking harmful UV rays and reducing cabin heat buildup.", 5500, "gen-11-film.jpg", ["RXG 70 (3-Year)", "RXC 80 (5-Year)"]],
    ["12", "racex-general-door-visors", "racex-door-visors", "Door Visors", "SET OF 4 · SMOKED", "Aerodynamic smoked rain visors allowing fresh airflow while keeping rain and wind out.", 1200, "gen-12-door-visors.jpg", ["Smoked Black", "Chrome Line"]],
    ["13", "racex-general-door-guards", "racex-door-guards", "Door Guards", "EDGE SCRATCH SHIELD", "Matte-black and brushed-chrome edge protector strips preventing door dings and chips.", 600, "gen-13-door-guards.jpg", ["Matte Black", "Black / Chrome"]],
    ["14", "racex-general-handle-chrome", "racex-handle-chrome", "Handle Chrome", "SET OF 4 · MIRROR", "Mirror-polished triple-chrome door handle cover trims tailored for clean OEM-style fit.", 900, "gen-14-handle-chrome.jpg", ["Gloss Chrome", "Piano Black"]],
    ["15", "racex-general-chrome-kit", "racex-exterior-chrome-kit", "Chrome Kit", "FULL GARNISH PACKAGE", "Complete exterior chrome garnish styling kit covering lights, handles and trim accents.", 2800, "gen-15-chrome-kit.jpg", ["Full Chrome Set"]],
    ["16", "racex-general-steering-cover", "racex-steering-cover", "Steering Cover", "PERFORATED LEATHER", "Hand-stitched perforated leatherette steering cover delivering confident grip and comfort.", 950, "gen-16-steering-cover.jpg", ["Black / Gold Stitch", "Black / Red Stitch"]],
    ["17", "racex-general-led-lights", "racex-led-lights", "LED Lights", "220W HIGH OUTPUT", "High-output LED headlight conversion bulbs producing crisp night visibility and clean cutoff.", 4500, "gen-17-led-lights.jpg", ["6000K Pure White", "4500K Warm White"]],
    ["18", "racex-general-fog-lights", "racex-fog-lights", "Fog Lights", "ALL-WEATHER OPTICS", "Projector fog lamp upgrade kit engineered for dense fog, rain and dark highway shoulders.", 3500, "gen-18-fog-lights.jpg", ["White / Yellow Bi-Mode"]],
    ["19", "racex-general-go-far", "racex-go-far-driving-lamps", "Go Far", "LONG-RANGE SPOTLIGHT", "High-intensity Go Far round driving projector lamps built for long-throw highway reach.", 6500, "gen-19-go-far.jpg", ["Golden-White Pair"]],
    ["20", "racex-general-finger-guards", "racex-finger-guards", "Finger Guards", "HANDLE BOWL SHIELD", "Door handle bowl scratch guards keeping high-touch paintwork spotless against nails and keys.", 750, "gen-20-finger-guards.jpg", ["Carbon Black", "Gloss Chrome"]],
    ["21", "racex-general-steel-foot-steps", "racex-steel-foot-steps", "Steel Foot Steps", "STAINLESS SUV PAIR", "Heavy-duty polished stainless steel side foot steps fitted with anti-slip tread pads.", 11500, "gen-21-steel-foot-steps.jpg", ["Stainless / Black Pad"]],
    ["22", "racex-general-horns", "racex-dual-tone-horns", "Horns", "118DB DUAL-TONE", "E9-certified 12V dual-tone snail horn pair rated at 118dB(A) with dust and water protection.", 3000, "gen-22-horns.jpg", ["400Hz / 500Hz Pair"]],
    ["23", "racex-general-3in1-charger", "racex-3in1-car-charger", "3in 1 Charger", "FAST CHARGE ADAPTER", "Compact metallic 3-in-1 fast car charger with multi-device USB-C and cable outputs.", 650, "gen-23-3in1-charger.jpg", ["Gunmetal Fast Charge"]],
    ["24", "racex-general-dash-camera", "racex-dash-camera", "Dash Camera (1CH, 2CH, 3CH)", "FULL HD / 2K RECORDING", "Multi-channel dash camera options in 1CH front, 2CH front+rear and 3CH cabin coverage.", 4500, "gen-24-dash-camera.jpg", ["1CH Front", "2CH Front + Rear", "3CH Front + Cabin + Rear"]],
    ["25", "racex-general-ambient-lighting", "racex-ambient-lighting", "Ambient Lighting", "RGB APP-CONTROLLED", "Interior multi-colour RGB ambient LED strip kit transforming dashboard and door contours.", 4500, "gen-25-ambient-lighting.jpg", ["6-Piece Kit", "18-Piece Full Cabin"]],
    ["26", "racex-general-damping", "racex-door-bonnet-damping", "Door Damping & Bonnet Damping", "ACOUSTIC INSULATION", "Multi-layer butyl damping sheets reducing road noise, vibrations and panel resonance.", 6500, "gen-26-damping.jpg", ["4-Door Kit", "4-Door + Bonnet Kit"]],
    ["27", "racex-general-android", "racex-android-infotainment", "Android", "CARPLAY & ANDROID AUTO", "Touchscreen Android infotainment head unit with wireless CarPlay, Android Auto and GPS.", 10000, "gen-27-android.jpg", ["2GB+32GB", "4GB+64GB"]],
    ["28", "racex-general-speakers", "racex-car-speakers", "Speakers", "COAXIAL & COMPONENT", "High-clarity car door speakers tuned for crisp vocals, punchy mid-bass and clean output.", 4500, "gen-28-speakers.jpg", ["60C Coaxial", "62C 2-Way", "3-Way System"]],
    ["29", "racex-general-woofers", "racex-car-woofers", "Woofers", "DEEP BASS ENCLOSURE", "High-excursion car audio subwoofer pair delivering tight, distortion-free low-end bass.", 6500, "gen-29-woofers.jpg", ["Single 12\" Box", "Dual 12\" Box"]],
    ["30", "racex-general-amplifier", "racex-car-amplifier", "Amplifier", "4-CHANNEL POWER AMP", "Brushed anodized 4-channel car audio amplifier delivering clean power to speakers and subs.", 7500, "gen-30-amplifier.jpg", ["4-Channel Class AB", "Monoblock Sub Amp"]],
    ["31", "racex-general-wash-vacuum", "racex-wash-kit-vacuum-cleaner", "Water Wash Kit & Vacuum Cleaner", "CORDLESS CARE COMBO", "Portable high-pressure car wash spray gun paired with a compact handheld cabin vacuum.", 2200, "gen-31-wash-vacuum-kit.jpg", ["Wash Kit + Vacuum Combo"]],
    ["32", "racex-general-spoiler-roof-rails", "racex-spoiler-roof-rails", "Spoiler & Roof Rails", "AERODYNAMIC STYLING", "Glossy black rear roof spoiler and sleek brushed aluminium roof rails for bold SUV styling.", 4500, "gen-32-spoiler-roof-rails.jpg", ["Rear Spoiler", "Roof Rails Pair", "Full Combo"]],
    ["33", "racex-general-tracker", "racex-gps-tracker", "Tracker", "LIVE GPS SECURITY", "Compact vehicle GPS tracker supporting real-time location tracking and movement alerts.", 3500, "gen-33-tracker.jpg", ["Wired 4G GPS Tracker"]],
    ["34", "racex-general-reflectors", "racex-led-reflectors", "Reflectors", "LED BUMPER PAIR", "Smoked rear bumper LED reflector lights with brake and sequential indicator illumination.", 1400, "gen-34-reflectors.jpg", ["Smoked Red LED Pair"]],
    ["35", "racex-general-lower-window-garnish", "racex-lower-window-garnish", "Lower Window Garnish", "CHROME BELTLINE TRIM", "Stainless chrome lower window beltline garnish strips enhancing side profile presence.", 1600, "gen-35-lower-window-garnish.jpg", ["Chrome 6-Piece Set"]],
    ["36", "racex-general-steering-controls", "racex-steering-controls", "Steering Controls", "OEM AUDIO BUTTONS", "Illuminated steering wheel mounted audio and call control module for safer hands-on driving.", 2400, "gen-36-steering-controls.jpg", ["OEM Fit Module"]],
    ["37", "racex-general-auto-mirror-folding", "racex-auto-mirror-folding", "Auto Mirror Folding", "SMART ORVM MODULE", "Electronic auto-fold module retracting wing mirrors automatically when locking the vehicle.", 3800, "gen-37-auto-mirror-folding.jpg", ["Plug & Play Kit"]],
    ["38", "racex-general-auxiliary-lights", "racex-auxiliary-lights", "Auxiliary Lights", "OFF-ROAD LED PODS", "Heavy-duty auxiliary LED pod lamps engineered for off-road trails and rural night runs.", 4800, "gen-38-auxiliary-lights.jpg", ["Dual Pod Kit", "Amber / White Lens"]],
    ["39", "racex-general-alloy-wheels", "racex-alloy-wheels", "Alloy Wheels", "SET OF 4 · FORGED", "Precision-cast alloy wheels improving stance, cooling and handling across cars and SUVs.", 20000, "gen-39-alloy-wheels.jpg", ["15\"–16\" Set", "17\"–18\" SUV Set"]],
    ["40", "racex-general-foot-boards", "racex-foot-boards", "Foot Boards", "RUGGED SUV STEPS", "Heavy-duty textured side running foot boards providing easy cabin entry and rocker protection.", 12500, "gen-40-foot-boards.jpg", ["Matte Black / Alum Trim"]]
  ];

  for (const [num, id, slug, title, tag, desc, inr, img, variants] of EXTRA_GENERAL) {
    const paise = inr * 100;
    window.RACEX_CATALOGUE_SEED.push({
      id,
      slug,
      name: `RACEX ${title}`,
      brand: "RACEX",
      category: "General Products",
      summary: `${tag} · ${desc}`,
      description: desc,
      price: paise,
      mrpPaise: paise,
      stock: 15,
      featured: false,
      recommended: false,
      variants,
      specs: [`Item No: ${num}`, `Category: General Products`, `Finish: Studio-Grade OEM Quality`],
      compatibility: "Universal / Vehicle-specific fitment verified at installation",
      images: [`assets/images/catalogue/${img}`]
    });
  }
})();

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
    id: "racex-frame-creta-2020",
    slug: "racex-glossy-android-frame-creta-2020",
    name: "RACEX 9\" Glossy Android Frame — Hyundai Creta (2020)",
    brand: "RACEX",
    category: "Android Frames",
    summary: "OEM-Fit 9\" Glossy Fascia Frame + Harness · Part PM-HY-CRT-20-020",
    description:
      "Factory-finish 9-inch glossy dashboard fascia frame complete with plug-and-play power coupler harness tailored for the Hyundai Creta (2020).",
    price: 180000,
    mrpPaise: 180000,
    stock: 14,
    featured: false,
    recommended: false,
    variants: ["9-Inch Glossy Black"],
    specs: ["Part No: PM-HY-CRT-20-020", "Screen Size: 9 Inch", "Includes: Dashboard Frame & Wiring Coupler"],
    compatibility: "Verified Fit: Hyundai Creta (2020)",
    images: ["assets/images/catalogue/frame-creta-2020.png"]
  },
  {
    id: "racex-frame-swift-dzire-2018",
    slug: "racex-glossy-android-frame-swift-dzire-2018",
    name: "RACEX 9\" Glossy Android Frame — Swift / Dzire (2018)",
    brand: "RACEX",
    category: "Android Frames",
    summary: "OEM-Fit 9\" Glossy Fascia Frame + Harness · Part PM-MS-SWF-DZR-18-003",
    description:
      "Precision-moulded 9-inch stereo installation fascia frame with wiring socket designed for Maruti Suzuki Swift and Dzire (2018 models).",
    price: 175000,
    mrpPaise: 175000,
    stock: 16,
    featured: false,
    recommended: false,
    variants: ["9-Inch Matte/Glossy OEM Match"],
    specs: ["Part No: PM-MS-SWF-DZR-18-003", "Screen Size: 9 Inch", "Includes: Fascia Frame & Power Socket Harness"],
    compatibility: "Verified Fit: Maruti Suzuki Swift / Dzire (2018)",
    images: ["assets/images/catalogue/frame-swift-dzire-2018.png"]
  },
  {
    id: "racex-frame-thar-2020",
    slug: "racex-glossy-android-frame-thar-2020",
    name: "RACEX 9\" Glossy Android Frame — Mahindra Thar (2020+)",
    brand: "RACEX",
    category: "Android Frames",
    summary: "OEM-Fit 9\" Glossy Fascia Frame + Harness · Part PM-MH-THR-20-014",
    description:
      "Heavy-duty 9-inch dashboard stereo bezel frame with dedicated power harness tailored cleanly for the Mahindra Thar (2020+).",
    price: 185000,
    mrpPaise: 185000,
    stock: 12,
    featured: false,
    recommended: false,
    variants: ["9-Inch Black OEM Finish"],
    specs: ["Part No: PM-MH-THR-20-014", "Screen Size: 9 Inch", "Includes: Frame & Plug-and-Play Harness"],
    compatibility: "Verified Fit: Mahindra Thar (2020+)",
    images: ["assets/images/catalogue/frame-thar-2020.png"]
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
  // Format: [rowNo, brand, size, model, priceInINR, partNo]
  const PDF_FRAMES = [
    // SUZUKI / MARUTI SUZUKI
    [1, "SUZUKI", '9"', "A-STAR", 1870, ""],
    [2, "SUZUKI", '9"', "WAGON R 2010-18", 1750, "PM-MS-WGR-10-18-006"],
    [3, "SUZUKI", '9"', "WAGON R 2019 (TM)", 1750, "PM-MS-WGR-19-007"],
    [4, "SUZUKI", '9"', "SWIFT / DZIRE 2005-10", 1825, ""],
    [5, "SUZUKI", '10"', "SWIFT / DZIRE 2005-10", 1825, ""],
    [6, "SUZUKI", '9"', "SWIFT / DZIRE 2011-17", 1750, "PM-MS-SWF-DZR-12-17-002"],
    // #7 SWIFT / DZIRE 2018 (9") already listed as racex-frame-swift-dzire-2018
    [8, "SUZUKI", '10"', "SWIFT / DZIRE 2018", 1850, ""],
    [9, "SUZUKI", '9"', "SWIFT 2024 B/M", 1800, ""],
    [10, "SUZUKI", '9"', "S-CROSS", 1820, ""],
    [11, "SUZUKI", '9"', "S-PRESSO", 1825, "PM-MS-SPRS-018"],
    [12, "SUZUKI", '9"', "IGNIS", 1750, "PM-MS-IGNIS-004"],
    [13, "SUZUKI", '9"', "OLD ERTIGA", 1800, ""],
    [14, "SUZUKI", '9"', "ERTIGA 2018 / XL6", 1750, "PM-MS-N.ERT-18-011"],
    [15, "SUZUKI", '10"', "ERTIGA 2018-2025 / XL6", 1900, ""],
    [16, "SUZUKI", '9"', "CIAZ 2016", 1750, "PM-MS-CIA-012"],
    [17, "SUZUKI", '9"', "CELERIO SMALL OLD", 1750, "PM-MS-CLR-S-016"],
    [18, "SUZUKI", '9"', "CELERIO BIG OLD", 1800, "PM-MS-CLR-F-015"],
    [19, "SUZUKI", '9"', "CELERIO 2021 T.M / B.M", 1800, ""],
    [20, "SUZUKI", '9"', "OLD BREZZA 2015", 1750, "PM-MS-BRZ-16-21-001"],
    [21, "SUZUKI", '9"', "BREZZA 2022 B.M (LXI)", 1800, ""],
    [22, "SUZUKI", '9"', "BREZZA 2022 T.M", 1800, ""],
    [23, "SUZUKI", '10"', "BREZZA 2022 B/M", 1800, ""],
    [24, "SUZUKI", '9"', "GRAND VITARA 2022 B/M GLOSSY", 1800, ""],
    [25, "SUZUKI", '10"', "GRAND VITARA 2022 B/M GLOSSY", 1800, ""],
    [26, "SUZUKI", '9"', "OLD BALENO / GLANZA 2015-2021", 1750, "PM-MS-BLN-12-15-010"],
    [27, "SUZUKI", '10"', "BALENO / GLANZA 2022 / FRONX", 2025, ""],
    [28, "SUZUKI", '9"', "BALENO / GLANZA 2022 / FRONX", 1825, "PM-MS-BLN-22-020"],
    [29, "SUZUKI", '9"', "RITZ", 1800, "PM-MS-RTZ-019"],
    [30, "SUZUKI", '9"', "ALTO K10", 1825, "PM-MS-ALT-K-10-009"],
    [31, "SUZUKI", '9"', "ALTO K10 2022", 1800, "PM-MS-ALT-K-10-22-013"],
    [32, "SUZUKI", '9"', "ALTO 800", 1900, "PM-MS-ALT-800-017"],
    [33, "SUZUKI", '9"', "ECCO", 1800, "PM-MS-ECCO-008"],
    [34, "SUZUKI", '9"', "SX4", 1820, "PM-MS-SX4-005"],
    [35, "SUZUKI", '9"', "JIMNY", 1900, "PM-MS-JMY-23-014"],

    // HYUNDAI
    [36, "HYUNDAI", '9"', "I-20 2008-2011 (AUTO)", 1975, "PM-HY-I20-2008-002"],
    [37, "HYUNDAI", '9"', "I-20 2008-2011 (MANUAL)", 1975, "PM-HY-I20-2008-002"],
    [38, "HYUNDAI", '9"', "I-20 2012-14 AUTO / MANUAL", 1975, "PM-HY-I20-12-14-001"],
    [39, "HYUNDAI", '9"', "I-20 ELITE 2014-17", 1900, "PM-HY-I20-ELT-003"],
    [40, "HYUNDAI", '9"', "I-20 ELITE 2018-19", 1900, "PM-HY-I20-ELT-18-004"],
    [41, "HYUNDAI", '9"', "I-20 2020", 1900, "PM-HY-I20-2020-005"],
    [42, "HYUNDAI", '9"', "OLD CRETA 2015-2018", 2000, "PM-HY-CRT-O-009"],
    [43, "HYUNDAI", '10"', "OLD CRETA 2015-2018", 2000, ""],
    [44, "HYUNDAI", '9"', "VERNA 2006-11", 2020, "PM-HY-O.VRN-6-11-010"],
    [45, "HYUNDAI", '9"', "VERNA FLUIDIC 2012-17", 1925, "PM-HY-VRN-FLD-011"],
    [46, "HYUNDAI", '9"', "VERNA 2017", 1900, ""],
    [47, "HYUNDAI", '9"', "VERNA 2021", 2100, ""],
    [48, "HYUNDAI", '9"', "VERNA 23 FULL T/M", 2450, "PM-HY-VRN-23-022"],
    [49, "HYUNDAI", '9"', "I-10 OLD", 1870, "PM-HY-O.I-10GRN-012"],
    [50, "HYUNDAI", '9"', "I-10 GRAND 2024", 1900, "PM-HY-I-10.GRN-013"],
    [51, "HYUNDAI", '9"', "TUCSON", 2225, "PM-HY-TUC-019"],
    [52, "HYUNDAI", '9"', "ELANTRA 2007-13", 2200, ""],
    [53, "HYUNDAI", '9"', "ELANTRA 2013-16", 2225, "PM-HY-ELN-14-16-007"],
    [54, "HYUNDAI", '9"', "ELANTRA 2017", 2225, "PM-HY-ELN-17-008"],
    [55, "HYUNDAI", '9"', "SANTAFE 2006-10", 2200, ""],
    [56, "HYUNDAI", '9"', "SANTAFE 2011-14", 2200, "PM-HY-N.SNT-016"],
    [57, "HYUNDAI", '9"', "OLD SANTRO XING", 1880, "PM-HY-O.SNT-XNG-015"],
    [58, "HYUNDAI", '9"', "NEW SANTRO 2018", 2025, "PM-HY-N.SNT-014"],
    [59, "HYUNDAI", '9"', "EON", 2025, "PM-HY-EON-017"],
    [60, "HYUNDAI", '10"', "VENUE", 1950, ""],
    [61, "HYUNDAI", '9"', "VENUE", 1950, "PM-HY-VNU-021"],
    [62, "HYUNDAI", '9"', "EXTER / NIOS / AURA FULL 2020", 2100, "PM-HY-NOS/AUR-018"],
    [63, "HYUNDAI", '9"', "EXTER / NIOS / AURA SMALL", 1850, ""],
    // #64 CRETA 2020 (9") already listed as racex-frame-creta-2020
    [65, "HYUNDAI", '10"', "CRETA 2020", 1800, ""],
    [66, "HYUNDAI", '9"', "CRETA 2024 / ALCAZAR", 2100, "PM-HY-N.CRT-24-023"],
    [67, "HYUNDAI", '10"', "CRETA 2024 / ALCAZAR", 2400, ""],
    [68, "HYUNDAI", "", "CRETA SONY 8000", 2100, ""],
    [69, "HYUNDAI", '9"', "XCENT", 1900, ""],
    [70, "HYUNDAI", '9"', "OLD ACCENT", 2425, ""],

    // HONDA
    [71, "HONDA", '10"', "CIVIC 2006-11", 2125, "PM-HO-CVC-003"],
    [72, "HONDA", '9"', "CIVIC 2018", 2000, ""],
    [73, "HONDA", '9"', "CITY ZX 2004-08", 2050, ""],
    [74, "HONDA", '10"', "CITY I-VTEC 2008-2013", 2075, "PM-HO-CTY-08-13-010"],
    [75, "HONDA", '9"', "BRIO / MOBILIO / AMAZE 2012", 1850, "PM-HO-O.AMZ-007"],
    [76, "HONDA", '10"', "OLD JAZZ", 2100, "PM-HO-O.JAZ-004"],
    [77, "HONDA", '9"', "OLD CRV", 2100, "PM-HO-O.CRV-002"],
    [78, "HONDA", '10"', "NEW CRV", 2125, "PM-HO-N.CRV-001"],
    [79, "HONDA", '9"', "OLD ACCORD + CANBUS", 3625, "PM-HO-O.ACRD-04-07-011"],
    [80, "HONDA", '10"', "NEW ACCORD + CANBUS", 3075, "PM-HO-N.ACRD-18-012"],
    [81, "HONDA", '10"', "CITY I-DTEC 2014 GLOSSY", 1900, "PM-HO-CTY-14-19-008"],
    [82, "HONDA", '9"', "BRV / AMAZE 2016 GLOSSY", 1900, "PM-HO-BRV-006"],
    [83, "HONDA", '9"', "AMAZE 2018-2019 GLOSSY", 1900, "PM-HO-AMZ-18-009"],
    [84, "HONDA", '9"', "NEW JAZZ / WRV GLOSSY", 1950, "PM-HO-N.JAZ-005"],

    // TOYOTA
    [86, "TOYOTA", '9"', "INNOVA (MANUAL/AUTO) 2007-11 IND", 1975, "PM-TYT-O.INV-08-11-003"],
    [87, "TOYOTA", '9"', "INNOVA (MANUAL/AUTO) 2012-14 IND", 1975, "PM-TYT-O.INV-12-15-004"],
    [88, "TOYOTA", '9"', "INNOVA AC SIDE VENT", 1850, ""],
    [89, "TOYOTA", '9"', "INNOVA (MANUAL/AUTO) 2007-11 IMP", 2125, ""],
    [90, "TOYOTA", '9"', "INNOVA (MANUAL/AUTO) 2012-14 IMP", 2125, ""],
    [91, "TOYOTA", '9"', "INNOVA CRYSTA", 1950, "PM-TYT-INV-CRY-005"],
    [92, "TOYOTA", '10"', "INNOVA CRYSTA", 2000, ""],
    [93, "TOYOTA", '9"', "COROLLA 2003-08 (SMALL)", 1950, "PM-TYT-O.CRL-008"],
    [94, "TOYOTA", '10"', "COROLLA 2003-08 FULL", 2125, ""],
    [95, "TOYOTA", '9"', "COROLLA ALTIS 2008-12 T-1", 2000, "PM-TYT-ALTS-2008-12-020"],
    [96, "TOYOTA", '9"', "PRIUS", 2150, "PM-TYT-PRS-015"],
    [97, "TOYOTA", '9"', "CAMRY 2003-06", 2150, "PM-TYT-O.CMRY-007"],
    [98, "TOYOTA", '9"', "CAMRY 2006-12", 2150, "PM-TYT-CMR-2009-019"],
    [99, "TOYOTA", '10"', "CAMRY 2014", 2150, "PM-TYT-N.CMRY-006"],
    [100, "TOYOTA", '9"', "ETIOS / LIVA", 1900, "PM-TYT-ETS-016"],
    [101, "TOYOTA", '9"', "OLD GLANZA / URBAN CRUISER", 1750, "PM-TYT-O.GLNZ-013"],
    [102, "TOYOTA", '9"', "NEW GLANZA 2022", 1825, ""],
    [103, "TOYOTA", '9"', "HYRYDER", 1800, "PM-TYT-HYRY-018"],
    [104, "TOYOTA", '10"', "HYRYDER", 1800, ""],
    [105, "TOYOTA", '9"', "PRADO", 2150, "PM-TYT-PRD-014"],
    [106, "TOYOTA", '9"', "INNOVA HYCROSS 2023", 2025, "PM-TYT-HYC-017"],
    [107, "TOYOTA", '10"', "CAMRY 2006-12", 2150, ""],
    [108, "TOYOTA", '9"', "YARIS MANUAL GLOSSY", 2125, "PM-TYT-YRS-MAN-011"],
    [109, "TOYOTA", '9"', "YARIS AUTO GLOSSY", 2125, "PM-TYT-YRS-AM-AC-012"],
    [110, "TOYOTA", '9"', "FORTUNER AUTO/MANUAL AC 2008-2014 GLOSSY", 2125, "PM-TYT-O.FRTN-001"],
    [111, "TOYOTA", '9"', "NEW FORTUNER GLOSSY", 2200, "PM-TYT-N.FRTN-002"],
    [112, "TOYOTA", '10"', "COROLLA ALTIS 2014-2017 GLOSSY", 2250, "PM-TYT-ALTS-2014-009"],
    [113, "TOYOTA", '10"', "COROLLA ALTIS 2017 GLOSSY", 2175, "PM-TYT-ALTS-2017-010"],

    // CHEVROLET
    [114, "CHEVROLET", '9"', "SAIL / UVA", 1995, "PM-CHV-SAL-004"],
    [115, "CHEVROLET", '9"', "BEAT", 2045, "PM-CHV-BT-001"],
    [116, "CHEVROLET", '9"', "OLD CAPTIVA", 2145, "PM-CHV-O.CPTV-006"],
    [117, "CHEVROLET", '10"', "NEW CAPTIVA", 2295, "PM-CHV-CAP-002"],
    [118, "CHEVROLET", '10"', "ENJOY", 2145, "PM-CHV-ENJ-003"],
    [119, "CHEVROLET", '9"', "CRUZE 2013-15 WITH CANBUS", 2725, "PM-CHV-CRZ-005"],

    // FORD
    [120, "FORD", '9"', "ENDEAVOUR OLD", 2100, "PM-FRD-END-004"],
    [121, "FORD", '9"', "ENDEAVOUR NEW", 2200, "PM-FRD-N.ENDV-009"],
    [122, "FORD", '9"', "FREESTYLE GLOSSY", 2075, "PM-FRD-FSTY-006"],
    [123, "FORD", '9"', "FIGO / ASPIRE GLOSSY", 2075, "PM-FRD-FIG-ASP-003"],
    [124, "FORD", '9"', "ECOSPORT 2013-17 (TREND/AMBIENT)", 2075, "PM-FRD-O.ECSPT-TM-008"],
    [125, "FORD", '10"', "ECOSPORT 2017 TITANIUM", 2075, "PM-FRD-O.ECSPT-002"],
    [126, "FORD", '10"', "ECOSPORT NEW 2018-19", 2075, "PM-FRD-N.ECSPT-18-007"],
    [127, "FORD", '9"', "OLD FIGO / FIESTA CLASSIC (2008-16)", 1870, "PM-FRD-FST-CLS-005"],
    [128, "FORD", '9"', "FIESTA OLD (2004-09)", 1900, "PM-FRD-O.FST-001"],

    // RENAULT
    [132, "RENAULT", '9"', "TRIBER", 1950, "PM-RNT-TRB-002"],
    [133, "RENAULT", '9"', "KWID (OLD)", 1975, "PM-RNT-O.KWD-003"],
    [134, "RENAULT", '9"', "KWID 2020", 1975, "PM-RNT-N.KWD-20-008"],
    [135, "RENAULT", '9"', "LODGY", 2225, "PM-RNT-LDG-F-007"],
    [136, "RENAULT", '9"', "OLD DUSTER 3 BRKT", 2075, "PM-RNT-O.DST.F-009"],
    [137, "RENAULT", '9"', "NEW DUSTER FULL 2015", 2325, "PM-RNT-N.DSTR.F-004"],
    [138, "RENAULT", '9"', "UNIVERSAL DUSTER (2015-20) SMALL", 1950, "PM-RNT-UVL-DST.S-005"],
    [139, "RENAULT", '9"', "OLD PULSE", 2225, "PM-RNT-O.PLS-001"],
    [140, "RENAULT", '9"', "CAPTUR", 2200, ""],
    [141, "RENAULT", '9"', "KIGER", 1950, "PM-RNT-KGR-006"],

    // VOLKSWAGEN
    [142, "VOLKSWAGEN", '9"', "POLO / VENTO / AMEO / RAPID", 1910, "PM-VLW-POL-001"],
    [143, "VOLKSWAGEN", '10"', "POLO / VENTO / AMEO / RAPID", 1910, "PM-VLW-POL-10\"-002"],
    [144, "VOLKSWAGEN", '9"', "VIRTUS + CANBUS", 2900, ""],
    [145, "VOLKSWAGEN", '9"', "TAIGUN + CANBUS", 2900, "PM-VLW-TIA-003"],

    // NISSAN
    [146, "NISSAN", '9"', "OLD SUNNY", 2175, ""],
    [147, "NISSAN", '9"', "OLD MICRA", 2175, ""],
    [148, "NISSAN", '9"', "MAGNITE B/M", 1900, ""],
    [149, "NISSAN", '9"', "NEW SUNNY", 2175, ""],
    [150, "NISSAN", '10"', "NEW MICRA", 2175, ""],
    [151, "NISSAN", '9"', "TERRANO 3 BRKT", 2075, ""],

    // TATA
    [152, "TATA", '9"', "TIAGO / TIGOR", 1975, "PM-TA-TIG/TGR-003"],
    [153, "TATA", '9"', "NEXON", 1870, "PM-TA-NXN-002"],
    [154, "TATA", '10"', "NEXON", 1920, ""],
    [155, "TATA", '9"', "HEXA", 2020, "PM-TA-HXA-004"],
    [156, "TATA", '9"', "ALTROZ B/M", 2125, "PM-TA-ATR-BM-006"],
    [157, "TATA", '9"', "ALTROZ T/M", 2125, ""],
    [158, "TATA", '9"', "ZEST / BOLT T/M", 2050, ""],
    [159, "TATA", '9"', "ZEST / BOLT B/M", 1870, "PM-TA-ZST-BLT-005"],
    [160, "TATA", '9"', "TATA PUNCH", 1880, "PM-TA-PNCH-007"],
    [161, "TATA", '9"', "INDICA VISTA / MANZA", 1900, "PM-TA-MNZ-VST-001"],
    [162, "TATA", '10"', "SAFARI / HARRIER 2022", 2325, "PM-TA-SFR-008"],
    [163, "TATA", '10"', "SAFARI / HARRIER 2024", 2325, "PM-TA-N.SFR-24-009"],

    // MAHINDRA
    [164, "MAHINDRA", '9"', "MARAZZO", 1880, "PM-MH-MRZ-001"],
    [165, "MAHINDRA", '9"', "XUV 500", 2175, ""],
    [166, "MAHINDRA", '9"', "XUV 500 (IMP)", 2225, "PM-MH-XUV-500-IMP-004"],
    [167, "MAHINDRA", '10"', "OLD SCORPIO (2006-12)", 1870, ""],
    [168, "MAHINDRA", '9"', "BOLERO MAXX PICKUP", 2000, "PM-MH-BLR-MAX-PCK-003"],
    [169, "MAHINDRA", '9"', "BOLERO SMALL", 1850, "PM-MH-BLR-S-007"],
    [170, "MAHINDRA", '9"', "OLD BOLERO FULL", 2525, ""],
    [171, "MAHINDRA", '9"', "BOLERO NEO (2021) / TUV-300 2015", 1925, "PM-MH-BLR.NEO-008"],
    [172, "MAHINDRA", '9"', "KUV-100 SMALL", 1900, ""],
    [173, "MAHINDRA", '9"', "KUV-100 FULL", 2225, "PM-MH-KUV-100-F-010"],
    [174, "MAHINDRA", '9"', "THAR OLD", 1850, "PM-MH-THR.O-013"],
    // #175 THAR 2020 (9") already listed as racex-frame-thar-2020
    [176, "MAHINDRA", '9"', "XUV 300 B/M", 1900, ""],
    [177, "MAHINDRA", '9"', "XUV 300 T/M", 2100, ""],
    [178, "MAHINDRA", '9"', "XUV 700 FULL", 2450, "PM-MH-XUV-700-005"],
    [179, "MAHINDRA", '10"', "SCORPIO 2018", 2075, "PM-MH-SCR-2016-18-MAN-009"],
    [180, "MAHINDRA", '10"', "SCORPIO S11", 2075, ""],
    [181, "MAHINDRA", '9"', "SCORPIO N (NEW 2022) FULL", 2550, "PM-MH-SCR.NF-22-011"],
    [182, "MAHINDRA", '9"', "SCORPIO N (NEW 2022) SMALL T/M", 2225, "PM-MH-SCR.N-22-012"],
    [183, "MAHINDRA", '9"', "XUV 3XO MX1", 2300, ""],
    [184, "MAHINDRA", '9"', "XYLO", 1850, ""],
    [185, "MAHINDRA", '9"', "THAR ROXX MX1 / MX3 / MX5", 2100, "PM-MH-THR-RX-MX1-015"],
    [186, "MAHINDRA", '9"', "THAR ROXX MX1 / MX3 / MX5 + CANBUS", 3600, "PM-MH-THR-RX-MX3-016"],
    [187, "MAHINDRA", "", "XUV-700 GLOSSY", 3000, ""],

    // MG
    [188, "MG", '9"', "HECTOR", 2145, ""],

    // SKODA
    [189, "SKODA", '10"', "OLD LAURA / OLD SUPERB", 2120, "PM-SKD-OCT-SPB-003"],
    [190, "SKODA", '10"', "YETI", 2120, "PM-RNT-YTI-004"],
    [191, "SKODA", '10"', "NEW OCTAVIA", 2120, "PM-SKD-OCT-005"],
    [192, "SKODA", '10"', "NEW SUPERB", 2120, "PM-SKD-SUPB-006"],
    [193, "SKODA", '9"', "SLAVIA", 2050, ""],
    [194, "SKODA", '9"', "NEW FABIA", 1890, ""],
    [195, "SKODA", '9"', "RAPID", 1890, "PM-SKD-RPD-001"],
    [196, "SKODA", '9"', "KUSHAQ (ONLY FRAME)", 2000, "PM-SKD-KUS-002"],

    // ISUZU
    [197, "ISUZU", '9"', "D-MAX UP", 1950, "PM-ISZ-DMX-UP-001"],
    [198, "ISUZU", '9"', "D-MAX DOWN", 1950, "PM-ISZ-DMX-DWN-002"],

    // KIA
    [199, "KIA", '10"', "SELTOS FULL INDIAN", 2350, "PM-KIA-SLT-001"],
    [200, "KIA", '9"', "SONET SMALL", 1850, "PM-KIA-SNT-S-003"],
    [201, "KIA", '9"', "CARENS", 1975, "PM-KIA-CRN-005"],
    [202, "KIA", '10"', "CARENS", 2025, ""],
    [203, "KIA", '10"', "SELTOS OLD GLOSSY", 2100, ""],
    [204, "KIA", '9"', "SELTOS 2023 GLOSSY", 2000, "PM-KIA-SLT-23-004"],
    [205, "KIA", '9"', "SONET FULL GLOSSY", 2200, "PM-KIA-SNT-F-002"],

    // FIAT
    [206, "FIAT", '9"', "PUNTO OLD", 2000, "PM-FIA-O.PNT-003"],

    // JEEP
    [208, "JEEP", '9"', "COMPASS WITH CANBUS", 2900, ""],

    // MITSUBISHI
    [209, "MITSUBISHI", '9"', "OLD PAJERO MONTERO", 2370, ""],
    [210, "MITSUBISHI", '9"', "PAJERO SPORT", 2395, ""],
    [211, "MITSUBISHI", '9"', "OUTLANDER", 2370, ""],

    // CITROEN
    [212, "CITROEN", '9"', "CITROEN C3", 2100, ""],

    // FRAME FOR SONY
    [213, "SONY FRAME", "", "CRETA OLD SONY 8000 / 8100", 2100, ""],
    [214, "SONY FRAME", "", "BALENO 2022 SONY 8000 / 8100", 2100, ""],
    [215, "SONY FRAME", "", "SCORPIO OLD 2018 SONY 8000 / 8100", 2100, ""],
    [216, "SONY FRAME", "", "SWIFT OLD 2008 SONY 8000 / 8100", 2100, ""],
    [217, "SONY FRAME", "", "CRYSTA 8000", 2100, ""],
    [218, "SONY FRAME", "", "SWIFT 2018 SONY 8000 / 8100", 2100, ""],

    // UNIVERSAL CONVERTORS & FRAMES
    [219, "UNIVERSAL", "", '10" TO 9" CONVERTER', 1580, ""],
    [220, "UNIVERSAL", "", '9" TO 7" CONVERTER', 1580, ""],
    [221, "UNIVERSAL", "", '10" TO 7" CONVERTER', 1580, ""],
    [223, "UNIVERSAL", '9"', "UNIVERSAL FRAME", 1800, ""],
    [225, "UNIVERSAL", "", '9" TO 10" CONVERTER', 1700, ""]
  ];

  function slugify(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  function frameImageForBrand(brand) {
    if (brand === "SUZUKI" || brand === "TOYOTA" || brand === "HONDA") {
      return "assets/images/catalogue/frame-swift-dzire-2018.png";
    }
    if (brand === "MAHINDRA" || brand === "TATA" || brand === "FORD" || brand === "ISUZU" || brand === "JEEP") {
      return "assets/images/catalogue/frame-thar-2020.png";
    }
    return "assets/images/catalogue/frame-creta-2020.png";
  }

  for (const [no, brand, size, model, inr, partNo] of PDF_FRAMES) {
    const id = `racex-frame-pdf-${String(no).padStart(3, "0")}`;
    const sizeLabel = size ? `${size} ` : "";
    const title = `RACEX ${sizeLabel}Glossy Android Frame — ${brand} ${model}`;
    const slug = slugify(`${id}-${brand}-${size}-${model}`);
    const paise = inr * 100;
    const specs = [];
    if (partNo) specs.push(`Part No: ${partNo}`);
    if (size) specs.push(`Screen Size: ${size.replace('"', ' Inch')}`);
    specs.push("Finish: Glossy OEM-Fit Fascia Frame");
    specs.push("Includes: Dashboard Frame & Wiring Coupler");
    const summaryParts = [];
    summaryParts.push(size ? `OEM-Fit ${size} Glossy Frame` : "OEM-Fit Glossy Frame");
    if (partNo) summaryParts.push(`Part ${partNo}`);
    window.RACEX_CATALOGUE_SEED.push({
      id,
      slug,
      name: title,
      brand: "RACEX",
      category: "Android Frames",
      summary: summaryParts.join(" · "),
      description: `Factory-finish ${size ? size.replace('"', '-inch ') : ""}glossy dashboard fascia frame with plug-and-play wiring harness tailored for ${brand} ${model}.${partNo ? ` Part No: ${partNo}.` : ""}`,
      price: paise,
      mrpPaise: paise,
      stock: 10,
      featured: false,
      recommended: false,
      variants: [size ? `${size.replace('"', '-Inch')} Glossy Black` : "Glossy Black OEM Fit"],
      specs,
      compatibility: `Verified Fit: ${brand} ${model}`,
      images: [frameImageForBrand(brand)]
    });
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

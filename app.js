const staffPasswords = { "Dükkan Sahibi": "1234", "Personel": "1234" };
const IMAGE_BASE_PATH = "";
const assetUrl = (f) => encodeURI(`${IMAGE_BASE_PATH}${f}`);

const carData = {
    "Abarth": ["500", "595", "695"],
    "Alfa Romeo": ["147", "156", "159", "Giulietta", "Giulia", "MiTo", "Stelvio", "Tonale"],
    "Aston Martin": ["DB9", "DB11", "DB12", "DBX", "Rapide", "Vantage"],
    "Audi": ["A1", "A3", "A4", "A5", "A6", "A7", "A8", "Q2", "Q3", "Q5", "Q7", "Q8", "TT", "e-tron"],
    "Bentley": ["Bentayga", "Continental GT", "Flying Spur"],
    "BMW": ["1 Serisi", "2 Serisi", "3 Serisi", "4 Serisi", "5 Serisi", "6 Serisi", "7 Serisi", "X1", "X2", "X3", "X4", "X5", "X6", "X7", "Z4", "iX", "i4"],
    "BYD": ["Atto 3", "Dolphin", "Han", "Seal", "Seal U", "Tang"],
    "Chery": ["Alia", "Kimo", "Niche", "Omoda 5", "Tiggo 3", "Tiggo 7 Pro", "Tiggo 8 Pro"],
    "Chevrolet": ["Aveo", "Camaro", "Captiva", "Cruze", "Epica", "Kalos", "Lacetti", "Spark", "Trax"],
    "Chrysler": ["300C", "PT Cruiser", "Sebring", "Voyager"],
    "Citroën": ["Ami", "Berlingo", "C-Elysée", "C1", "C2", "C3", "C3 Aircross", "C4", "C4 Cactus", "C4 X", "C5", "C5 Aircross", "Jumper", "Jumpy", "Nemo", "Saxo", "Xsara"],
    "Cupra": ["Ateca", "Born", "Formentor", "Leon"],
    "Dacia": ["Dokker", "Duster", "Jogger", "Lodgy", "Logan", "Sandero", "Sandero Stepway", "Solenza", "Spring"],
    "Daewoo": ["Lanos", "Matiz", "Nubira"],
    "Daihatsu": ["Cuore", "Materia", "Sirion", "Terios"],
    "DFSK": ["Fengon 5", "Fengon 500", "Glory 580", "Seres 3"],
    "Dodge": ["Caliber", "Challenger", "Charger", "Nitro", "RAM"],
    "DS Automobiles": ["DS 3", "DS 4", "DS 5", "DS 7", "DS 9"],
    "Ferrari": ["296 GTB", "458", "488", "F8", "Portofino", "Purosangue", "Roma", "SF90"],
    "Fiat": ["124 Spider", "500", "500L", "500X", "Albea", "Brava", "Bravo", "Doblo", "Ducato", "Egea", "Fiorino", "Freemont", "Grande Punto", "Idea", "Linea", "Marea", "Palio", "Panda", "Pratico", "Punto", "Scudo", "Siena", "Stilo", "Tempra", "Tipo", "Uno"],
    "Ford": ["B-Max", "C-Max", "Courier", "EcoSport", "Edge", "Escort", "Explorer", "Fiesta", "Focus", "Fusion", "Galaxy", "Ka", "Kuga", "Mondeo", "Mustang", "Puma", "Ranger", "S-Max", "Taunus", "Tourneo Connect", "Tourneo Courier", "Tourneo Custom", "Transit"],
    "Geely": ["Echo", "Emgrand", "Familia", "FC"],
    "Honda": ["Accord", "City", "Civic", "CR-V", "CR-Z", "HR-V", "Jazz", "Prelude", "S2000", "ZR-V"],
    "Hyundai": ["Accent", "Accent Blue", "Accent Era", "Atos", "Bayon", "Elantra", "Getz", "Grand Starex", "H-100", "i10", "i20", "i30", "i40", "Ioniq 5", "Ioniq 6", "ix35", "Kona", "Matrix", "Santa Fe", "Sonata", "Staria", "Tucson"],
    "Infiniti": ["FX", "G37", "Q30", "Q50", "QX70"],
    "Isuzu": ["D-Max", "N-Serisi"],
    "Iveco": ["Daily"],
    "Jaecoo": ["Jaecoo 7"],
    "Jaguar": ["E-Pace", "F-Pace", "F-Type", "I-Pace", "S-Type", "X-Type", "XE", "XF", "XJ"],
    "Jeep": ["Avenger", "Cherokee", "Commander", "Compass", "Grand Cherokee", "Patriot", "Renegade", "Wrangler"],
    "KGM (SsangYong)": ["Actyon", "Korando", "Kyron", "Musso Grand", "Rexton", "Tivoli", "Torres"],
    "Kia": ["Bongo", "Carens", "Carnival", "Ceed", "Cerato", "EV6", "EV9", "Magentis", "Niro", "Picanto", "ProCeed", "Rio", "Sorento", "Soul", "Sportage", "Stonic", "Venga", "XCeed"],
    "Lada": ["Kalina", "Niva", "Samara", "Vega", "Vesta"],
    "Lamborghini": ["Aventador", "Huracán", "Revuelto", "Urus"],
    "Lancia": ["Delta", "Thema", "Ypsilon"],
    "Land Rover": ["Defender", "Discovery", "Discovery Sport", "Freelander", "Range Rover", "Range Rover Evoque", "Range Rover Sport", "Range Rover Velar"],
    "Leapmotor": ["C10", "T03"],
    "Lexus": ["CT", "ES", "GS", "IS", "LBX", "LS", "NX", "RX", "UX"],
    "Maserati": ["Ghibli", "GranTurismo", "Grecale", "Levante", "Quattroporte"],
    "Maxus": ["Deliver 9", "eDeliver 3"],
    "Mazda": ["2", "3", "5", "6", "323", "626", "CX-3", "CX-30", "CX-5", "CX-9", "MX-5"],
    "Mercedes-Benz": ["A Serisi", "B Serisi", "C Serisi", "CL", "CLA", "CLC", "CLK", "CLS", "E Serisi", "EQA", "EQB", "EQC", "EQE", "EQS", "G Serisi", "GL", "GLA", "GLB", "GLC", "GLE", "GLK", "GLS", "ML", "S Serisi", "SL", "SLC", "SLK", "Sprinter", "Vaneo", "Viano", "Vito", "X-Class"],
    "MG": ["EHS", "HS", "Marvel R", "MG4", "ZS", "ZS EV"],
    "Mini": ["Clubman", "Cooper", "Countryman", "One", "Paceman"],
    "Mitsubishi": ["ASX", "Attrage", "Carisma", "Colt", "Eclipse Cross", "L200", "L300", "Lancer", "Outlander", "Pajero", "Space Star"],
    "Neta": ["Neta U", "Neta X"],
    "Nissan": ["Almera", "Juke", "Micra", "Navara", "Note", "Pathfinder", "Primera", "Pulsar", "Qashqai", "Skystar", "Sunny", "Terrano", "X-Trail"],
    "Omoda": ["Omoda 5"],
    "Opel": ["Adam", "Agila", "Antara", "Astra", "Cascada", "Combo", "Corsa", "Crossland", "Frontera", "Grandland", "Insignia", "Meriva", "Mokka", "Movano", "Omega", "Signum", "Tigra", "Vectra", "Vivaro", "Zafira"],
    "Peugeot": ["106", "107", "108", "2008", "206", "207", "208", "3008", "301", "306", "307", "308", "406", "407", "408", "5008", "508", "607", "Bipper", "Boxer", "Expert", "Partner", "RCZ", "Rifter"],
    "Porsche": ["718 Boxster", "718 Cayman", "911", "Cayenne", "Macan", "Panamera", "Taycan"],
    "Proton": ["Gen-2", "Persona", "Saga", "Waja"],
    "Renault": ["Austral", "Captur", "Clio", "Espace", "Express", "Fluence", "Grand Scenic", "Kadjar", "Kangoo", "Koleos", "Laguna", "Latitude", "Master", "Megane", "Modus", "R9", "R11", "R12", "R19", "R21", "Rafale", "Safrane", "Scenic", "Symbol", "Taliant", "Talisman", "Trafic", "Twingo", "Zoe"],
    "Rolls-Royce": ["Cullinan", "Ghost", "Phantom", "Wraith"],
    "Rover": ["25", "45", "75", "200", "400"],
    "Saab": ["9-3", "9-5"],
    "Seat": ["Alhambra", "Altea", "Arona", "Ateca", "Cordoba", "Exeo", "Ibiza", "Leon", "Tarraco", "Toledo"],
    "Skoda": ["Citigo", "Enyaq", "Fabia", "Favorit", "Felicia", "Kamiq", "Karoq", "Kodiaq", "Octavia", "Rapid", "Roomster", "Scala", "Superb", "Yeti"],
    "Skywell": ["ET5"],
    "Smart": ["ForFour", "ForTwo"],
    "Subaru": ["BRZ", "Forester", "Impreza", "Legacy", "Levorg", "Outback", "Solterra", "XV"],
    "Suzuki": ["Alto", "Baleno", "Grand Vitara", "Ignis", "Jimny", "S-Cross", "Splash", "Swift", "SX4", "Vitara"],
    "Tata": ["Indica", "Indigo", "Manza", "Safari", "Telcoline", "Vista", "Xenon"],
    "Tesla": ["Model 3", "Model S", "Model X", "Model Y"],
    "Tofaş": ["Doğan", "Kartal", "Murat 131", "Serçe", "Şahin"],
    "Togg": ["T10F", "T10X"],
    "Toyota": ["Auris", "Avensis", "C-HR", "Camry", "Carina", "Celica", "Corolla", "Corolla Cross", "Corona", "GT86", "Hiace", "Hilux", "Land Cruiser", "Proace City", "RAV4", "Supra", "Urban Cruiser", "Verso", "Yaris", "Yaris Cross"],
    "Volkswagen": ["Amarok", "Arteon", "Beetle", "Bora", "Caddy", "Caravelle", "CC", "Crafter", "Eos", "Golf", "ID.3", "ID.4", "ID.7", "Jetta", "Lupo", "Multivan", "Passat", "Passat Alltrack", "Passat Variant", "Phaeton", "Polo", "Scirocco", "Sharan", "T-Cross", "T-Roc", "Taigo", "Tiguan", "Touareg", "Touran", "Transporter", "Up!"],
    "Volvo": ["C30", "C40", "C70", "EX30", "EX90", "S40", "S60", "S70", "S80", "S90", "V40", "V50", "V60", "V70", "V90", "XC40", "XC60", "XC70", "XC90"],
    "Voyah": ["Free"]
};

const MODEL_YEAR_RANGES = { "Volkswagen": { "Amarok": ["2022 -", "2010-2022"] } };
const YEAR_RANGES = ["2024 -", "2022 -", "2016-2023", "2010-2022", "2007-2015", "2001-2006"];
const removedCategories = ["3D Paspas", "Bagaj Havuzu", "Krom Aksesuar", "Kaput Rüzgarlığı", "Krom Paspas"];

const CATEGORY_MOCKUP_IMAGES = {
    "Yan Basamak": assetUrl("yan basamak.webp"),
    "Dodik": assetUrl("dodik.webp"),
    "Multimedya": assetUrl("10 inch.webp"),
    "Body Kit": assetUrl("body kit.webp"),
    "Araç Aksesuarları": assetUrl("araç aksesuarları.webp"),
    "Oto Yıkama": assetUrl("oto yıkama.webp"),
    "Cam Kireç Temizliği": assetUrl("kireç.webp"),
    "Ön Korumalar": assetUrl("ön koruma .webp"),
    "Arka Korumalar": assetUrl("arka koruma.webp"),
    "Tavan Çıtaları": assetUrl("tavan ürünleri.webp")
};

const androidShowcaseData = [
    { img: assetUrl("9 inch.webp"), label: "9 İNÇ ANDROİD MULTİMEDYA" },
    { img: assetUrl("10 inch.webp"), label: "10 İNÇ ANDROİD MULTİMEDYA" },
    { img: assetUrl("tesla.webp"), label: "TESLA EKRAN ANDROİD MULTİMEDYA" }
];

const SHOWCASE_CATEGORIES = [
    "Multimedya", "Yan Basamak", "Dodik", "Pick-Up Cabin", "Rollback / Bagaj Kapama",
    "Ara Atkılar", "Kasa Havuzu & Koruma", "Bagaj Amortisörü", "Çeki Demiri",
    "Ön Korumalar", "Arka Korumalar", "Tavan Çıtaları", "Kaput & Gövde Aksesuarları"
];

const amarokProducts = [
    { id: 1001, code: "AMK-1001", title: "VW Amarok Omback V2 Sürgülü Bagaj Kapama Siyah 2011-2022 Arası", brand: "Volkswagen", model: "Amarok", category: "Rollback / Bagaj Kapama", yearGroup: "2010-2022", price: "", img: "amarok-omback-v2-surgulu-bagaj-kapama-siyah.webp" },
    { id: 1003, code: "AMK-1003", title: "VW Amarok Sideline Yan Basamak Siyah 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", img: "amarok-sideline-yan-basamak-siyah.webp" },
    { id: 1019, code: "AMK-1019", title: "VW Amarok Çamurluk Dodikleri Vidalı AdBlue 4 Parça 2017-2022 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", img: "amarok-camurluk-dodikleri-vidali-adblue-4.webp" },
    { id: 1028, code: "AMK-1028", title: "VW Amarok Dakar V2 Çelik Arka Tampon Ledli 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Arka Korumalar", yearGroup: "2010-2022", price: "", img: "amarok-dakar-v2-celik-arka-tampon-ledli.webp" },
    { id: 1033, code: "AMK-1033", title: "VW Amarok Dakar Çelik Ön Tampon 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ön Korumalar", yearGroup: "2010-2022", price: "", img: "amarok-dakar-celik-on-tampon.webp" },
    { id: 2001, code: "AMK-2001", title: "VW Amarok Sideline Yan Basamak Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-sideline-yan-basamak-siyah-2022-ve-sonrasi-147708-19-B.webp" },
    { id: 2002, code: "AMK-2002", title: "VW Amarok Sideline Yan Basamak Alüminyum 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-sideline-yan-basamak-aluminyum-2022-ve-sonrasi-147666-19-B.webp" },
    { id: 2003, code: "AMK-2003", title: "VW Amarok Sideline Yan Basamak Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-sideline-yan-basamak-krom-2022-ve-sonrasi-147624-19-B.webp" },
    { id: 2006, code: "AMK-2006", title: "VW Amarok Dakar Çeki Demiri 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Çeki Demiri", yearGroup: "2022 -", price: "", img: "vw-amarok-dakar-ceki-demiri-2022-ve-sonrasi-141075-18-B.webp" },
    { id: 2007, code: "AMK-2007", title: "VW Amarok Kasa İç Havuzu 5 Parça Set 2023 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Kasa Havuzu & Koruma", yearGroup: "2022 -", price: "", img: "vw-amarok-kasa-ic-havuzu-5-parca-set-2023-ve-sonrasi-140303-18-B.webp" },
    { id: 2009, code: "AMK-2009", title: "VW Amarok Solid Tavan Çıtası Yapıştırma Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Tavan Çıtaları", yearGroup: "2022 -", price: "", img: "vw-amarok-solid-tavan-citasi-yapistirma-siyah-2022-ve-sonrasi-138012-17-B.webp" },
    { id: 2012, code: "AMK-2012", title: "VW Amarok Texas Ön Alt Koruma Çap:76 Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Ön Korumalar", yearGroup: "2022 -", price: "", img: "vw-amarok-texas-on-alt-koruma-cap76-krom-2022-ve-sonrasi-138768-15-B.webp" },
    { id: 2013, code: "AMK-2013", title: "VW Amarok Dakar V2 Çelik Arka Tampon Ledli 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Arka Korumalar", yearGroup: "2022 -", price: "", img: encodeURI("VW Amarok Dakar V2 Çelik Arka Tampon Ledli Kör Nokta Sistemi Özel Tasarım 2022 ve Sonrası.webp") },
    { id: 2019, code: "AMK-2019", title: "VW Amarok Omback Sürgülü Bagaj Kapama Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Rollback / Bagaj Kapama", yearGroup: "2022 -", price: "", img: "vw-amarok-omback-surgulu-bagaj-kapama-siyah-2022-ve-sonrasi-128684-16-B.webp" },
    { id: 2022, code: "AMK-2022", title: "VW Amarok Dakar Yan Basamak Siyah V1 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-dakar-yan-basamak-siyah-v1-2022-ve-sonrasi-127635-16-B.webp", gallery: ["vw-amarok-dakar-yan-basamak-siyah-v1-2022-ve-sonrasi-127635-16-B.webp", "omsa-vw-amarok-dakar-yan-basamak-siyah-v1-2022-ve-sonrasi-127640-16-B.webp"] },
    { id: 2024, code: "AMK-2024", title: "VW Amarok Yarasa Kapı Dodik Seti 6 Parça 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2022 -", price: "", img: "vw-amarok-yarasa-kapi-ustu-dodik-seti-6-parca-2022-ve-sonrasi-123834-16-B.webp" },
    { id: 2026, code: "AMK-2026", title: "VW Amarok Bagaj Kapağı Amortisörü 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Bagaj Amortisörü", yearGroup: "2022 -", price: "", img: "vw-amarok-bagaj-kapagi-amortisoru-2022-ve-sonrasi-125727-15-B.webp" }
];

const defaultProducts = [
    ...amarokProducts,
    { id: 1, code: "GVN-704SDC", title: "Volkswagen Passat B8 Android Multimedya Ekran CarPlay", brand: "Volkswagen", model: "Passat", category: "Multimedya", yearGroup: "2016-2023", price: "7.800 TL", oldPrice: "9.200 TL", discount: "%15", img: "passat.webp" },
    { id: 2, code: "GVN-703SDC", title: "Audi A4 / Q7 Android Multimedya Sistemi (2007-2015)", brand: "Audi", model: "Q7", category: "Multimedya", yearGroup: "2007-2015", price: "32.000 TL", img: "passat.webp" },
    { id: 3, code: "GVN-478XDC", title: "BMW 3 Serisi / F20 Android Multimedya Sistemi", brand: "BMW", model: "3 Serisi", category: "Multimedya", yearGroup: "2007-2015", price: "19.999 TL", oldPrice: "28.799 TL", discount: "%31", img: "passat.webp" },
    { id: 4, title: "Volkswagen Passat B8 R-Line Ön Tampon Eki & Body Kit Seti", brand: "Volkswagen", model: "Passat", category: "Body Kit", yearGroup: "2016-2023", price: "9.500 TL", img: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=600&q=80" },
    { id: 5, title: "Volkswagen Passat Yarasa Ayna Kapağı & Bagaj Spoyler Aksesuar", brand: "Volkswagen", model: "Passat", category: "Araç Aksesuarları", yearGroup: "2016-2023", price: "1.450 TL", img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=80" },
    { id: 6, title: "Profesyonel Cam Kireç & Su Lekesi Temizliği + Su İtici Kaplama", brand: "Tüm Araçlar", model: "Tümü", category: "Cam Kireç Temizliği", yearGroup: "Tümü", price: "900 TL", img: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=600&q=80" },
    { id: 7, title: "İç & Dış Cilalı Köpük Oto Yıkama + Detaylı Jant Temizliği", brand: "Tüm Araçlar", model: "Tümü", category: "Oto Yıkama", yearGroup: "Tümü", price: "400 TL", img: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=600&q=80" }
];

let androidShowcaseIndex = 0;
let activeVehicle = { brand: "", model: "", year: "" };
let activeShowcaseBrand = "";
let showcaseSort = "recommended";
let favoriteIds = new Set(JSON.parse(localStorage.getItem("guven_oto_favs_v1") || "[]"));
let uploadedImageBase64 = "";
let activeDetailProductId = null;
let activeGalleryIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
    injectShowcaseStyles();
    ensureBrandsPopulated();
    applyCategoryMockups();
    replaceBrandsWithAndroidShowcase();
    initCarousel("categoriesTrack", "nextBtn", "prevBtn");
    renderCatalog();
    handleFileInput();
    bindModals();
});

function injectShowcaseStyles() {
    if (document.getElementById("guvenOtoMockupStyles")) return;
    const style = document.createElement("style");
    style.id = "guvenOtoMockupStyles";
    style.textContent = `
        #categoriesTrack .circle-img, .category-card .circle-img {
            overflow: hidden !important;
            background: #FFFFFF !important;
            border: 1px solid #E2E8F0 !important;
            padding: 0 !important;
        }
        #categoriesTrack .circle-img img, .category-card .circle-img img {
            width: 100% !important;
            height: 100% !important;
            object-fit: contain !important;
            display: block !important;
        }
        .interactive-showcase {
            padding: 36px 16px;
            background: #F8FAFC;
            border-top: 1px solid #E2E8F0;
            border-bottom: 1px solid #E2E8F0;
            margin: 24px 0;
        }
        .showcase-title {
            font-size: 17px;
            font-weight: 700;
            color: #0F172A;
            text-align: center;
            margin-bottom: 20px;
        }
        .showcase-viewer {
            position: relative;
            max-width: 780px;
            margin: 0 auto;
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 10px 25px rgba(15, 23, 42, 0.06);
        }
        .showcase-viewer img {
            display: block;
            width: 100%;
            aspect-ratio: 1 / 1;
            max-height: 520px;
            object-fit: contain;
            background: #FFFFFF;
        }
        .nav-arrow {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 44px;
            height: 44px;
            border-radius: 50%;
            border: 1px solid #CBD5E1;
            background: rgba(255, 255, 255, 0.94);
            color: #0047AB;
            font-size: 20px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
            z-index: 5;
        }
        .nav-arrow.prev { left: 16px; }
        .nav-arrow.next { right: 16px; }
        .screen-label {
            position: absolute;
            bottom: 16px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(15, 23, 42, 0.88);
            color: #FFFFFF;
            padding: 8px 18px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 700;
            white-space: nowrap;
        }
        .showcase-thumbnails {
            display: flex;
            justify-content: center;
            gap: 10px;
            margin-top: 16px;
        }
        .thumb-dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            border: none;
            background: #CBD5E1;
            cursor: pointer;
        }
        .thumb-dot.active {
            background: #0047AB;
            transform: scale(1.2);
        }
    `;
    document.head.appendChild(style);
}

function applyCategoryMockups() {
    const cards = document.querySelectorAll("#categoriesTrack .category-card, .category-card");
    cards.forEach(card => {
        const rawText = (card.querySelector(".category-name")?.textContent || card.textContent || "").trim();
        const matchedKey = Object.keys(CATEGORY_MOCKUP_IMAGES).find(k => rawText.includes(k));
        if (!matchedKey) return;

        const circle = card.querySelector(".circle-img") || card.querySelector("div");
        if (circle) {
            circle.innerHTML = `<img src="${CATEGORY_MOCKUP_IMAGES[matchedKey]}" alt="${matchedKey}">`;
        }
    });
}

function replaceBrandsWithAndroidShowcase() {
    const brandsTrack = document.getElementById("brandsTrack");
    if (!brandsTrack) return;
    const brandsSection = brandsTrack.closest("section") || brandsTrack.parentElement?.parentElement;
    if (!brandsSection) return;

    const showcaseSection = document.createElement("section");
    showcaseSection.className = "interactive-showcase";
    showcaseSection.id = "multimedyaVitrin";
    showcaseSection.innerHTML = `
        <div class="showcase-title">Android Multimedya Ekran Vitrini (9" • 10" • Tesla)</div>
        <div class="showcase-viewer">
            <img id="mainDashboardView" src="${androidShowcaseData[0].img}" alt="${androidShowcaseData[0].label}">
            <button type="button" id="showcasePrev" class="nav-arrow prev">❮</button>
            <button type="button" id="showcaseNext" class="nav-arrow next">❯</button>
            <div id="screenLabel" class="screen-label">${androidShowcaseData[0].label}</div>
        </div>
        <div class="showcase-thumbnails">
            ${androidShowcaseData.map((item, idx) => `<button type="button" class="thumb-dot ${idx === 0 ? "active" : ""}" data-index="${idx}" title="${item.label}"></button>`).join("")}
        </div>
    `;
    brandsSection.replaceWith(showcaseSection);
    initAndroidShowcase();
}

function initAndroidShowcase() {
    const prevBtn = document.getElementById("showcasePrev");
    const nextBtn = document.getElementById("showcaseNext");
    const dots = document.querySelectorAll("#multimedyaVitrin .thumb-dot");
    if (!prevBtn || !nextBtn) return;

    prevBtn.onclick = () => {
        androidShowcaseIndex = (androidShowcaseIndex - 1 + androidShowcaseData.length) % androidShowcaseData.length;
        renderAndroidShowcase();
    };
    nextBtn.onclick = () => {
        androidShowcaseIndex = (androidShowcaseIndex + 1) % androidShowcaseData.length;
        renderAndroidShowcase();
    };
    dots.forEach(dot => {
        dot.onclick = () => {
            androidShowcaseIndex = parseInt(dot.getAttribute("data-index"), 10) || 0;
            renderAndroidShowcase();
        };
    });
    renderAndroidShowcase();
}

function renderAndroidShowcase() {
    const mainView = document.getElementById("mainDashboardView");
    const label = document.getElementById("screenLabel");
    const dots = document.querySelectorAll("#multimedyaVitrin .thumb-dot");
    if (!mainView || !label) return;
    const current = androidShowcaseData[androidShowcaseIndex];
    mainView.src = current.img;
    mainView.alt = current.label;
    label.textContent = current.label;
    dots.forEach((dot, i) => dot.classList.toggle("active", i === androidShowcaseIndex));
}

function getProductGallery(item) {
    return (Array.isArray(item.gallery) && item.gallery.length > 0) ? item.gallery : [item.img].filter(Boolean);
}

function openProductDetail(productId) {
    const allProducts = getProductsData();
    const product = allProducts.find(p => String(p.id) === String(productId));
    if (!product) return;
    activeDetailProductId = product.id;
    activeGalleryIndex = 0;

    const detailEl = document.getElementById("urunDetayAlani");
    const catalogEl = document.getElementById("katalog-alani");
    const categoriesEl = document.getElementById("kategoriler");
    const showcaseEl = document.getElementById("multimedyaVitrin");
    if (catalogEl) catalogEl.style.display = "none";
    if (categoriesEl) categoriesEl.style.display = "none";
    if (showcaseEl) showcaseEl.style.display = "none";
    if (detailEl) detailEl.style.display = "block";
    renderProductDetailView(product, allProducts);
    detailEl?.scrollIntoView({ behavior: "smooth" });
}

function closeProductDetail() {
    activeDetailProductId = null;
    activeGalleryIndex = 0;
    const detailEl = document.getElementById("urunDetayAlani");
    const catalogEl = document.getElementById("katalog-alani");
    const categoriesEl = document.getElementById("kategoriler");
    const showcaseEl = document.getElementById("multimedyaVitrin");
    if (detailEl) { detailEl.style.display = "none"; detailEl.innerHTML = ""; }
    if (categoriesEl) categoriesEl.style.display = "";
    if (showcaseEl) showcaseEl.style.display = "";
    if (catalogEl) catalogEl.style.display = "";
    renderCatalog();
}

function stepDetailGallery(delta) {
    const allProducts = getProductsData();
    const product = allProducts.find(p => String(p.id) === String(activeDetailProductId));
    if (!product) return;
    const gallery = getProductGallery(product);
    if (gallery.length <= 1) return;
    activeGalleryIndex = (activeGalleryIndex + delta + gallery.length) % gallery.length;
    renderProductDetailView(product, allProducts);
}

function selectDetailGalleryIndex(idx) {
    const allProducts = getProductsData();
    const product = allProducts.find(p => String(p.id) === String(activeDetailProductId));
    if (!product) return;
    activeGalleryIndex = idx;
    renderProductDetailView(product, allProducts);
}

function toggleDetailAccordion(targetId, triggerBtn) {
    const body = document.getElementById(targetId);
    if (!body) return;
    const isOpen = body.classList.toggle("open");
    const sign = triggerBtn?.querySelector(".pd-plus");
    if (sign) sign.textContent = isOpen ? "−" : "+";
}

function renderProductDetailView(product, allProducts) {
    const detailEl = document.getElementById("urunDetayAlani");
    if (!detailEl) return;
    const gallery = getProductGallery(product);
    const currentImg = gallery[activeGalleryIndex] || gallery[0] || "";
    const codeText = product.code || `GVN-${String(product.id).slice(-4)}`;
    const waMsg = encodeURIComponent(`Merhaba Güven Oto, ${codeText} - "${product.title}" hakkında bilgi ve fiyat almak istiyorum.`);
    const related = allProducts.filter(p => String(p.id) !== String(product.id) && (p.brand === product.brand || p.category === product.category)).slice(0, 5);

    detailEl.innerHTML = `
        <div class="pd-top-bar">
            <div class="pd-breadcrumb"><a href="#katalog-alani" onclick="closeProductDetail(); return false;">Katalog</a> &gt; <span>${product.title}</span></div>
            <button type="button" class="pd-back-btn" onclick="closeProductDetail()">← Kataloga Dön</button>
        </div>
        <div class="pd-main-grid">
            <div>
                <div class="pd-stage-wrap">
                    <img src="${currentImg}" alt="${product.title}">
                    ${gallery.length > 1 ? `<button type="button" class="pd-nav-arrow prev" onclick="stepDetailGallery(-1)">❮</button><button type="button" class="pd-nav-arrow next" onclick="stepDetailGallery(1)">❯</button>` : ""}
                </div>
                ${gallery.length > 1 ? `<div class="pd-thumbs-row">${gallery.map((g, i) => `<button type="button" class="pd-thumb-btn ${i === activeGalleryIndex ? "active" : ""}" onclick="selectDetailGalleryIndex(${i})"><img src="${g}"></button>`).join("")}</div>` : ""}
            </div>
            <div>
                <div class="pd-category-label">${product.category}</div>
                <h2 class="pd-title">${product.title}</h2>
                <div class="pd-code">${codeText}</div>
                ${product.price ? `<div class="pd-price-line"><span>${product.price}</span>${product.oldPrice ? `<span class="old">${product.oldPrice}</span>` : ""}</div>` : ""}
                <div class="pd-actions">
                    <a href="#iletisim" class="pd-btn-light">En Yakın Bayi / Servis Bilgisi</a>
                    <a href="https://wa.me/905000000000?text=${waMsg}" target="_blank" class="pd-btn-blue">WhatsApp'tan Bilgi & Fiyat Al</a>
                </div>
                <div class="pd-accordion-item">
                    <button type="button" class="pd-accordion-trigger" onclick="toggleDetailAccordion('pdDescBody', this)"><span>Ürün Açıklaması</span><span class="pd-plus">+</span></button>
                    <div class="pd-accordion-body" id="pdDescBody"><p>${product.description || product.title + " ürünü için uyumluluk ve montaj bilgisi Güven Oto tarafından sağlanmaktadır."}</p></div>
                </div>
            </div>
        </div>
        ${related.length ? `<div class="pd-related-section"><h3 class="pd-related-title">Diğer Ürünler</h3><div class="pd-related-grid">${related.map(r => `<div class="pd-related-card" onclick="openProductDetail('${r.id}')"><img src="${r.img}"><p>${r.title}</p></div>`).join("")}</div></div>` : ""}
    `;
}

function parsePriceNumber(priceStr) {
    if (!priceStr) return 0;
    return parseFloat(String(priceStr).replace(/[^\d,.-]/g, "").replace(/\./g, "").replace(",", ".")) || 0;
}

function toggleFavorite(id, event) {
    if (event) { event.preventDefault(); event.stopPropagation(); }
    if (favoriteIds.has(id)) favoriteIds.delete(id); else favoriteIds.add(id);
    localStorage.setItem("guven_oto_favs_v1", JSON.stringify(Array.from(favoriteIds)));
    renderCatalog();
}

function selectShowcaseBrand(b) { activeShowcaseBrand = (activeShowcaseBrand === b) ? "" : b; renderCatalog(); }
function changeShowcaseSort(s) { showcaseSort = s; renderCatalog(); }

function ensureBrandsPopulated() {
    const brandNames = Object.keys(carData).sort((a, b) => a.localeCompare(b, "tr"));
    const brandSelect = document.getElementById("brandSelect");
    const prodBrandSelect = document.getElementById("prodBrand");
    const datalist = document.getElementById("turkeyVehiclesList");

    if (brandSelect) {
        brandSelect.innerHTML = '<option value="">Marka Seçiniz</option>' + brandNames.map(b => `<option value="${b}">${b}</option>`).join("");
    }
    if (prodBrandSelect) {
        prodBrandSelect.innerHTML = '<option value="Tüm Araçlar">Tüm Araçlar</option>' + brandNames.map(b => `<option value="${b}">${b}</option>`).join("");
        prodBrandSelect.onchange = updatePanelModels;
    }
    if (datalist) {
        datalist.innerHTML = brandNames.map(b => `<option value="${b}">` + carData[b].map(m => `<option value="${b} ${m}">`).join("")).join("");
    }
}

function updatePanelModels() {
    const brand = document.getElementById("prodBrand")?.value || "";
    const prodModelSelect = document.getElementById("prodModel");
    if (!prodModelSelect) return;
    prodModelSelect.innerHTML = '<option value="Tümü">Tüm Modeller</option>' + (carData[brand] || []).map(m => `<option value="${m}">${m}</option>`).join("");
}

function initCarousel(trackId, nextId, prevId) {
    const track = document.getElementById(trackId);
    const nextBtn = document.getElementById(nextId);
    const prevBtn = document.getElementById(prevId);
    if (!track || !nextBtn || !prevBtn) return;
    nextBtn.onclick = () => track.scrollBy({ left: 320, behavior: "smooth" });
    prevBtn.onclick = () => track.scrollBy({ left: -320, behavior: "smooth" });
}

function updateModels() {
    const brand = document.getElementById("brandSelect")?.value || "";
    const modelSelect = document.getElementById("modelSelect");
    const yearSelect = document.getElementById("yearSelect");
    if (!modelSelect) return;
    modelSelect.innerHTML = '<option value="">Model Seçiniz</option>';
    if (yearSelect) { yearSelect.innerHTML = '<option value="">Yıl Seçiniz</option>'; yearSelect.disabled = true; }
    if (brand && carData[brand]) {
        modelSelect.disabled = false;
        carData[brand].forEach(m => { modelSelect.innerHTML += `<option value="${m}">${m}</option>`; });
        modelSelect.innerHTML += '<option value="Diğer">Diğer / Tüm Modeller</option>';
    } else {
        modelSelect.disabled = true;
    }
}

function enableYears() {
    const brandVal = document.getElementById("brandSelect")?.value || "";
    const modelVal = document.getElementById("modelSelect")?.value || "";
    const yearSelect = document.getElementById("yearSelect");
    if (!yearSelect) return;
    yearSelect.innerHTML = '<option value="">Yıl Seçiniz</option>';
    if (modelVal) {
        yearSelect.disabled = false;
        const ranges = MODEL_YEAR_RANGES?.[brandVal]?.[modelVal] || YEAR_RANGES;
        ranges.forEach(r => { yearSelect.innerHTML += `<option value="${r}">${r}</option>`; });
    } else {
        yearSelect.disabled = true;
    }
}

function filterVehicle() {
    if (activeDetailProductId) closeProductDetail();
    const brand = document.getElementById("brandSelect")?.value || "";
    const model = document.getElementById("modelSelect")?.value || "";
    const year = document.getElementById("yearSelect")?.value || "";
    if (!brand) { alert("Lütfen önce araç markası seçiniz."); return; }

    activeVehicle = { brand, model, year };
    const infoStr = `${brand}${model && model !== "Diğer" ? " " + model : ""}${year ? " (" + year + ")" : ""}`;
    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl) titleEl.innerText = `${infoStr} — Uyumlu Parçalar & Hizmetler`;
    const resultText = document.getElementById("resultText");
    if (resultText) resultText.innerHTML = `<strong>${infoStr}</strong> için ürünler listelenmiştir.`;
    const waLink = document.getElementById("waLink");
    if (waLink) waLink.href = `https://wa.me/905000000000?text=${encodeURIComponent("Merhaba Güven Oto, " + infoStr + " için bilgi almak istiyorum.")}`;
    const resultBox = document.getElementById("filterResult");
    if (resultBox) resultBox.style.display = "flex";
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

function quickCategoryFilter(categoryName) {
    if (activeDetailProductId) closeProductDetail();
    activeShowcaseBrand = "";
    document.querySelectorAll('#categoryFilterList input[type="checkbox"]').forEach(cb => { cb.checked = (cb.value === categoryName); });
    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl && !activeVehicle.brand) titleEl.innerText = categoryName;
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

function applySidebarFilters() { renderCatalog(); }

function resetCatalogView() {
    if (activeDetailProductId) closeProductDetail();
    activeVehicle = { brand: "", model: "", year: "" };
    activeShowcaseBrand = "";
    showcaseSort = "recommended";
    if (document.getElementById("brandSelect")) document.getElementById("brandSelect").value = "";
    if (document.getElementById("modelSelect")) { document.getElementById("modelSelect").innerHTML = '<option value="">Model Seçiniz</option>'; document.getElementById("modelSelect").disabled = true; }
    if (document.getElementById("yearSelect")) { document.getElementById("yearSelect").innerHTML = '<option value="">Yıl Seçiniz</option>'; document.getElementById("yearSelect").disabled = true; }
    if (document.getElementById("searchInput")) document.getElementById("searchInput").value = "";
    if (document.getElementById("filterResult")) document.getElementById("filterResult").style.display = "none";
    if (document.getElementById("selectedVehicleTitle")) document.getElementById("selectedVehicleTitle").innerText = "Tüm Parça, Aksesuar & Yıkama Hizmetleri";
    document.querySelectorAll('.sidebar-filters input[type="checkbox"]').forEach(cb => cb.checked = false);
    renderCatalog();
}

function searchCatalog() {
    if (activeDetailProductId) closeProductDetail();
    const typed = document.getElementById("searchInput")?.value.trim() || "";
    if (!typed) { resetCatalogView(); return; }
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

function getProductsData() {
    const storageKey = "guven_oto_products_v13";
    let list = [];
    try { list = JSON.parse(localStorage.getItem(storageKey)) || [...defaultProducts]; } catch (e) { list = [...defaultProducts]; }
    return list.filter(item => !removedCategories.includes(item.category));
}

function saveProductsData(list) {
    localStorage.setItem("guven_oto_products_v13", JSON.stringify(list.filter(item => !removedCategories.includes(item.category))));
}

function normalizeYearGroup(yearVal) {
    if (!yearVal || yearVal === "Tümü" || YEAR_RANGES.includes(yearVal)) return yearVal || "";
    const y = parseInt(yearVal, 10);
    if (!y) return yearVal;
    if (y >= 2024) return "2024 -";
    if (y >= 2016) return "2016-2023";
    if (y >= 2007) return "2007-2015";
    return "2001-2006";
}

function renderCatalog() {
    const grid = document.getElementById("catalogGrid");
    if (!grid) return;
    const allProducts = getProductsData();
    const checkedCategories = Array.from(document.querySelectorAll('#categoryFilterList input:checked')).map(c => c.value);
    const checkedYears = Array.from(document.querySelectorAll('#yearFilterList input:checked')).map(c => c.value);
    const searchQuery = document.getElementById("searchInput")?.value.trim().toLowerCase() || "";

    const catalogLayout = document.getElementById("catalogLayout");
    const catalogSidebar = document.getElementById("catalogSidebar");
    if (catalogLayout) catalogLayout.style.gridTemplateColumns = "";
    if (catalogSidebar) catalogSidebar.style.display = "";

    const filtered = allProducts.filter(item => {
        const isUniversal = item.brand === "Tüm Araçlar";
        if (activeVehicle.brand && !isUniversal && item.brand.toLowerCase() !== activeVehicle.brand.toLowerCase()) return false;
        if (activeVehicle.model && activeVehicle.model !== "Diğer" && !isUniversal && item.model && item.model.toLowerCase() !== "tümü" && item.model.toLowerCase() !== activeVehicle.model.toLowerCase()) return false;
        if (activeVehicle.year && !isUniversal) {
            const sYg = normalizeYearGroup(activeVehicle.year);
            const iYg = normalizeYearGroup(item.yearGroup);
            if (sYg && iYg && iYg !== "Tümü" && iYg !== sYg) return false;
        }
        if (checkedCategories.length > 0 && !checkedCategories.includes(item.category)) return false;
        if (checkedYears.length > 0 && item.yearGroup !== "Tümü" && !checkedYears.includes(normalizeYearGroup(item.yearGroup))) return false;
        if (searchQuery && !`${item.code || ""} ${item.title} ${item.brand} ${item.model} ${item.category}`.toLowerCase().includes(searchQuery)) return false;
        return true;
    });

    const badge = document.getElementById("productCountBadge");
    if (badge) badge.innerText = `(${filtered.length})`;

    grid.innerHTML = filtered.length === 0
        ? `<div style="grid-column:1/-1;background:#F8FAFC;padding:28px;border-radius:8px;text-align:center;"><p style="color:#475569;margin-bottom:12px;">Seçili kriterlere uygun ürün bulunamadı.</p><button class="clear-all-btn" onclick="resetCatalogView()">Tüm Ürünleri Göster</button></div>`
        : filtered.map(item => `
            <div class="catalog-card" onclick="openProductDetail('${item.id}')" style="cursor:pointer;">
                <div class="catalog-img-box"><img src="${item.img}" alt="${item.title}"></div>
                <span style="display:inline-block;font-size:11px;font-weight:600;color:#0047AB;background:#EFF6FF;padding:2px 8px;border-radius:4px;margin-bottom:6px;align-self:flex-start;">${item.category}</span>
                <p class="catalog-card-title">${item.title}</p>
                ${item.price ? `<span class="catalog-card-price">${item.price}</span>` : ""}
            </div>
        `).join("");
}

function handleFileInput() {
    const fileInput = document.getElementById("prodFile");
    if (!fileInput) return;
    fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) { uploadedImageBase64 = ""; return; }
        const reader = new FileReader();
        reader.onload = () => { uploadedImageBase64 = reader.result; };
        reader.readAsDataURL(file);
    };
}

function bindModals() {
    const authModal = document.getElementById("authModal");
    const uploadModal = document.getElementById("uploadModal");
    const openBtn = document.getElementById("openModalBtn");
    const closeAuth = document.querySelector(".close");
    const closeUpload = document.querySelector(".close-upload");
    const loginForm = document.getElementById("loginForm");
    const addBtn = document.getElementById("addProductBtn");

    if (openBtn && authModal) openBtn.onclick = () => authModal.style.display = "flex";
    if (closeAuth && authModal) closeAuth.onclick = () => authModal.style.display = "none";
    if (closeUpload && uploadModal) closeUpload.onclick = () => uploadModal.style.display = "none";

    if (loginForm) {
        loginForm.onsubmit = (e) => {
            e.preventDefault();
            const staff = document.getElementById("staffSelect").value;
            const pass = document.getElementById("staffPassword").value;
            if (staffPasswords[staff] === pass) {
                if (authModal) authModal.style.display = "none";
                if (uploadModal) uploadModal.style.display = "flex";
                renderManageList();
            } else {
                alert("Hatalı şifre! Varsayılan şifre: 1234");
            }
        };
    }

    if (addBtn) {
        addBtn.onclick = () => {
            const title = document.getElementById("prodTitle").value.trim();
            const brand = document.getElementById("prodBrand").value;
            const model = document.getElementById("prodModel").value || "Tümü";
            const category = document.getElementById("prodCategory").value;
            const yearGroup = document.getElementById("prodYearGroup").value;
            const urlInput = document.getElementById("prodUrl").value.trim();
            const price = document.getElementById("prodPrice").value.trim();
            if (!title) { alert("Lütfen ürün veya hizmet adını giriniz."); return; }

            const gallery = [];
            if (uploadedImageBase64) gallery.push(uploadedImageBase64);
            if (urlInput) urlInput.split(",").map(s => s.trim()).filter(Boolean).forEach(u => gallery.push(u));
            if (gallery.length === 0) gallery.push("https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80");

            const list = getProductsData();
            list.unshift({ id: Date.now(), code: `GVN-${String(Date.now()).slice(-4)}`, title, brand, model, category, yearGroup, price, img: gallery[0], gallery });
            saveProductsData(list);
            renderCatalog();
            renderManageList();
            alert("Ürün başarıyla eklendi.");
        };
    }
}

function renderManageList() {
    const container = document.getElementById("manageProductsList");
    if (!container) return;
    const list = getProductsData();
    container.innerHTML = list.map((item, idx) => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #F1F5F9;font-size:13px;">
            <span><strong>[${item.brand} • ${item.category}]</strong> ${item.title}</span>
            <button onclick="deleteProductByIndex(${idx})" style="background:#EF4444;color:#fff;border:none;padding:4px 10px;border-radius:4px;cursor:pointer;">Sil</button>
        </div>
    `).join("");
}

function deleteProductByIndex(index) {
    const list = getProductsData();
    list.splice(index, 1);
    saveProductsData(list);
    renderCatalog();
    renderManageList();
}

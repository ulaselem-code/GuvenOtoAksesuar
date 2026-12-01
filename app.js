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

const CATEGORY_LIST_DATA = [
    { name: "Dodik", file: "dodik.webp" },
    { name: "Yan Basamak", file: "yan basamak.webp" },
    { name: "Ön Korumalar", file: "ön koruma .webp" },
    { name: "Arka Korumalar", file: "arka koruma.webp" },
    { name: "Tavan Çıtaları", file: "tavan ürünleri.webp" },
    { name: "Body Kit", file: "body kit.webp" },
    { name: "Araç Aksesuarları", file: "araç aksesuarları.webp" },
    { name: "Oto Yıkama", file: "oto yıkama.webp" },
    { name: "Cam Kireç Temizliği", file: "kireç.webp" },
    { name: "9 İnç Android", file: "9 inch.webp" },
    { name: "10 İnç Android", file: "10 inch.webp" },
    { name: "Tesla Ekran Android", file: "tesla.webp" }
];

const SHOWCASE_SLIDES = CATEGORY_LIST_DATA.map(item => ({
    img: assetUrl(item.file),
    label: item.name.toUpperCase()
}));

let showcaseSlideIndex = 0;
let activeVehicle = { brand: "", model: "", year: "" };
let favoriteIds = new Set(JSON.parse(localStorage.getItem("guven_oto_favs_v1") || "[]"));
let uploadedImageBase64 = "";
let activeDetailProductId = null;
let activeGalleryIndex = 0;

const defaultProducts = [
    { id: 1, code: "GVN-704SDC", title: "Volkswagen Passat B8 Android Multimedya Ekran CarPlay", brand: "Volkswagen", model: "Passat", category: "Multimedya", yearGroup: "2016-2023", price: "7.800 TL", img: "passat.webp" },
    { id: 2, code: "AMK-2022", title: "VW Amarok Dakar Yan Basamak Siyah V1 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-dakar-yan-basamak-siyah-v1-2022-ve-sonrasi-127635-16-B.webp", gallery: ["vw-amarok-dakar-yan-basamak-siyah-v1-2022-ve-sonrasi-127635-16-B.webp", "omsa-vw-amarok-dakar-yan-basamak-siyah-v1-2022-ve-sonrasi-127640-16-B.webp"] },
    { id: 3, code: "AMK-2024", title: "VW Amarok Yarasa Kapı Dodik Seti 6 Parça 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2022 -", price: "", img: "vw-amarok-yarasa-kapi-ustu-dodik-seti-6-parca-2022-ve-sonrasi-123834-16-B.webp" },
    { id: 4, code: "AMK-2012", title: "VW Amarok Texas Ön Alt Koruma 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Ön Korumalar", yearGroup: "2022 -", price: "", img: "vw-amarok-texas-on-alt-koruma-cap76-krom-2022-ve-sonrasi-138768-15-B.webp" },
    { id: 5, code: "AMK-2030", title: "VW Amarok Amazon Arka Koruma 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Arka Korumalar", yearGroup: "2022 -", price: "", img: "vw-amarok-amazon-arka-basamak-cap76-siyah-2022-ve-sonrasi-120370-15-B.webp" },
    { id: 6, code: "AMK-2009", title: "VW Amarok Solid Tavan Çıtası 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Tavan Çıtaları", yearGroup: "2022 -", price: "", img: "vw-amarok-solid-tavan-citasi-yapistirma-siyah-2022-ve-sonrasi-138012-17-B.webp" }
];

document.addEventListener("DOMContentLoaded", () => {
    injectShowcaseStyles();
    ensureBrandsPopulated();
    ensureCategoriesSection();
    replaceBrandsWithShowcase();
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
        .auto-cat-section {
            max-width: 1200px;
            margin: 24px auto 8px;
            padding: 0 16px;
        }
        .auto-cat-title {
            text-align: center;
            font-size: 20px;
            font-weight: 700;
            color: #0F172A;
            margin-bottom: 18px;
        }
        .auto-cat-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(135px, 1fr));
            gap: 14px;
        }
        .auto-cat-card {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            padding: 10px;
            text-align: center;
            cursor: pointer;
            transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .auto-cat-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 18px rgba(15, 23, 42, 0.06);
        }
        .auto-cat-circle {
            width: 96px;
            height: 96px;
            margin: 0 auto 8px;
            border-radius: 50%;
            overflow: hidden;
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
        }
        .auto-cat-circle img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            display: block;
        }
        .auto-cat-name {
            font-size: 12px;
            font-weight: 600;
            color: #1E293B;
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
            flex-wrap: wrap;
            gap: 8px;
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

function ensureCategoriesSection() {
    if (document.getElementById("autoCategoriesGrid")) return;
    const anchor = document.getElementById("brandsTrack")?.closest("section")
        || document.getElementById("katalog-alani")
        || document.body.lastElementChild;

    const sec = document.createElement("section");
    sec.className = "auto-cat-section";
    sec.id = "kategoriler";
    sec.innerHTML = `
        <h2 class="auto-cat-title">Kategoriler</h2>
        <div class="auto-cat-grid" id="autoCategoriesGrid">
            ${CATEGORY_LIST_DATA.map((c, idx) => `
                <div class="auto-cat-card" onclick="selectShowcaseSlide(${idx})">
                    <div class="auto-cat-circle">
                        <img src="${assetUrl(c.file)}" alt="${c.name}">
                    </div>
                    <div class="auto-cat-name">${c.name}</div>
                </div>
            `).join("")}
        </div>
    `;

    if (anchor && anchor.parentNode) {
        anchor.parentNode.insertBefore(sec, anchor);
    } else {
        document.body.appendChild(sec);
    }
}

function replaceBrandsWithShowcase() {
    const brandsTrack = document.getElementById("brandsTrack");
    const brandsSection = brandsTrack
        ? (brandsTrack.closest("section") || brandsTrack.parentElement?.parentElement)
        : null;

    const showcaseSection = document.createElement("section");
    showcaseSection.className = "interactive-showcase";
    showcaseSection.id = "multimedyaVitrin";
    showcaseSection.innerHTML = `
        <div class="showcase-title">3D Araç Maketi & Ekran Vitrini</div>
        <div class="showcase-viewer">
            <img id="mainDashboardView" src="${SHOWCASE_SLIDES[0].img}" alt="${SHOWCASE_SLIDES[0].label}">
            <button type="button" id="showcasePrev" class="nav-arrow prev">❮</button>
            <button type="button" id="showcaseNext" class="nav-arrow next">❯</button>
            <div id="screenLabel" class="screen-label">${SHOWCASE_SLIDES[0].label}</div>
        </div>
        <div class="showcase-thumbnails">
            ${SHOWCASE_SLIDES.map((item, idx) => `<button type="button" class="thumb-dot ${idx === 0 ? "active" : ""}" data-index="${idx}" title="${item.label}"></button>`).join("")}
        </div>
    `;

    if (brandsSection && brandsSection.parentNode) {
        brandsSection.replaceWith(showcaseSection);
    } else {
        const catSec = document.getElementById("kategoriler");
        if (catSec && catSec.parentNode) {
            catSec.insertAdjacentElement("afterend", showcaseSection);
        } else {
            document.body.appendChild(showcaseSection);
        }
    }

    initShowcaseSlider();
}

function selectShowcaseSlide(idx) {
    showcaseSlideIndex = idx;
    renderShowcaseSlide();
    document.getElementById("multimedyaVitrin")?.scrollIntoView({ behavior: "smooth" });
}

function initShowcaseSlider() {
    const prevBtn = document.getElementById("showcasePrev");
    const nextBtn = document.getElementById("showcaseNext");
    const dots = document.querySelectorAll("#multimedyaVitrin .thumb-dot");
    if (!prevBtn || !nextBtn) return;

    prevBtn.onclick = () => {
        showcaseSlideIndex = (showcaseSlideIndex - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length;
        renderShowcaseSlide();
    };
    nextBtn.onclick = () => {
        showcaseSlideIndex = (showcaseSlideIndex + 1) % SHOWCASE_SLIDES.length;
        renderShowcaseSlide();
    };
    dots.forEach(dot => {
        dot.onclick = () => {
            showcaseSlideIndex = parseInt(dot.getAttribute("data-index"), 10) || 0;
            renderShowcaseSlide();
        };
    });
    renderShowcaseSlide();
}

function renderShowcaseSlide() {
    const mainView = document.getElementById("mainDashboardView");
    const label = document.getElementById("screenLabel");
    const dots = document.querySelectorAll("#multimedyaVitrin .thumb-dot");
    if (!mainView || !label) return;
    const current = SHOWCASE_SLIDES[showcaseSlideIndex];
    mainView.src = current.img;
    mainView.alt = current.label;
    label.textContent = current.label;
    dots.forEach((dot, i) => dot.classList.toggle("active", i === showcaseSlideIndex));
}

function ensureBrandsPopulated() {
    const brandNames = Object.keys(carData).sort((a, b) => a.localeCompare(b, "tr"));
    const brandSelect = document.getElementById("brandSelect");
    const prodBrandSelect = document.getElementById("prodBrand");
    if (brandSelect) {
        brandSelect.innerHTML = '<option value="">Marka Seçiniz</option>' + brandNames.map(b => `<option value="${b}">${b}</option>`).join("");
    }
    if (prodBrandSelect) {
        prodBrandSelect.innerHTML = '<option value="Tüm Araçlar">Tüm Araçlar</option>' + brandNames.map(b => `<option value="${b}">${b}</option>`).join("");
        prodBrandSelect.onchange = updatePanelModels;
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
    const brand = document.getElementById("brandSelect")?.value || "";
    const model = document.getElementById("modelSelect")?.value || "";
    const year = document.getElementById("yearSelect")?.value || "";
    if (!brand) { alert("Lütfen önce araç markası seçiniz."); return; }
    activeVehicle = { brand, model, year };
    renderCatalog();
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

function renderCatalog() {
    const grid = document.getElementById("catalogGrid");
    if (!grid) return;
    const allProducts = getProductsData();
    const filtered = allProducts.filter(item => {
        if (activeVehicle.brand && item.brand !== "Tüm Araçlar" && item.brand.toLowerCase() !== activeVehicle.brand.toLowerCase()) return false;
        return true;
    });

    grid.innerHTML = filtered.map(item => `
        <div class="catalog-card" onclick="openProductDetail('${item.id}')" style="cursor:pointer;">
            <div class="catalog-img-box"><img src="${item.img}" alt="${item.title}"></div>
            <span style="display:inline-block;font-size:11px;font-weight:600;color:#0047AB;background:#EFF6FF;padding:2px 8px;border-radius:4px;margin-bottom:6px;align-self:flex-start;">${item.category}</span>
            <p class="catalog-card-title">${item.title}</p>
            ${item.price ? `<span class="catalog-card-price">${item.price}</span>` : ""}
        </div>
    `).join("");
}

function openProductDetail(productId) {
    const allProducts = getProductsData();
    const product = allProducts.find(p => String(p.id) === String(productId));
    if (!product) return;
    activeDetailProductId = product.id;
    activeGalleryIndex = 0;
    const detailEl = document.getElementById("urunDetayAlani");
    const catalogEl = document.getElementById("katalog-alani");
    if (catalogEl) catalogEl.style.display = "none";
    if (detailEl) {
        detailEl.style.display = "block";
        const gallery = Array.isArray(product.gallery) && product.gallery.length ? product.gallery : [product.img];
        detailEl.innerHTML = `
            <div class="pd-top-bar">
                <button type="button" class="pd-back-btn" onclick="closeProductDetail()">← Kataloga Dön</button>
            </div>
            <div class="pd-main-grid">
                <div>
                    <div class="pd-stage-wrap">
                        <img src="${gallery[activeGalleryIndex]}" alt="${product.title}">
                        ${gallery.length > 1 ? `<button type="button" class="pd-nav-arrow prev" onclick="stepDetailGallery(-1)">❮</button><button type="button" class="pd-nav-arrow next" onclick="stepDetailGallery(1)">❯</button>` : ""}
                    </div>
                </div>
                <div>
                    <div class="pd-category-label">${product.category}</div>
                    <h2 class="pd-title">${product.title}</h2>
                </div>
            </div>
        `;
    }
}

function closeProductDetail() {
    activeDetailProductId = null;
    const detailEl = document.getElementById("urunDetayAlani");
    const catalogEl = document.getElementById("katalog-alani");
    if (detailEl) { detailEl.style.display = "none"; detailEl.innerHTML = ""; }
    if (catalogEl) catalogEl.style.display = "";
}

function stepDetailGallery(delta) {
    const product = getProductsData().find(p => String(p.id) === String(activeDetailProductId));
    if (!product || !Array.isArray(product.gallery)) return;
    activeGalleryIndex = (activeGalleryIndex + delta + product.gallery.length) % product.gallery.length;
    openProductDetail(product.id);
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

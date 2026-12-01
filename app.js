const staffPasswords = {
    "Dükkan Sahibi": "1234",
    "Personel": "1234"
};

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

const YEAR_RANGES = [
    "2024 -",
    "2016-2023",
    "2007-2015",
    "2001-2006"
];

const removedCategories = ["3D Paspas", "Bagaj Havuzu", "Krom Aksesuar", "Kaput Rüzgarlığı", "Krom Paspas"];

const defaultProducts = [
    {
        id: 1,
        code: "GVN-704SDC",
        title: "Volkswagen Passat B8 Android Multimedya Ekran CarPlay",
        brand: "Volkswagen",
        model: "Passat",
        category: "Multimedya",
        yearGroup: "2016-2023",
        price: "7.800 TL",
        oldPrice: "9.200 TL",
        discount: "%15",
        img: "passat.webp"
    },
    {
        id: 2,
        code: "GVN-703SDC",
        title: "Audi A4 / Q7 Android Multimedya Sistemi (2007-2015)",
        brand: "Audi",
        model: "Q7",
        category: "Multimedya",
        yearGroup: "2007-2015",
        price: "32.000 TL",
        oldPrice: "",
        discount: "",
        img: "passat.webp"
    },
    {
        id: 3,
        code: "GVN-478XDC",
        title: "BMW 3 Serisi / F20 Android Multimedya Sistemi",
        brand: "BMW",
        model: "3 Serisi",
        category: "Multimedya",
        yearGroup: "2007-2015",
        price: "19.999 TL",
        oldPrice: "28.799 TL",
        discount: "%31",
        img: "passat.webp"
    },
    {
        id: 101,
        code: "BSK-205QQ",
        title: "Nissan Qashqai Orijinal Tip Alüminyum Yan Basamak Seti",
        brand: "Nissan",
        model: "Qashqai",
        category: "Yan Basamak",
        yearGroup: "2016-2023",
        price: "6.400 TL",
        oldPrice: "7.500 TL",
        discount: "%15",
        img: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 102,
        code: "BSK-310VW",
        title: "Volkswagen Tiguan Yan Basamak Takımı (2024 ve Sonrası)",
        brand: "Volkswagen",
        model: "Tiguan",
        category: "Yan Basamak",
        yearGroup: "2024 -",
        price: "7.800 TL",
        oldPrice: "",
        discount: "",
        img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 103,
        code: "BSK-412HY",
        title: "Hyundai Tucson Yan Basamak Seti Mat Siyah & Alüminyum",
        brand: "Hyundai",
        model: "Tucson",
        category: "Yan Basamak",
        yearGroup: "2016-2023",
        price: "6.850 TL",
        oldPrice: "7.900 TL",
        discount: "%13",
        img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "Volkswagen Passat B8 R-Line Ön Tampon Eki & Body Kit Seti",
        brand: "Volkswagen",
        model: "Passat",
        category: "Body Kit",
        yearGroup: "2016-2023",
        price: "9.500 TL",
        img: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        title: "Volkswagen Passat Yarasa Ayna Kapağı & Bagaj Spoyler Aksesuar",
        brand: "Volkswagen",
        model: "Passat",
        category: "Araç Aksesuarları",
        yearGroup: "2016-2023",
        price: "1.450 TL",
        img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        title: "Profesyonel Cam Kireç & Su Lekesi Temizliği + Su İtici Kaplama",
        brand: "Tüm Araçlar",
        model: "Tümü",
        category: "Cam Kireç Temizliği",
        yearGroup: "Tümü",
        price: "900 TL",
        img: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        title: "İç & Dış Cilalı Köpük Oto Yıkama + Detaylı Jant Temizliği",
        brand: "Tüm Araçlar",
        model: "Tümü",
        category: "Oto Yıkama",
        yearGroup: "Tümü",
        price: "400 TL",
        img: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=600&q=80"
    }
];

const SHOWCASE_CATEGORIES = ["Multimedya", "Yan Basamak"];

let activeVehicle = { brand: "", model: "", year: "" };
let activeShowcaseBrand = "";
let showcaseSort = "recommended";
let favoriteIds = new Set(JSON.parse(localStorage.getItem("guven_oto_favs_v1") || "[]"));
let uploadedImageBase64 = "";

document.addEventListener("DOMContentLoaded", () => {
    try { ensureBrandsPopulated(); } catch (e) {}
    try { renderBrandCategoryCards(); } catch (e) {}
    try { initCarousel("categoriesTrack", "nextBtn", "prevBtn"); } catch (e) {}
    try { initCarousel("brandsTrack", "brandNextBtn", "brandPrevBtn"); } catch (e) {}
    try { renderCatalog(); } catch (e) {}
    try { handleFileInput(); } catch (e) {}
    try { bindModals(); } catch (e) {}
});

function parsePriceNumber(priceStr) {
    if (!priceStr) return 0;
    const cleaned = String(priceStr)
        .replace(/[^\d,.-]/g, "")
        .replace(/\./g, "")
        .replace(",", ".");
    const num = parseFloat(cleaned);
    return Number.isNaN(num) ? 0 : num;
}

function toggleFavorite(id, event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    if (favoriteIds.has(id)) {
        favoriteIds.delete(id);
    } else {
        favoriteIds.add(id);
    }
    localStorage.setItem("guven_oto_favs_v1", JSON.stringify(Array.from(favoriteIds)));
    renderCatalog();
}

function selectShowcaseBrand(brandName) {
    activeShowcaseBrand = (activeShowcaseBrand === brandName) ? "" : brandName;
    renderCatalog();
}

function changeShowcaseSort(sortVal) {
    showcaseSort = sortVal;
    renderCatalog();
}

function ensureBrandsPopulated() {
    const brandNames = Object.keys(carData).sort((a, b) => a.localeCompare(b, "tr"));
    const brandSelect = document.getElementById("brandSelect");
    const prodBrandSelect = document.getElementById("prodBrand");
    const datalist = document.getElementById("turkeyVehiclesList");

    if (brandSelect) {
        brandSelect.innerHTML = '<option value="">Marka Seçiniz</option>';
        brandNames.forEach(brand => {
            const opt = document.createElement("option");
            opt.value = brand;
            opt.textContent = brand;
            brandSelect.appendChild(opt);
        });
    }

    if (prodBrandSelect) {
        prodBrandSelect.innerHTML = '<option value="Tüm Araçlar">Tüm Araçlar (Genel Hizmet / Aksesuar)</option>';
        brandNames.forEach(brand => {
            const opt = document.createElement("option");
            opt.value = brand;
            opt.textContent = brand;
            prodBrandSelect.appendChild(opt);
        });
        prodBrandSelect.onchange = updatePanelModels;
    }

    if (datalist) {
        datalist.innerHTML = "";
        brandNames.forEach(brand => {
            const bOpt = document.createElement("option");
            bOpt.value = brand;
            datalist.appendChild(bOpt);

            carData[brand].forEach(model => {
                const mOpt = document.createElement("option");
                mOpt.value = `${brand}${model}`;
                datalist.appendChild(mOpt);
            });
        });
    }
}

function updatePanelModels() {
    const brand = document.getElementById("prodBrand")?.value || "";
    const prodModelSelect = document.getElementById("prodModel");
    if (!prodModelSelect) return;

    prodModelSelect.innerHTML = '<option value="Tümü">Tüm Modeller</option>';
    if (brand && carData[brand]) {
        carData[brand].forEach(m => {
            const opt = document.createElement("option");
            opt.value = m;
            opt.textContent = m;
            prodModelSelect.appendChild(opt);
        });
    }
}

function renderBrandCategoryCards() {
    const brandsTrack = document.getElementById("brandsTrack");
    if (!brandsTrack) return;

    const brandNames = Object.keys(carData).sort((a, b) => a.localeCompare(b, "tr"));
    brandsTrack.innerHTML = "";

    brandNames.forEach(brand => {
        const initials = brand
            .replace(/\(.*\)/g, "")
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(w => w[0])
            .join("")
            .toUpperCase();

        const safeBrand = brand.replace(/'/g, "\\'");
        brandsTrack.innerHTML += `
            <div class="category-card" onclick="quickBrandFilter('${safeBrand}')" title="${brand} modellerini ve parçalarını gör">
                <div class="circle-img" style="font-weight:800; font-size:20px; color:#0047AB; background:#EFF6FF;">
                    ${initials}
                </div>
                <span class="category-name">${brand}</span>
            </div>
        `;
    });
}

function quickBrandFilter(brandName) {
    activeVehicle = { brand: brandName, model: "", year: "" };

    const brandSelect = document.getElementById("brandSelect");
    if (brandSelect) {
        brandSelect.value = brandName;
        updateModels();
    }

    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl) titleEl.innerText = `${brandName} — Parçalar & Hizmetler`;  const resultBox = document.getElementById("filterResult"); const resultText = document.getElementById("resultText"); const waLink = document.getElementById("waLink"); if (resultText) { resultText.innerHTML = `<strong>${brandName}</strong> için uyumlu parçalar ve yıkama/bakım hizmetleri aşağıda listelenmiştir.`;
    }
    if (waLink) {
        waLink.href = `https://wa.me/905000000000?text=${encodeURIComponent("Merhaba Güven Oto, " + brandName + " için parça ve hizmet bilgisi almak istiyorum.")}`; } if (resultBox) resultBox.style.display = "flex";  renderCatalog(); document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" }); }  function initCarousel(trackId, nextId, prevId) { const track = document.getElementById(trackId); const nextBtn = document.getElementById(nextId); const prevBtn = document.getElementById(prevId); if (!track \vert{}\vert{} !nextBtn \vert{}\vert{} !prevBtn) return;  nextBtn.addEventListener("click", () => track.scrollBy({ left: 320, behavior: "smooth" })); prevBtn.addEventListener("click", () => track.scrollBy({ left: -320, behavior: "smooth" })); }  function updateModels() { const brandEl = document.getElementById("brandSelect"); const modelSelect = document.getElementById("modelSelect"); const yearSelect = document.getElementById("yearSelect"); if (!brandEl \vert{}\vert{} !modelSelect) return;  const brand = brandEl.value; modelSelect.innerHTML = '<option value="">Model Seçiniz</option>'; if (yearSelect) { yearSelect.innerHTML = '<option value="">Yıl Seçiniz</option>'; yearSelect.disabled = true; }  if (brand && carData[brand]) { modelSelect.disabled = false; carData[brand].forEach(model => { const opt = document.createElement("option"); opt.value = model; opt.textContent = model; modelSelect.appendChild(opt); }); const otherOpt = document.createElement("option"); otherOpt.value = "Diğer"; otherOpt.textContent = "Diğer / Tüm Modeller"; modelSelect.appendChild(otherOpt); } else { modelSelect.disabled = true; } }  function enableYears() { const modelEl = document.getElementById("modelSelect"); const yearSelect = document.getElementById("yearSelect"); if (!modelEl \vert{}\vert{} !yearSelect) return;  yearSelect.innerHTML = '<option value="">Yıl Seçiniz</option>'; if (modelEl.value) { yearSelect.disabled = false; YEAR_RANGES.forEach(range => { const opt = document.createElement("option"); opt.value = range; opt.textContent = range; yearSelect.appendChild(opt); }); } else { yearSelect.disabled = true; } }  function filterVehicle() { const brand = document.getElementById("brandSelect")?.value \vert{}\vert{} ""; const model = document.getElementById("modelSelect")?.value \vert{}\vert{} ""; const year = document.getElementById("yearSelect")?.value \vert{}\vert{} ""; const resultBox = document.getElementById("filterResult"); const resultText = document.getElementById("resultText"); const waLink = document.getElementById("waLink");  if (!brand) { alert("Lütfen önce araç markası seçiniz."); return; }  activeVehicle = { brand, model, year }; const titleStr = `${brand}${model && model !== "Diğer" ? " " + model : ""}${year ? " (" + year + ")" : ""} — Uyumlu Parçalar & Hizmetler`;
    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl) titleEl.innerText = titleStr;

    const infoStr = `${brand}${model && model !== "Diğer" ? " " + model : ""}${year ? " (" + year + ")" : ""}`; if (resultText) { resultText.innerHTML = `<strong>${infoStr}</strong> için multimedya, yan basamak, body kit, aksesuar ve yıkama hizmetleri listelenmiştir.`;
    }
    if (waLink) {
        waLink.href = `https://wa.me/905000000000?text=${encodeURIComponent("Merhaba Güven Oto, "

const staffPasswords = {
    "Dükkan Sahibi": "1234",
    "Personel": "1234"
};

const carData = {
    "Abarth": ["595", "695"],
    "Alfa Romeo": ["Giulia", "Stelvio", "Tonale"],
    "Aston Martin": ["DB12", "Vantage", "DBX"],
    "Audi": ["A3", "A4", "A5", "A6", "Q2", "Q3", "Q5", "Q7", "Q8"],
    "BMW": ["1 Serisi", "2 Serisi", "3 Serisi", "4 Serisi", "5 Serisi", "X1", "X3", "X5"],
    "BYD": ["Atto 3", "Dolphin", "Seal", "Seal U"],
    "Chery": ["Omoda 5", "Tiggo 7 Pro", "Tiggo 8 Pro"],
    "Chevrolet": ["Cruze", "Captiva", "Aveo", "Spark"],
    "Citroën": ["C3", "C4", "C4 X", "C5 Aircross", "Berlingo"],
    "Cupra": ["Formentor", "Leon", "Ateca", "Born"],
    "Dacia": ["Duster", "Sandero", "Jogger", "Spring"],
    "DS Automobiles": ["DS 3", "DS 4", "DS 7"],
    "Ferrari": ["Roma", "296 GTB", "Purosangue"],
    "Fiat": ["Egea", "Linea", "Doblo", "Fiorino", "500", "Panda", "Ducato"],
    "Ford": ["Focus", "Fiesta", "Kuga", "Puma", "Ranger", "Tourneo Courier", "Transit"],
    "Geely": ["Emgrand", "CK"],
    "Honda": ["Civic", "CR-V", "HR-V", "Jazz", "City"],
    "Hyundai": ["i10", "i20", "Bayon", "Tucson", "Kona", "Elantra", "Accent Blue"],
    "Isuzu": ["D-Max", "N-Serisi"],
    "Iveco": ["Daily"],
    "Jaguar": ["E-Pace", "F-Pace", "XE", "XF"],
    "Jeep": ["Renegade", "Compass", "Wrangler", "Avenger"],
    "Kia": ["Stonic", "Sportage", "XCeed", "Picanto", "Rio", "Sorento"],
    "KGM (SsangYong)": ["Torres", "Korando", "Musso Grand", "Tivoli"],
    "Lada": ["Niva", "Vesta"],
    "Lamborghini": ["Urus", "Revuelto"],
    "Land Rover": ["Range Rover", "Range Rover Sport", "Evoque", "Defender"],
    "Leapmotor": ["T03", "C10"],
    "Lexus": ["NX", "RX", "UX", "ES"],
    "Maserati": ["Ghibli", "Levante", "Grecale"],
    "Mazda": ["3", "CX-30", "CX-5"],
    "Mercedes-Benz": ["A Serisi", "C Serisi", "E Serisi", "CLA", "GLA", "GLB", "GLC", "Vito", "Sprinter"],
    "MG": ["ZS", "HS", "MG4", "Marvel R"],
    "Mini": ["Cooper", "Countryman"],
    "Mitsubishi": ["L200", "ASX", "Eclipse Cross", "Space Star"],
    "Nissan": ["Qashqai", "Juke", "X-Trail", "Micra", "Navara"],
    "Opel": ["Corsa", "Astra", "Mokka", "Crossland", "Grandland", "Combo"],
    "Omoda": ["Omoda 5"],
    "Peugeot": ["208", "308", "408", "2008", "3008", "5008", "Rifter"],
    "Porsche": ["911", "Cayenne", "Macan", "Taycan", "Panamera"],
    "Renault": ["Clio", "Megane", "Austral", "Captur", "Taliant", "Symbol", "Kangoo", "Express"],
    "Seat": ["Leon", "Ibiza", "Ateca", "Arona"],
    "Skoda": ["Octavia", "Superb", "Fabia", "Kamiq", "Karoq", "Kodiaq"],
    "Subaru": ["XV", "Forester", "Outback"],
    "Suzuki": ["Vitara", "Swift", "S-Cross", "Jimny"],
    "Tesla": ["Model Y", "Model 3"],
    "Togg": ["T10X", "T10F"],
    "Toyota": ["Corolla", "C-HR", "Yaris", "RAV4", "Hilux", "Corolla Cross", "Proace City"],
    "Volkswagen": ["Passat", "Golf", "Polo", "Tiguan", "T-Roc", "Taigo", "Caddy", "Caravelle", "Transporter"],
    "Volvo": ["XC40", "XC60", "XC90", "S60", "S90", "EX30"]
};

const removedCategories = ["3D Paspas", "Bagaj Havuzu", "Krom Aksesuar"];

const defaultProducts = [
    {
        id: 1,
        title: "Volkswagen Passat B8 Android Multimedya Ekran CarPlay",
        brand: "Volkswagen",
        model: "Passat",
        category: "Multimedya",
        yearGroup: "2016-2026",
        price: "7.800 TL",
        img: "passat.webp"
    },
    {
        id: 2,
        title: "Toyota Corolla CarPlay Android Auto Multimedya Sistemi",
        brand: "Toyota",
        model: "Corolla",
        category: "Multimedya",
        yearGroup: "2016-2026",
        price: "7.200 TL",
        img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "Fiat Egea Multimedya Ekran & Geri Görüş Kamerası",
        brand: "Fiat",
        model: "Egea",
        category: "Multimedya",
        yearGroup: "2016-2026",
        price: "6.500 TL",
        img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=600&q=80"
    }
];

let activeVehicle = { brand: "", model: "", year: "" };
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

function ensureBrandsPopulated() {
    const brandNames = Object.keys(carData).sort((a, b) => a.localeCompare(b, "tr"));
    const brandSelect = document.getElementById("brandSelect");
    const prodBrandSelect = document.getElementById("prodBrand");
    const datalist = document.getElementById("turkeyBrandsList");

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
        prodBrandSelect.innerHTML = '<option value="Tüm Araçlar">Tüm Araçlar</option>';
        brandNames.forEach(brand => {
            const opt = document.createElement("option");
            opt.value = brand;
            opt.textContent = brand;
            prodBrandSelect.appendChild(opt);
        });
    }

    if (datalist) {
        datalist.innerHTML = "";
        brandNames.forEach(brand => {
            const opt = document.createElement("option");
            opt.value = brand;
            datalist.appendChild(opt);
        });
    }
}

function renderBrandCategoryCards() {
    const brandsTrack = document.getElementById("brandsTrack");
    if (!brandsTrack) return;

    const brandNames = Object.keys(car

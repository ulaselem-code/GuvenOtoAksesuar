const staffPasswords = { "Dükkan Sahibi": "1234", "Personel": "1234" };
const IMAGE_BASE_PATH = "araba markaları/";

const assetUrl = (f) => {
    if (!f) return "";
    if (/^(https?:\/\/|data:|blob:)/i.test(f)) return f;
    const clean = String(f).replace(/^\/+/, "");
    if (clean.startsWith("araba markaları/")) {
        return encodeURI(clean);
    }
    return encodeURI(`${IMAGE_BASE_PATH}${clean}`);
};

const fallbackAssetUrl = (f) => {
    if (!f || /^(https?:\/\/|data:|blob:)/i.test(f)) return "";
    const clean = String(f).replace(/^\/+/, "");
    if (clean.startsWith("araba markaları/")) {
        return encodeURI(clean.replace(/^araba markaları\//, ""));
    }
    return encodeURI(clean);
};

function handleImgFallback(imgEl, rawPath) {
    if (!imgEl || !rawPath) return;
    if (!imgEl.dataset.fallbackTried) {
        imgEl.dataset.fallbackTried = "1";
        const fb = fallbackAssetUrl(rawPath);
        if (fb && imgEl.getAttribute("src") !== fb) {
            imgEl.src = fb;
            return;
        }
    }
    imgEl.style.display = "none";
}

window.handleImgFallback = handleImgFallback;

function swapCardImage(wrapEl, nextRawPath) {
    if (!wrapEl || !nextRawPath) return;
    const img = wrapEl.querySelector("img");
    if (!img) return;

    if (!img.dataset.origRaw) {
        img.dataset.origRaw = img.getAttribute("data-raw-src") || "";
        img.dataset.origSrc = img.src;
    }

    const primaryUrl = assetUrl(nextRawPath);
    const fbUrl = fallbackAssetUrl(nextRawPath);

    const probe = new Image();
    probe.onload = () => {
        img.style.display = "";
        img.src = primaryUrl;
    };
    probe.onerror = () => {
        if (fbUrl && fbUrl !== primaryUrl) {
            const fbProbe = new Image();
            fbProbe.onload = () => {
                img.style.display = "";
                img.src = fbUrl;
            };
            fbProbe.onerror = () => {
                // İkinci resim yoksa mevcut resmi bozma
            };
            fbProbe.src = fbUrl;
        }
    };
    probe.src = primaryUrl;
}

function restoreCardImage(wrapEl) {
    if (!wrapEl) return;
    const img = wrapEl.querySelector("img");
    if (!img || !img.dataset.origSrc) return;
    img.style.display = "";
    img.src = img.dataset.origSrc;
}

window.swapCardImage = swapCardImage;
window.restoreCardImage = restoreCardImage;

const carData = {
    "Abarth": ["500", "595", "695"],
    "Alfa Romeo": ["147", "156", "159", "Giulietta", "Giulia", "MiTo", "Stelvio", "Tonale"],
    "Audi": ["A1", "A3", "A4", "A5", "A6", "A7", "A8", "Q2", "Q3", "Q5", "Q7", "Q8", "TT", "e-tron"],
    "BMW": ["1 Serisi", "2 Serisi", "3 Serisi", "4 Serisi", "5 Serisi", "6 Serisi", "7 Serisi", "X1", "X2", "X3", "X3-X4", "X4", "X5", "X6", "X7", "Z4"],
    "BYD": ["Atto 3", "Dolphin", "Han", "Seal", "Seal U", "Tang"],
    "Cadillac": ["Escalade", "SRX", "CTS", "XT5"],
    "Chery": ["Omoda 5", "Tiggo 3", "Tiggo 7 Pro", "Tiggo 8 Pro"],
    "Chevrolet": ["Aveo", "Camaro", "Captiva", "Cruze", "Epica", "Kalos", "Lacetti", "Spark", "Trax"],
    "Chrysler": ["300C", "PT Cruiser", "Sebring", "Voyager"],
    "Citroën": ["Berlingo", "C-Elysée", "C1", "C2", "C3", "C3 Aircross", "C4", "C4 Cactus", "C4 X", "C5", "C5 Aircross", "Jumper", "Jumpy", "Nemo", "SpaceTourer"],
    "Cupra": ["Ateca", "Born", "Formentor", "Leon"],
    "Dacia": ["Dokker", "Duster", "Jogger", "Lodgy", "Logan", "Sandero", "Sandero Stepway", "Spring"],
    "Daihatsu": ["Cuore", "Materia", "Sirion", "Terios"],
    "Dodge": ["Caliber", "Challenger", "Charger", "Nitro", "RAM"],
    "DS Automobiles": ["DS 3", "DS 4", "DS 5", "DS 7", "DS 9"],
    "Fiat": ["500", "500L", "500X", "Albea", "Brava", "Bravo", "Doblo", "Ducato", "Egea", "Fiorino", "Freemont", "Linea", "Marea", "Palio", "Panda", "Punto", "Scudo", "Tipo", "Ulysse"],
    "Ford": ["B-Max", "C-Max", "Connect", "Courier", "EcoSport", "Edge", "Fiesta", "Focus", "Focus 2 Dijital", "Fusion", "Galaxy", "Kuga", "Mondeo", "Mustang", "Puma", "Ranger", "S-Max", "Tourneo Connect", "Tourneo Courier", "Tourneo Custom", "Transit", "Transit Custom Tourneo"],
    "Honda": ["Accord", "City", "Civic", "CR-V", "HR-V", "Jazz", "ZR-V"],
    "Hyundai": ["Accent", "Accent Blue", "Accent Era", "Bayon", "Elantra", "Elentra", "Getz", "Grand Starex", "H-100", "i10", "i20", "i30", "i40", "ix35", "ix45", "Kona", "Santa Fe", "Sonata", "Staria", "Tucson"],
    "Isuzu": ["D-Max", "N-Serisi"],
    "Iveco": ["Daily"],
    "Jaguar": ["E-Pace", "F-Pace", "F-Type", "XE", "XF", "XJ"],
    "Jeep": ["Avenger", "Cherokee", "Commander", "Compass", "Grand Cherokee", "Renegade", "Wrangler"],
    "KGM (SsangYong)": ["Actyon", "Actyon Sports", "Korando", "Kyron", "Musso Grand", "Rexton", "Tivoli", "Torres"],
    "Kia": ["Bongo", "Carens", "Carnival", "Ceed", "Cerato", "Cerato Eski Kasa", "K4", "Niro", "Picanto", "Rio", "Sorento", "Sportage", "Stonic", "XCeed"],
    "Land Rover": ["Defender", "Discovery", "Discovery 3", "Discovery 4", "Discovery Sport", "Freelander", "Freelander 2", "Range Rover", "Range Rover Evoque", "Range Rover Sport", "Range Rover Velar"],
    "Lexus": ["CT", "ES", "GS", "IS", "NX", "RX", "UX"],
    "Maserati": ["Ghibli", "Grecale", "Levante", "Quattroporte"],
    "Mazda": ["2", "3", "6", "CX-3", "CX-30", "CX-5", "MX-5"],
    "Mercedes-Benz": ["A Serisi", "B Serisi", "C Serisi", "CLA", "CLC", "CLK", "CLS", "E Serisi", "G Serisi", "GL", "GLA", "GLB", "GLC", "GLE", "GLK", "GLS", "ML", "S Serisi", "SLK", "Sprinter", "V Serisi", "Vaneo", "Viano", "Vito", "X-Class"],
    "MG": ["EHS", "HS", "MG4", "ZS"],
    "Mini": ["Clubman", "Cooper", "Cooper S", "Countryman", "One"],
    "Mitsubishi": ["ASX", "Attrage", "Colt", "Eclipse Cross", "L200", "Lancer", "Outlander", "Pajero"],
    "Nissan": ["Juke", "Micra", "Navara", "Note", "Qashqai", "Skystar", "X-Trail"],
    "Opel": ["Astra", "Opel Astra H", "Opel Astra J", "Opel İnsignia", "Combo", "Corsa", "Crossland", "Grandland", "Insignia", "Meriva", "Mokka", "Movano", "Vectra", "Vectra C", "Vivaro", "Zafira"],
    "Peugeot": ["107", "108", "2008", "206", "207", "208", "3008", "301", "307", "308", "407", "408", "5008", "508", "Bipper", "Boxer", "Expert", "Partner", "Rifter"],
    "Porsche": ["718 Boxster", "911", "Cayenne", "Macan", "Panamera", "Taycan"],
    "Renault": ["Austral", "Captur", "Clio", "Clio 4", "Clio5", "Express", "Fluence", "Kadjar", "Kangoo", "Koleos", "Laguna", "Latitude", "Master", "Megane", "Megan3", "Megan4", "Megane 2", "Scenic", "Symbol", "Taliant", "Talisman", "Trafic"],
    "Seat": ["Alhambra", "Altea", "Altea Leon Toledo", "Arona", "Ateca", "Cordoba", "Ibiza", "İbiza", "Leon", "Tarraco", "Toledo"],
    "Skoda": ["Fabia", "Kamiq", "Karoq", "Kodiaq", "Octavia", "Rapid", "Scala", "Superb", "Super B", "Yeti"],
    "Smart": ["ForFour", "ForTwo"],
    "Subaru": ["Forester", "Impreza", "Legacy", "Outback", "XV"],
    "Suzuki": ["Grand Vitara", "Ignis", "Jimny", "S-Cross", "Suzuki Baleno", "Suzuki S-Cross", "Suzuki Swift", "Suzuki SX4", "Swift", "Vitara"],
    "Tesla": ["Model 3", "Model S", "Model X", "Model Y"],
    "Togg": ["T10F", "T10X"],
    "Toyota": ["Auris", "Avensis", "C-HR", "Camry", "Corolla", "Corolla Cross", "Hilux", "Land Cruiser", "Land Cruiser VX100", "Prado", "Proace City", "RAV4", "Yaris", "Yaris Cross"],
    "Volkswagen": ["Amarok", "Arteon", "B7", "Beetle", "Bora", "Caddy", "Caravelle", "CC", "Crafter", "Golf", "Jetta", "Passat", "Polo", "Polo 6", "Scirocco", "T-Cross", "T-Roc", "Taigo", "Tiguan", "Touareg", "Toureg", "Touran", "Transporter"],
    "Volvo": ["S40", "S60", "S80", "S90", "V40", "V60", "V90", "XC40", "XC60", "XC70", "XC90"]
};

const MODEL_YEAR_RANGES = {
    "Audi": {
        "A3": ["2003-2012", "2005 – 2012", "2014-2020"],
        "A4": ["2002-2009", "2003-2009", "2009 – 2012", "2016-2021"],
        "A6": ["2006-2012", "2012-2017", "2014-2018"],
        "Q5": ["2009-2016"],
        "Q7": ["2005 – 2009", "2010 – 2015"]
    },
    "BMW": {
        "1 Serisi": ["E87 Kasa"],
        "3 Serisi": ["E46 (1999-2005)", "E90-E91-E92-E93 (2005-2012)"],
        "5 Serisi": ["G7 (2010-2016)", "F10 (2013-2017)", "G30 (2017-2021)"],
        "X3-X4": ["2010-2012", "2010-2016"],
        "X5": ["2014-2017"],
        "X6": ["2010-2014"]
    },
    "Chevrolet": {
        "Aveo": ["2011-2015"],
        "Captiva": ["2006-2011", "2009–2012", "2012-2014", "2012-2016"],
        "Cruze": ["2009-2012", "2009–2015", "2012-2016"],
        "Trax": ["2014-2016"]
    },
    "Citroën": {
        "Berlingo": ["2015-2018", "2019"],
        "C-Elysée": ["2012-2020 (C-Elysée & 301)"],
        "C1": ["2005-2014"],
        "C3": ["2010-2016"],
        "C4": ["2004-2009"],
        "C5": ["2010-2016"],
        "C5 Aircross": ["2019-2024"]
    },
    "Dacia": {
        "Dokker": ["2012-2020"],
        "Duster": ["2020-2025"],
        "Logan": ["2004-2007"],
        "Sandero": ["2015-2018", "2017-2025", "2010-2013 (Sandero-Duster)"],
        "Sandero Stepway": ["Renault T..."]
    },
    "Fiat": {
        "500": ["2007-2015"],
        "500X": ["2014-2019"],
        "Albea": ["2002-2012"],
        "Doblo": ["2002-2009", "2010-2015", "2015-2022"],
        "Ducato": ["2006-2024"],
        "Egea": ["Tuşlu", "Standart"],
        "Fiorino": ["2008-2024"],
        "Linea": ["2007-2015", "Genel"]
    },
    "Volkswagen": {
        "Amarok": ["2022 -", "2010-2022"],
        "Passat": ["B8 / B8.5 (2015 – 2023)", "B7 (2011 – 2014)", "B6 (2005 – 2010)", "B5 / B5.5 (1997 – 2005)"],
        "Jetta": ["MK6 (2011 – 2018)", "MK5 (2005 – 2010)"],
        "Tiguan": ["MK2 (2016 – 2023)", "MK1 (2007 – 2016)"],
        "Caddy": ["MK5 (2021 – Günümüz)", "MK4 (2015 – 2020)", "MK3 (2004 – 2015)"],
        "Polo": ["6R / 6C (2009 – 2017)", "9N / 9N3 (2002 – 2009)"],
        "Golf": ["Golf 8 (2020 – Günümüz)", "Golf 7 / 7.5 (2013 – 2019)", "Golf 6 (2009 – 2012)", "Golf 5 (2004 – 2008)"]
    },
    "Ford": {
        "Tourneo Courier": ["Yeni Kasa (2024 – Günümüz)", "Makyajlı Kasa (2018 – 2023)", "İlk Kasa (2014 – 2018)"],
        "Courier": ["Yeni Kasa (2024 – Günümüz)", "Makyajlı Kasa (2018 – 2023)", "İlk Kasa (2014 – 2018)"],
        "Fiesta": ["MK8 (2017 – 2023)", "MK7 / 7.5 (2008 – 2017)", "MK6 (2002 – 2008)"],
        "Focus": ["MK4 (2018 – Günümüz)", "MK3 / 3.5 (2011 – 2018)", "MK2 / 2.5 (2005 – 2011)", "MK1 (1998 – 2005)"]
    },
    "Honda": {
        "Civic": ["FE1 (2022 – Günümüz)", "FC5 (2016 – 2021)", "FB7 (2012 – 2016)", "FD6 Uzay Kasa (2006 – 2011)", "ES7 (2001 – 2006)", "EK (1996 – 2001)"]
    },
    "Renault": {
        "Megane": ["Megane 4 (2016 – Günümüz)", "Megane 3 (2009 – 2016)", "Megane 2 (2003 – 2009)"],
        "Clio": ["Clio 5 (2019 – Günümüz)", "Clio 4 (2012 – 2019)", "Clio 3 (2005 – 2012)"],
        "Fluence": ["2010 – 2016"]
    },
    "Opel": {
        "Astra": ["1991 – 1998", "1998 – 2004", "2004 – 2010", "2009 – 2015", "2015 – 2021", "2021 – Günümüz"]
    },
    "Mercedes-Benz": {
        "C Serisi": ["W206 (2021 -)", "W205 (2015-2021)", "W204 Makyajlı (2011-2014)", "W204 (2007-2010)", "W203 (2001-2007)"],
        "E Serisi": ["W213 (2016-2023)", "W212 Makyajlı (2013-2016)", "W212 (2009-2012)", "W211 (2002-2009)"]
    }
};

const YEAR_RANGES = ["2024 -", "2022 -", "2016-2023", "2010-2022", "2007-2015", "2001-2006"];
const removedCategories = ["3D Paspas", "Bagaj Havuzu", "Krom Aksesuar", "Kaput Rüzgarlığı", "Krom Paspas"];

const ACCESSORY_SUBCATEGORIES = [
    "AKILLI DONANIM",
    "ANAHTARLIK",
    "AYDINLATMA & LED ÜRÜNLER",
    "AYNA KAPAĞI",
    "AYNA SİNYALİ",
    "BODY KİT TAMPON",
    "CAM RÜZGARLIĞI",
    "DIŞ AKSESUAR",
    "DİFÜZÖR",
    "EGZOZ",
    "ELEKTRİKLİ BAGAJ VE VAKUM KAPI",
    "İÇ AKSESUAR",
    "İÇ AYDINLATMA (AMBİANS)",
    "KABLOSUZ ŞARJ"
];

const SIDE_CATEGORIES = [
    { name: "Multimedya", filterValue: "Multimedya", icon: "📺" },
    { name: "Yan Basamak", filterValue: "Yan Basamak", icon: "🪜" },
    { name: "Body Kit", filterValue: "Body Kit", icon: "🏎️" },
    { name: "Aksesuarlar", filterValue: "Araç Aksesuarları", icon: "✨" },
    { name: "Oto Yıkama", filterValue: "Oto Yıkama", icon: "🫧" },
    { name: "Cam Kireç Temizliği", filterValue: "Cam Kireç Temizliği", icon: "💧" },
    { name: "Dodik", filterValue: "Dodik", icon: "🛡️" },
    { name: "Ön Korumalar", filterValue: "Ön Korumalar", icon: "🚘" },
    { name: "Arka Korumalar", filterValue: "Arka Korumalar", icon: "🔩" }
];

const defaultProducts = [
    { id: 2001, code: "AMK-2001", title: "VW Amarok Sideline Yan Basamak Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-sideline-yan-basamak-siyah-2022-ve-sonrasi-147708-19-B.webp" },
    { id: 2002, code: "AMK-2002", title: "VW Amarok Sideline Yan Basamak Alüminyum 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-sideline-yan-basamak-aluminyum-2022-ve-sonrasi-147666-19-B.webp" },
    { id: 2003, code: "AMK-2003", title: "VW Amarok Sideline Yan Basamak Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-sideline-yan-basamak-krom-2022-ve-sonrasi-147624-19-B.webp" },
    { id: 2004, code: "AMK-2004", title: "VW Amarok Amazon Siyah Yan Basamak Çap:76 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-amazon-siyah-yan-basamak-cap76-2022-ve-sonrasi-120360-15-B.webp" },
    { id: 2005, code: "AMK-2005", title: "VW Amarok Amazon Krom Yan Basamak Çap:76 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-amazon-krom-yan-basamak-cap76-2022-ve-sonrasi-120364-15-B.webp" },
    { id: 2006, code: "AMK-2006", title: "VW Amarok Blackline Yan Basamak Alüminyum 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-blackline-yan-basamak-aluminyum-2022-ve-sonrasi-119902-15-B.webp" },
    { id: 2007, code: "AMK-2007", title: "VW Amarok Blackline Yan Basamak Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-blackline-yan-basamak-krom-2022-ve-sonrasi-119899-15-B.webp" },
    { id: 2008, code: "AMK-2008", title: "VW Amarok Blackline Yan Basamak Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-blackline-yan-basamak-siyah-2022-ve-sonrasi-119905-15-B.webp" },
    { id: 2009, code: "AMK-2009", title: "VW Amarok Dakar Yan Basamak Siyah V1 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-dakar-yan-basamak-siyah-v1-2022-ve-sonrasi-127635-16-B.webp" },
    { id: 2010, code: "AMK-2010", title: "VW Amarok Dakar Yan Basamak Siyah V1 Ledli 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-dakar-yan-basamak-siyah-v1-ledli-2022-ve-sonrasi-127533-16-B.webp" },
    { id: 2011, code: "AMK-2011", title: "VW Amarok Dakar Yan Basamak Siyah V2 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-dakar-yan-basamak-siyah-v2-2022-ve-sonrasi-127417-16-B.webp" },
    { id: 2012, code: "AMK-2012", title: "VW Amarok Dakar Yan Basamak Siyah V2 Ledli 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-dakar-yan-basamak-siyah-v2-ledli-2022-ve-sonrasi-127288-16-B.webp" },
    { id: 2013, code: "AMK-2013", title: "VW Amarok Proside Yan Basamak Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-proside-yan-basamak-krom-2022-ve-sonrasi-119927-15-B.webp" },
    { id: 2014, code: "AMK-2014", title: "VW Amarok Proside Yan Basamak Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-proside-yan-basamak-siyah-2022-ve-sonrasi-119922-15-B.webp" },
    { id: 2015, code: "AMK-2015", title: "VW Amarok Prosie Yan Basamak Alüminyum 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-prosie-yan-basamak-aluminyum-2022-ve-sonrasi-119924-15-B.webp" },
    { id: 3001, code: "VWG-PSB8-MM", title: "Volkswagen Passat B8 Android Multimedya Sistemi", brand: "Volkswagen", model: "Passat", category: "Multimedya", yearGroup: "B8 / B8.5 (2015 – 2023)", price: "", img: "volkswagen/Volkswagen B7 2009-2015-1.webp", has360: true },
    { id: 4, code: "GVN-BDK1", title: "Volkswagen Passat B8 R-Line Ön Tampon Eki & Body Kit Seti", brand: "Volkswagen", model: "Passat", category: "Body Kit", yearGroup: "B8 / B8.5 (2015 – 2023)", price: "", img: "body kit.webp" },
    { id: 5, code: "GVN-AKS1", title: "Volkswagen Passat Yarasa Ayna Kapağı & Bagaj Spoyler Aksesuar", brand: "Volkswagen", model: "Passat", category: "Araç Aksesuarları", subCategory: "AYNA KAPAĞI", yearGroup: "B8 / B8.5 (2015 – 2023)", price: "", img: "araç aksesuarları.webp" },
    { id: 6, code: "GVN-YKM1", title: "İç & Dış Cilalı Köpük Oto Yıkama + Detaylı Jant Temizliği", brand: "Tüm Araçlar", model: "Tümü", category: "Oto Yıkama", yearGroup: "Tümü", price: "", img: "oto yıkama.webp" },
    { id: 7, code: "GVN-KRC1", title: "Profesyonel Cam Kireç & Su Lekesi Temizliği + Su İtici Kaplama", brand: "Tüm Araçlar", model: "Tümü", category: "Cam Kireç Temizliği", yearGroup: "Tümü", price: "", img: "kireç.webp" },
    {
        id: 3101,
        code: "AUD-A3-0512",
        title: "A3 Multimedya Sistemi",
        brand: "Audi",
        model: "A3",
        category: "Multimedya",
        yearGroup: "2005 – 2012",
        price: "",
        img: "audi/audi a3/audi-a3-1.webp",
        gallery: ["audi/audi a3/audi-a3-1.webp", "audi/audi a3/audi-a3-2.webp", "audi/audi a3/audi-a3-3.webp", "audi/audi a3/audi-a3-4.webp"]
    },
    {
        id: 3108,
        code: "AUD-A3-0312",
        title: "AUDI A3 2003-2012",
        brand: "Audi",
        model: "A3",
        category: "Multimedya",
        yearGroup: "2003-2012",
        price: "",
        img: "audi/audi a3/AUDI A3 2003-2012-1.webp",
        gallery: ["audi/audi a3/AUDI A3 2003-2012-1.webp", "audi/audi a3/AUDI A3 2003-2012-2.webp", "audi/audi a3/AUDI A3 2003-2012-3.webp"]
    },
    {
        id: 3109,
        code: "AUD-A3-1420",
        title: "AUDI A3 2014-2020",
        brand: "Audi",
        model: "A3",
        category: "Multimedya",
        yearGroup: "2014-2020",
        price: "",
        img: "audi/audi a3/AUDI A3 2014-2020-1.webp",
        gallery: ["audi/audi a3/AUDI A3 2014-2020-1.webp", "audi/audi a3/AUDI A3 2014-2020-2.webp", "audi/audi a3/AUDI A3 2014-2020-3.webp"]
    },
    {
        id: 3110,
        code: "AUD-A4-0209",
        title: "AUDI A4 2002-2009",
        brand: "Audi",
        model: "A4",
        category: "Multimedya",
        yearGroup: "2002-2009",
        price: "",
        img: "audi/audi a4/AUDI A4 2002-2009-1.webp",
        gallery: ["audi/audi a4/AUDI A4 2002-2009-1.webp", "audi/audi a4/AUDI A4 2002-2009-2.webp", "audi/audi a4/AUDI A4 2002-2009-3.webp"]
    },
    {
        id: 3111,
        code: "AUD-A4-0309",
        title: "AUDI A4 2003-2009",
        brand: "Audi",
        model: "A4",
        category: "Multimedya",
        yearGroup: "2003-2009",
        price: "",
        img: "audi/audi a4/AUDI A4 2003-2009-1.webp",
        gallery: ["audi/audi a4/AUDI A4 2003-2009-1.webp", "audi/audi a4/AUDI A4 2003-2009-2.webp"]
    },
    {
        id: 3102,
        code: "AUD-A4-0912",
        title: "A4 Multimedya Sistemi",
        brand: "Audi",
        model: "A4",
        category: "Multimedya",
        yearGroup: "2009 – 2012",
        price: "",
        img: "audi/audi a4/audi-a4-1.webp",
        gallery: ["audi/audi a4/audi-a4-1.webp", "audi/audi a4/audi-a4-2.webp", "audi/audi a4/audi-a4-3.webp"]
    },
    {
        id: 3112,
        code: "AUD-A4-1621",
        title: "AUDI A4 2016-2021",
        brand: "Audi",
        model: "A4",
        category: "Multimedya",
        yearGroup: "2016-2021",
        price: "",
        img: "audi/audi a4/AUDI A4 2016-2021-1.webp",
        gallery: ["audi/audi a4/AUDI A4 2016-2021-1.webp", "audi/audi a4/AUDI A4 2016-2021-2.webp"]
    },
    {
        id: 3103,
        code: "AUD-A6-0612",
        title: "AUDI A6 2006-2012",
        brand: "Audi",
        model: "A6",
        category: "Multimedya",
        yearGroup: "2006-2012",
        price: "",
        img: "audi/audi a6/AUDI A6 2006-2012-1.webp",
        gallery: ["audi/audi a6/AUDI A6 2006-2012-1.webp", "audi/audi a6/AUDI A6 2006-2012-2.webp", "audi/audi a6/AUDI A6 2006-2012-3.webp", "audi/audi a6/AUDI A6 2006-2012-4.webp"]
    },
    {
        id: 3104,
        code: "AUD-A6-1217",
        title: "AUDI A6 2012-2017",
        brand: "Audi",
        model: "A6",
        category: "Multimedya",
        yearGroup: "2012-2017",
        price: "",
        img: "audi/audi a6/AUDI A6 2012-2017-1.webp",
        gallery: ["audi/audi a6/AUDI A6 2012-2017-1.webp", "audi/audi a6/AUDI A6 2012-2017-2.webp", "audi/audi a6/AUDI A6 2012-2017-3.webp"]
    },
    {
        id: 3105,
        code: "AUD-A6-1418",
        title: "AUDI A6 2014-2018",
        brand: "Audi",
        model: "A6",
        category: "Multimedya",
        yearGroup: "2014-2018",
        price: "",
        img: "audi/audi a6/AUDI A6 2014-2018-1.webp",
        gallery: ["audi/audi a6/AUDI A6 2014-2018-1.webp", "audi/audi a6/AUDI A6 2014-2018-2.webp"]
    },
    {
        id: 3113,
        code: "AUD-Q5-0916",
        title: "AUDI Q5 2009-2016",
        brand: "Audi",
        model: "Q5",
        category: "Multimedya",
        yearGroup: "2009-2016",
        price: "",
        img: "audi/audi q5/AUDI Q5 2009-2016-1.webp",
        gallery: ["audi/audi q5/AUDI Q5 2009-2016-1.webp", "audi/audi q5/AUDI Q5 2009-2016-2.webp", "audi/audi q5/AUDI Q5 2009-2016-3.webp", "audi/audi q5/AUDI Q5 2009-2016-4.webp"]
    },
    {
        id: 3106,
        code: "AUD-Q7-0509",
        title: "Q7 Multimedya Sistemi",
        brand: "Audi",
        model: "Q7",
        category: "Multimedya",
        yearGroup: "2005 – 2009",
        price: "",
        img: "audi/audi q7/audi-q7-1.webp",
        gallery: ["audi/audi q7/audi-q7-1.webp", "audi/audi q7/audi-q7-2.webp", "audi/audi q7/audi-q7-3.webp", "audi/audi q7/audi-q7-4.webp"]
    },
    {
        id: 3107,
        code: "AUD-Q7-1015",
        title: "Q7 Multimedya Sistemi",
        brand: "Audi",
        model: "Q7",
        category: "Multimedya",
        yearGroup: "2010 – 2015",
        price: "",
        img: "audi/audi q7/audi-q7-1.webp",
        gallery: ["audi/audi q7/audi-q7-1.webp", "audi/audi q7/audi-q7-2.webp", "audi/audi q7/audi-q7-3.webp", "audi/audi q7/audi-q7-4.webp"]
    },
    {
        id: 3201,
        code: "BMW-E87-01",
        title: "BMW E87 KASA 1",
        brand: "BMW",
        model: "1 Serisi",
        category: "Multimedya",
        yearGroup: "E87 Kasa",
        price: "",
        img: "bmw/BMW E87 KASA 1-1.webp",
        gallery: ["bmw/BMW E87 KASA 1-1.webp", "bmw/BMW E87 KASA 1-2.webp"]
    },
    {
        id: 3202,
        code: "BMW-E46-9905",
        title: "BMW E46 1999-2005",
        brand: "BMW",
        model: "3 Serisi",
        category: "Multimedya",
        yearGroup: "E46 (1999-2005)",
        price: "",
        img: "bmw/BMW E46 1999-2005-1.webp",
        gallery: ["bmw/BMW E46 1999-2005-1.webp", "bmw/BMW E46 1999-2005-2.webp", "bmw/BMW E46 1999-2005-3.webp"]
    },
    {
        id: 3203,
        code: "BMW-E90-0512",
        title: "BMW E90-E91-E92-E93 2005-2012",
        brand: "BMW",
        model: "3 Serisi",
        category: "Multimedya",
        yearGroup: "E90-E91-E92-E93 (2005-2012)",
        price: "",
        img: "bmw/BMW E90-E91-E92-E93 2005-2012-1.webp",
        gallery: ["bmw/BMW E90-E91-E92-E93 2005-2012-1.webp", "bmw/BMW E90-E91-E92-E93 2005-2012-2.webp", "bmw/BMW E90-E91-E92-E93 2005-2012-3.webp"]
    },
    {
        id: 3204,
        code: "BMW-G7-1016",
        title: "BMW G7 2010-2016",
        brand: "BMW",
        model: "5 Serisi",
        category: "Multimedya",
        yearGroup: "G7 (2010-2016)",
        price: "",
        img: "bmw/BMW G7 2010-2016-1.webp",
        gallery: ["bmw/BMW G7 2010-2016-1.webp", "bmw/BMW G7 2010-2016-2.webp", "bmw/BMW G7 2010-2016-3.webp"]
    },
    {
        id: 3205,
        code: "BMW-F10-1317",
        title: "BMW F10 2013-2017",
        brand: "BMW",
        model: "5 Serisi",
        category: "Multimedya",
        yearGroup: "F10 (2013-2017)",
        price: "",
        img: "bmw/BMW F10 2013-2017-1.webp",
        gallery: ["bmw/BMW F10 2013-2017-1.webp", "bmw/BMW F10 2013-2017-2.webp", "bmw/BMW F10 2013-2017-3.webp"]
    },
    {
        id: 3206,
        code: "BMW-G30-1721",
        title: "BMW G30 5 SERİSİ 2017-2021",
        brand: "BMW",
        model: "5 Serisi",
        category: "Multimedya",
        yearGroup: "G30 (2017-2021)",
        price: "",
        img: "bmw/BMW G30 5 SERİSİ 2017-2021-1.webp",
        gallery: ["bmw/BMW G30 5 SERİSİ 2017-2021-1.webp", "bmw/BMW G30 5 SERİSİ 2017-2021-2.webp", "bmw/BMW G30 5 SERİSİ 2017-2021-3.webp"]
    },
    {
        id: 3207,
        code: "BMW-X34-1012",
        title: "BMW X3-X4 2010-2012",
        brand: "BMW",
        model: "X3-X4",
        category: "Multimedya",
        yearGroup: "2010-2012",
        price: "",
        img: "bmw/BMW X3-X4 2010-2012-1.webp",
        gallery: ["bmw/BMW X3-X4 2010-2012-1.webp", "bmw/BMW X3-X4 2010-2012-2.webp", "bmw/BMW X3-X4 2010-2012-3.webp"]
    },
    {
        id: 3208,
        code: "BMW-X34-1016",
        title: "BMW X3-X4 2010-2016",
        brand: "BMW",
        model: "X3-X4",
        category: "Multimedya",
        yearGroup: "2010-2016",
        price: "",
        img: "bmw/BMW X3-X4 2010-2016-1.webp",
        gallery: ["bmw/BMW X3-X4 2010-2016-1.webp", "bmw/BMW X3-X4 2010-2016-2.webp"]
    },
    {
        id: 3209,
        code: "BMW-X5-1417",
        title: "BMW X5 2014-2017",
        brand: "BMW",
        model: "X5",
        category: "Multimedya",
        yearGroup: "2014-2017",
        price: "",
        img: "bmw/BMW X5 2014-2017-1.webp",
        gallery: ["bmw/BMW X5 2014-2017-1.webp", "bmw/BMW X5 2014-2017-2.webp", "bmw/BMW X5 2014-2017-3.webp", "bmw/BMW X5 2014-2017-4.webp"]
    },
    {
        id: 3210,
        code: "BMW-X6-1014",
        title: "BMW X6 2010-2014",
        brand: "BMW",
        model: "X6",
        category: "Multimedya",
        yearGroup: "2010-2014",
        price: "",
        img: "bmw/BMW X6 2010-2014-1.webp",
        gallery: ["bmw/BMW X6 2010-2014-1.webp", "bmw/BMW X6 2010-2014-2.webp", "bmw/BMW X6 2010-2014-3.webp"]
    },
    {
        id: 3301,
        code: "CHV-AVEO-1115",
        title: "Chevrolet Aveo 2011-2015 Multimedya",
        brand: "Chevrolet",
        model: "Aveo",
        category: "Multimedya",
        yearGroup: "2011-2015",
        price: "",
        img: "cruze/aveo 2011-2015-1.webp",
        gallery: ["cruze/aveo 2011-2015-1.webp", "cruze/aveo 2011-2015-2.webp", "cruze/aveo 2011-2015-3.webp", "cruze/aveo 2011-2015-4.webp"]
    },
    {
        id: 3302,
        code: "CHV-CAP-0611",
        title: "Chevrolet Captiva 2006-2011 Multimedya",
        brand: "Chevrolet",
        model: "Captiva",
        category: "Multimedya",
        yearGroup: "2006-2011",
        price: "",
        img: "cruze/captiva 2006-2011-1.webp",
        gallery: ["cruze/captiva 2006-2011-1.webp"]
    },
    {
        id: 3303,
        code: "CHV-CAP-0912",
        title: "Chevrolet Captiva 2009–2012 Multimedya",
        brand: "Chevrolet",
        model: "Captiva",
        category: "Multimedya",
        yearGroup: "2009–2012",
        price: "",
        img: "cruze/captiva 2009 \u2013 2012-1.webp",
        gallery: ["cruze/captiva 2009 \u2013 2012-1.webp", "cruze/captiva 2009 \u2013 2012-2.webp", "cruze/captiva 2009 \u2013 2012-3.webp"]
    },
    {
        id: 3304,
        code: "CHV-CAP-1214",
        title: "Chevrolet Captiva 2012-2014 Multimedya",
        brand: "Chevrolet",
        model: "Captiva",
        category: "Multimedya",
        yearGroup: "2012-2014",
        price: "",
        img: "cruze/captiva 2012-2014-1.webp",
        gallery: ["cruze/captiva 2012-2014-1.webp"]
    },
    {
        id: 3305,
        code: "CHV-CAP-1216",
        title: "Chevrolet Captiva 2012-2016 Multimedya",
        brand: "Chevrolet",
        model: "Captiva",
        category: "Multimedya",
        yearGroup: "2012-2016",
        price: "",
        img: "cruze/captiva 2012-2016-1.webp",
        gallery: ["cruze/captiva 2012-2016-1.webp", "cruze/captiva 2012-2016-2.webp", "cruze/captiva 2012-2016-3.webp"]
    },
    {
        id: 3306,
        code: "CHV-CRZ-0912",
        title: "Chevrolet Cruze 2009-2012 Multimedya",
        brand: "Chevrolet",
        model: "Cruze",
        category: "Multimedya",
        yearGroup: "2009-2012",
        price: "",
        img: "cruze/cruze 2009-2012-1.webp",
        gallery: ["cruze/cruze 2009-2012-1.webp", "cruze/cruze 2009-2012-2.webp", "cruze/cruze 2009-2012-3.webp"]
    },
    {
        id: 3307,
        code: "CHV-CRZ-0915",
        title: "Chevrolet Cruze 2009–2015 Multimedya",
        brand: "Chevrolet",
        model: "Cruze",
        category: "Multimedya",
        yearGroup: "2009–2015",
        price: "",
        img: "cruze/cruze 2009 \u2013 2015-1.webp",
        gallery: ["cruze/cruze 2009 \u2013 2015-1.webp", "cruze/cruze 2009 \u2013 2015-2.webp"]
    },
    {
        id: 3308,
        code: "CHV-CRZ-1216",
        title: "Chevrolet Cruze 2012-2016 Multimedya",
        brand: "Chevrolet",
        model: "Cruze",
        category: "Multimedya",
        yearGroup: "2012-2016",
        price: "",
        img: "cruze/cruze 2012-2016-1.webp",
        gallery: ["cruze/cruze 2012-2016-1.webp"]
    },
    {
        id: 3309,
        code: "CHV-TRX-1416",
        title: "Chevrolet Trax 2014-2016 Multimedya",
        brand: "Chevrolet",
        model: "Trax",
        category: "Multimedya",
        yearGroup: "2014-2016",
        price: "",
        img: "cruze/trax 1.webp",
        gallery: ["cruze/trax 1.webp", "cruze/trax 2.webp"]
    },
    {
        id: 3401,
        code: "CIT-BRL-1518",
        title: "Citroën Berlingo 2015-2018 Multimedya",
        brand: "Citroën",
        model: "Berlingo",
        category: "Multimedya",
        yearGroup: "2015-2018",
        price: "",
        img: "citroen/CITROEN BERLINGO 2015-2018-1.webp",
        gallery: ["citroen/CITROEN BERLINGO 2015-2018-1.webp"]
    },
    {
        id: 3402,
        code: "CIT-BRL-2019",
        title: "Citroën Berlingo 2019 Multimedya",
        brand: "Citroën",
        model: "Berlingo",
        category: "Multimedya",
        yearGroup: "2019",
        price: "",
        img: "citroen/CITROEN BERLINGO 2019-1.webp",
        gallery: ["citroen/CITROEN BERLINGO 2019-1.webp", "citroen/CITROEN BERLINGO 2019-2.webp", "citroen/CITROEN BERLINGO 2019-3.webp"]
    },
    {
        id: 3403,
        code: "CIT-CEL-1220",
        title: "Citroën C-Elysée & 301 Multimedya",
        brand: "Citroën",
        model: "C-Elysée",
        category: "Multimedya",
        yearGroup: "2012-2020 (C-Elysée & 301)",
        price: "",
        img: "citroen/Citroen C Elysee & 301-1.webp",
        gallery: ["citroen/Citroen C Elysee & 301-1.webp", "citroen/Citroen C Elysee & 301-2.webp"]
    },
    {
        id: 3404,
        code: "CIT-C1-0514",
        title: "Citroën C1 2005-2014 Multimedya",
        brand: "Citroën",
        model: "C1",
        category: "Multimedya",
        yearGroup: "2005-2014",
        price: "",
        img: "citroen/CITROEN C1 2005-2014-1.webp",
        gallery: ["citroen/CITROEN C1 2005-2014-1.webp", "citroen/CITROEN C1 2005-2014-2.webp"]
    },
    {
        id: 3405,
        code: "CIT-C3-1016",
        title: "Citroën C3 2010-2016 Multimedya",
        brand: "Citroën",
        model: "C3",
        category: "Multimedya",
        yearGroup: "2010-2016",
        price: "",
        img: "citroen/CITROEN C3 2010-2016-1.webp",
        gallery: ["citroen/CITROEN C3 2010-2016-1.webp", "citroen/CITROEN C3 2010-2016-2.webp"]
    },
    {
        id: 3406,
        code: "CIT-C4-0409",
        title: "Citroën C4 2004-2009 Multimedya",
        brand: "Citroën",
        model: "C4",
        category: "Multimedya",
        yearGroup: "2004-2009",
        price: "",
        img: "citroen/CITROEN C4 2004-2009-1.webp",
        gallery: ["citroen/CITROEN C4 2004-2009-1.webp", "citroen/CITROEN C4 2004-2009-2.webp", "citroen/CITROEN C4 2004-2009-3.webp"]
    },
    {
        id: 3407,
        code: "CIT-C5-1016",
        title: "Citroën C5 2010-2016 Multimedya",
        brand: "Citroën",
        model: "C5",
        category: "Multimedya",
        yearGroup: "2010-2016",
        price: "",
        img: "citroen/CITROEN C5 2010-16-1.webp",
        gallery: ["citroen/CITROEN C5 2010-16-1.webp", "citroen/CITROEN C5 2010-16-2.webp"]
    },
    {
        id: 3408,
        code: "CIT-C5AC-01",
        title: "Citroën C5 Aircross Multimedya",
        brand: "Citroën",
        model: "C5 Aircross",
        category: "Multimedya",
        yearGroup: "2019-2024",
        price: "",
        img: "citroen/CITROEN C5 AIRCROS-1.webp",
        gallery: ["citroen/CITROEN C5 AIRCROS-1.webp"]
    },
    {
        id: 3501,
        code: "DAC-DOK-1220",
        title: "Dacia Dokker 2012-2020 Multimedya",
        brand: "Dacia",
        model: "Dokker",
        category: "Multimedya",
        yearGroup: "2012-2020",
        price: "",
        img: "dacia/DACIA DOKKER (2012-2020)-1.webp",
        gallery: ["dacia/DACIA DOKKER (2012-2020)-1.webp", "dacia/DACIA DOKKER (2012-2020)-2.webp", "dacia/DACIA DOKKER (2012-2020)-3.webp"]
    },
    {
        id: 3502,
        code: "DAC-DST-2025",
        title: "Dacia Duster 2020-2025 Multimedya",
        brand: "Dacia",
        model: "Duster",
        category: "Multimedya",
        yearGroup: "2020-2025",
        price: "",
        img: "dacia/Dacia Duster 2020-2025-1.webp",
        gallery: ["dacia/Dacia Duster 2020-2025-1.webp", "dacia/Dacia Duster 2020-2025-2.webp", "dacia/Dacia Duster 2020-2025-3.webp"]
    },
    {
        id: 3503,
        code: "DAC-LOG-0407",
        title: "Dacia Logan 2004-2007 Multimedya",
        brand: "Dacia",
        model: "Logan",
        category: "Multimedya",
        yearGroup: "2004-2007",
        price: "",
        img: "dacia/DACIA LOGAN 2004-2007-1.webp",
        gallery: ["dacia/DACIA LOGAN 2004-2007-1.webp"]
    },
    {
        id: 3504,
        code: "DAC-SND-1518",
        title: "Dacia Sandero 2015-2018 Multimedya",
        brand: "Dacia",
        model: "Sandero",
        category: "Multimedya",
        yearGroup: "2015-2018",
        price: "",
        img: "dacia/DACIA SANDERO (2015-2018)-1.webp",
        gallery: ["dacia/DACIA SANDERO (2015-2018)-1.webp", "dacia/DACIA SANDERO (2015-2018)-2.webp", "dacia/DACIA SANDERO (2015-2018)-3.webp"]
    },
    {
        id: 3505,
        code: "DAC-SND-1725",
        title: "Dacia Sandero 2017-2025 Multimedya",
        brand: "Dacia",
        model: "Sandero",
        category: "Multimedya",
        yearGroup: "2017-2025",
        price: "",
        img: "dacia/DACIA SANDERO (2017-2025)-1.webp",
        gallery: ["dacia/DACIA SANDERO (2017-2025)-1.webp", "dacia/DACIA SANDERO (2017-2025)-2.webp", "dacia/DACIA SANDERO (2017-2025)-3.webp"]
    },
    {
        id: 3506,
        code: "DAC-SDD-1013",
        title: "Dacia Sandero-Duster 2010-2013 Multimedya",
        brand: "Dacia",
        model: "Sandero",
        category: "Multimedya",
        yearGroup: "2010-2013 (Sandero-Duster)",
        price: "",
        img: "dacia/DACIA SANDERO-DUSTER (2010-2013)-1.webp",
        gallery: ["dacia/DACIA SANDERO-DUSTER (2010-2013)-1.webp", "dacia/DACIA SANDERO-DUSTER (2010-2013)-2.webp"]
    },
    {
        id: 3507,
        code: "DAC-SSW-RN",
        title: "Dacia Sandero Stepway Multimedya",
        brand: "Dacia",
        model: "Sandero Stepway",
        category: "Multimedya",
        yearGroup: "Renault T...",
        price: "",
        img: "dacia/DACIA SANDERO-STEPWAY-RENAULT-1.webp",
        gallery: ["dacia/DACIA SANDERO-STEPWAY-RENAULT-1.webp", "dacia/DACIA SANDERO-STEPWAY-RENAULT-2.webp"]
    },
    {
        id: 3601,
        code: "FIA-500-0715",
        title: "Fiat 500 2007-2015 Multimedya",
        brand: "Fiat",
        model: "500",
        category: "Multimedya",
        yearGroup: "2007-2015",
        price: "",
        img: "fiat/FIAT 500 2007-2015-1.webp",
        gallery: ["fiat/FIAT 500 2007-2015-1.webp", "fiat/FIAT 500 2007-2015-2.webp"]
    },
    {
        id: 3602,
        code: "FIA-500X-1419",
        title: "Fiat 500X 2014-2019 Multimedya",
        brand: "Fiat",
        model: "500X",
        category: "Multimedya",
        yearGroup: "2014-2019",
        price: "",
        img: "fiat/FIAT 500X 2014-19-1.webp",
        gallery: ["fiat/FIAT 500X 2014-19-1.webp", "fiat/FIAT 500X 2014-19-2.webp", "fiat/FIAT 500X 2014-19-3.webp"]
    },
    {
        id: 3603,
        code: "FIA-ALB-01",
        title: "Fiat Albea Multimedya",
        brand: "Fiat",
        model: "Albea",
        category: "Multimedya",
        yearGroup: "2002-2012",
        price: "",
        img: "fiat/Fiat Albea-1.webp",
        gallery: ["fiat/Fiat Albea-1.webp", "fiat/Fiat Albea-2.webp"]
    },
    {
        id: 3604,
        code: "FIA-DBL-0209",
        title: "Fiat Doblo 2002-2009 Multimedya",
        brand: "Fiat",
        model: "Doblo",
        category: "Multimedya",
        yearGroup: "2002-2009",
        price: "",
        img: "fiat/FIAT DOBLO 2002-2009-1.webp",
        gallery: ["fiat/FIAT DOBLO 2002-2009-1.webp", "fiat/FIAT DOBLO 2002-2009-2.webp"]
    },
    {
        id: 3605,
        code: "FIA-DBL-1015",
        title: "Fiat Doblo 2010-2015 Multimedya",
        brand: "Fiat",
        model: "Doblo",
        category: "Multimedya",
        yearGroup: "2010-2015",
        price: "",
        img: "fiat/Fiat Doblo 2010-2015-1.webp",
        gallery: ["fiat/Fiat Doblo 2010-2015-1.webp", "fiat/Fiat Doblo 2010-2015-2.webp", "fiat/Fiat Doblo 2010-2015-3.webp"]
    },
    {
        id: 3606,
        code: "FIA-DBL-1522",
        title: "Fiat Doblo 2015-2022 Multimedya",
        brand: "Fiat",
        model: "Doblo",
        category: "Multimedya",
        yearGroup: "2015-2022",
        price: "",
        img: "fiat/Fiat Doblo 2015-2022-1.webp",
        gallery: ["fiat/Fiat Doblo 2015-2022-1.webp", "fiat/Fiat Doblo 2015-2022-2.webp"]
    },
    {
        id: 3607,
        code: "FIA-DUC-01",
        title: "Fiat Ducato Multimedya",
        brand: "Fiat",
        model: "Ducato",
        category: "Multimedya",
        yearGroup: "2006-2024",
        price: "",
        img: "fiat/Fiat Ducato-1.webp",
        gallery: ["fiat/Fiat Ducato-1.webp", "fiat/Fiat Ducato-2.webp"]
    },
    {
        id: 3608,
        code: "FIA-EGE-TS",
        title: "Fiat Egea Tuşlu Multimedya",
        brand: "Fiat",
        model: "Egea",
        category: "Multimedya",
        yearGroup: "Tuşlu",
        price: "",
        img: "fiat/Fiat Egea tuşlu-1.webp",
        gallery: ["fiat/Fiat Egea tuşlu-1.webp", "fiat/Fiat Egea tuşlu-2.webp"]
    },
    {
        id: 3609,
        code: "FIA-EGE-ST",
        title: "Fiat Egea Multimedya",
        brand: "Fiat",
        model: "Egea",
        category: "Multimedya",
        yearGroup: "Standart",
        price: "",
        img: "fiat/Fiat Egea-1.webp",
        gallery: ["fiat/Fiat Egea-1.webp"]
    },
    {
        id: 3610,
        code: "FIA-FIO-01",
        title: "Fiat Fiorino Multimedya",
        brand: "Fiat",
        model: "Fiorino",
        category: "Multimedya",
        yearGroup: "2008-2024",
        price: "",
        img: "fiat/Fiat Fiorino-1.webp",
        gallery: ["fiat/Fiat Fiorino-1.webp", "fiat/Fiat Fiorino-2.webp"]
    },
    {
        id: 3611,
        code: "FIA-LIN-0715",
        title: "Fiat Linea 2007-2015 Multimedya",
        brand: "Fiat",
        model: "Linea",
        category: "Multimedya",
        yearGroup: "2007-2015",
        price: "",
        img: "fiat/FIAT LİNEA 2007-2015-1.webp",
        gallery: ["fiat/FIAT LİNEA 2007-2015-1.webp", "fiat/FIAT LİNEA 2007-2015-2.webp", "fiat/FIAT LİNEA 2007-2015-3.webp"]
    },
    {
        id: 3612,
        code: "FIA-LIN-GNL",
        title: "Fiat Linea Multimedya",
        brand: "Fiat",
        model: "Linea",
        category: "Multimedya",
        yearGroup: "Genel",
        price: "",
        img: "fiat/Fiat Linea-1.webp",
        gallery: ["fiat/Fiat Linea-1.webp", "fiat/Fiat Linea-2.webp"]
    }
];

let activeCategoryFilter = "";
let activeSubCategoryFilter = "";
let activeVehicle = { brand: "", model: "", year: "" };
let selectedMmModel = "";
let selectedMmUnit = "";
let uploadedImageBase64 = "";
let activeDetailProductId = null;
let activeGalleryIndex = 0;

function safeRun(fn) {
    try {
        fn();
    } catch (e) {
        console.error(e);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    safeRun(renderSideCategories);
    safeRun(ensureBrandsPopulated);
    safeRun(bindSearchInput);
    safeRun(renderCatalog);
    safeRun(handleFileInput);
    safeRun(bindModals);
    safeRun(initAll360Viewers);
});

function renderSideCategories() {
    const listEl = document.getElementById("goSideCategoryList");
    if (!listEl) return;

    listEl.innerHTML = SIDE_CATEGORIES.map((c) => `
        <button type="button" class="go-side-cat-item" data-cat="${c.filterValue}" onclick="quickCategoryFilter('${c.filterValue.replace(/'/g, "\\'")}')">
            <span>${c.icon} ${c.name}</span>
            <span>›</span>
        </button>
    `).join("") + `
        <button type="button" class="go-side-cat-item" style="color:#64748B;margin-top:6px;border-top:1px solid #F1F5F9;border-radius:0;padding-top:10px;" onclick="resetCatalogView()">
            <span>↺ Tüm Ürünleri Göster</span>
            <span></span>
        </button>
    `;
}

function bindSearchInput() {
    const searchInput = document.getElementById("searchInput");
    if (!searchInput) return;
    searchInput.addEventListener("input", () => {
        if (activeDetailProductId) closeProductDetail();
        renderCatalog();
    });
    searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            if (activeDetailProductId) closeProductDetail();
            renderCatalog();
            document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
        }
    });
}

function syncActiveCategoryIndicators(categoryName) {
    document.querySelectorAll(".go-side-cat-item").forEach((el) => {
        el.classList.toggle("active", Boolean(categoryName) && el.getAttribute("data-cat") === categoryName);
    });
}

function renderMultimediaSelectorPanel() {
    const panel = document.getElementById("multimediaSelectorPanel");
    const modelGroup = document.getElementById("mmModelButtons");
    const unitRow = document.getElementById("mmUnitRow");
    const unitGroup = document.getElementById("mmUnitButtons");
    if (!panel || !modelGroup || !unitRow || !unitGroup) return;

    if (activeCategoryFilter !== "Multimedya") {
        panel.style.display = "none";
        closePassat360Viewer();
        return;
    }

    panel.style.display = "block";
    const models = ["Passat B8", "Passat B7", "Golf 7", "Megane 4", "Clio 4", "Civic FC5", "Egea", "Focus MK3"];

    modelGroup.innerHTML = models.map((m) => `
        <button type="button" class="mm-choice-btn ${selectedMmModel === m ? "active" : ""}" onclick="selectMultimediaModel('${m.replace(/'/g, "\\'")}')">
            ${m}
        </button>
    `).join("");

    if (selectedMmModel === "Passat B8") {
        unitRow.style.display = "flex";
        const units = ["Passat Android Teyip", "Passat CarPlay Ekran"];
        unitGroup.innerHTML = units.map((u) => `
            <button type="button" class="mm-choice-btn ${selectedMmUnit === u ? "active" : ""}" onclick="selectMultimediaUnit('${u.replace(/'/g, "\\'")}')">
                ${u}
            </button>
        `).join("");
    } else {
        unitRow.style.display = "none";
        selectedMmUnit = "";
        closePassat360Viewer();
    }
}

function selectMultimediaModel(modelLabel) {
    selectedMmModel = selectedMmModel === modelLabel ? "" : modelLabel;
    selectedMmUnit = "";
    closePassat360Viewer();

    if (selectedMmModel === "Passat B8") {
        activeVehicle = { brand: "Volkswagen", model: "Passat", year: "B8 / B8.5 (2015 – 2023)" };
    } else if (selectedMmModel === "Passat B7") {
        activeVehicle = { brand: "Volkswagen", model: "Passat", year: "B7 (2011 – 2014)" };
    } else if (selectedMmModel === "Golf 7") {
        activeVehicle = { brand: "Volkswagen", model: "Golf", year: "Golf 7 / 7.5 (2013 – 2019)" };
    } else if (selectedMmModel === "Megane 4") {
        activeVehicle = { brand: "Renault", model: "Megane", year: "Megane 4 (2016 – Günümüz)" };
    } else if (selectedMmModel === "Clio 4") {
        activeVehicle = { brand: "Renault", model: "Clio", year: "Clio 4 (2012 – 2019)" };
    } else if (selectedMmModel === "Civic FC5") {
        activeVehicle = { brand: "Honda", model: "Civic", year: "FC5 (2016 – 2021)" };
    } else if (selectedMmModel === "Egea") {
        activeVehicle = { brand: "Fiat", model: "Egea", year: "" };
    } else if (selectedMmModel === "Focus MK3") {
        activeVehicle = { brand: "Ford", model: "Focus", year: "MK3 / 3.5 (2011 – 2018)" };
    } else {
        activeVehicle = { brand: "", model: "", year: "" };
    }

    renderMultimediaSelectorPanel();
    renderCatalog();
}

window.selectMultimediaModel = selectMultimediaModel;

function selectMultimediaUnit(unitLabel) {
    selectedMmUnit = unitLabel;
    renderMultimediaSelectorPanel();

    if (selectedMmModel === "Passat B8" && unitLabel === "Passat Android Teyip") {
        openPassat360Viewer();
    } else {
        closePassat360Viewer();
    }
}

window.selectMultimediaUnit = selectMultimediaUnit;

function openMultimediaPassatB8Flow() {
    if (activeDetailProductId) closeProductDetail();
    activeCategoryFilter = "Multimedya";
    selectedMmModel = "Passat B8";
    selectedMmUnit = "Passat Android Teyip";
    activeVehicle = { brand: "Volkswagen", model: "Passat", year: "B8 / B8.5 (2015 – 2023)" };
    syncActiveCategoryIndicators("Multimedya");
    renderMultimediaSelectorPanel();
    renderCatalog();
    openPassat360Viewer();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

window.openMultimediaPassatB8Flow = openMultimediaPassatB8Flow;

function openPassat360Viewer() {
    const showcase = document.getElementById("passat360Showcase");
    if (!showcase) return;
    showcase.style.display = "block";
    const el = showcase.querySelector(".car360");
    if (el) {
        init360Viewer(el);
        el.focus({ preventScroll: true });
    }
}

window.openPassat360Viewer = openPassat360Viewer;

function closePassat360Viewer() {
    const showcase = document.getElementById("passat360Showcase");
    if (showcase) {
        showcase.style.display = "none";
    }
}

window.closePassat360Viewer = closePassat360Viewer;

function init360Viewer(el) {
    if (!el || el.dataset.car360Ready === "1") return;
    el.dataset.car360Ready = "1";

    const view = el.querySelector(".car360__view");
    if (!view) return;

    const spriteUrl = el.dataset.sprite || "";
    const posterUrl = el.dataset.poster || "";
    const totalFrames = parseInt(el.dataset.frames, 10) || 48;
    const cols = parseInt(el.dataset.cols, 10) || 8;
    const rows = parseInt(el.dataset.rows, 10) || 6;

    let frame = 0;
    let isDragging = false;
    let startX = 0;
    let accumDx = 0;

    if (posterUrl) {
        view.style.backgroundImage = `url("${encodeURI(posterUrl)}")`;
        view.style.backgroundSize = "cover";
        view.style.backgroundPosition = "center";
    }

    function applyFrame(idx) {
        frame = ((idx % totalFrames) + totalFrames) % totalFrames;
        const col = frame % cols;
        const row = Math.floor(frame / cols);
        const posX = cols > 1 ? (col / (cols - 1)) * 100 : 0;
        const posY = rows > 1 ? (row / (rows - 1)) * 100 : 0;
        view.style.backgroundSize = `${cols * 100}% ${rows * 100}%`;
        view.style.backgroundPosition = `${posX}% ${posY}%`;
    }

    const img = new Image();
    img.onload = () => {
        view.style.backgroundImage = `url("${encodeURI(spriteUrl)}")`;
        applyFrame(0);
        el.classList.add("is-ready");
    };
    img.onerror = () => {
        el.classList.add("is-ready");
    };
    if (spriteUrl) {
        img.src = encodeURI(spriteUrl);
    } else {
        el.classList.add("is-ready");
    }

    function stepBy(delta) {
        if (!delta) return;
        el.classList.add("is-touched");
        applyFrame(frame + delta);
    }

    el.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        isDragging = true;
        startX = e.clientX;
        accumDx = 0;
        el.classList.add("is-dragging", "is-touched");
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
    });

    el.addEventListener("pointermove", (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        startX = e.clientX;
        accumDx += dx;
        const threshold = 10;
        const steps = Math.trunc(accumDx / threshold);
        if (steps !== 0) {
            accumDx -= steps * threshold;
            applyFrame(frame - steps);
        }
    });

    function endDrag(e) {
        if (!isDragging) return;
        isDragging = false;
        el.classList.remove("is-dragging");
        try { el.releasePointerCapture(e.pointerId); } catch (_) {}
    }

    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);

    el.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
            e.preventDefault();
            stepBy(-1);
        } else if (e.key === "ArrowRight") {
            e.preventDefault();
            stepBy(1);
        }
    });
}

function initAll360Viewers() {
    document.querySelectorAll(".car360").forEach((el) => init360Viewer(el));
}

function getAvailableModelsForBrand(brand) {
    if (!brand) return [];
    const allProducts = getProductsData();
    const matching = allProducts.filter((item) => {
        if (!item.brand || item.brand === "Tüm Araçlar") return false;
        if (item.brand.toLowerCase() !== brand.toLowerCase()) return false;
        if (activeCategoryFilter && !categoryMatchesCheckbox(item.category, [activeCategoryFilter])) return false;
        return Boolean(item.model && item.model.toLowerCase() !== "tümü");
    });

    const uniqueModels = [...new Set(matching.map((p) => String(p.model).trim()).filter(Boolean))];
    const masterOrder = carData[brand] || [];
    uniqueModels.sort((a, b) => {
        const ia = masterOrder.indexOf(a);
        const ib = masterOrder.indexOf(b);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return -1;
        if (ib !== -1) return 1;
        return a.localeCompare(b, "tr");
    });
    return uniqueModels;
}

function getAvailableYearsForSelection(brand, model) {
    const allProducts = getProductsData();
    const matching = allProducts.filter((item) => {
        if (!item.yearGroup || item.yearGroup === "Tümü") return false;
        if (!item.brand || item.brand === "Tüm Araçlar") return false;
        if (item.brand.toLowerCase() !== brand.toLowerCase()) return false;
        if (activeCategoryFilter && !categoryMatchesCheckbox(item.category, [activeCategoryFilter])) return false;
        if (model) {
            if (!item.model || item.model.toLowerCase() === "tümü") return false;
            if (item.model.toLowerCase() !== model.toLowerCase()) return false;
        }
        return true;
    });

    const uniqueYears = [...new Set(matching.map((p) => String(p.yearGroup).trim()).filter(Boolean))];
    const orderedMaster = MODEL_YEAR_RANGES?.[brand]?.[model] || YEAR_RANGES;
    uniqueYears.sort((a, b) => {
        const ia = orderedMaster.indexOf(a);
        const ib = orderedMaster.indexOf(b);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return -1;
        if (ib !== -1) return 1;
        return a.localeCompare(b, "tr");
    });
    return uniqueYears;
}

function onGoBrandChange() {
    const brand = document.getElementById("goCarBrand")?.value || "";
    const modelSel = document.getElementById("goCarModel");
    const yearSel = document.getElementById("goCarYear");
    if (!modelSel) return;
    modelSel.innerHTML = '<option value="">2. Model Seçiniz</option>';
    if (yearSel) {
        yearSel.innerHTML = '<option value="">3. Yıl / Kasa Seçiniz</option>';
        yearSel.disabled = true;
    }
    if (brand) {
        const availableModels = getAvailableModelsForBrand(brand);
        if (availableModels.length > 0) {
            modelSel.disabled = false;
            availableModels.forEach((m) => {
                modelSel.innerHTML += `<option value="${m}">${m}</option>`;
            });
        } else {
            modelSel.innerHTML = '<option value="">Yüklü Model Yok</option>';
            modelSel.disabled = true;
        }
    } else {
        modelSel.disabled = true;
    }
    activeVehicle = { brand, model: "", year: "" };
    renderCatalog();
}

window.onGoBrandChange = onGoBrandChange;

function onGoModelChange() {
    const brand = document.getElementById("goCarBrand")?.value || "";
    const model = document.getElementById("goCarModel")?.value || "";
    const yearSel = document.getElementById("goCarYear");
    if (!yearSel) return;
    yearSel.innerHTML = '<option value="">3. Yıl / Kasa Seçiniz</option>';
    if (model) {
        const availableYears = getAvailableYearsForSelection(brand, model);
        if (availableYears.length > 0) {
            yearSel.disabled = false;
            availableYears.forEach((r) => {
                yearSel.innerHTML += `<option value="${r}">${r}</option>`;
            });
        } else {
            yearSel.innerHTML = '<option value="">Yüklü Yıl Yok</option>';
            yearSel.disabled = true;
        }
    } else {
        yearSel.disabled = true;
    }
    activeVehicle = { brand, model, year: "" };
    renderCatalog();
}

window.onGoModelChange = onGoModelChange;

function applyGoCarFilter() {
    const brand = document.getElementById("goCarBrand")?.value || "";
    const model = document.getElementById("goCarModel")?.value || "";
    const year = document.getElementById("goCarYear")?.value || "";
    if (!brand) return;
    activeVehicle = { brand, model, year };
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

window.applyGoCarFilter = applyGoCarFilter;

function quickCategoryFilter(categoryName) {
    if (activeDetailProductId) closeProductDetail();
    activeCategoryFilter = categoryName;
    activeSubCategoryFilter = "";
    selectedMmModel = "";
    selectedMmUnit = "";
    closePassat360Viewer();
    syncActiveCategoryIndicators(categoryName);

    const curBrand = document.getElementById("goCarBrand")?.value || "";
    if (curBrand) {
        onGoBrandChange();
    }

    renderMultimediaSelectorPanel();
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

window.quickCategoryFilter = quickCategoryFilter;

function resetCatalogView() {
    if (activeDetailProductId) closeProductDetail();
    activeVehicle = { brand: "", model: "", year: "" };
    activeCategoryFilter = "";
    activeSubCategoryFilter = "";
    selectedMmModel = "";
    selectedMmUnit = "";
    closePassat360Viewer();
    syncActiveCategoryIndicators("");
    ensureBrandsPopulated();

    const brandSel = document.getElementById("goCarBrand");
    const modelSel = document.getElementById("goCarModel");
    const yearSel = document.getElementById("goCarYear");
    const sInput = document.getElementById("searchInput");

    if (brandSel) brandSel.value = "";
    if (modelSel) {
        modelSel.innerHTML = '<option value="">2. Model Seçiniz</option>';
        modelSel.disabled = true;
    }
    if (yearSel) {
        yearSel.innerHTML = '<option value="">3. Yıl / Kasa Seçiniz</option>';
        yearSel.disabled = true;
    }
    if (sInput) sInput.value = "";

    renderMultimediaSelectorPanel();
    renderCatalog();
}

window.resetCatalogView = resetCatalogView;

function ensureBrandsPopulated() {
    const allBrandNames = Object.keys(carData).sort((a, b) => a.localeCompare(b, "tr"));
    const opts = '<option value="">1. Marka Seçiniz</option>' + allBrandNames.map((b) => `<option value="${b}">${b}</option>`).join("");
    const brandSel = document.getElementById("goCarBrand");
    if (brandSel) {
        const prev = brandSel.value;
        brandSel.innerHTML = opts;
        if (prev && allBrandNames.includes(prev)) brandSel.value = prev;
    }

    const prodBrandSelect = document.getElementById("prodBrand");
    if (prodBrandSelect) {
        prodBrandSelect.innerHTML = '<option value="Tüm Araçlar">Tüm Araçlar</option>' + allBrandNames.map((b) => `<option value="${b}">${b}</option>`).join("");
        onProdBrandChange();
    }
}

function onProdBrandChange() {
    const brand = document.getElementById("prodBrand")?.value || "";
    const prodModelSelect = document.getElementById("prodModel");
    if (!prodModelSelect) return;
    prodModelSelect.innerHTML = '<option value="Tümü">Tüm Modeller</option>' + (carData[brand] || []).map((m) => `<option value="${m}">${m}</option>`).join("");
}

window.onProdBrandChange = onProdBrandChange;

function getProductsData() {
    const storageKey = "guven_oto_products_v36";
    let list = [];
    try {
        const stored = JSON.parse(localStorage.getItem(storageKey));
        if (Array.isArray(stored) && stored.length > 0) {
            list = stored;
        } else {
            const extra = Array.isArray(window.EXTRA_PRODUCTS) ? window.EXTRA_PRODUCTS : [];
            list = [...defaultProducts, ...extra];
        }
    } catch (e) {
        const extra = Array.isArray(window.EXTRA_PRODUCTS) ? window.EXTRA_PRODUCTS : [];
        list = [...defaultProducts, ...extra];
    }
    return list.filter((item) => !removedCategories.includes(item.category));
}

function saveProductsData(list) {
    localStorage.setItem("guven_oto_products_v36", JSON.stringify(list.filter((item) => !removedCategories.includes(item.category))));
}

function normalizeYearGroup(yearVal) {
    if (!yearVal || yearVal === "Tümü" || YEAR_RANGES.includes(yearVal)) return yearVal || "";

    for (const brandKey of Object.keys(MODEL_YEAR_RANGES)) {
        const modelsObj = MODEL_YEAR_RANGES[brandKey];
        for (const modelKey of Object.keys(modelsObj)) {
            if (modelsObj[modelKey].includes(yearVal)) {
                return yearVal;
            }
        }
    }

    const m = String(yearVal).match(/(19\d{2}|20\d{2})/);
    const y = m ? parseInt(m[1], 10) : parseInt(yearVal, 10);
    if (!y) return yearVal;
    if (y >= 2024) return "2024 -";
    if (y >= 2022) return "2022 -";
    if (y >= 2016) return "2016-2023";
    if (y >= 2010) return "2010-2022";
    if (y >= 2007) return "2007-2015";
    return "2001-2006";
}

function yearMatchesSelected(selectedYear, itemYear) {
    if (!selectedYear || !itemYear || itemYear === "Tümü") return true;
    const selNorm = String(selectedYear).trim().toLowerCase();
    const itemNorm = String(itemYear).trim().toLowerCase();
    if (selNorm === itemNorm) return true;

    const hasCustomRange = Object.values(MODEL_YEAR_RANGES).some((mObj) =>
        Object.values(mObj).some((arr) => arr.some((v) => v.toLowerCase() === selNorm || v.toLowerCase() === itemNorm))
    );
    if (hasCustomRange) {
        return selNorm === itemNorm;
    }

    return normalizeYearGroup(selectedYear) === normalizeYearGroup(itemYear);
}

function categoryMatchesCheckbox(itemCategory, checkedCategories) {
    if (!checkedCategories || checkedCategories.length === 0) return true;
    const cat = String(itemCategory || "").trim().toLowerCase();
    return checkedCategories.some((chk) => cat === String(chk || "").trim().toLowerCase());
}

function renderCatalog() {
    const grid = document.getElementById("catalogGrid");
    if (!grid) return;
    const allProducts = getProductsData();
    const searchQuery = document.getElementById("searchInput")?.value.trim().toLowerCase() || "";

    const filtered = allProducts.filter((item) => {
        const isUniversal = item.brand === "Tüm Araçlar";
        if (activeVehicle.brand) {
            if (isUniversal) return false;
            if (item.brand.toLowerCase() !== activeVehicle.brand.toLowerCase()) return false;
        }
        if (activeVehicle.model) {
            if (isUniversal || !item.model || item.model.toLowerCase() === "tümü") return false;
            if (item.model.toLowerCase() !== activeVehicle.model.toLowerCase()) return false;
        }
        if (activeVehicle.year) {
            if (isUniversal || !yearMatchesSelected(activeVehicle.year, item.yearGroup)) return false;
        }
        if (activeCategoryFilter) {
            if (isUniversal) return false;
            if (!categoryMatchesCheckbox(item.category, [activeCategoryFilter])) return false;
        }
        if (activeCategoryFilter === "Araç Aksesuarları" && activeSubCategoryFilter) {
            const hay = `${item.subCategory || ""} ${item.title || ""}`.toLowerCase();
            if (!hay.includes(activeSubCategoryFilter.toLowerCase())) return false;
        }
        if (searchQuery && !`${item.code || ""} ${item.title} ${item.brand} ${item.model} ${item.category} ${item.subCategory || ""}`.toLowerCase().includes(searchQuery)) return false;
        return true;
    });

    const badge = document.getElementById("productCountBadge");
    if (badge) badge.innerText = `(${filtered.length})`;

    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl) {
        if (selectedMmModel && selectedMmUnit) {
            titleEl.innerText = `${selectedMmModel} — ${selectedMmUnit}`;
        } else if (activeVehicle.brand) {
            titleEl.innerText = `${activeVehicle.brand}${activeVehicle.model ? " " + activeVehicle.model : ""}${activeVehicle.year ? " (" + activeVehicle.year + ")" : ""} — Uyumlu Ürünler`;
        } else if (activeCategoryFilter) {
            titleEl.innerText = activeCategoryFilter;
        } else {
            titleEl.innerText = "Tüm Parça, Aksesuar & Yıkama Hizmetleri";
        }
    }

    grid.innerHTML = filtered.length === 0
        ? `<div style="grid-column:1/-1;background:#FFFFFF;padding:28px;border-radius:12px;border:1px solid #E2E8F0;text-align:center;"><p style="color:#475569;margin-bottom:12px;">Seçili kriterlere uygun ürün bulunamadı.</p><button type="button" class="clear-all-btn" onclick="resetCatalogView()">Tüm Ürünleri Göster</button></div>`
        : filtered.map((item) => {
            const secondImg = Array.isArray(item.gallery) && item.gallery.length > 1 ? item.gallery[1] : "";
            return `
                <div class="catalog-card" onclick="openProductDetail('${item.id}')">
                    ${item.img ? `
                        <div class="catalog-card-img-wrap"
                            ${secondImg ? `onmouseenter="swapCardImage(this, '${secondImg.replace(/'/g, "\\'")}')" onmouseleave="restoreCardImage(this)"` : ""}>
                            <img src="${assetUrl(item.img)}" data-raw-src="${item.img}" alt="${item.title}" onerror="handleImgFallback(this, '${item.img}')">
                        </div>
                    ` : ""}
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                        <span style="font-size:10px;font-weight:800;color:#1D4ED8;background:#EFF6FF;padding:2px 8px;border-radius:6px;">${item.code || item.brand}</span>
                        <span style="font-size:10px;font-weight:700;color:#475569;background:#F1F5F9;padding:2px 8px;border-radius:6px;">${item.subCategory || item.category}</span>
                    </div>
                    <p class="catalog-card-title">${item.title}</p>
                    <span class="catalog-card-meta">${item.brand}${item.model && item.model !== "Tümü" ? " • " + item.model : ""}${item.yearGroup && item.yearGroup !== "Tümü" ? " • " + item.yearGroup : ""}</span>
                    ${item.price ? `<span style="font-size:13px;font-weight:700;color:#1D4ED8;">${item.price}</span>` : `<span style="font-size:12px;font-weight:600;color:#64748B;margin-top:auto;">Fiyat İçin Sorunuz</span>`}
                </div>
            `;
        }).join("");
}

function selectGalleryImage(index) {
    activeGalleryIndex = index;
    if (activeDetailProductId) {
        openProductDetail(activeDetailProductId);
    }
}

window.selectGalleryImage = selectGalleryImage;

function openProductDetail(productId) {
    const allProducts = getProductsData();
    const product = allProducts.find((p) => String(p.id) === String(productId));
    if (!product) return;

    activeDetailProductId = product.id;

    const detailEl = document.getElementById("urunDetayAlani");
    const catalogGrid = document.getElementById("catalogGrid");
    if (catalogGrid) catalogGrid.style.display = "none";
    if (!detailEl) return;

    const gallery = Array.isArray(product.gallery) && product.gallery.length
        ? product.gallery
        : (product.img ? [product.img] : []);

    if (activeGalleryIndex >= gallery.length) {
        activeGalleryIndex = 0;
    }

    const activeSrc = gallery[activeGalleryIndex] || "";
    const featuresHtml = Array.isArray(product.features) && product.features.length
        ? `<ul style="margin:0 0 14px 18px;font-size:13px;color:#334155;">${product.features.map((f) => `<li style="margin-bottom:4px;">${f}</li>`).join("")}</ul>`
        : "";

    const thumbsHtml = gallery.length > 1
        ? `
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
                ${gallery.map((gImg, idx) => `
                    <button type="button"
                        onclick="selectGalleryImage(${idx})"
                        style="width:64px;height:48px;padding:2px;border-radius:8px;border:2px solid ${idx === activeGalleryIndex ? "#1D4ED8" : "#CBD5E1"};background:#F8FAFC;cursor:pointer;overflow:hidden;">
                        <img src="${assetUrl(gImg)}" alt="${product.title} ${idx + 1}" onerror="handleImgFallback(this, '${gImg}')" style="width:100%;height:100%;object-fit:cover;border-radius:5px;">
                    </button>
                `).join("")}
            </div>
        `
        : "";

    detailEl.style.display = "block";
    detailEl.innerHTML = `
        <div class="product-detail-card">
            <div class="product-detail-top">
                <button type="button" class="clear-all-btn" onclick="closeProductDetail()">← Kataloga Dön</button>
                <span style="font-size:12px;color:#64748B;">${product.category} › ${product.brand} › ${product.model || "Tümü"}</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;align-items:start;">
                <div>
                    ${activeSrc
                        ? `<img src="${assetUrl(activeSrc)}" alt="${product.title}" onerror="handleImgFallback(this, '${activeSrc}')" style="width:100%;max-height:320px;object-fit:contain;border-radius:10px;border:1px solid #E2E8F0;padding:8px;background:#F8FAFC;">`
                        : ""
                    }
                    ${thumbsHtml}
                </div>
                <div>
                    <h2 style="margin:0 0 10px;font-size:20px;">${product.title}</h2>
                    <p style="margin:0 0 12px;font-size:13px;color:#475569;line-height:1.55;">${product.desc || `${product.brand} ${product.model || ""} (${product.yearGroup || "Tümü"}) için uyumlu ${product.category} ürünü.`}</p>
                    ${featuresHtml}
                    <div style="font-size:16px;font-weight:700;color:#1D4ED8;margin-bottom:12px;">${product.price || "Fiyat İçin İletişime Geçiniz"}</div>
                    ${product.has360 ? `<button type="button" class="go-primary-btn" onclick="openMultimediaPassatB8Flow()">360° Görünümü Aç</button>` : ""}
                </div>
            </div>
        </div>
    `;
    detailEl.scrollIntoView({ behavior: "smooth" });
}

window.openProductDetail = openProductDetail;

function closeProductDetail() {
    activeDetailProductId = null;
    activeGalleryIndex = 0;
    const detailEl = document.getElementById("urunDetayAlani");
    const catalogGrid = document.getElementById("catalogGrid");
    if (detailEl) {
        detailEl.style.display = "none";
        detailEl.innerHTML = "";
    }
    if (catalogGrid) catalogGrid.style.display = "";
}

window.closeProductDetail = closeProductDetail;

function handleFileInput() {
    const fileInput = document.getElementById("prodFile");
    if (!fileInput) return;
    fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) {
            uploadedImageBase64 = "";
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            uploadedImageBase64 = reader.result;
        };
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

    if (openBtn && authModal) openBtn.onclick = () => (authModal.style.display = "flex");
    if (closeAuth && authModal) closeAuth.onclick = () => (authModal.style.display = "none");
    if (closeUpload && uploadModal) closeUpload.onclick = () => (uploadModal.style.display = "none");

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
            const desc = document.getElementById("prodDesc")?.value.trim() || "";
            const featuresRaw = document.getElementById("prodFeatures")?.value || "";
            const features = featuresRaw.split("\n").map((s) => s.trim()).filter(Boolean);

            if (!title) {
                alert("Lütfen ürün veya hizmet adını giriniz.");
                return;
            }

            const gallery = [];
            if (uploadedImageBase64) gallery.push(uploadedImageBase64);
            if (urlInput) {
                urlInput.split(",").map((s) => s.trim()).filter(Boolean).forEach((u) => gallery.push(u));
            }

            const list = getProductsData();
            list.unshift({
                id: Date.now(),
                code: `GVN-${String(Date.now()).slice(-4)}`,
                title,
                brand,
                model,
                category,
                yearGroup,
                price,
                desc,
                features,
                img: gallery[0] || "",
                gallery
            });
            saveProductsData(list);
            ensureBrandsPopulated();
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
        <div class="manage-item-row">
            <span><strong>[${item.brand} • ${item.category}]</strong> ${item.title}</span>
            <button type="button" class="manage-del-btn" onclick="deleteProductByIndex(${idx})">Sil</button>
        </div>
    `).join("");
}

function deleteProductByIndex(index) {
    const list = getProductsData();
    list.splice(index, 1);
    saveProductsData(list);
    ensureBrandsPopulated();
    renderCatalog();
    renderManageList();
}

window.deleteProductByIndex = deleteProductByIndex;

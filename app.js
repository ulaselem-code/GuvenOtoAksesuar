const staffPasswords = { "Dükkan Sahibi": "1234", "Personel": "1234" };
const IMAGE_BASE_PATH = "";

const assetUrl = (f) => {
    if (!f) return "";
    if (/^(https?:\/\/|data:|blob:)/i.test(f)) return f;
    return encodeURI(`${IMAGE_BASE_PATH}${f}`);
};

const carData = {
    "Abarth": ["500", "595", "695"],
    "Alfa Romeo": ["147", "156", "159", "Giulietta", "Giulia", "MiTo", "Stelvio", "Tonale"],
    "Audi": ["A1", "A3", "A4", "A5", "A6", "A7", "A8", "Q2", "Q3", "Q5", "Q7", "Q8", "TT", "e-tron"],
    "BMW": ["1 Serisi", "2 Serisi", "3 Serisi", "4 Serisi", "5 Serisi", "6 Serisi", "7 Serisi", "X1", "X2", "X3", "X4", "X5", "X6", "X7", "Z4"],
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
    "Ford": ["B-Max", "C-Max", "Courier", "EcoSport", "Edge", "Fiesta", "Focus", "Fusion", "Galaxy", "Kuga", "Mondeo", "Mustang", "Puma", "Ranger", "S-Max", "Tourneo Connect", "Tourneo Courier", "Tourneo Custom", "Transit"],
    "Honda": ["Accord", "City", "Civic", "CR-V", "HR-V", "Jazz", "ZR-V"],
    "Hyundai": ["Accent", "Accent Blue", "Accent Era", "Bayon", "Elantra", "Getz", "Grand Starex", "H-100", "i10", "i20", "i30", "i40", "ix35", "Kona", "Santa Fe", "Sonata", "Staria", "Tucson"],
    "Isuzu": ["D-Max", "N-Serisi"],
    "Iveco": ["Daily"],
    "Jaguar": ["E-Pace", "F-Pace", "F-Type", "XE", "XF", "XJ"],
    "Jeep": ["Avenger", "Cherokee", "Commander", "Compass", "Grand Cherokee", "Renegade", "Wrangler"],
    "KGM (SsangYong)": ["Actyon", "Actyon Sports", "Korando", "Kyron", "Musso Grand", "Rexton", "Tivoli", "Torres"],
    "Kia": ["Bongo", "Carens", "Carnival", "Ceed", "Cerato", "Niro", "Picanto", "Rio", "Sorento", "Sportage", "Stonic", "XCeed"],
    "Land Rover": ["Defender", "Discovery", "Discovery 3", "Discovery 4", "Discovery Sport", "Freelander", "Freelander 2", "Range Rover", "Range Rover Evoque", "Range Rover Sport", "Range Rover Velar"],
    "Lexus": ["CT", "ES", "GS", "IS", "NX", "RX", "UX"],
    "Maserati": ["Ghibli", "Grecale", "Levante", "Quattroporte"],
    "Mazda": ["2", "3", "6", "CX-3", "CX-30", "CX-5", "MX-5"],
    "Mercedes-Benz": ["A Serisi", "B Serisi", "C Serisi", "CLA", "CLC", "CLK", "CLS", "E Serisi", "G Serisi", "GL", "GLA", "GLB", "GLC", "GLE", "GLK", "GLS", "ML", "S Serisi", "SLK", "Sprinter", "V Serisi", "Vaneo", "Viano", "Vito", "X-Class"],
    "MG": ["EHS", "HS", "MG4", "ZS"],
    "Mini": ["Clubman", "Cooper", "Cooper S", "Countryman", "One"],
    "Mitsubishi": ["ASX", "Attrage", "Colt", "Eclipse Cross", "L200", "Lancer", "Outlander", "Pajero"],
    "Nissan": ["Juke", "Micra", "Navara", "Note", "Qashqai", "Skystar", "X-Trail"],
    "Opel": ["Astra", "Combo", "Corsa", "Crossland", "Grandland", "Insignia", "Meriva", "Mokka", "Movano", "Vectra", "Vivaro", "Zafira"],
    "Peugeot": ["107", "108", "2008", "206", "207", "208", "3008", "301", "307", "308", "407", "408", "5008", "508", "Bipper", "Boxer", "Expert", "Partner", "Rifter"],
    "Porsche": ["718 Boxster", "911", "Cayenne", "Macan", "Panamera", "Taycan"],
    "Renault": ["Austral", "Captur", "Clio", "Express", "Fluence", "Kadjar", "Kangoo", "Koleos", "Laguna", "Latitude", "Master", "Megane", "Scenic", "Symbol", "Taliant", "Talisman", "Trafic"],
    "Seat": ["Alhambra", "Altea", "Arona", "Ateca", "Cordoba", "Ibiza", "Leon", "Tarraco", "Toledo"],
    "Skoda": ["Fabia", "Kamiq", "Karoq", "Kodiaq", "Octavia", "Rapid", "Scala", "Superb", "Yeti"],
    "Smart": ["ForFour", "ForTwo"],
    "Subaru": ["Forester", "Impreza", "Legacy", "Outback", "XV"],
    "Suzuki": ["Grand Vitara", "Ignis", "Jimny", "S-Cross", "Swift", "Vitara"],
    "Tesla": ["Model 3", "Model S", "Model X", "Model Y"],
    "Togg": ["T10F", "T10X"],
    "Toyota": ["Auris", "Avensis", "C-HR", "Camry", "Corolla", "Corolla Cross", "Hilux", "Land Cruiser", "Proace City", "RAV4", "Yaris", "Yaris Cross"],
    "Volkswagen": ["Amarok", "Arteon", "Beetle", "Bora", "Caddy", "Caravelle", "CC", "Crafter", "Golf", "Jetta", "Passat", "Polo", "Scirocco", "T-Cross", "T-Roc", "Taigo", "Tiguan", "Touareg", "Touran", "Transporter"],
    "Volvo": ["S40", "S60", "S80", "S90", "V40", "V60", "V90", "XC40", "XC60", "XC70", "XC90"]
};

const MODEL_YEAR_RANGES = {
    "Volkswagen": {
        "Amarok": ["2022 -", "2010-2022"],
        "Passat": ["B8 / B8.5 (2015-2023)", "B7 (2011-2014)", "B6 (2005-2010)"],
        "Golf": ["Golf 8 (2020 -)", "Golf 7 / 7.5 (2013-2019)", "Golf 6 (2009-2012)", "Golf 5 (2004-2008)"]
    },
    "BMW": {
        "3 Serisi": ["G20 (2019 -)", "F30 / F31 (2012-2018)", "E90 / E91 / E92 (2005-2012)", "E46 (1999-2005)"],
        "5 Serisi": ["G30 (2017-2023)", "F10 NBT (2013-2017)", "F10 CIC (2010-2012)", "E60 (2004-2010)", "E39 (1996-2003)"],
        "X5": ["G05 (2019 -)", "F15 (2014-2018)", "E70 (2007-2013)", "E53 (2000-2006)"]
    },
    "Mercedes-Benz": {
        "C Serisi": ["W206 (2021 -)", "W205 (2015-2021)", "W204 Makyajlı (2011-2014)", "W204 (2007-2010)", "W203 (2001-2007)"],
        "E Serisi": ["W213 (2016-2023)", "W212 Makyajlı (2013-2016)", "W212 (2009-2012)", "W211 (2002-2009)"]
    },
    "Fiat": {
        "Egea": ["Makyajlı (2021 -)", "2016-2020"],
        "Doblo": ["Yeni Kasa (2023 -)", "D4 (2015-2022)", "D3 (2010-2015)", "D1/D2 (2001-2009)"]
    },
    "Honda": {
        "Civic": ["FE1 (2022 -)", "FC5 (2016-2021)", "FB7 (2012-2016)", "FD6 Uzay Kasa (2006-2011)", "ES7 (2001-2006)", "EK (1996-2001)"]
    }
};

const YEAR_RANGES = ["2024 -", "2022 -", "2016-2023", "2010-2022", "2007-2015", "2001-2006"];
const removedCategories = ["3D Paspas", "Bagaj Havuzu", "Krom Aksesuar", "Kaput Rüzgarlığı", "Krom Paspas"];

const SIDE_CATEGORIES = [
    { name: "Multimedya", filterValue: "Multimedya", icon: "📺" },
    { name: "9 İnç Android", filterValue: "9 İnç Android", icon: "📱" },
    { name: "10 İnç Android", filterValue: "10 İnç Android", icon: "🖥️" },
    { name: "Tesla Ekran", filterValue: "Tesla Ekran Android", icon: "⚡" },
    { name: "Yan Basamak", filterValue: "Yan Basamak", icon: "🪜" },
    { name: "Dodik", filterValue: "Dodik", icon: "🛡️" },
    { name: "Ön Korumalar", filterValue: "Ön Korumalar", icon: "🚘" },
    { name: "Arka Korumalar", filterValue: "Arka Korumalar", icon: "🔩" },
    { name: "Body Kit", filterValue: "Body Kit", icon: "🏎️" },
    { name: "Araç Aksesuarları", filterValue: "Araç Aksesuarları", icon: "✨" },
    { name: "Oto Yıkama", filterValue: "Oto Yıkama", icon: "🫧" },
    { name: "Cam Kireç Temizliği", filterValue: "Cam Kireç Temizliği", icon: "💧" }
];

const HERO_SLIDES = [
    {
        badge: "GÜVEN OTO • ÖZEL SERİ",
        title: "ARAÇ MULTİMEDYA & AKSESUAR SİSTEMLERİ",
        sub: "CarPlay • Android Auto • 4GB/8GB RAM • Geri Görüş Kamerası • Araca Özel Kalıp",
        cta: "Multimedya Ürünlerini Gör",
        filterCategory: "Multimedya",
        img: "9 inch.webp"
    },
    {
        badge: "TESLA & GENİŞ EKRAN",
        title: "TESLA EKRAN ANDROID MULTİMEDYA",
        sub: "Yüksek Çözünürlük • Akıcı Arayüz • Direksiyon Kumanda & Kamera Desteği",
        cta: "Tesla Ekranları İncele",
        filterCategory: "Tesla Ekran Android",
        img: "tesla.webp"
    },
    {
        badge: "4X4 & PICK-UP DÜNYASI",
        title: "YAN BASAMAK, DODİK & BODY KİT SETLERİ",
        sub: "Amarok & Binek Modeller İçin Dayanıklı Kalıp ve Profesyonel Uyum",
        cta: "Body Kit & Basamakları Gör",
        filterCategory: "Yan Basamak",
        img: "yan basamak.webp"
    }
];

const defaultProducts = [
    // YAN BASAMAKLAR (2022 -)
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
    { id: 2012, code: "AMK-2012", title: "VW Amarok Dakar Yan Basamak Siyah V2 Ledli 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", year

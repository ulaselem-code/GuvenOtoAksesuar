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

const HEADER_NAV_ITEMS = [
    { label: "Ana sayfa", action: "reset" },
    { label: "Multimedya", filterValue: "Multimedya" },
    { label: "Yan Basamak", filterValue: "Yan Basamak" },
    { label: "Body Kit", filterValue: "Body Kit" },
    { label: "Aksesuarlar", filterValue: "Araç Aksesuarları" },
    { label: "Oto Yıkama", filterValue: "Oto Yıkama" },
    { label: "Cam Kireç Temizliği", filterValue: "Cam Kireç Temizliği" }
];

const SIDE_CATEGORIES = [
    { name: "Multimedya", filterValue: "Multimedya", icon: "📺" },
    { name: "Yan Basamak", filterValue: "Yan Basamak", icon: "🪜" },
    { name: "Body Kit", filterValue: "Body Kit", icon: "🏎️" },
    { name: "Aksesuarlar", filterValue: "Araç Aksesuarları", icon: "✨" },
    { name: "Oto Yıkama", filterValue: "Oto Yıkama", icon: "🫧" },
    { name: "Cam Kireç Temizliği", filterValue: "Cam Kireç Temizliği", icon: "💧" },
    { name: "9 İnç Android", filterValue: "9 İnç Android", icon: "📱" },
    { name: "10 İnç Android", filterValue: "10 İnç Android", icon: "🖥️" },
    { name: "Tesla Ekran", filterValue: "Tesla Ekran Android", icon: "⚡" },
    { name: "Dodik", filterValue: "Dodik", icon: "🛡️" },
    { name: "Ön Korumalar", filterValue: "Ön Korumalar", icon: "🚘" },
    { name: "Arka Korumalar", filterValue: "Arka Korumalar", icon: "🔩" }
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
    { id: 2012, code: "AMK-2012", title: "VW Amarok Dakar Yan Basamak Siyah V2 Ledli 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-dakar-yan-basamak-siyah-v2-ledli-2022-ve-sonrasi-127288-16-B.webp" },
    { id: 2013, code: "AMK-2013", title: "VW Amarok Proside Yan Basamak Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-proside-yan-basamak-krom-2022-ve-sonrasi-119927-15-B.webp" },
    { id: 2014, code: "AMK-2014", title: "VW Amarok Proside Yan Basamak Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-proside-yan-basamak-siyah-2022-ve-sonrasi-119922-15-B.webp" },
    { id: 2015, code: "AMK-2015", title: "VW Amarok Prosie Yan Basamak Alüminyum 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-prosie-yan-basamak-aluminyum-2022-ve-sonrasi-119924-15-B.webp" },

    // DODİK, ÖN/ARKA KORUMA & TAVAN ÇITALARI (2022 -)
    { id: 2016, code: "AMK-2016", title: "VW Amarok Kapı Dodik Seti 4 Parça 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2022 -", price: "", img: "vw-amarok-kapi-dodik-seti-4-parca-2022-ve-sonrasi-123828-16-B.webp" },
    { id: 2017, code: "AMK-2017", title: "VW Amarok Yarasa Kapı Üstü Dodik Seti 6 Parça 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2022 -", price: "", img: "vw-amarok-yarasa-kapi-ustu-dodik-seti-6-parca-2022-ve-sonrasi-123834-16-B.webp" },
    { id: 2018, code: "AMK-2018", title: "VW Amarok Texas Ön Alt Koruma Çap:76 Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Ön Korumalar", yearGroup: "2022 -", price: "", img: "vw-amarok-texas-on-alt-koruma-cap76-krom-2022-ve-sonrasi-138768-15-B.webp" },
    { id: 2019, code: "AMK-2019", title: "VW Amarok Texas Ön Alt Koruma Çap:76 Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Ön Korumalar", yearGroup: "2022 -", price: "", img: "vw-amarok-texas-on-alt-koruma-cap76-siyah-2022-ve-sonrasi-123800-15-B.webp" },
    { id: 2020, code: "AMK-2020", title: "VW Amarok Dakar V2 Çelik Arka Tampon Ledli Kör Nokta Sistemi 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Arka Korumalar", yearGroup: "2022 -", price: "", img: "VW Amarok Dakar V2 Çelik Arka Tampon Ledli Kör Nokta Sistemi Özel Tasarım 2022 ve Sonrası.webp" },
    { id: 2021, code: "AMK-2021", title: "VW Amarok Amazon Arka Basamak Çap:76 Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Arka Korumalar", yearGroup: "2022 -", price: "", img: "vw-amarok-amazon-arka-basamak-cap76-krom-2022-ve-sonrasi-120369-15-B.webp" },
    { id: 2022, code: "AMK-2022", title: "VW Amarok Amazon Arka Basamak Çap:76 Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Arka Korumalar", yearGroup: "2022 -", price: "", img: "vw-amarok-amazon-arka-basamak-cap76-siyah-2022-ve-sonrasi-120370-15-B.webp" },
    { id: 2023, code: "AMK-2023", title: "VW Amarok Solid Tavan Çıtası Alüminyum 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Tavan Çıtaları", yearGroup: "2022 -", price: "", img: "vw-amarok-solid-tavan-citasi-aluminyum-2022-ve-sonrasi-130679-17-B.webp" },
    { id: 2024, code: "AMK-2024", title: "VW Amarok Solid Tavan Çıtası Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Tavan Çıtaları", yearGroup: "2022 -", price: "", img: "vw-amarok-solid-tavan-citasi-siyah-2022-ve-sonrasi-130683-17-B.webp" },
    { id: 2025, code: "AMK-2025", title: "VW Amarok Solid Tavan Çıtası Yapıştırma Gri 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Tavan Çıtaları", yearGroup: "2022 -", price: "", img: "vw-amarok-solid-tavan-citasi-yapistirma-gri-2022-ve-sonrasi-138015-17-B.webp" },
    { id: 2026, code: "AMK-2026", title: "VW Amarok Solid Tavan Çıtası Yapıştırma Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Tavan Çıtaları", yearGroup: "2022 -", price: "", img: "vw-amarok-solid-tavan-citasi-yapistirma-siyah-2022-ve-sonrasi-138012-17-B.webp" },

    // ARA ATKILAR & KASA HAVUZU & AMORTİSÖR & ÇEKİ DEMİRİ & KABİN (2022 -)
    { id: 2027, code: "AMK-2027", title: "VW Amarok Dakar Kasa Üstü Ara Atkı 2 Parça Siyah 130-177cm 2023 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Ara Atkılar", yearGroup: "2022 -", price: "", img: "vw-amarok-dakar-kasa-ustu-ara-atki-2-parca-siyah-130-177cm-2023-ve-sonrasi-129975-16-B.webp" },
    { id: 2028, code: "AMK-2028", title: "Kasa İç Havuzu 1 Parça Taban Plastik 2023 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Kasa Havuzu & Koruma", yearGroup: "2022 -", price: "", img: "kasa-ic-havuzu-1-parca-taban-plastik-140302-18-B.webp" },
    { id: 2029, code: "AMK-2029", title: "VW Amarok Kasa Havuzu 5 Parça 2023 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Kasa Havuzu & Koruma", yearGroup: "2022 -", price: "", img: "vw-amarok-kasa-havuzu-5-parca-2023-ve-sonrasi-125561-17-B.webp" },
    { id: 2030, code: "AMK-2030", title: "VW Amarok Kasa İç Havuzu 5 Parça Set 2023 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Kasa Havuzu & Koruma", yearGroup: "2022 -", price: "", img: "vw-amarok-kasa-ic-havuzu-5-parca-set-2023-ve-sonrasi-140303-18-B.webp" },
    { id: 2031, code: "AMK-2031", title: "VW Amarok Kasa Sızdırmazlık Kiti 4 Parça 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Kasa Havuzu & Koruma", yearGroup: "2022 -", price: "", img: "vw-amarok-kasa-sizdirmazlik-kiti-4-parca-2022-ve-sonrasi-138021-17-B.webp" },
    { id: 2032, code: "AMK-2032", title: "VW Amarok Omback Sürgülü Bagaj Kapama Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Rollback / Bagaj Kapağı", yearGroup: "2022 -", price: "", img: "vw-amarok-omback-surgulu-bagaj-kapama-siyah-2022-ve-sonrasi-128684-16-B.webp" },
    { id: 2033, code: "AMK-2033", title: "VW Amarok Bagaj Kapağı Amortisörü 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Bagaj Amortisörü", yearGroup: "2022 -", price: "", img: "vw-amarok-bagaj-kapagi-amortisoru-2022-ve-sonrasi-125727-15-B.webp" },
    { id: 2034, code: "AMK-2034", title: "VW Amarok Dakar Çeki Demiri 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Çeki Demiri", yearGroup: "2022 -", price: "", img: "vw-amarok-dakar-ceki-demiri-2022-ve-sonrasi-141075-18-B.webp" },
    { id: 2035, code: "AMK-2035", title: "VW Amarok Omcap Camlı Kabin Camp Paslanmaz Çelik 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2022 -", price: "", img: "vw-amarok-omcap-camli-kabin-camp-paslanmaz-celik-2022-ve-sonrasi-132800-17-B.webp" },
    { id: 2036, code: "AMK-2036", title: "VW Amarok Omcap Camlı Kabin Paslanmaz Çelik 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2022 -", price: "", img: "vw-amarok-omcap-camli-kabin-paslanmaz-celik-2022-ve-sonrasi-132807-17-B.webp" },
    { id: 2037, code: "AMK-2037", title: "VW Amarok Omcap Camlı Kabin Sürgülü Yan Camlar 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2022 -", price: "", img: "vw-amarok-omcap-camli-kabin-paslanmaz-celik-surgulu-yan-camlar-2022-ve-sonrasi-132770-17-B.webp" },
    { id: 2038, code: "AMK-2038", title: "VW Amarok Omcap Kapalı Kabin Paslanmaz Çelik 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2022 -", price: "", img: "vw-amarok-omcap-kapali-kabin-paslanmaz-celik-2022-ve-sonrasi-137721-17-B.webp" },
    { id: 2039, code: "AMK-2039", title: "VW Amarok Omcap Yan Kapak Rafı Sol Taraf 1 Adet 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2022 -", price: "", img: "vw-amarok-omcap-yan-kapak-rafi-sol-taraf-1-adet-2022-ve-sonrasi-142124-18-B.webp" },

    // ONAYLI 2010-2022 AMAROK ÜRÜNLERİ
    { id: 1051, code: "AMK-1051", title: "VW Amarok Omback V2 Sürgülü Bagaj Kapama Siyah 2011-2022 Arası", brand: "Volkswagen", model: "Amarok", category: "Rollback / Bagaj Kapağı", yearGroup: "2010-2022", price: "", img: "vw-amarok-omback-surgulu-bagaj-kapama-siyah-2022-ve-sonrasi-128684-16-B.webp" },
    { id: 1052, code: "AMK-1052", title: "VW Amarok E-Omback Elektrikli Sürgülü Bagaj Kapama Siyah 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Rollback / Bagaj Kapağı", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1003, code: "AMK-1003", title: "VW Amarok Sideline Yan Basamak Siyah 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", img: "vw-amarok-sideline-yan-basamak-siyah-2022-ve-sonrasi-147708-19-B.webp" },
    { id: 1004, code: "AMK-1004", title: "VW Amarok Sideline Yan Basamak Alüminyum 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", img: "vw-amarok-sideline-yan-basamak-aluminyum-2022-ve-sonrasi-147666-19-B.webp" },
    { id: 1005, code: "AMK-1005", title: "VW Amarok Sideline Yan Basamak Krom 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", img: "vw-amarok-sideline-yan-basamak-krom-2022-ve-sonrasi-147624-19-B.webp" },
    { id: 1053, code: "AMK-1053", title: "VW Amarok Omcap Yan Kapak Rafı Sol Taraf 1 Adet 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2010-2022", price: "", img: "vw-amarok-omcap-yan-kapak-rafi-sol-taraf-1-adet-2022-ve-sonrasi-142124-18-B.webp" },
    { id: 1054, code: "AMK-1054", title: "VW Amarok Dakar Çeki Demiri 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Çeki Demiri", yearGroup: "2010-2022", price: "", img: "vw-amarok-dakar-ceki-demiri-2022-ve-sonrasi-141075-18-B.webp" },
    { id: 1055, code: "AMK-1055", title: "VW Amarok Omcap Kapalı Kabin Paslanmaz Çelik 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2010-2022", price: "", img: "vw-amarok-omcap-kapali-kabin-paslanmaz-celik-2022-ve-sonrasi-137721-17-B.webp" },
    { id: 1056, code: "AMK-1056", title: "VW Amarok Omcap Camlı Kabin Camp Paslanmaz Çelik 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2010-2022", price: "", img: "vw-amarok-omcap-camli-kabin-camp-paslanmaz-celik-2022-ve-sonrasi-132800-17-B.webp" },
    { id: 1057, code: "AMK-1057", title: "VW Amarok Omcap Camlı Kabin Paslanmaz Çelik Sürgülü Yan Camlar 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2010-2022", price: "", img: "vw-amarok-omcap-camli-kabin-paslanmaz-celik-surgulu-yan-camlar-2022-ve-sonrasi-132770-17-B.webp" },
    { id: 1058, code: "AMK-1058", title: "VW Amarok Omcap Camlı Kabin Paslanmaz Çelik 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2010-2022", price: "", img: "vw-amarok-omcap-camli-kabin-paslanmaz-celik-2022-ve-sonrasi-132807-17-B.webp" },
    { id: 1059, code: "AMK-1059", title: "VW Amarok Dakar Kasa Üstü Ara Atkı 2 Parça Siyah 130-177cm 2010-2022 Arası", brand: "Volkswagen", model: "Amarok", category: "Ara Atkılar", yearGroup: "2010-2022", price: "", img: "vw-amarok-dakar-kasa-ustu-ara-atki-2-parca-siyah-130-177cm-2023-ve-sonrasi-129975-16-B.webp" },
    { id: 1060, code: "AMK-1060", title: "VW Amarok Dakar Rollbar Kısa 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Rollbar", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1014, code: "AMK-1014", title: "VW Amarok Nevada Yan Basamak Siyah 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1061, code: "AMK-1061", title: "VW Amarok Orijinal Oluklu Ara Atkı Siyah 2 Parça 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ara Atkılar", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1062, code: "AMK-1062", title: "VW Amarok Orijinal Oluklu Ara Atkı Gri 2 Parça 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ara Atkılar", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1063, code: "AMK-1063", title: "VW Amarok Dakar Sepetli Rollbar V2 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Rollbar", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1064, code: "AMK-1064", title: "VW Amarok Dakar Rollbar V2 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Rollbar", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1019, code: "AMK-1019", title: "VW Amarok Çamurluk Dodikleri Vidalı AdBlue 4 Parça 2017-2022 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1020, code: "AMK-1020", title: "VW Amarok Çamurluk Dodikleri AdBlue 4 Parça 2017-2022 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1021, code: "AMK-1021", title: "VW Amarok Bagaj Kapağı Dodik 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1065, code: "AMK-1065", title: "VW Amarok Kapı Eşiği Abs 4 Parça 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Araç Aksesuarları", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1023, code: "AMK-1023", title: "VW Amarok Opa Yan Basamak Siyah 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1024, code: "AMK-1024", title: "VW Amarok Opa Yan Basamak Gri 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1025, code: "AMK-1025", title: "VW Amarok Dakar Yan Basamak Siyah V1 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", img: "vw-amarok-dakar-yan-basamak-siyah-v1-2022-ve-sonrasi-127635-16-B.webp" },
    { id: 1066, code: "AMK-1066", title: "VW Amarok Dakar Çadır Rollbar Bed Rack 2016-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Rollbar", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1067, code: "AMK-1067", title: "VW Amarok Kasa Kenar Koruma 3 Parça Abs 2012-2017 Arası", brand: "Volkswagen", model: "Amarok", category: "Kasa Havuzu & Koruma", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1028, code: "AMK-1028", title: "VW Amarok Dakar V2 Çelik Arka Tampon Ledli Sensörlü-Sensörsüz 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Arka Korumalar", yearGroup: "2010-2022", price: "", img: "VW Amarok Dakar V2 Çelik Arka Tampon Ledli Kör Nokta Sistemi Özel Tasarım 2022 ve Sonrası.webp" },
    { id: 1029, code: "AMK-1029", title: "VW Amarok Yarasa Kapı Dodik Seti 6 Parça 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", img: "vw-amarok-yarasa-kapi-ustu-dodik-seti-6-parca-2022-ve-sonrasi-123834-16-B.webp" },
    { id: 1030, code: "AMK-1030", title: "VW Amarok Dakar Yan Basamak Siyah V2 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", img: "vw-amarok-dakar-yan-basamak-siyah-v2-2022-ve-sonrasi-127417-16-B.webp" },
    { id: 1031, code: "AMK-1031", title: "VW Amarok Dakar Yan Basamak Siyah V1 Ledli 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", img: "vw-amarok-dakar-yan-basamak-siyah-v1-ledli-2022-ve-sonrasi-127533-16-B.webp" },
    { id: 1068, code: "AMK-1068", title: "VW Amarok Dragon Ön Kaput Koruyucu 3 Parça 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ön Korumalar", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1033, code: "AMK-1033", title: "VW Amarok Dakar Çelik Ön Tampon Sensörlü-Sensörsüz 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ön Korumalar", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1069, code: "AMK-1069", title: "VW Amarok Siyah Ara Atkı Bold Bar 2 Parça 110-182cm 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ara Atkılar", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1070, code: "AMK-1070", title: "VW Amarok Gri Ara Atkı Bold Bar 2 Parça 110-182cm 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ara Atkılar", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1036, code: "AMK-1036", title: "VW Amarok Dakar Yan Koruma Siyah V2 Ledli 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", img: "vw-amarok-dakar-yan-basamak-siyah-v2-ledli-2022-ve-sonrasi-127288-16-B.webp" },
    { id: 1071, code: "AMK-1071", title: "VW Amarok Ön Kaput Scoop 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ön Korumalar", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1038, code: "AMK-1038", title: "VW Amarok Dakar Ön Tampon Çamurluk Ucu Siyah 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ön Korumalar", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1039, code: "AMK-1039", title: "VW Amarok Faba Yan Basamak Gri 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1040, code: "AMK-1040", title: "VW Amarok Faba Yan Basamak Siyah 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1041, code: "AMK-1041", title: "VW Amarok Kapı Dodik Seti Abs 6 Parça 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1042, code: "AMK-1042", title: "VW Amarok Çamurluk Dodik Seti (19 cm Depo Kapaklı) Vidalı Abs 4 Parça 2012-2017 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1043, code: "AMK-1043", title: "VW Amarok Çamurluk Dodik Seti (19 cm Depo Kapaklı) Abs 4 Parça 2012-2017 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1044, code: "AMK-1044", title: "VW Amarok Jaguar Ön Koruma 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ön Korumalar", yearGroup: "2010-2022", price: "", img: "" },
    { id: 1045, code: "AMK-1045", title: "VW Amarok Dodik Seti Ledli Mat Siyah Depo Kapağı 23 cm Vidalı 4 Parça 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", img: "" },

    // MULTİMEDYA ÜRÜNLERİ (165 Cihaz)
    { id: 3001, code: "CRV-704SDC", title: "AUDİ Q7 Android Multimedya Sistemi (2010-2015) CRV-704SDC", brand: "Audi", model: "Q7", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3002, code: "CRV-703SDC", title: "AUDİ Q7 Android Multimedya Sistemi (2005-2009) CRV-703SDC", brand: "Audi", model: "Q7", category: "Multimedya", yearGroup: "2001-2006", price: "", img: "" },
    { id: 3003, code: "CRV-467CL", title: "Clarion BMW F10 Android Multimedya Sistemi (2012-2017)", brand: "BMW", model: "5 Serisi", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3004, code: "DMR-2013BMWF10", title: "BMW 5 Serisi F10 (2010-2012) NBT CarPlay Android Auto USB Bluetooth 4RAM Kamera", brand: "BMW", model: "5 Serisi", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3005, code: "DU-16", title: "Chevrolet Cruze (2012-2016) Android DVD USB Bluetooth HD Kamera", brand: "Chevrolet", model: "Cruze", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3006, code: "DMR-CRUZETESLA", title: "Chevrolet Cruze Tesla CarPlay Android Auto USB Bluetooth Kamera", brand: "Chevrolet", model: "Cruze", category: "Tesla Ekran Android", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3007, code: "DMR-BERLİNGO2015", title: "Citroën Berlingo (2015-2018) / C4 (2013-2018) CarPlay Android Auto USB Bluetooth Kamera", brand: "Citroën", model: "Berlingo", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3008, code: "DU-243", title: "Citroën C-Elysée & Peugeot 301 CarPlay Android DVD USB Bluetooth HD Kamera", brand: "Citroën", model: "C-Elysée", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3009, code: "DMR-LOGAN2026", title: "Dacia Logan (2004-2007) CarPlay Android Auto USB Bluetooth 4RAM Kamera", brand: "Dacia", model: "Logan", category: "Multimedya", yearGroup: "2001-2006", price: "", img: "" },
    { id: 3010, code: "DMR-DUSTEROLD20212", title: "Dacia Sandero / Duster (2010-2013) CarPlay Android Auto USB Kamera", brand: "Dacia", model: "Duster", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3011, code: "DMR-LODGY2026", title: "Dacia Dokker / Lodgy / Duster / Sandero / Logan MCV (2012-2020) CarPlay Android Auto USB Bluetooth Kamera", brand: "Dacia", model: "Dokker", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3012, code: "DMR-LİNEA9OLD", title: "Fiat Punto / Linea (2007-2015) 9\" CarPlay Android Auto USB Bluetooth Kamera Hediye", brand: "Fiat", model: "Punto", category: "9 İnç Android", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3013, code: "DMR-FIORINO2026", title: "Fiat Fiorino 9\" CarPlay Android Auto USB Bluetooth 4RAM Kamera Hediye", brand: "Fiat", model: "Fiorino", category: "9 İnç Android", yearGroup: "Tümü", price: "", img: "" },
    { id: 3014, code: "DMR-LİNEAOLD", title: "Fiat Linea / Punto Eski Kasa CarPlay Android Auto USB Bluetooth 4RAM Kamera", brand: "Fiat", model: "Linea", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3015, code: "DU-261", title: "Fiat Egea 9\" Android DVD USB Bluetooth HD Kamera", brand: "Fiat", model: "Egea", category: "9 İnç Android", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3016, code: "DMR-EGEA2015", title: "Fiat Egea 7\" CarPlay Android Auto USB Bluetooth 4RAM Kamera Hediye", brand: "Fiat", model: "Egea", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3017, code: "DMR-PALİO2027", title: "Fiat Albea / Palio CarPlay Android Auto USB Bluetooth 4RAM Kamera Hediye", brand: "Fiat", model: "Albea", category: "Multimedya", yearGroup: "2001-2006", price: "", img: "" },
    { id: 3018, code: "DMR-DOBLO2011", title: "Fiat Doblo (2010-2015) CarPlay Android Auto USB Bluetooth 4RAM Kamera", brand: "Fiat", model: "Doblo", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3019, code: "DMR-CONNECT2026", title: "Ford Tourneo Connect (2008-2011) CarPlay Android Auto USB Bluetooth Kamera Hediye", brand: "Ford", model: "Tourneo Connect", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3020, code: "DMR-FORDFİESTATESLA", title: "Ford Fiesta (2008-2014) Tesla CarPlay Android Auto Bluetooth Kamera", brand: "Ford", model: "Fiesta", category: "Tesla Ekran Android", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3021, code: "DMR-KUGA2026", title: "Ford Kuga (2013-2018) CarPlay Android Auto USB Bluetooth 4RAM Kamera Hediye", brand: "Ford", model: "Kuga", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3022, code: "DMR-MONDEOTESLA", title: "Ford Mondeo (2007-2010) Tesla CarPlay Android USB Bluetooth Kamera", brand: "Ford", model: "Mondeo", category: "Tesla Ekran Android", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3023, code: "DMR-COURIER2026", title: "Ford Courier Tesla CarPlay Android Auto USB Bluetooth 4RAM Kamera", brand: "Ford", model: "Tourneo Courier", category: "Tesla Ekran Android", yearGroup: "Tümü", price: "", img: "" },
    { id: 3024, code: "DMR-RANGER2016", title: "Ford Ranger (2016-2022) CarPlay Android Auto USB Bluetooth 4RAM Kamera", brand: "Ford", model: "Ranger", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3025, code: "MM-3025", title: "HYUNDAI ELANTRA 2016-2019 CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA", brand: "Hyundai", model: "Elantra", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3026, code: "MM-3026", title: "HYUNDAI ELENTRA 2021-2025 CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA", brand: "Hyundai", model: "Elantra", category: "Multimedya", yearGroup: "2022 -", price: "", img: "" },
    { id: 3027, code: "MM-3027", title: "HYUNDAI İ20 2018-2020 CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA", brand: "Hyundai", model: "i20", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3028, code: "MM-3028", title: "HYUNDAI İ20 2020-2024 CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA", brand: "Hyundai", model: "i20", category: "Multimedya", yearGroup: "2022 -", price: "", img: "" },
    { id: 3029, code: "MM-3029", title: "HYUNDAI İ10 2019-2024 CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA", brand: "Hyundai", model: "i10", category: "Multimedya", yearGroup: "2022 -", price: "", img: "" },
    { id: 3030, code: "MM-3030", title: "HYUNDAI İ10 2010-2013 CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA", brand: "Hyundai", model: "i10", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3031, code: "MM-3031", title: "HYUNDAI GETZ 2002-2011 CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA", brand: "Hyundai", model: "Getz", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3032, code: "MM-3032", title: "HONDA JAZZ 2014-2019 CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA", brand: "Honda", model: "Jazz", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3033, code: "MM-3033", title: "HONDA CR-V 1998-2001 CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA", brand: "Honda", model: "CR-V", category: "Multimedya", yearGroup: "2001-2006", price: "", img: "" },
    { id: 3034, code: "MM-3034", title: "HONDA CIVIC 2006-2011 Uzay Kasa CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA", brand: "Honda", model: "Civic", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3035, code: "MM-3035", title: "HONDA CIVIC 2005-2008 CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA", brand: "Honda", model: "Civic", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3036, code: "MM-3036", title: "HONDA CIVIC 1996-2001 CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA", brand: "Honda", model: "Civic", category: "Multimedya", yearGroup: "2001-2006", price: "", img: "" },
    { id: 3037, code: "MM-3037", title: "FORD TRANSİT 2021-2025 CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA", brand: "Ford", model: "Transit", category: "Multimedya", yearGroup: "2022 -", price: "", img: "" },
    { id: 3038, code: "MM-3038", title: "FORD TRANSİT 2013-2019 CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA", brand: "Ford", model: "Transit", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3039, code: "MM-3039", title: "FORD CONNECT OLD CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA", brand: "Ford", model: "Tourneo Connect", category: "Multimedya", yearGroup: "2001-2006", price: "", img: "" },
    { id: 3040, code: "MM-3040", title: "FORD FIESTA-FUSİON 2006-2011 CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA", brand: "Ford", model: "Fiesta", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3041, code: "MM-3041", title: "FORD FOCUS 1998-2005 CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA", brand: "Ford", model: "Focus", category: "Multimedya", yearGroup: "2001-2006", price: "", img: "" },
    { id: 3042, code: "MM-3042", title: "FIAT BRAVO 2006-2015 CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA", brand: "Fiat", model: "Bravo", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3043, code: "MM-3043", title: "FIAT EGEA 2016-2020 CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA HEDİYE", brand: "Fiat", model: "Egea", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3044, code: "MM-3044", title: "FIAT PUNTO 2012-2015 CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA HEDİYE", brand: "Fiat", model: "Punto", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3045, code: "MM-3045", title: "DOBLO 2025-2027 CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA", brand: "Fiat", model: "Doblo", category: "Multimedya", yearGroup: "2024 -", price: "", img: "" },
    { id: 3046, code: "MM-3046", title: "FIAT DOBLO 2002-2009 CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA Hediye", brand: "Fiat", model: "Doblo", category: "Multimedya", yearGroup: "2001-2006", price: "", img: "" },
    { id: 3047, code: "MM-3047", title: "FIAT 500X 2014-19 CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA HEDİYE", brand: "Fiat", model: "500X", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3048, code: "MM-3048", title: "TOYOTA COROLLA 2003-2012 CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA", brand: "Toyota", model: "Corolla", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3049, code: "MM-3049", title: "TOYOTA AVENSİS CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA NAVİMEX", brand: "Toyota", model: "Avensis", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3050, code: "MM-3050", title: "SEAT İBIZA CARPLAY ANDROİD AUTO USB BLUETOTH KAMERA NAVİMEX", brand: "Seat", model: "Ibiza", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3051, code: "MM-3051", title: "FIAT 500 2007-2015 9'' CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA HEDİYE", brand: "Fiat", model: "500", category: "9 İnç Android", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3052, code: "MM-3052", title: "DAIHATSU TERIOS 2006-2016 CARPLAY ANDROİD AUTO BLUETOTH KAMERA", brand: "Daihatsu", model: "Terios", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3053, code: "MM-3053", title: "DACIA SANDERO-STEPWAY-RENAULT TALİANT CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA", brand: "Dacia", model: "Sandero Stepway", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3054, code: "MM-3054", title: "CITROEN JUMPY-FIAT ULYSSE-SPACETOURER CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA", brand: "Citroën", model: "Jumpy", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3055, code: "MM-3055", title: "PEUGEOT 107 2005-2014 CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA", brand: "Peugeot", model: "107", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3056, code: "MM-3056", title: "CITROEN C1 2005-2014 CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA", brand: "Citroën", model: "C1", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3057, code: "MM-3057", title: "CITROEN C5 AIRCROSS CARPLAY ANDROİD AUTO USB BLUETOOTH 4RAM KAMERA", brand: "Citroën", model: "C5 Aircross", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3058, code: "MM-3058", title: "CITROEN BERLINGO 2019 CARPLAY ANDROİD AUTO USB BLUETOOTH KAMERA", brand: "Citroën", model: "Berlingo", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3059, code: "MM-3059", title: "ISUZU D MAX CARPLAY ANDROİD AUTO USB BLUETOOTH 4RAM KAMERA", brand: "Isuzu", model: "D-Max", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3060, code: "MM-3060", title: "CHEVROLET CRUZE CARPLAY ANDROİD AUTO USB BLUETOOTH 8RAM KAMERA", brand: "Chevrolet", model: "Cruze", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3061, code: "MM-3061", title: "Chevrolet Trax 2014-16 CARPLAY ANDROİD AUTO USB BLUETOOTH 4RAM KAMERA", brand: "Chevrolet", model: "Trax", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3062, code: "MM-3062", title: "CAPTİVA 2012-2014 TESLA CARPLAY ANDROİD AUTO USB BLUETOOTH 4RAM KAMERA", brand: "Chevrolet", model: "Captiva", category: "Tesla Ekran Android", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3063, code: "MM-3063", title: "CHEVROLET CAPTİVA TESLA CARPLAY ANDROİD AUTO USB BLUETOOTH 4RAM KAMERA HEDİYE", brand: "Chevrolet", model: "Captiva", category: "Tesla Ekran Android", yearGroup: "Tümü", price: "", img: "" },
    { id: 3064, code: "MM-3064", title: "AUDİ A3 RS CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "Audi", model: "A3", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3065, code: "MM-3065", title: "PASSAT B8-B8,5 ORJİNAL CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "Volkswagen", model: "Passat", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3066, code: "MM-3066", title: "BMW E90 CIC 2010-2012 CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "BMW", model: "3 Serisi", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3067, code: "MM-3067", title: "BMW X3-X4 F25 F26 2010-16 10,2'' CARPLAY ANDROİD AUTO 4RAM KAMERA", brand: "BMW", model: "X3", category: "10 İnç Android", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3068, code: "MM-3068", title: "BMW 6 Serisi F06 F12 F13 CARPLAY ANDROİD AUTO 4RAM KAMERA", brand: "BMW", model: "6 Serisi", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3069, code: "MM-3069", title: "BMW GT-7 KASA 2010-2016 CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "BMW", model: "7 Serisi", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3070, code: "MM-3070", title: "BMW E87 1 KASA CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "BMW", model: "1 Serisi", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3071, code: "MM-3071", title: "CADİLLAC CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "Cadillac", model: "Escalade", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3072, code: "MM-3072", title: "AUDI A6 2012-2017 8,8'' CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "Audi", model: "A6", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3073, code: "MM-3073", title: "AUDI A4 2003-2009 9'' CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "Audi", model: "A4", category: "9 İnç Android", yearGroup: "2001-2006", price: "", img: "" },
    { id: 3074, code: "MM-3074", title: "AUDI A3 9'' CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA+KAMERA", brand: "Audi", model: "A3", category: "9 İnç Android", yearGroup: "Tümü", price: "", img: "" },
    { id: 3075, code: "MM-3075", title: "Alfa Romeo Giulietta 2010-18 CARPLAY ANDROİD AUTO 4RAM KAMERA", brand: "Alfa Romeo", model: "Giulietta", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3076, code: "MM-3076", title: "ALFA ROMEO MİTO CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA+KAMERA", brand: "Alfa Romeo", model: "MiTo", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3077, code: "MM-3077", title: "FİAT 500 12,3İNÇ CARPLAY ANDROİD AUTO 4 RAM MULTİMEDYA USB KAMERA", brand: "Fiat", model: "500", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3078, code: "MM-3078", title: "DACIA SANDERO (2017-2025) CARPLAY ANDROİD AUTO BLUETOTH 4RAM KAMERA", brand: "Dacia", model: "Sandero", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3079, code: "MM-3079", title: "Universal Oem Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Tüm Araçlar", model: "Tümü", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3080, code: "MM-3080", title: "Universal 4gb Ram Carplay Android Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Tüm Araçlar", model: "Tümü", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3081, code: "MM-3081", title: "Universal 2gb Ram ANDROİD AUTO CARPLAY MULTİMEDYA USB DVD KAMERA", brand: "Tüm Araçlar", model: "Tümü", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3082, code: "MM-3082", title: "Universal 1gb Ram Android Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Tüm Araçlar", model: "Tümü", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3083, code: "MM-3083", title: "Universal Android AUTO CARPLAY 4RAM MULTİMEDYA Usb Dvd KAMERA", brand: "Tüm Araçlar", model: "Tümü", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3084, code: "MM-3084", title: "Universal 10inç ANDROİD AUTO CARPLAY 4RAM MULTİMEDYA Usb Dvd KAMERA", brand: "Tüm Araçlar", model: "Tümü", category: "10 İnç Android", yearGroup: "Tümü", price: "", img: "" },
    { id: 3085, code: "MM-3085", title: "Ssangyong Korando CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "KGM (SsangYong)", model: "Korando", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3086, code: "MM-3086", title: "Ssangyong Actyon Sport Kyron CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "KGM (SsangYong)", model: "Actyon Sports", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3087, code: "MM-3087", title: "Smart Fortwo Forfour 2015-2020 CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "Smart", model: "ForTwo", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3088, code: "MM-3088", title: "Smart Fortwo 2010-2014 CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "Smart", model: "ForTwo", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3089, code: "MM-3089", title: "Smart 2014-2019 CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "Smart", model: "ForTwo", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3090, code: "MM-3090", title: "Seat Leon 9'' CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "Seat", model: "Leon", category: "9 İnç Android", yearGroup: "Tümü", price: "", img: "" },
    { id: 3091, code: "MM-3091", title: "Seat Altea Leon Toledo CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "Seat", model: "Leon", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3092, code: "MM-3092", title: "Seat Leon CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "Seat", model: "Leon", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3093, code: "MM-3093", title: "Seat İbiza CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "Seat", model: "Ibiza", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3094, code: "MM-3094", title: "Porche Cayanne-Panamera Macan CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "Porsche", model: "Cayenne", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3095, code: "MM-3095", title: "Porche Cayanne CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "Porsche", model: "Cayenne", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3096, code: "MM-3096", title: "Nissan X Trail (2006-2012) CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "Nissan", model: "X-Trail", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3097, code: "MM-3097", title: "Mini Cooper S (2008-2014) CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "Mini", model: "Cooper S", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3098, code: "MM-3098", title: "Mini Cooper 2006-2013 CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "Mini", model: "Cooper", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3099, code: "MM-3099", title: "Mercedes S Class 2012-2015 CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "Mercedes-Benz", model: "S Serisi", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3100, code: "MM-3100", title: "Mercedes C Class W203(2004-2007) Clc W203 (2008-2010) G-Class W467(2005-2007) CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "Mercedes-Benz", model: "C Serisi", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3101, code: "MM-3101", title: "Mercedes Benz W203-W209 CARPLAY ANDROİD AUTO 4RAM MULTİMEDYA USB KAMERA HEDİYE", brand: "Mercedes-Benz", model: "C Serisi", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3102, code: "MM-3102", title: "Mercedes Benz B W245 B170 B180 B200 Vito Sprinter Android Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "B Serisi", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3103, code: "MM-3103", title: "Mercedes Benz S Class 1998-2005 W220 CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "Mercedes-Benz", model: "S Serisi", category: "Multimedya", yearGroup: "2001-2006", price: "", img: "" },
    { id: 3104, code: "MM-3104", title: "Mercedes C Class 2007-2012 Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "C Serisi", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3105, code: "MM-3105", title: "Mercedes Vaneo-Vito-W203 C Class CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "Mercedes-Benz", model: "Vito", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3106, code: "MM-3106", title: "Benz Ml-Class W166 2012-2015 Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "ML", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3107, code: "MM-3107", title: "Benz Glk-Class X204 2008-2015 Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "GLK", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3108, code: "MM-3108", title: "Benz Gla-Class X156 2014-2018 Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "GLA", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3109, code: "MM-3109", title: "Benz G-Class W463 2013-2018 Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "G Serisi", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3110, code: "MM-3110", title: "Benz E-Class W212 S212 2013-2016 Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "E Serisi", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3111, code: "MM-3111", title: "Benz E-Class W212 S212 (2009-2012) Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "E Serisi", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3112, code: "MM-3112", title: "Mercedes Benz E Class W211-Cls W219 Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "E Serisi", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3113, code: "MM-3113", title: "Benz V-Class W446 (2016-2018) Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "V Serisi", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3114, code: "MM-3114", title: "Benz GLC-Class X253 (2016-2018) Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "GLC", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3115, code: "MM-3115", title: "Benz C-Class W205 (2015-2018) Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "C Serisi", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3116, code: "MM-3116", title: "Benz C-Class W204 (2007-2010) Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "C Serisi", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3117, code: "MM-3117", title: "Benz B-Class W246 2012-2018 Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "B Serisi", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3118, code: "MM-3118", title: "Benz A-Class W176 2013-2018 Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "A Serisi", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3119, code: "MM-3119", title: "Benz C-Class W204 2011-2014 Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Mercedes-Benz", model: "C Serisi", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3120, code: "MM-3120", title: "LAND ROVER 7'' Android Carplay Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Land Rover", model: "Range Rover", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3121, code: "MM-3121", title: "Land Rover Discovery 4 Tesla Android Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Land Rover", model: "Discovery 4", category: "Tesla Ekran Android", yearGroup: "Tümü", price: "", img: "" },
    { id: 3122, code: "MM-3122", title: "Land Rover Freelander 2 Android Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Land Rover", model: "Freelander 2", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3123, code: "MM-3123", title: "Land Rover Freelander Android Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Land Rover", model: "Freelander", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3124, code: "MM-3124", title: "Land Rover Discovery 3 Tesla Android Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Land Rover", model: "Discovery 3", category: "Tesla Ekran Android", yearGroup: "Tümü", price: "", img: "" },
    { id: 3125, code: "MM-3125", title: "Jeep Grand Cherokee Android Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Jeep", model: "Grand Cherokee", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3126, code: "MM-3126", title: "Jeep Oem Android Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Jeep", model: "Cherokee", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3127, code: "MM-3127", title: "Isuzu Oem Double Din Android Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Isuzu", model: "D-Max", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3128, code: "MM-3128", title: "Isuzu D-Max Android Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Isuzu", model: "D-Max", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3129, code: "MM-3129", title: "Fiat Fiorino Android Dvd Usb Bluetooth Hd Kamera", brand: "Fiat", model: "Fiorino", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3130, code: "MM-3130", title: "Fiat 500 2007-2024 CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "Fiat", model: "500", category: "Multimedya", yearGroup: "2024 -", price: "", img: "" },
    { id: 3131, code: "MM-3131", title: "Fiat Linea Yeni Kasa Android Dvd Usb Bluetooth Hd Kamera Hediye", brand: "Fiat", model: "Linea", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3132, code: "MM-3132", title: "Fiat Ducato CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA", brand: "Fiat", model: "Ducato", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3133, code: "MM-3133", title: "Fiat Doblo Eski Kasa Android Dvd Usb Bluetooth Hd Kamera", brand: "Fiat", model: "Doblo", category: "Multimedya", yearGroup: "2001-2006", price: "", img: "" },
    { id: 3134, code: "MM-3134", title: "Fiat Doblo 7'' Android Dvd Usb Bluetooth Hd Kamera", brand: "Fiat", model: "Doblo", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3135, code: "MM-3135", title: "Fiat Doblo 7'' Navigasyon Dvd Usb Bluetooth Hd Kamera", brand: "Fiat", model: "Doblo", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3136, code: "MM-3136", title: "Fiat Doblo 2015-2022 CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA", brand: "Fiat", model: "Doblo", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3137, code: "MM-3137", title: "Dodge Nitro Ram Android Dvd Usb Bluetooth Hd Kamera", brand: "Dodge", model: "Nitro", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3138, code: "MM-3138", title: "Dacia Duster 8inç 2015-2024 CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA", brand: "Dacia", model: "Duster", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3139, code: "MM-3139", title: "Dacia Duster 2020-2025 CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA", brand: "Dacia", model: "Duster", category: "Multimedya", yearGroup: "2022 -", price: "", img: "" },
    { id: 3140, code: "MM-3140", title: "DACIA SANDERO (2015-2018) CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA", brand: "Dacia", model: "Sandero", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3141, code: "MM-3141", title: "Citroen Berlingo Android Dvd Usb Bluetooth Hd Kamera", brand: "Citroën", model: "Berlingo", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3142, code: "MM-3142", title: "Citroen Nemo Android Dvd Usb Bluetooth Hd Kamera", brand: "Citroën", model: "Nemo", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3143, code: "MM-3143", title: "CITROEN C5 2010-16 CARPLAY ANDROİD AUTO USB BLUETOOTH 4RAM KAMERA", brand: "Citroën", model: "C5", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3144, code: "MM-3144", title: "CITROEN C4 2004-2009 CARPLAY ANDROİD AUTO USB BLUETOOTH KAMERA", brand: "Citroën", model: "C4", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3145, code: "MM-3145", title: "CITROEN C4 2013-2018 CARPLAY ANDROİD AUTO USB BLUETOOTH KAMERA", brand: "Citroën", model: "C4", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3146, code: "MM-3146", title: "Citroen C3 Android Dvd Usb Bluetooth Hd Kamera", brand: "Citroën", model: "C3", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3147, code: "MM-3147", title: "CITROEN C3 2010-2016 CARPLAY ANDROİD AUTO USB BLUETOOTH 4RAM KAMERA", brand: "Citroën", model: "C3", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3148, code: "MM-3148", title: "Citroen C2 Android Dvd Usb Bluetooth Hd Kamera", brand: "Citroën", model: "C2", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3149, code: "MM-3149", title: "Chrysler C300 Android Dvd Usb Bluetooth Hd Kamera", brand: "Chrysler", model: "300C", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3150, code: "MM-3150", title: "CAMARO 2010-2018 CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "Chevrolet", model: "Camaro", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3151, code: "MM-3151", title: "BMW X3 X4 F25 F26 2010-12 CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "BMW", model: "X3", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3152, code: "MM-3152", title: "BMW X1 F84 (2016-2019) Android Dvd Usb Bluetooth Hd Kamera", brand: "BMW", model: "X1", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3153, code: "MM-3153", title: "BMW X1 E84 (2009-2015) Android Dvd Usb Bluetooth Hd Kamera", brand: "BMW", model: "X1", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3154, code: "MM-3154", title: "BMW G30 5 Serisi (2017-2021) Android Dvd Usb Bluetooth Hd Kamera", brand: "BMW", model: "5 Serisi", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3155, code: "MM-3155", title: "BMW F30 F31 F32 F33 F36 CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "BMW", model: "3 Serisi", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3156, code: "MM-3156", title: "BMW F10 5 Kasa (2013-2017) CARPLAY ANDROİD AUTO DVD USB BLUETOOTH 4RAM KAMERA HEDİYE", brand: "BMW", model: "5 Serisi", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3157, code: "MM-3157", title: "BMW X5 F15 (2014-2017) Android Dvd Usb Bluetooth Hd Kamera", brand: "BMW", model: "X5", category: "Multimedya", yearGroup: "2016-2023", price: "", img: "" },
    { id: 3158, code: "MM-3158", title: "BMW E90 E91 E92 E93 (2005-2012) CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "BMW", model: "3 Serisi", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3159, code: "MM-3159", title: "BMW E46 (1999-2005) CARPLAY ANDROİD AUTO KAMERA HEDİYE", brand: "BMW", model: "3 Serisi", category: "Multimedya", yearGroup: "2001-2006", price: "", img: "" },
    { id: 3160, code: "MM-3160", title: "BMW E46 (1999-2005) 9'' CARPLAY ANDROİD AUTO KAMERA HEDİYE", brand: "BMW", model: "3 Serisi", category: "9 İnç Android", yearGroup: "2001-2006", price: "", img: "" },
    { id: 3161, code: "MM-3161", title: "BMW5 E60 2005-2010 CCC CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "BMW", model: "5 Serisi", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3162, code: "MM-3162", title: "BMW X6 E71 (2010-2014) Carplay Android Dvd Usb Bluetooth Hd Kamera", brand: "BMW", model: "X6", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3163, code: "MM-3163", title: "BMW E70 CCC E71 X5 X6 (2007-2014) CARPLAY ANDROİD AUTO 4RAM KAMERA", brand: "BMW", model: "X5", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3164, code: "MM-3164", title: "BMW X3 E83 2004-2012 CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "BMW", model: "X3", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3165, code: "MM-3165", title: "BMW E39-X5-E53 Carplay Android Dvd Usb Bluetooth Hd Kamera", brand: "BMW", model: "5 Serisi", category: "Multimedya", yearGroup: "2001-2006", price: "", img: "" },
    { id: 3166, code: "MM-3166", title: "BMW E39 Android Dvd Usb Bluetooth Hd Kamera", brand: "BMW", model: "5 Serisi", category: "Multimedya", yearGroup: "2001-2006", price: "", img: "" },
    { id: 3167, code: "MM-3167", title: "BMW E65 7 Kasa (2004-2008) Carplay Android Auto Dvd Usb Bluetooth Hd Kamera", brand: "BMW", model: "7 Serisi", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3168, code: "MM-3168", title: "BMW 5 Gt Serisi G07 Android Dvd Usb Bluetooth Hd Kamera", brand: "BMW", model: "5 Serisi", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3169, code: "MM-3169", title: "BMW 1 Kasa E87 Navigasyon Dvd Usb Bluetooth Hd Kamera", brand: "BMW", model: "1 Serisi", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3170, code: "MM-3170", title: "BMW E87 NBT CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "BMW", model: "1 Serisi", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3171, code: "MM-3171", title: "AUDİ TT CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE ORJİNAL UYUM", brand: "Audi", model: "TT", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 3172, code: "MM-3172", title: "AUDİ Q5 10,25İNÇ CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE ORJİNAL UYUM", brand: "Audi", model: "Q5", category: "10 İnç Android", yearGroup: "Tümü", price: "", img: "" },
    { id: 3173, code: "MM-3173", title: "Audi Q5 2009-2016 CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "Audi", model: "Q5", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3174, code: "MM-3174", title: "AUDİ Q7 2006-2012 CARPLAY ANDROİD AUTO 4RAM KAMERA HEDİYE", brand: "Audi", model: "Q7", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3175, code: "MM-3175", title: "AUDİ A5 2009-2016 ORJİNAL CARPLAY ANDROİD AUTO 4RAM KAMERA", brand: "Audi", model: "A5", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3176, code: "MM-3176", title: "Audi A4 2009-2016 CARPLAY ANDROİD AUTO USB BLUETOTH 4RAM KAMERA", brand: "Audi", model: "A4", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3177, code: "MM-3177", title: "Audi A6 2014-2018 Carplay Android Dvd Usb Bluetooth Hd Kamera", brand: "Audi", model: "A6", category: "Multimedya", yearGroup: "2010-2022", price: "", img: "" },
    { id: 3178, code: "MM-3178", title: "AUDI A6 2006-2012 CARPLAY ANDROİD AUTO 4RAM KAMERA ORJİNAL", brand: "Audi", model: "A6", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3179, code: "MM-3179", title: "Audi A4 2002-2009 Android Dvd Usb Bluetooth Hd Kamera", brand: "Audi", model: "A4", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
    { id: 3180, code: "MM-3180", title: "Audi A4 2004-2009 Navigasyon Dvd Usb Bluetooth Hd Kamera", brand: "Audi", model: "A4", category: "Multimedya", yearGroup: "2007-2015", price: "", img: "" },
   
    // TÜM MARKALAR İÇİN 1'ER ADET MULTİMEDYA ÜRÜNÜ (49 Marka)
    { id: 9001, code: "MM-ABT-9001", title: "Abarth 500 / 595 / 695 CarPlay Android Auto Multimedya + Kamera", brand: "Abarth", model: "500", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9002, code: "MM-ALF-9002", title: "Alfa Romeo OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Alfa Romeo", model: "Giulietta", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9003, code: "MM-AUD-9003", title: "Audi OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Audi", model: "A3", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9004, code: "MM-BMW-9004", title: "BMW OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "BMW", model: "3 Serisi", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9005, code: "MM-BYD-9005", title: "BYD Uyumlu CarPlay Android Auto Multimedya Sistemi + Kamera", brand: "BYD", model: "Atto 3", category: "Multimedya", yearGroup: "2022 -", price: "", img: "" },
    { id: 9006, code: "MM-CAD-9006", title: "Cadillac OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Cadillac", model: "Escalade", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9007, code: "MM-CHR-9007", title: "Chery Uyumlu CarPlay Android Auto Multimedya Sistemi + Kamera", brand: "Chery", model: "Tiggo 7 Pro", category: "Multimedya", yearGroup: "2022 -", price: "", img: "" },
    { id: 9008, code: "MM-CHV-9008", title: "Chevrolet OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Chevrolet", model: "Cruze", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9009, code: "MM-CRY-9009", title: "Chrysler OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Chrysler", model: "300C", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9010, code: "MM-CIT-9010", title: "Citroën OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Citroën", model: "C4", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9011, code: "MM-CUP-9011", title: "Cupra Uyumlu CarPlay Android Auto Multimedya Sistemi + Kamera", brand: "Cupra", model: "Formentor", category: "Multimedya", yearGroup: "2022 -", price: "", img: "" },
    { id: 9012, code: "MM-DAC-9012", title: "Dacia OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Dacia", model: "Duster", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9013, code: "MM-DAI-9013", title: "Daihatsu OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Daihatsu", model: "Terios", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9014, code: "MM-DOD-9014", title: "Dodge OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Dodge", model: "RAM", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9015, code: "MM-DSA-9015", title: "DS Automobiles Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "DS Automobiles", model: "DS 7", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9016, code: "MM-FIA-9016", title: "Fiat OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Fiat", model: "Egea", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9017, code: "MM-FOR-9017", title: "Ford OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Ford", model: "Focus", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9018, code: "MM-HON-9018", title: "Honda OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Honda", model: "Civic", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9019, code: "MM-HYU-9019", title: "Hyundai OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Hyundai", model: "i20", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9020, code: "MM-ISU-9020", title: "Isuzu OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Isuzu", model: "D-Max", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9021, code: "MM-IVE-9021", title: "Iveco Daily OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Iveco", model: "Daily", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9022, code: "MM-JAG-9022", title: "Jaguar OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Jaguar", model: "XE", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9023, code: "MM-JEE-9023", title: "Jeep OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Jeep", model: "Renegade", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9024, code: "MM-KGM-9024", title: "KGM (SsangYong) OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "KGM (SsangYong)", model: "Torres", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9025, code: "MM-KIA-9025", title: "Kia OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Kia", model: "Sportage", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9026, code: "MM-LRV-9026", title: "Land Rover OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Land Rover", model: "Range Rover Evoque", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9027, code: "MM-LEX-9027", title: "Lexus OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Lexus", model: "NX", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9028, code: "MM-MAS-9028", title: "Maserati OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Maserati", model: "Ghibli", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9029, code: "MM-MAZ-9029", title: "Mazda OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Mazda", model: "3", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9030, code: "MM-MER-9030", title: "Mercedes-Benz OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Mercedes-Benz", model: "C Serisi", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9031, code: "MM-MGG-9031", title: "MG Uyumlu CarPlay Android Auto Multimedya Sistemi + Kamera", brand: "MG", model: "HS", category: "Multimedya", yearGroup: "2022 -", price: "", img: "" },
    { id: 9032, code: "MM-MIN-9032", title: "Mini OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Mini", model: "Countryman", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9033, code: "MM-MIT-9033", title: "Mitsubishi OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Mitsubishi", model: "L200", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9034, code: "MM-NIS-9034", title: "Nissan OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Nissan", model: "Qashqai", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9035, code: "MM-OPE-9035", title: "Opel OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Opel", model: "Astra", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9036, code: "MM-PEU-9036", title: "Peugeot OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Peugeot", model: "3008", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9037, code: "MM-POR-9037", title: "Porsche OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Porsche", model: "Cayenne", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9038, code: "MM-REN-9038", title: "Renault OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Renault", model: "Megane", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9039, code: "MM-SEA-9039", title: "Seat OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Seat", model: "Leon", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9040, code: "MM-SKO-9040", title: "Skoda OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Skoda", model: "Octavia", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9041, code: "MM-SMA-9041", title: "Smart OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Smart", model: "ForTwo", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9042, code: "MM-SUB-9042", title: "Subaru OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Subaru", model: "XV", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9043, code: "MM-SUZ-9043", title: "Suzuki OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Suzuki", model: "Vitara", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9044, code: "MM-TES-9044", title: "Tesla Uyumlu Multimedya Ekran & Aksesuar Çözümü", brand: "Tesla", model: "Model Y", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9045, code: "MM-TOG-9045", title: "Togg Uyumlu Multimedya & İç Mekan Aksesuar Paketi", brand: "Togg", model: "T10X", category: "Multimedya", yearGroup: "2022 -", price: "", img: "" },
    { id: 9046, code: "MM-TOY-9046", title: "Toyota OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Toyota", model: "Corolla", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9047, code: "MM-VOL-9047", title: "Volkswagen OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Volkswagen", model: "Golf", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" },
    { id: 9048, code: "MM-VLV-9048", title: "Volvo OEM Uyumlu CarPlay Android Auto Multimedya + Kamera", brand: "Volvo", model: "XC60", category: "Multimedya", yearGroup: "Tümü", price: "", img: "" }

    // BODY KİT, AKSESUAR & YIKAMA
    { id: 4, code: "GVN-BDK1", title: "Volkswagen Passat B8 R-Line Ön Tampon Eki & Body Kit Seti", brand: "Volkswagen", model: "Passat", category: "Body Kit", yearGroup: "2016-2023", price: "", img: "body kit.webp" },
    { id: 5, code: "GVN-AKS1", title: "Volkswagen Passat Yarasa Ayna Kapağı & Bagaj Spoyler Aksesuar", brand: "Volkswagen", model: "Passat", category: "Araç Aksesuarları", yearGroup: "2016-2023", price: "", img: "araç aksesuarları.webp" },
    { id: 6, code: "GVN-YKM1", title: "İç & Dış Cilalı Köpük Oto Yıkama + Detaylı Jant Temizliği", brand: "Tüm Araçlar", model: "Tümü", category: "Oto Yıkama", yearGroup: "Tümü", price: "", img: "oto yıkama.webp" },
    { id: 7, code: "GVN-KRC1", title: "Profesyonel Cam Kireç & Su Lekesi Temizliği + Su İtici Kaplama", brand: "Tüm Araçlar", model: "Tümü", category: "Cam Kireç Temizliği", yearGroup: "Tümü", price: "", img: "kireç.webp" }
];

let activeHeroIndex = 0;
let activeCategoryFilter = "";
let activeVehicle = { brand: "", model: "", year: "" };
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
    safeRun(removeDuplicateLegacyHeaders);
    safeRun(injectCorporateCatalogStyles);
    safeRun(injectBasicTypographyStyles);
    safeRun(buildCorporatePortalLayout);
    safeRun(ensureBrandsPopulated);
    safeRun(bindSidebarFilters);
    safeRun(renderCatalog);
    safeRun(handleFileInput);
    safeRun(bindModals);
});

function removeDuplicateLegacyHeaders() {
    document.querySelectorAll("header").forEach((hdr) => {
        if (hdr.id !== "goCorporateHeader") {
            hdr.remove();
        }
    });
    document.querySelectorAll("nav").forEach((nv) => {
        if (!nv.closest("#goCorporateHeader")) {
            nv.remove();
        }
    });
}

function injectCorporateCatalogStyles() {
    if (document.getElementById("guvenOtoCorporateStyles")) return;
    const style = document.createElement("style");
    style.id = "guvenOtoCorporateStyles";
    style.textContent = `
        body {
            background: #F4F6F9 !important;
            color: #0F172A;
            margin: 0;
        }
        .go-corp-header {
            background: #FFFFFF;
            border-bottom: 1px solid #E2E8F0;
            position: sticky;
            top: 0;
            z-index: 50;
            box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
        }
        .go-corp-header-inner {
            max-width: 1280px;
            margin: 0 auto;
            padding: 10px 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: nowrap;
            overflow-x: auto;
        }
        .go-corp-brand {
            display: flex;
            flex-direction: column;
            cursor: pointer;
            text-decoration: none;
            flex-shrink: 0;
        }
        .go-corp-brand-name {
            font-size: 20px;
            font-weight: 900;
            color: #1E3A8A;
            letter-spacing: -0.4px;
            line-height: 1.05;
            white-space: nowrap;
        }
        .go-corp-brand-sub {
            font-size: 9px;
            font-weight: 700;
            color: #64748B;
            letter-spacing: 0.4px;
            margin-top: 2px;
            white-space: nowrap;
        }
        .go-corp-nav {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-wrap: nowrap;
            font-size: 12px;
            color: #334155;
            flex-shrink: 0;
        }
        .go-corp-nav button {
            background: none;
            border: none;
            border-bottom: 2px solid transparent;
            color: inherit;
            font: inherit;
            cursor: pointer;
            padding: 6px 2px;
            white-space: nowrap;
        }
        .go-corp-nav button:hover,
        .go-corp-nav button.active {
            color: #0F172A;
            border-bottom-color: #0F172A;
        }
        .go-corp-right-tools {
            display: flex;
            align-items: center;
            gap: 8px;
            flex-shrink: 0;
        }
        .go-corp-search-wrap {
            display: flex;
            align-items: center;
            border: 1px solid #CBD5E1;
            border-radius: 8px;
            overflow: hidden;
            background: #F8FAFC;
            width: 210px;
        }
        .go-corp-search-wrap input {
            border: none;
            background: transparent;
            padding: 7px 10px;
            font-size: 12px;
            color: #0F172A;
            width: 100%;
        }
        .go-corp-search-wrap input:focus {
            outline: none;
        }
        .go-corp-search-wrap button {
            border: none;
            background: #1D4ED8;
            color: #FFFFFF;
            padding: 7px 11px;
            font-size: 12px;
            cursor: pointer;
            white-space: nowrap;
        }
        .go-corp-panel-btn {
            border: 1px solid #CBD5E1;
            background: #FFFFFF;
            color: #0F172A;
            padding: 7px 11px;
            border-radius: 8px;
            font-size: 12px;
            cursor: pointer;
            white-space: nowrap;
        }
        .go-corp-panel-btn:hover {
            border-color: #1D4ED8;
            color: #1D4ED8;
        }
        .go-corp-container {
            max-width: 1280px;
            margin: 18px auto 28px;
            padding: 0 16px;
            display: grid;
            grid-template-columns: 240px minmax(0, 1fr);
            gap: 18px;
            align-items: start;
        }
        .go-corp-sidebar {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            padding: 14px;
            position: sticky;
            top: 74px;
            z-index: 20;
        }
        .go-corp-sidebar-title {
            font-size: 14px;
            font-weight: 800;
            color: #0F172A;
            margin: 0 0 10px;
            padding-bottom: 8px;
            border-bottom: 1px solid #F1F5F9;
        }
        .go-side-cat-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            background: transparent;
            border: none;
            border-radius: 8px;
            padding: 8px 10px;
            font-size: 13px;
            color: #334155;
            cursor: pointer;
            text-align: left;
            transition: background 0.14s ease, color 0.14s ease;
        }
        .go-side-cat-item:hover {
            background: #F1F5F9;
            color: #1D4ED8;
        }
        .go-side-cat-item.active {
            background: #EFF6FF;
            color: #1D4ED8;
        }
        .go-corp-main {
            display: flex;
            flex-direction: column;
            gap: 14px;
        }
        .go-hero-banner {
            position: relative;
            background: linear-gradient(120deg, #090D16 0%, #111827 58%, #1E293B 100%);
            color: #FFFFFF;
            border-radius: 14px;
            padding: 26px 28px;
            display: grid;
            grid-template-columns: 1.3fr 0.7fr;
            gap: 18px;
            align-items: center;
            overflow: hidden;
            box-shadow: 0 10px 26px rgba(15, 23, 42, 0.08);
        }
        .go-hero-badge {
            display: inline-block;
            background: rgba(59, 130, 246, 0.22);
            color: #93C5FD;
            border: 1px solid rgba(147, 197, 253, 0.35);
            font-size: 11px;
            padding: 3px 10px;
            border-radius: 999px;
            margin-bottom: 10px;
        }
        .go-hero-title {
            font-size: 24px;
            font-weight: 900;
            line-height: 1.2;
            margin: 0 0 8px;
        }
        .go-hero-sub {
            font-size: 13px;
            color: #CBD5E1;
            margin: 0 0 16px;
        }
        .go-hero-actions {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-wrap: wrap;
        }
        .go-hero-cta {
            background: #DC2626;
            color: #FFFFFF;
            border: none;
            border-radius: 8px;
            padding: 10px 16px;
            font-size: 13px;
            cursor: pointer;
        }
        .go-hero-cta:hover {
            background: #B91C1C;
        }
        .go-hero-arrow {
            background: rgba(255, 255, 255, 0.12);
            color: #FFFFFF;
            border: 1px solid rgba(255, 255, 255, 0.22);
            border-radius: 8px;
            width: 34px;
            height: 34px;
            cursor: pointer;
        }
        .go-hero-visual {
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .go-hero-visual img {
            max-height: 170px;
            max-width: 100%;
            object-fit: contain;
            border-radius: 10px;
            background: rgba(255, 255, 255, 0.06);
            padding: 8px;
        }
        .go-trust-strip {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            padding: 10px 14px;
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 10px;
            font-size: 12px;
            color: #334155;
        }
        .go-trust-item {
            display: flex;
            align-items: center;
            gap: 8px;
            justify-content: center;
            text-align: center;
        }
        .go-find-car-bar {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            padding: 14px 16px;
            display: grid;
            grid-template-columns: auto repeat(3, minmax(0, 1fr)) auto;
            gap: 10px;
            align-items: center;
        }
        .go-find-car-label {
            font-size: 14px;
            color: #0F172A;
            white-space: nowrap;
        }
        .go-find-car-bar select {
            height: 38px;
            border: 1px solid #CBD5E1;
            border-radius: 8px;
            padding: 0 10px;
            font-size: 13px;
            background: #F8FAFC;
            color: #0F172A;
            width: 100%;
        }
        .go-find-car-btn {
            height: 38px;
            padding: 0 18px;
            background: #1D4ED8;
            color: #FFFFFF;
            border: none;
            border-radius: 8px;
            font-size: 13px;
            cursor: pointer;
            white-space: nowrap;
        }
        .go-find-car-btn:hover {
            background: #1E40AF;
        }
        #katalog-alani .catalog-layout,
        #katalog-alani > div:has(#catalogGrid) {
            display: block !important;
            grid-template-columns: 1fr !important;
        }
        #katalog-alani aside,
        #katalog-alani .filter-sidebar,
        #katalog-alani .filters-sidebar,
        #categoryFilterList,
        #yearFilterList {
            display: none !important;
        }
        #catalogGrid {
            width: 100% !important;
            grid-column: 1 / -1 !important;
        }
        .catalog-card {
            border-radius: 12px !important;
            border: 1px solid #E2E8F0 !important;
            background: #FFFFFF !important;
            transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .catalog-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(15, 23, 42, 0.06);
        }
        @media (max-width: 960px) {
            .go-corp-header-inner {
                flex-wrap: wrap;
                overflow-x: visible;
            }
            .go-corp-search-wrap {
                width: 100%;
                min-width: 0;
            }
            .go-corp-container {
                grid-template-columns: 1fr;
            }
            .go-corp-sidebar {
                position: static;
            }
            .go-find-car-bar {
                grid-template-columns: 1fr;
            }
            .go-hero-banner {
                grid-template-columns: 1fr;
                padding: 20px;
            }
            .go-trust-strip {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }
        }
    `;
    document.head.appendChild(style);
}

function renderCatalog() {
    const grid = document.getElementById("catalogGrid");
    if (!grid) return;
    const allProducts = getProductsData();

    const searchQuery = document.getElementById("searchInput")?.value.trim().toLowerCase() || "";

    const filtered = allProducts.filter((item) => {
        const isUniversal = item.brand === "Tüm Araçlar";
        if (activeVehicle.brand && !isUniversal && item.brand.toLowerCase() !== activeVehicle.brand.toLowerCase()) return false;
        if (activeVehicle.model && activeVehicle.model !== "Diğer" && !isUniversal && item.model && item.model.toLowerCase() !== "tümü" && item.model.toLowerCase() !== activeVehicle.model.toLowerCase()) return false;
        if (activeVehicle.year && !isUniversal) {
            const sYg = normalizeYearGroup(activeVehicle.year);
            const iYg = normalizeYearGroup(item.yearGroup);
            if (sYg && iYg && iYg !== "Tümü" && iYg !== sYg) return false;
        }
        if (activeCategoryFilter && !categoryMatchesCheckbox(item.category, [activeCategoryFilter])) return false;
        if (searchQuery && !`${item.code || ""} ${item.title} ${item.brand} ${item.model} ${item.category}`.toLowerCase().includes(searchQuery)) return false;
        return true;
    });

    const badge = document.getElementById("productCountBadge");
    if (badge) badge.innerText = `(${filtered.length})`;

    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl && !activeVehicle.brand) {
        titleEl.innerText = activeCategoryFilter
            ? activeCategoryFilter
            : "En Çok İncelenen Multimedya & Aksesuar Ürünleri";
    }

    grid.innerHTML = filtered.length === 0
        ? `<div style="grid-column:1/-1;background:#FFFFFF;padding:28px;border-radius:12px;border:1px solid #E2E8F0;text-align:center;"><p style="color:#475569;margin-bottom:12px;">Seçili kriterlere uygun ürün bulunamadı.</p><button class="clear-all-btn" onclick="resetCatalogView()">Tüm Ürünleri Göster</button></div>`
        : filtered.map((item) => `
            <div class="catalog-card" onclick="openProductDetail('${item.id}')" style="cursor:pointer;">
                ${item.img ? `<div class="catalog-img-box"><img src="${assetUrl(item.img)}" alt="${item.title}"></div>` : ""}
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;">
                    <span style="font-size:10px;font-weight:800;color:#1D4ED8;background:#EFF6FF;padding:2px 8px;border-radius:6px;">${item.code || item.brand}</span>
                    <span style="font-size:10px;font-weight:700;color:#475569;background:#F1F5F9;padding:2px 8px;border-radius:6px;">${item.category}</span>
                </div>
                <p class="catalog-card-title">${item.title}</p>
                ${item.price ? `<span class="catalog-card-price">${item.price}</span>` : `<span style="font-size:12px;font-weight:600;color:#64748B;margin-top:auto;">Fiyat İçin Sorunuz</span>`}
            </div>
        `).join("");
}


function buildCorporatePortalLayout() {
    removeDuplicateLegacyHeaders();

    if (!document.getElementById("goCorporateHeader")) {
        const header = document.createElement("header");
        header.className = "go-corp-header";
        header.id = "goCorporateHeader";
        header.innerHTML = `
            <div class="go-corp-header-inner">
                <a class="go-corp-brand" onclick="resetCatalogView()">
                    <span class="go-corp-brand-name">GÜVEN OTO</span>
                    <span class="go-corp-brand-sub">YIKAMA • MULTİMEDYA • BODY KİT</span>
                </a>
                <nav class="go-corp-nav" id="goHeaderNav">
                    ${HEADER_NAV_ITEMS.map((item) => item.action === "reset"
                        ? `<button type="button" data-nav="reset" class="active" onclick="resetCatalogView()">${item.label}</button>`
                        : `<button type="button" data-nav="${item.filterValue}" onclick="quickCategoryFilter('${item.filterValue}')">${item.label}</button>`
                    ).join("")}
                </nav>
                <div class="go-corp-right-tools">
                    <div class="go-corp-search-wrap">
                        <input type="text" id="goTopSearchInput" placeholder="Marka veya model yazın...">
                        <button type="button" onclick="runTopSearch()">Ara</button>
                    </div>
                    <button type="button" class="go-corp-panel-btn" onclick="document.getElementById('openModalBtn')?.click()">⚙ Panel</button>
                </div>
            </div>
        `;
        document.body.prepend(header);
    }

    if (document.getElementById("goCorporateShell")) return;

    const oldBrands = document.getElementById("brandsTrack")?.closest("section")
        || document.getElementById("brandsTrack")?.parentElement?.parentElement;
    if (oldBrands) oldBrands.remove();

    const catalogSection = document.getElementById("katalog-alani");
    const parentTarget = catalogSection?.parentNode || document.body;

    const shell = document.createElement("div");
    shell.className = "go-corp-container";
    shell.id = "goCorporateShell";
    shell.innerHTML = `
        <aside class="go-corp-sidebar">
            <h2 class="go-corp-sidebar-title">Kategoriler</h2>
            <div id="goSideCategoryList">
                ${SIDE_CATEGORIES.map((c) => `
                    <button type="button" class="go-side-cat-item" data-cat="${c.filterValue}" onclick="selectSideCategory('${c.filterValue}')">
                        <span>${c.icon} ${c.name}</span>
                        <span>›</span>
                    </button>
                `).join("")}
                <button type="button" class="go-side-cat-item" style="color:#64748B;margin-top:6px;border-top:1px solid #F1F5F9;border-radius:0;padding-top:10px;" onclick="resetCatalogView()">
                    <span>↺ Tüm Ürünleri Göster</span>
                    <span></span>
                </button>
            </div>
        </aside>

        <main class="go-corp-main" id="goCorporateMain">
            <section class="go-hero-banner" id="goHeroBanner">
                <div>
                    <span class="go-hero-badge" id="goHeroBadge">${HERO_SLIDES[0].badge}</span>
                    <h1 class="go-hero-title" id="goHeroTitle">${HERO_SLIDES[0].title}</h1>
                    <p class="go-hero-sub" id="goHeroSub">${HERO_SLIDES[0].sub}</p>
                    <div class="go-hero-actions">
                        <button type="button" class="go-hero-cta" id="goHeroCta" onclick="quickCategoryFilter(HERO_SLIDES[activeHeroIndex].filterCategory)">${HERO_SLIDES[0].cta} ›</button>
                        <button type="button" class="go-hero-arrow" onclick="stepHeroSlide(-1)">❮</button>
                        <button type="button" class="go-hero-arrow" onclick="stepHeroSlide(1)">❯</button>
                    </div>
                </div>
                <div class="go-hero-visual">
                    <img id="goHeroImg" src="${assetUrl(HERO_SLIDES[0].img)}" alt="${HERO_SLIDES[0].title}" onerror="this.style.display='none'">
                </div>
            </section>

            <section class="go-trust-strip">
                <div class="go-trust-item">📦 Hızlı Kargo & Stok</div>
                <div class="go-trust-item">🚗 Araca Özel Kalıp</div>
                <div class="go-trust-item">🛠️ Uzman Montaj Desteği</div>
                <div class="go-trust-item">🔒 Güvenli Katalog</div>
            </section>

            <section class="go-find-car-bar" id="goFindCarBar">
                <span class="go-find-car-label">Aracımı Bul</span>
                <select id="goCarBrand" onchange="onGoBrandChange()"><option value="">Marka Seçiniz</option></select>
                <select id="goCarModel" onchange="onGoModelChange()" disabled><option value="">Model Seçiniz</option></select>
                <select id="goCarYear" disabled><option value="">Yıl / Kasa Seçiniz</option></select>
                <button type="button" class="go-find-car-btn" onclick="applyGoCarFilter()">Filtrele</button>
            </section>
        </main>
    `;

    if (catalogSection && catalogSection.parentNode) {
        catalogSection.parentNode.insertBefore(shell, catalogSection);
        const mainBox = shell.querySelector("#goCorporateMain");
        if (mainBox) mainBox.appendChild(catalogSection);
    } else {
        parentTarget.appendChild(shell);
    }

    const topSearch = document.getElementById("goTopSearchInput");
    if (topSearch) {
        topSearch.addEventListener("input", () => {
            const sInput = document.getElementById("searchInput");
            if (sInput) sInput.value = topSearch.value;
            renderCatalog();
        });
        topSearch.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                runTopSearch();
            }
        });
    }
}

function syncActiveCategoryIndicators(categoryName) {
    document.querySelectorAll(".go-side-cat-item").forEach((el) => {
        el.classList.toggle("active", Boolean(categoryName) && el.getAttribute("data-cat") === categoryName);
    });
    document.querySelectorAll("#goHeaderNav button").forEach((btn) => {
        const navVal = btn.getAttribute("data-nav");
        if (!categoryName) {
            btn.classList.toggle("active", navVal === "reset");
        } else {
            btn.classList.toggle("active", navVal === categoryName);
        }
    });
}

function stepHeroSlide(delta) {
    activeHeroIndex = (activeHeroIndex + delta + HERO_SLIDES.length) % HERO_SLIDES.length;
    const s = HERO_SLIDES[activeHeroIndex];
    const badge = document.getElementById("goHeroBadge");
    const title = document.getElementById("goHeroTitle");
    const sub = document.getElementById("goHeroSub");
    const cta = document.getElementById("goHeroCta");
    const img = document.getElementById("goHeroImg");
    if (badge) badge.textContent = s.badge;
    if (title) title.textContent = s.title;
    if (sub) sub.textContent = s.sub;
    if (cta) cta.textContent = `${s.cta} ›`;
    if (img) {
        img.style.display = "";
        img.src = assetUrl(s.img);
        img.alt = s.title;
    }
}

window.stepHeroSlide = stepHeroSlide;

function selectSideCategory(catVal) {
    quickCategoryFilter(catVal);
}

window.selectSideCategory = selectSideCategory;

function runTopSearch() {
    if (activeDetailProductId) closeProductDetail();
    const topInput = document.getElementById("goTopSearchInput");
    const sInput = document.getElementById("searchInput");
    if (topInput && sInput) sInput.value = topInput.value.trim();
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

window.runTopSearch = runTopSearch;

function onGoBrandChange() {
    const brand = document.getElementById("goCarBrand")?.value || "";
    const modelSel = document.getElementById("goCarModel");
    const yearSel = document.getElementById("goCarYear");
    if (!modelSel) return;
    modelSel.innerHTML = '<option value="">Model Seçiniz</option>';
    if (yearSel) {
        yearSel.innerHTML = '<option value="">Yıl / Kasa Seçiniz</option>';
        yearSel.disabled = true;
    }
    if (brand && carData[brand]) {
        modelSel.disabled = false;
        carData[brand].forEach((m) => {
            modelSel.innerHTML += `<option value="${m}">${m}</option>`;
        });
        modelSel.innerHTML += '<option value="Diğer">Diğer / Tüm Modeller</option>';
    } else {
        modelSel.disabled = true;
    }
}

window.onGoBrandChange = onGoBrandChange;

function onGoModelChange() {
    const brand = document.getElementById("goCarBrand")?.value || "";
    const model = document.getElementById("goCarModel")?.value || "";
    const yearSel = document.getElementById("goCarYear");
    if (!yearSel) return;
    yearSel.innerHTML = '<option value="">Yıl / Kasa Seçiniz</option>';
    if (model) {
        yearSel.disabled = false;
        const ranges = MODEL_YEAR_RANGES?.[brand]?.[model] || YEAR_RANGES;
        ranges.forEach((r) => {
            yearSel.innerHTML += `<option value="${r}">${r}</option>`;
        });
    } else {
        yearSel.disabled = true;
    }
}

window.onGoModelChange = onGoModelChange;

function applyGoCarFilter() {
    const brand = document.getElementById("goCarBrand")?.value || "";
    const model = document.getElementById("goCarModel")?.value || "";
    const year = document.getElementById("goCarYear")?.value || "";
    if (!brand) {
        alert("Lütfen önce araç markası seçiniz.");
        return;
    }
    activeVehicle = { brand, model, year };
    const infoStr = `${brand}${model && model !== "Diğer" ? " " + model : ""}${year ? " (" + year + ")" : ""}`;
    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl) titleEl.innerText = `${infoStr} — Uyumlu Ürünler`;
    const resultText = document.getElementById("resultText");
    if (resultText) resultText.innerHTML = `<strong>${infoStr}</strong> için ürünler listelenmiştir.`;
    const resultBox = document.getElementById("filterResult");
    if (resultBox) resultBox.style.display = "flex";
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

window.applyGoCarFilter = applyGoCarFilter;

function bindSidebarFilters() {
    document.addEventListener("change", (e) => {
        const target = e.target;
        if (!target || target.type !== "checkbox") return;
        activeCategoryFilter = "";
        syncActiveCategoryIndicators("");
        renderCatalog();
    });

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                searchCatalog();
            }
        });
    }
}

function applySidebarFilters() {
    activeCategoryFilter = "";
    renderCatalog();
}

window.applySidebarFilters = applySidebarFilters;

function quickCategoryFilter(categoryName) {
    if (activeDetailProductId) closeProductDetail();
    activeCategoryFilter = "";
    syncActiveCategoryIndicators(categoryName);
    document.querySelectorAll('#categoryFilterList input[type="checkbox"]').forEach((cb) => {
        cb.checked = cb.value === categoryName;
    });
    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl && !activeVehicle.brand) titleEl.innerText = categoryName;
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

window.quickCategoryFilter = quickCategoryFilter;

function resetCatalogView() {
    if (activeDetailProductId) closeProductDetail();
    activeVehicle = { brand: "", model: "", year: "" };
    activeCategoryFilter = "";
    syncActiveCategoryIndicators("");

    ["brandSelect", "goCarBrand"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = "";
    });
    ["modelSelect", "goCarModel"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
            el.innerHTML = '<option value="">Model Seçiniz</option>';
            el.disabled = true;
        }
    });
    ["yearSelect", "goCarYear"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
            el.innerHTML = '<option value="">Yıl / Kasa Seçiniz</option>';
            el.disabled = true;
        }
    });
    ["searchInput", "goTopSearchInput"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = "";
    });
    if (document.getElementById("filterResult")) document.getElementById("filterResult").style.display = "none";
    if (document.getElementById("selectedVehicleTitle")) {
        document.getElementById("selectedVehicleTitle").innerText = "En Çok İncelenen Multimedya & Aksesuar Ürünleri";
    }
    document.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.checked = false;
    });
    renderCatalog();
}

window.resetCatalogView = resetCatalogView;

function searchCatalog() {
    if (activeDetailProductId) closeProductDetail();
    const typed = document.getElementById("searchInput")?.value.trim() || "";
    const topInput = document.getElementById("goTopSearchInput");
    if (topInput) topInput.value = typed;
    if (!typed) {
        resetCatalogView();
        return;
    }
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

window.searchCatalog = searchCatalog;

function ensureBrandsPopulated() {
    const brandNames = Object.keys(carData).sort((a, b) => a.localeCompare(b, "tr"));
    const opts = '<option value="">Marka Seçiniz</option>' + brandNames.map((b) => `<option value="${b}">${b}</option>`).join("");
    ["brandSelect", "goCarBrand"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = opts;
    });

    const prodBrandSelect = document.getElementById("prodBrand");
    if (prodBrandSelect) {
        prodBrandSelect.innerHTML = '<option value="Tüm Araçlar">Tüm Araçlar</option>' + brandNames.map((b) => `<option value="${b}">${b}</option>`).join("");
        prodBrandSelect.onchange = updatePanelModels;
    }
}

function updatePanelModels() {
    const brand = document.getElementById("prodBrand")?.value || "";
    const prodModelSelect = document.getElementById("prodModel");
    if (!prodModelSelect) return;
    prodModelSelect.innerHTML = '<option value="Tümü">Tüm Modeller</option>' + (carData[brand] || []).map((m) => `<option value="${m}">${m}</option>`).join("");
}

function updateModels() {
    const brand = document.getElementById("brandSelect")?.value || "";
    const modelSelect = document.getElementById("modelSelect");
    const yearSelect = document.getElementById("yearSelect");
    if (!modelSelect) return;
    modelSelect.innerHTML = '<option value="">Model Seçiniz</option>';
    if (yearSelect) {
        yearSelect.innerHTML = '<option value="">Yıl Seçiniz</option>';
        yearSelect.disabled = true;
    }
    if (brand && carData[brand]) {
        modelSelect.disabled = false;
        carData[brand].forEach((m) => {
            modelSelect.innerHTML += `<option value="${m}">${m}</option>`;
        });
        modelSelect.innerHTML += '<option value="Diğer">Diğer / Tüm Modeller</option>';
    } else {
        modelSelect.disabled = true;
    }
}

window.updateModels = updateModels;

function enableYears() {
    const brandVal = document.getElementById("brandSelect")?.value || "";
    const modelVal = document.getElementById("modelSelect")?.value || "";
    const yearSelect = document.getElementById("yearSelect");
    if (!yearSelect) return;
    yearSelect.innerHTML = '<option value="">Yıl / Kasa Seçiniz</option>';
    if (modelVal) {
        yearSelect.disabled = false;
        const ranges = MODEL_YEAR_RANGES?.[brandVal]?.[modelVal] || YEAR_RANGES;
        ranges.forEach((r) => {
            yearSelect.innerHTML += `<option value="${r}">${r}</option>`;
        });
    } else {
        yearSelect.disabled = true;
    }
}

window.enableYears = enableYears;

function filterVehicle() {
    const brand = document.getElementById("brandSelect")?.value || "";
    const model = document.getElementById("modelSelect")?.value || "";
    const year = document.getElementById("yearSelect")?.value || "";
    if (!brand) {
        alert("Lütfen önce araç markası seçiniz.");
        return;
    }
    activeVehicle = { brand, model, year };
    const infoStr = `${brand}${model && model !== "Diğer" ? " " + model : ""}${year ? " (" + year + ")" : ""}`;
    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl) titleEl.innerText = `${infoStr} — Uyumlu Ürünler`;
    const resultText = document.getElementById("resultText");
    if (resultText) resultText.innerHTML = `<strong>${infoStr}</strong> için ürünler listelenmiştir.`;
    const resultBox = document.getElementById("filterResult");
    if (resultBox) resultBox.style.display = "flex";
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

window.filterVehicle = filterVehicle;

function getProductsData() {
    const storageKey = "guven_oto_products_v26";
    let list = [];
    try {
        list = JSON.parse(localStorage.getItem(storageKey)) || [...defaultProducts];
    } catch (e) {
        list = [...defaultProducts];
    }
    return list.filter((item) => !removedCategories.includes(item.category));
}

function saveProductsData(list) {
    localStorage.setItem("guven_oto_products_v26", JSON.stringify(list.filter((item) => !removedCategories.includes(item.category))));
}

function normalizeYearGroup(yearVal) {
    if (!yearVal || yearVal === "Tümü" || YEAR_RANGES.includes(yearVal)) return yearVal || "";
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

function categoryMatchesCheckbox(itemCategory, checkedCategories) {
    if (!checkedCategories || checkedCategories.length === 0) return true;
    const cat = String(itemCategory || "").toLowerCase();
    return checkedCategories.some((chk) => {
        const c = String(chk || "").toLowerCase();
        if (c === "multimedya") {
            return cat === "multimedya" || cat.includes("android") || cat.includes("tesla");
        }
        return cat === c;
    });
}

function yearMatchesCheckbox(itemYearGroup, checkedYears) {
    if (!checkedYears || checkedYears.length === 0) return true;
    if (itemYearGroup === "Tümü") return true;
    const normalized = normalizeYearGroup(itemYearGroup);
    return checkedYears.includes(normalized) || checkedYears.includes(itemYearGroup);
}

function renderCatalog() {
    const grid = document.getElementById("catalogGrid");
    if (!grid) return;
    const allProducts = getProductsData();

    const checkedCategories = Array.from(document.querySelectorAll('#categoryFilterList input:checked')).map((c) => c.value);
    const checkedYears = Array.from(document.querySelectorAll('#yearFilterList input:checked')).map((c) => c.value);
    const searchQuery = document.getElementById("searchInput")?.value.trim().toLowerCase() || "";

    const filtered = allProducts.filter((item) => {
        const isUniversal = item.brand === "Tüm Araçlar";
        if (activeVehicle.brand && !isUniversal && item.brand.toLowerCase() !== activeVehicle.brand.toLowerCase()) return false;
        if (activeVehicle.model && activeVehicle.model !== "Diğer" && !isUniversal && item.model && item.model.toLowerCase() !== "tümü" && item.model.toLowerCase() !== activeVehicle.model.toLowerCase()) return false;
        if (activeVehicle.year && !isUniversal) {
            const sYg = normalizeYearGroup(activeVehicle.year);
            const iYg = normalizeYearGroup(item.yearGroup);
            if (sYg && iYg && iYg !== "Tümü" && iYg !== sYg) return false;
        }
        if (activeCategoryFilter && String(item.category || "").toLowerCase() !== String(activeCategoryFilter).toLowerCase()) return false;
        if (!categoryMatchesCheckbox(item.category, checkedCategories)) return false;
        if (!yearMatchesCheckbox(item.yearGroup, checkedYears)) return false;
        if (searchQuery && !`${item.code || ""} ${item.title} ${item.brand} ${item.model} ${item.category}`.toLowerCase().includes(searchQuery)) return false;
        return true;
    });

    const badge = document.getElementById("productCountBadge");
    if (badge) badge.innerText = `(${filtered.length})`;

    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl && !activeVehicle.brand) {
        if (checkedCategories.length === 1) {
            titleEl.innerText = checkedCategories[0];
        } else if (checkedCategories.length > 1) {
            titleEl.innerText = checkedCategories.join(" • ");
        } else {
            titleEl.innerText = "En Çok İncelenen Multimedya & Aksesuar Ürünleri";
        }
    }

    grid.innerHTML = filtered.length === 0
        ? `<div style="grid-column:1/-1;background:#FFFFFF;padding:28px;border-radius:12px;border:1px solid #E2E8F0;text-align:center;"><p style="color:#475569;margin-bottom:12px;">Seçili kriterlere uygun ürün bulunamadı.</p><button class="clear-all-btn" onclick="resetCatalogView()">Tüm Ürünleri Göster</button></div>`
        : filtered.map((item) => `
            <div class="catalog-card" onclick="openProductDetail('${item.id}')" style="cursor:pointer;">
                ${item.img ? `<div class="catalog-img-box"><img src="${assetUrl(item.img)}" alt="${item.title}"></div>` : ""}
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;">
                    <span style="font-size:10px;font-weight:800;color:#1D4ED8;background:#EFF6FF;padding:2px 8px;border-radius:6px;">${item.code || item.brand}</span>
                    <span style="font-size:10px;font-weight:700;color:#475569;background:#F1F5F9;padding:2px 8px;border-radius:6px;">${item.category}</span>
                </div>
                <p class="catalog-card-title">${item.title}</p>
                ${item.price ? `<span class="catalog-card-price">${item.price}</span>` : `<span style="font-size:12px;font-weight:600;color:#64748B;margin-top:auto;">Fiyat İçin Sorunuz</span>`}
            </div>
        `).join("");
}

function openProductDetail(productId) {
    const allProducts = getProductsData();
    const product = allProducts.find((p) => String(p.id) === String(productId));
    if (!product) return;

    activeDetailProductId = product.id;
    activeGalleryIndex = 0;

    const detailEl = document.getElementById("urunDetayAlani");
    const catalogEl = document.getElementById("katalog-alani");
    if (catalogEl) catalogEl.style.display = "none";
    if (!detailEl) return;

    const gallery = Array.isArray(product.gallery) && product.gallery.length
        ? product.gallery
        : (product.img ? [product.img] : []);

    const isMultimedia = /multimedya|android|tesla/i.test(product.category || "") || /carplay|android/i.test(product.title || "");

    const specs = isMultimedia
        ? [
            { label: "Bağlantı", value: "Kablosuz CarPlay & Android Auto" },
            { label: "Ekran & Panel", value: "HD Dokunmatik IPS Ekran" },
            { label: "Kamera Desteği", value: "Geri Görüş Kamerası Uyumlu" },
            { label: "Entegrasyon", value: "Direksiyon Kumanda & CAN-Bus Uyumlu" },
            { label: "Montaj Tipi", value: "Araca Özel Soket / Kalıp Uyumlu" }
        ]
        : [
            { label: "Marka / Model", value: `${product.brand} • ${product.model || "Tümü"}` },
            { label: "Yıl / Kasa", value: product.yearGroup || "Tümü" },
            { label: "Kategori", value: product.category || "Genel" },
            { label: "Uygulama", value: "Araca Özel Kalıp / Profesyonel Uyum" }
        ];

    detailEl.style.display = "block";
    detailEl.innerHTML = `
        <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;padding:20px;box-shadow:0 8px 24px rgba(15,23,42,0.05);">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-bottom:14px;margin-bottom:18px;border-bottom:1px solid #F1F5F9;">
                <button type="button" onclick="closeProductDetail()" style="background:#F1F5F9;color:#0F172A;border:1px solid #CBD5E1;border-radius:8px;padding:8px 14px;font-size:13px;cursor:pointer;">← Kataloga Dön</button>
                <span style="font-size:12px;color:#64748B;">Taslak Ürün Sayfası • Kod: <strong>${product.code || product.id}</strong></span>
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px;align-items:start;">
                <div>
                    <div style="position:relative;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;min-height:280px;display:flex;align-items:center;justify-content:center;padding:16px;overflow:hidden;">
                        ${gallery.length
                            ? `<img id="pdMainStageImg" src="${assetUrl(gallery[activeGalleryIndex])}" alt="${product.title}" style="max-height:260px;max-width:100%;object-fit:contain;">`
                            : `<div style="text-align:center;color:#64748B;padding:24px;">
                                <div style="font-size:38px;margin-bottom:8px;">📺</div>
                                <div style="font-size:13px;">Taslak Görsel Alanı</div>
                                <div style="font-size:11px;color:#94A3B8;margin-top:4px;">${product.brand} — ${product.category}</div>
                               </div>`
                        }
                        ${gallery.length > 1 ? `
                            <button type="button" onclick="stepDetailGallery(-1)" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);background:rgba(15,23,42,0.72);color:#fff;border:none;border-radius:8px;width:32px;height:32px;cursor:pointer;">❮</button>
                            <button type="button" onclick="stepDetailGallery(1)" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:rgba(15,23,42,0.72);color:#fff;border:none;border-radius:8px;width:32px;height:32px;cursor:pointer;">❯</button>
                        ` : ""}
                    </div>

                    ${gallery.length > 1 ? `
                        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
                            ${gallery.map((g, idx) => `
                                <button type="button" onclick="activeGalleryIndex=${idx};openProductDetail('${product.id}');" style="border:2px solid ${idx === activeGalleryIndex ? "#1D4ED8" : "#E2E8F0"};border-radius:8px;padding:4px;background:#fff;cursor:pointer;">
                                    <img src="${assetUrl(g)}" alt="Görsel ${idx + 1}" style="width:54px;height:42px;object-fit:contain;display:block;">
                                </button>
                            `).join("")}
                        </div>
                    ` : ""}
                </div>

                <div style="display:flex;flex-direction:column;gap:14px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <span style="font-size:11px;color:#1D4ED8;background:#EFF6FF;padding:4px 10px;border-radius:999px;">${product.brand}</span>
                        <span style="font-size:11px;color:#334155;background:#F1F5F9;padding:4px 10px;border-radius:999px;">${product.category}</span>
                        <span style="font-size:11px;color:#475569;background:#F8FAFC;border:1px solid #E2E8F0;padding:4px 10px;border-radius:999px;">Yıl / Kasa: ${product.yearGroup || "Tümü"}</span>
                    </div>

                    <h2 id="pdDraftTitle" style="margin:0;font-size:22px;line-height:1.25;color:#0F172A;">${product.title}</h2>

                    <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
                        <div>
                            <div style="font-size:11px;color:#64748B;">Fiyat & Stok Bilgisi</div>
                            <div style="font-size:18px;color:#1D4ED8;margin-top:2px;">${product.price || "Fiyat İçin İletişime Geçiniz"}</div>
                        </div>
                        <button type="button" onclick="alert('Taslak Ürün Kodu: ${product.code || product.id}\\nAraç: ${product.brand} ${product.model || ""}')" style="background:#1D4ED8;color:#FFFFFF;border:none;border-radius:8px;padding:10px 16px;font-size:13px;cursor:pointer;">Uyumluluk / Fiyat Sor</button>
                    </div>

                    <p id="pdDraftDesc" style="margin:0;font-size:13px;line-height:1.55;color:#475569;">
                        <strong>${product.brand}</strong> (${product.model || "Tüm Modeller"}) araçlar için hazırlanmış taslak ürün detayıdır. Ürün açıklaması, paket içeriği (çerçeve, soket, kamera, RAM/depolama bilgisi) ve güncel stok durumu bu alanda düzenlenebilir.
                    </p>

                    <div style="border-top:1px solid #F1F5F9;padding-top:12px;">
                        <div style="font-size:13px;color:#0F172A;margin-bottom:8px;">Öne Çıkan Özellikler (Taslak)</div>
                        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;">
                            ${specs.map((s) => `
                                <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:8px 10px;">
                                    <div style="font-size:11px;color:#64748B;">${s.label}</div>
                                    <div style="font-size:12px;color:#0F172A;margin-top:2px;">${s.value}</div>
                                </div>
                            `).join("")}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    detailEl.scrollIntoView({ behavior: "smooth" });
}

function closeProductDetail() {
    activeDetailProductId = null;
    const detailEl = document.getElementById("urunDetayAlani");
    const catalogEl = document.getElementById("katalog-alani");
    if (detailEl) {
        detailEl.style.display = "none";
        detailEl.innerHTML = "";
    }
    if (catalogEl) catalogEl.style.display = "";
}

window.closeProductDetail = closeProductDetail;

function stepDetailGallery(delta) {
    const product = getProductsData().find((p) => String(p.id) === String(activeDetailProductId));
    if (!product || !Array.isArray(product.gallery)) return;
    activeGalleryIndex = (activeGalleryIndex + delta + product.gallery.length) % product.gallery.length;
    openProductDetail(product.id);
}

window.stepDetailGallery = stepDetailGallery;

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
                img: gallery[0] || "",
                gallery
            });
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

window.deleteProductByIndex = deleteProductByIndex;

function injectBasicTypographyStyles() {
    if (!document.getElementById("guvenOtoPoppinsFont")) {
        const fontLink = document.createElement("link");
        fontLink.id = "guvenOtoPoppinsFont";
        fontLink.rel = "stylesheet";
        fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&display=swap";
        document.head.appendChild(fontLink);
    }

    if (document.getElementById("guvenOtoTypographyOverride")) return;
    const style = document.createElement("style");
    style.id = "guvenOtoTypographyOverride";
    style.textContent = `
        body, p, span, a, button, input, select, textarea, label, li, div {
            font-family: "Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
        }
        body {
            font-weight: 500;
        }
        button, .go-find-car-btn, .go-hero-cta, .go-corp-panel-btn {
            font-weight: 600;
        }
        h1, h2, h3, h4, h5, h6,
        .go-corp-brand-name,
        .go-corp-sidebar-title,
        .go-hero-title,
        #selectedVehicleTitle {
            font-family: "Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
            font-weight: 700;
        }
    `;
    document.head.appendChild(style);
}



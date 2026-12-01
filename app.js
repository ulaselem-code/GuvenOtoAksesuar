const staffPasswords = {
    "Dükkan Sahibi": "1234",
    "Personel": "1234"
};

// Türkiye'de bulunan otomobil, SUV ve hafif ticari markalar ve modelleri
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

const MODEL_YEAR_RANGES = {
    "Volkswagen": {
        "Amarok": ["2022 -", "2010-2022"]
    }
};

const YEAR_RANGES = [
    "2024 -",
    "2022 -",
    "2016-2023",
    "2010-2022",
    "2007-2015",
    "2001-2006"
];

const removedCategories = ["3D Paspas", "Bagaj Havuzu", "Krom Aksesuar", "Kaput Rüzgarlığı", "Krom Paspas"];

const CATEGORY_MOCKUP_IMAGES = {
    "Yan Basamak": encodeURI("yan basamak.webp"),
    "Dodik": encodeURI("dodik.webp"),
    "Multimedya": encodeURI("10 inch.webp"),
    "Body Kit": encodeURI("body kit.webp"),
    "Araç Aksesuarları": encodeURI("araç aksesuarları.webp"),
    "Oto Yıkama": encodeURI("oto yıkama.webp"),
    "Cam Kireç Temizliği": encodeURI("kireç.webp"),
    "Ön Korumalar": encodeURI("ön koruma .webp"),
    "Arka Korumalar": encodeURI("arka koruma.webp"),
    "Tavan Çıtaları": encodeURI("tavan ürünleri.webp")
};

const androidShowcaseData = [
    {
        img: encodeURI("9 inch.webp"),
        label: "9 İNÇ ANDROİD MULTİMEDYA"
    },
    {
        img: encodeURI("10 inch.webp"),
        label: "10 İNÇ ANDROİD MULTİMEDYA"
    },
    {
        img: encodeURI("tesla.webp"),
        label: "TESLA EKRAN ANDROİD MULTİMEDYA"
    }
];

let androidShowcaseIndex = 0;

const amarokProducts = [
    // --- VW AMAROK 2010-2022 ---
    { id: 1001, code: "AMK-1001", title: "VW Amarok Omback V2 Sürgülü Bagaj Kapama Siyah 2011-2022 Arası", brand: "Volkswagen", model: "Amarok", category: "Rollback / Bagaj Kapama", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-omback-v2-surgulu-bagaj-kapama-siyah.webp" },
    { id: 1002, code: "AMK-1002", title: "VW Amarok E-Omback Elektrikli Sürgülü Bagaj Kapama Siyah 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Rollback / Bagaj Kapama", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-e-omback-elektrikli-surgulu-bagaj-kapama-siyah.webp" },
    { id: 1003, code: "AMK-1003", title: "VW Amarok Sideline Yan Basamak Siyah 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-sideline-yan-basamak-siyah.webp" },
    { id: 1004, code: "AMK-1004", title: "VW Amarok Sideline Yan Basamak Alüminyum 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-sideline-yan-basamak-aluminyum.webp" },
    { id: 1005, code: "AMK-1005", title: "VW Amarok Sideline Yan Basamak Krom 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-sideline-yan-basamak-krom.webp" },
    { id: 1006, code: "AMK-1006", title: "VW Amarok Omcap Yan Kapak Rafı Sol Taraf 1 Adet 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-omcap-yan-kapak-rafi-sol.webp" },
    { id: 1007, code: "AMK-1007", title: "VW Amarok Dakar Çeki Demiri 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Çeki Demiri", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-dakar-ceki-demiri.webp" },
    { id: 1008, code: "AMK-1008", title: "VW Amarok Omcap Kapalı Kabin Paslanmaz Çelik 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-omcap-kapali-kabin-paslanmaz-celik.webp" },
    { id: 1009, code: "AMK-1009", title: "VW Amarok Omcap Camlı Kabin Camp Paslanmaz Çelik 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-omcap-camli-kabin-camp-paslanmaz-celik.webp" },
    { id: 1010, code: "AMK-1010", title: "VW Amarok Omcap Camlı Kabin Paslanmaz Çelik Sürgülü Yan Camlar 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-omcap-camli-kabin-surgulu-yan-camlar.webp" },
    { id: 1011, code: "AMK-1011", title: "VW Amarok Omcap Camlı Kabin Paslanmaz Çelik 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-omcap-camli-kabin-paslanmaz-celik.webp" },
    { id: 1012, code: "AMK-1012", title: "VW Amarok Dakar Kasa Üstü Ara Atkı 2 Parça 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ara Atkılar", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-dakar-kasa-ustu-ara-atki-2.webp" },
    { id: 1013, code: "AMK-1013", title: "VW Amarok Dakar Rollbar Kısa 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Rollback / Bagaj Kapama", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-dakar-rollbar-kisa.webp" },
    { id: 1014, code: "AMK-1014", title: "VW Amarok Nevada Yan Basamak Siyah 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-nevada-yan-basamak-siyah.webp" },
    { id: 1015, code: "AMK-1015", title: "VW Amarok Orijinal Oluklu Ara Atkı Siyah 2 Parça 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ara Atkılar", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-orijinal-oluklu-ara-atki-siyah-2.webp" },
    { id: 1016, code: "AMK-1016", title: "VW Amarok Orijinal Oluklu Ara Atkı Gri 2 Parça 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ara Atkılar", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-orijinal-oluklu-ara-atki-gri-2.webp" },
    { id: 1017, code: "AMK-1017", title: "VW Amarok Dakar Sepetli Rollbar V2 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Rollback / Bagaj Kapama", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-dakar-sepetli-rollbar-v2.webp" },
    { id: 1018, code: "AMK-1018", title: "VW Amarok Dakar Rollbar V2 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Rollback / Bagaj Kapama", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-dakar-rollbar-v2.webp" },
    { id: 1019, code: "AMK-1019", title: "VW Amarok Çamurluk Dodikleri Vidalı AdBlue 4 Parça 2017-2022 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-camurluk-dodikleri-vidali-adblue-4.webp" },
    { id: 1020, code: "AMK-1020", title: "VW Amarok Çamurluk Dodikleri AdBlue 4 Parça 2017-2022 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-camurluk-dodikleri-adblue-4.webp" },
    { id: 1021, code: "AMK-1021", title: "VW Amarok Bagaj Kapağı Dodik 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-bagaj-kapagi-dodik.webp" },
    { id: 1022, code: "AMK-1022", title: "VW Amarok Kapı Eşiği Abs 4 Parça 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Kaput & Gövde Aksesuarları", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-kapi-esigi-abs-4.webp" },
    { id: 1023, code: "AMK-1023", title: "VW Amarok Opa Yan Basamak Siyah 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-opa-yan-basamak-siyah.webp" },
    { id: 1024, code: "AMK-1024", title: "VW Amarok Opa Yan Basamak Gri 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-opa-yan-basamak-gri.webp" },
    { id: 1025, code: "AMK-1025", title: "VW Amarok Dakar Yan Basamak Siyah V1 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-dakar-yan-basamak-siyah-v1.webp" },
    { id: 1026, code: "AMK-1026", title: "VW Amarok Dakar Çadır Rollbarı Bed Rack 2016-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Rollback / Bagaj Kapama", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-dakar-cadir-rollbari-bed-rack.webp" },
    { id: 1027, code: "AMK-1027", title: "VW Amarok Kasa Kenar Koruma 3 Parça Abs 2012-2017 Arası", brand: "Volkswagen", model: "Amarok", category: "Kasa Havuzu & Koruma", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-kasa-kenar-koruma-3-abs.webp" },
    { id: 1028, code: "AMK-1028", title: "VW Amarok Dakar V2 Çelik Arka Tampon Ledli Sensörlü-Sensörsüz 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Arka Korumalar", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-dakar-v2-celik-arka-tampon-ledli.webp" },
    { id: 1029, code: "AMK-1029", title: "VW Amarok Yarasa Kapı Dodik Seti 6 Parça 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-yarasa-kapi-dodik-seti-6.webp" },
    { id: 1030, code: "AMK-1030", title: "VW Amarok Dakar Yan Basamak Siyah V2 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-dakar-yan-basamak-siyah-v2.webp" },
    { id: 1031, code: "AMK-1031", title: "VW Amarok Dakar Yan Basamak Siyah V1 Ledli 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-dakar-yan-basamak-siyah-v1-ledli.webp" },
    { id: 1032, code: "AMK-1032", title: "VW Amarok Dragon Ön Kaput Koruyucu 3 Parça 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Kaput & Gövde Aksesuarları", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-dragon-on-kaput-koruyucu-3.webp" },
    { id: 1033, code: "AMK-1033", title: "VW Amarok Dakar Çelik Ön Tampon Sensörlü-Sensörsüz 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ön Korumalar", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-dakar-celik-on-tampon.webp" },
    { id: 1034, code: "AMK-1034", title: "VW Amarok Siyah Ara Atkı Bold Bar 2 Parça 110-132cm 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ara Atkılar", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-siyah-ara-atki-bold-bar-110-132cm.webp" },
    { id: 1035, code: "AMK-1035", title: "VW Amarok Gri Ara Atkı Bold Bar 2 Parça 110-132cm 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ara Atkılar", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-gri-ara-atki-bold-bar-110-132cm.webp" },
    { id: 1036, code: "AMK-1036", title: "VW Amarok Dakar Yan Koruma Siyah V2 Ledli 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-dakar-yan-koruma-siyah-v2-ledli.webp" },
    { id: 1037, code: "AMK-1037", title: "VW Amarok Ön Kaput Scoop 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Kaput & Gövde Aksesuarları", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-on-kaput-scoop.webp" },
    { id: 1038, code: "AMK-1038", title: "VW Amarok Dakar Ön Tampon Çamurluk Ucu Siyah 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ön Korumalar", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-dakar-on-tampon-camurluk-ucu-siyah.webp" },
    { id: 1039, code: "AMK-1039", title: "VW Amarok Faba Yan Basamak Gri 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-faba-yan-basamak-gri.webp" },
    { id: 1040, code: "AMK-1040", title: "VW Amarok Faba Yan Basamak Siyah 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-faba-yan-basamak-siyah.webp" },
    { id: 1041, code: "AMK-1041", title: "VW Amarok Kapı Dodik Seti Abs 6 Parça 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-kapi-dodik-seti-abs-6.webp" },
    { id: 1042, code: "AMK-1042", title: "VW Amarok Çamurluk Dodik Seti (19 cm Depo Kapaklı) Vidalı Abs 4 Parça 2012-2017 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-camurluk-dodik-19cm-vidali-4.webp" },
    { id: 1043, code: "AMK-1043", title: "VW Amarok Çamurluk Dodik Seti (19 cm Depo Kapaklı) Abs 4 Parça 2012-2017 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-camurluk-dodik-19cm-4.webp" },
    { id: 1044, code: "AMK-1044", title: "VW Amarok Jaguar Ön Koruma 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Ön Korumalar", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-jaguar-on-koruma.webp" },
    { id: 1045, code: "AMK-1045", title: "VW Amarok Dodik Seti Ledli Mat Siyah Depo Kapağı 23 cm Vidalı 4 Parça 2010-2021 Arası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2010-2022", price: "", oldPrice: "", discount: "", img: "amarok-dodik-seti-ledli-mat-siyah-23cm-vidali-4.webp" },

    // --- VW AMAROK 2022 - (GİTHUB DOSYA ADLARIYLA BİREBİR) ---
    { id: 2001, code: "AMK-2001", title: "VW Amarok Sideline Yan Basamak Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-sideline-yan-basamak-siyah-2022-ve-sonrasi-147708-19-B.webp" },
    { id: 2002, code: "AMK-2002", title: "VW Amarok Sideline Yan Basamak Alüminyum 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-sideline-yan-basamak-aluminyum-2022-ve-sonrasi-147666-19-B.webp" },
    { id: 2003, code: "AMK-2003", title: "VW Amarok Sideline Yan Basamak Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-sideline-yan-basamak-krom-2022-ve-sonrasi-147624-19-B.webp" },
    { id: 2004, code: "AMK-2004", title: "VW Amarok Omcap Kapalı Kabin Paslanmaz Çelik 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-omcap-kapali-kabin-paslanmaz-celik-2022-ve-sonrasi-137721-17-B.webp" },
    { id: 2005, code: "AMK-2005", title: "VW Amarok Omcap Yan Kapak Rafı Sol Taraf 1 Adet 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-omcap-yan-kapak-rafi-sol-taraf-1-adet-2022-ve-sonrasi-142124-18-B.webp" },
    { id: 2006, code: "AMK-2006", title: "VW Amarok Dakar Çeki Demiri 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Çeki Demiri", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-dakar-ceki-demiri-2022-ve-sonrasi-141075-18-B.webp" },
    { id: 2007, code: "AMK-2007", title: "VW Amarok Kasa İç Havuzu 5 Parça Set 2023 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Kasa Havuzu & Koruma", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-kasa-ic-havuzu-5-parca-set-2023-ve-sonrasi-140303-18-B.webp" },
    { id: 2008, code: "AMK-2008", title: "VW Amarok Kasa İç Havuzu Taban 2023 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Kasa Havuzu & Koruma", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "kasa-ic-havuzu-1-parca-taban-plastik-140302-18-B.webp" },
    { id: 2009, code: "AMK-2009", title: "VW Amarok Solid Tavan Çıtası Yapıştırma Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Tavan Çıtaları", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-solid-tavan-citasi-yapistirma-siyah-2022-ve-sonrasi-138012-17-B.webp" },
    { id: 2010, code: "AMK-2010", title: "VW Amarok Solid Tavan Çıtası Yapıştırma Gri 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Tavan Çıtaları", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-solid-tavan-citasi-yapistirma-gri-2022-ve-sonrasi-138015-17-B.webp" },
    { id: 2011, code: "AMK-2011", title: "VW Amarok Kasa Sızdırmazlık Kiti 4 Parça 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Kasa Havuzu & Koruma", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-kasa-sizdirmazlik-kiti-4-parca-2022-ve-sonrasi-138021-17-B.webp" },
    { id: 2012, code: "AMK-2012", title: "VW Amarok Texas Ön Alt Koruma Çap:76 Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Ön Korumalar", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-texas-on-alt-koruma-cap76-krom-2022-ve-sonrasi-138768-15-B.webp" },
    { id: 2013, code: "AMK-2013", title: "VW Amarok Dakar V2 Çelik Arka Tampon Ledli Kör Nokta Sistemi Özel Tasarım 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Arka Korumalar", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: encodeURI("VW Amarok Dakar V2 Çelik Arka Tampon Ledli Kör Nokta Sistemi Özel Tasarım 2022 ve Sonrası.webp") },
    { id: 2014, code: "AMK-2014", title: "VW Amarok Omcap Camlı Kabin Camp Paslanmaz Çelik 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-omcap-camli-kabin-camp-paslanmaz-celik-2022-ve-sonrasi-132800-17-B.webp" },
    { id: 2015, code: "AMK-2015", title: "VW Amarok Omcap Camlı Kabin Paslanmaz Çelik Sürgülü Yan Camlar 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Pick-Up Cabin", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-omcap-camli-kabin-paslanmaz-celik-surgulu-yan-camlar-2022-ve-sonrasi-132770-17-B.webp" },
    { id: 2016, code: "AMK-2016", title: "VW Amarok Solid Tavan Çıtası Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Tavan Çıtaları", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-solid-tavan-citasi-siyah-2022-ve-sonrasi-130683-17-B.webp" },
    { id: 2017, code: "AMK-2017", title: "VW Amarok Solid Tavan Çıtası Alüminyum 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Tavan Çıtaları", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-solid-tavan-citasi-aluminyum-2022-ve-sonrasi-130679-17-B.webp" },
    { id: 2018, code: "AMK-2018", title: "VW Amarok Dakar Kasa Üstü Ara Atkı 2 Parça Siyah 130-177cm 2023 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Ara Atkılar", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-dakar-kasa-ustu-ara-atki-2-parca-siyah-130-177cm-2023-ve-sonrasi-129975-16-B.webp" },
    { id: 2019, code: "AMK-2019", title: "VW Amarok Omback Sürgülü Bagaj Kapama Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Rollback / Bagaj Kapama", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-omback-surgulu-bagaj-kapama-siyah-2022-ve-sonrasi-128684-16-B.webp" },
    { id: 2020, code: "AMK-2020", title: "VW Amarok Dakar Yan Basamak Siyah V2 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-dakar-yan-basamak-siyah-v2-2022-ve-sonrasi-127417-16-B.webp" },
    { id: 2021, code: "AMK-2021", title: "VW Amarok Dakar Yan Basamak Siyah V2 Ledli 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-dakar-yan-basamak-siyah-v2-ledli-2022-ve-sonrasi-127288-16-B.webp" },
    {
        id: 2022,
        code: "AMK-2022",
        title: "VW Amarok Dakar Yan Basamak Siyah V1 2022 ve Sonrası",
        brand: "Volkswagen",
        model: "Amarok",
        category: "Yan Basamak",
        yearGroup: "2022 -",
        price: "",
        oldPrice: "",
        discount: "",
        img: "vw-amarok-dakar-yan-basamak-siyah-v1-2022-ve-sonrasi-127635-16-B.webp",
        gallery: [
            "vw-amarok-dakar-yan-basamak-siyah-v1-2022-ve-sonrasi-127635-16-B.webp",
            "omsa-vw-amarok-dakar-yan-basamak-siyah-v1-2022-ve-sonrasi-127640-16-B.webp"
        ]
    },
    { id: 2023, code: "AMK-2023", title: "VW Amarok Dakar Yan Basamak Siyah V1 Ledli 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-dakar-yan-basamak-siyah-v1-ledli-2022-ve-sonrasi-127533-16-B.webp" },
    { id: 2024, code: "AMK-2024", title: "VW Amarok Yarasa Kapı Dodik Seti 6 Parça 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-yarasa-kapi-ustu-dodik-seti-6-parca-2022-ve-sonrasi-123834-16-B.webp" },
    { id: 2025, code: "AMK-2025", title: "VW Amarok Kapı Dodik Seti 4 Parça 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Dodik", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-kapi-dodik-seti-4-parca-2022-ve-sonrasi-123828-16-B.webp" },
    { id: 2026, code: "AMK-2026", title: "VW Amarok Bagaj Kapağı Amortisörü 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Bagaj Amortisörü", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-bagaj-kapagi-amortisoru-2022-ve-sonrasi-125727-15-B.webp" },
    { id: 2027, code: "AMK-2027", title: "VW Amarok Texas Ön Alt Koruma Çap:76 Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Ön Korumalar", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-texas-on-alt-koruma-cap76-siyah-2022-ve-sonrasi-123800-15-B.webp" },
    { id: 2028, code: "AMK-2028", title: "VW Amarok Amazon Siyah Yan Basamak Çap:76 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-amazon-siyah-yan-basamak-cap76-2022-ve-sonrasi-120360-15-B.webp" },
    { id: 2029, code: "AMK-2029", title: "VW Amarok Amazon Krom Yan Basamak Çap:76 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-amazon-krom-yan-basamak-cap76-2022-ve-sonrasi-120364-15-B.webp" },
    { id: 2030, code: "AMK-2030", title: "VW Amarok Amazon Arka Koruma Çap:76 Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Arka Korumalar", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-amazon-arka-basamak-cap76-siyah-2022-ve-sonrasi-120370-15-B.webp" },
    { id: 2031, code: "AMK-2031", title: "VW Amarok Amazon Arka Koruma Çap:76 Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Arka Korumalar", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-amazon-arka-basamak-cap76-krom-2022-ve-sonrasi-120369-15-B.webp" },
    { id: 2032, code: "AMK-2032", title: "VW Amarok Proside Yan Basamak Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-proside-yan-basamak-siyah-2022-ve-sonrasi-119922-15-B.webp" },
    { id: 2033, code: "AMK-2033", title: "VW Amarok Proside Yan Basamak Alüminyum 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-proside-yan-basamak-aluminyum-2022-ve-sonrasi-119924-15-B.webp" },
    { id: 2034, code: "AMK-2034", title: "VW Amarok Proside Yan Basamak Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-proside-yan-basamak-krom-2022-ve-sonrasi-119927-15-B.webp" },
    { id: 2035, code: "AMK-2035", title: "VW Amarok Blackline Yan Basamak Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-blackline-yan-basamak-siyah-2022-ve-sonrasi-119905-15-B.webp" },
    { id: 2036, code: "AMK-2036", title: "VW Amarok Blackline Yan Basamak Alüminyum 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-blackline-yan-basamak-aluminyum-2022-ve-sonrasi-119902-15-B.webp" },
    { id: 2037, code: "AMK-2037", title: "VW Amarok Blackline Yan Basamak Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", oldPrice: "", discount: "", img: "vw-amarok-blackline-yan-basamak-krom-2022-ve-sonrasi-119899-15-B.webp" }
];

const defaultProducts = [
    ...amarokProducts,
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
        img: "passat.webp",
        description: "Passat B8 kasa ile birebir uyumlu soketli Android multimedya sistemi. Kablosuz Apple CarPlay ve Android Auto desteği sunar.",
        features: ["Kablosuz CarPlay & Android Auto", "Direksiyon kumandası uyumu", "Geri görüş kamerası girişi"]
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

const SHOWCASE_CATEGORIES = [
    "Multimedya",
    "Yan Basamak",
    "Dodik",
    "Pick-Up Cabin",
    "Rollback / Bagaj Kapama",
    "Ara Atkılar",
    "Kasa Havuzu & Koruma",
    "Bagaj Amortisörü",
    "Çeki Demiri",
    "Ön Korumalar",
    "Arka Korumalar",
    "Tavan Çıtaları",
    "Kaput & Gövde Aksesuarları"
];

let activeVehicle = { brand: "", model: "", year: "" };
let activeShowcaseBrand = "";
let showcaseSort = "recommended";
let favoriteIds = new Set(JSON.parse(localStorage.getItem("guven_oto_favs_v1") || "[]"));
let uploadedImageBase64 = "";

// Ürün detay durumu
let activeDetailProductId = null;
let activeGalleryIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
    try { injectShowcaseStyles(); } catch (e) {}
    try { ensureBrandsPopulated(); } catch (e) {}
    try { applyCategoryMockups(); } catch (e) {}
    try { replaceBrandsWithAndroidShowcase(); } catch (e) {}
    try { initCarousel("categoriesTrack", "nextBtn", "prevBtn"); } catch (e) {}
    try { renderCatalog(); } catch (e) {}
    try { handleFileInput(); } catch (e) {}
    try { bindModals(); } catch (e) {}
});

function injectShowcaseStyles() {
    if (document.getElementById("guvenOtoMockupStyles")) return;
    const style = document.createElement("style");
    style.id = "guvenOtoMockupStyles";
    style.textContent = `
        #categoriesTrack .category-card .circle-img {
            overflow: hidden !important;
            background: #FFFFFF !important;
            border: 1px solid #E2E8F0 !important;
            padding: 0 !important;
        }
        #categoriesTrack .category-card .circle-img img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            display: block;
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
            letter-spacing: 0.3px;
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
            transition: transform 0.15s ease, background-color 0.15s ease;
            z-index: 5;
        }
        .nav-arrow:hover {
            background: #EFF6FF;
            transform: translateY(-50%) scale(1.05);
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
            letter-spacing: 0.4px;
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
            transition: transform 0.15s ease, background-color 0.15s ease;
        }
        .thumb-dot.active {
            background: #0047AB;
            transform: scale(1.2);
        }
    `;
    document.head.appendChild(style);
}

function applyCategoryMockups() {
    document.querySelectorAll("#categoriesTrack .category-card").forEach(card => {
        const name = card.querySelector(".category-name")?.textContent?.trim();
        const imgSrc = name ? CATEGORY_MOCKUP_IMAGES[name] : "";
        if (!imgSrc) return;

        const circle = card.querySelector(".circle-img");
        if (circle) {
            circle.innerHTML = `<img src="${imgSrc}" alt="${name}">`;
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
            <button type="button" id="showcasePrev" class="nav-arrow prev" title="Önceki Ekran">❮</button>
            <button type="button" id="showcaseNext" class="nav-arrow next" title="Sonraki Ekran">❯</button>
            <div id="screenLabel" class="screen-label">${androidShowcaseData[0].label}</div>
        </div>
        <div class="showcase-thumbnails">
            ${androidShowcaseData.map((item, idx) => `
                <button type="button" class="thumb-dot ${idx === 0 ? "active" : ""}" data-index="${idx}" title="${item.label}"></button>
            `).join("")}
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

    prevBtn.addEventListener("click", () => {
        androidShowcaseIndex = (androidShowcaseIndex - 1 + androidShowcaseData.length) % androidShowcaseData.length;
        renderAndroidShowcase();
    });

    nextBtn.addEventListener("click", () => {
        androidShowcaseIndex = (androidShowcaseIndex + 1) % androidShowcaseData.length;
        renderAndroidShowcase();
    });

    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            const idx = parseInt(dot.getAttribute("data-index"), 10);
            if (Number.isNaN(idx)) return;
            androidShowcaseIndex = idx;
            renderAndroidShowcase();
        });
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

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === androidShowcaseIndex);
    });
}

function getProductGallery(item) {
    if (Array.isArray(item.gallery) && item.gallery.length > 0) {
        return item.gallery;
    }
    return [item.img].filter(Boolean);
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

    if (detailEl) {
        detailEl.style.display = "none";
        detailEl.innerHTML = "";
    }
    if (categoriesEl) categoriesEl.style.display = "";
    if (showcaseEl) showcaseEl.style.display = "";
    if (catalogEl) catalogEl.style.display = "";

    renderCatalog();
    catalogEl?.scrollIntoView({ behavior: "smooth" });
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
    const gallery = getProductGallery(product);
    if (idx < 0 || idx >= gallery.length) return;

    activeGalleryIndex = idx;
    renderProductDetailView(product, allProducts);
}

function toggleDetailAccordion(targetId, triggerBtn) {
    const body = document.getElementById(targetId);
    if (!body) return;
    const isOpen = body.classList.toggle("open");
    if (triggerBtn) {
        const sign = triggerBtn.querySelector(".pd-plus");
        if (sign) sign.textContent = isOpen ? "−" : "+";
    }
}

function renderProductDetailView(product, allProducts) {
    const detailEl = document.getElementById("urunDetayAlani");
    if (!detailEl) return;

    const gallery = getProductGallery(product);
    const currentImg = gallery[activeGalleryIndex] || gallery[0] || "";
    const codeText = product.code || `GVN-${String(product.id).slice(-4)}`;
    const waMsg = encodeURIComponent(`Merhaba Güven Oto, ${codeText} - "${product.title}" hakkında bilgi ve fiyat almak istiyorum.`);

    const descriptionText = product.description && product.description.trim()
        ? product.description.trim()
        : `${product.title} ürünü için uyumluluk, montaj ve stok bilgisi Güven Oto uzman ekibi tarafından sağlanmaktadır.`;

    const featuresList = Array.isArray(product.features) && product.features.length > 0
        ? product.features
        : [
            `Kategori: ${product.category}`,
            `Uyumlu Araç: ${product.brand}${product.model && product.model !== "Tümü" ? " " + product.model : ""}`,
            `Yıl Aralığı: ${product.yearGroup && product.yearGroup !== "Tümü" ? product.yearGroup : "Model yılına göre teyit edilir"}`,
            `Ürün Kodu: ${codeText}`
        ];

    const related = allProducts
        .filter(p => String(p.id) !== String(product.id) && (p.brand === product.brand || p.category === product.category))
        .slice(0, 5);

    const thumbsHtml = gallery.length > 1
        ? `
            <div class="pd-thumbs-row">
                ${gallery.map((gImg, idx) => `
                    <button type="button" class="pd-thumb-btn ${idx === activeGalleryIndex ? "active" : ""}" onclick="selectDetailGalleryIndex(${idx})">
                        <img src="${gImg}" alt="${product.title} görsel ${idx + 1}">
                    </button>
                `).join("")}
            </div>
        `
        : "";

    const arrowsHtml = gallery.length > 1
        ? `
            <button type="button" class="pd-nav-arrow prev" onclick="stepDetailGallery(-1)" title="Önceki Görsel">❮</button>
            <button type="button" class="pd-nav-arrow next" onclick="stepDetailGallery(1)" title="Sonraki Görsel">❯</button>
        `
        : "";

    const relatedHtml = related.length > 0
        ? `
            <div class="pd-related-section">
                <h3 class="pd-related-title">Diğer Ürünler</h3>
                <div class="pd-related-grid">
                    ${related.map(rel => `
                        <div class="pd-related-card" onclick="openProductDetail('${rel.id}')">
                            <img src="${rel.img}" alt="${rel.title}">
                            <p>${rel.title}</p>
                        </div>
                    `).join("")}
                </div>
            </div>
        `
        : "";

    detailEl.innerHTML = `
        <div class="pd-top-bar">
            <div class="pd-breadcrumb">
                <a href="#katalog-alani" onclick="closeProductDetail(); return false;">Katalog</a>
                <span> &gt; </span>
                <span>${product.title}</span>
            </div>
            <button type="button" class="pd-back-btn" onclick="closeProductDetail()">← Kataloga Dön</button>
        </div>

        <div class="pd-main-grid">
            <div>
                <div class="pd-stage-wrap">
                    <img src="${currentImg}" alt="${product.title}">
                    ${arrowsHtml}
                </div>
                ${thumbsHtml}
            </div>

            <div>
                <div class="pd-category-label">${product.category}</div>
                <h2 class="pd-title">${product.title}</h2>
                <div class="pd-code">${codeText}</div>

                ${product.price ? `
                    <div class="pd-price-line">
                        <span>${product.price}</span>
                        ${product.oldPrice ? `<span class="old">${product.oldPrice}</span>` : ""}
                    </div>
                ` : ""}

                <div class="pd-actions">
                    <a href="#iletisim" class="pd-btn-light">En Yakın Bayi / Servis Bilgisi</a>
                    <a href="https://wa.me/905000000000?text=${waMsg}" target="_blank" class="pd-btn-blue">WhatsApp'tan Bilgi & Fiyat Al</a>
                </div>

                <div class="pd-accordion-item">
                    <button type="button" class="pd-accordion-trigger" onclick="toggleDetailAccordion('pdDescBody', this)">
                        <span>Ürün Açıklaması</span>
                        <span class="pd-plus">+</span>
                    </button>
                    <div class="pd-accordion-body" id="pdDescBody">
                        <p>${descriptionText}</p>
                    </div>
                </div>

                <div class="pd-accordion-item">
                    <button type="button" class="pd-accordion-trigger" onclick="toggleDetailAccordion('pdFeatBody', this)">
                        <span>Özellikler</span>
                        <span class="pd-plus">+</span>
                    </button>
                    <div class="pd-accordion-body" id="pdFeatBody">
                        <ul>
                            ${featuresList.map(f => `<li>${f}</li>`).join("")}
                        </ul>
                    </div>
                </div>
            </div>
        </div>

        ${relatedHtml}
    `;
}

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
                mOpt.value = `${brand} ${model}`;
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

function quickBrandFilter(brandName) {
    if (activeDetailProductId) {
        const detailEl = document.getElementById("urunDetayAlani");
        const catalogEl = document.getElementById("katalog-alani");
        const categoriesEl = document.getElementById("kategoriler");
        const showcaseEl = document.getElementById("multimedyaVitrin");
        activeDetailProductId = null;
        if (detailEl) { detailEl.style.display = "none"; detailEl.innerHTML = ""; }
        if (categoriesEl) categoriesEl.style.display = "";
        if (showcaseEl) showcaseEl.style.display = "";
        if (catalogEl) catalogEl.style.display = "";
    }

    activeVehicle = { brand: brandName, model: "", year: "" };

    const brandSelect = document.getElementById("brandSelect");
    if (brandSelect) {
        brandSelect.value = brandName;
        updateModels();
    }

    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl) titleEl.innerText = `${brandName} — Parçalar & Hizmetler`;

    const resultBox = document.getElementById("filterResult");
    const resultText = document.getElementById("resultText");
    const waLink = document.getElementById("waLink");
    if (resultText) {
        resultText.innerHTML = `<strong>${brandName}</strong> için uyumlu parçalar ve yıkama/bakım hizmetleri aşağıda listelenmiştir.`;
    }
    if (waLink) {
        waLink.href = `https://wa.me/905000000000?text=${encodeURIComponent("Merhaba Güven Oto, " + brandName + " için parça ve hizmet bilgisi almak istiyorum.")}`;
    }
    if (resultBox) resultBox.style.display = "flex";

    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

function initCarousel(trackId, nextId, prevId) {
    const track = document.getElementById(trackId);
    const nextBtn = document.getElementById(nextId);
    const prevBtn = document.getElementById(prevId);
    if (!track || !nextBtn || !prevBtn) return;

    nextBtn.addEventListener("click", () => track.scrollBy({ left: 320, behavior: "smooth" }));
    prevBtn.addEventListener("click", () => track.scrollBy({ left: -320, behavior: "smooth" }));
}

function updateModels() {
    const brandEl = document.getElementById("brandSelect");
    const modelSelect = document.getElementById("modelSelect");
    const yearSelect = document.getElementById("yearSelect");
    if (!brandEl || !modelSelect) return;

    const brand = brandEl.value;
    modelSelect.innerHTML = '<option value="">Model Seçiniz</option>';
    if (yearSelect) {
        yearSelect.innerHTML = '<option value="">Yıl Seçiniz</option>';
        yearSelect.disabled = true;
    }

    if (brand && carData[brand]) {
        modelSelect.disabled = false;
        carData[brand].forEach(model => {
            const opt = document.createElement("option");
            opt.value = model;
            opt.textContent = model;
            modelSelect.appendChild(opt);
        });
        const otherOpt = document.createElement("option");
        otherOpt.value = "Diğer";
        otherOpt.textContent = "Diğer / Tüm Modeller";
        modelSelect.appendChild(otherOpt);
    } else {
        modelSelect.disabled = true;
    }
}

function enableYears() {
    const brandVal = document.getElementById("brandSelect")?.value || "";
    const modelEl = document.getElementById("modelSelect");
    const yearSelect = document.getElementById("yearSelect");
    if (!modelEl || !yearSelect) return;

    yearSelect.innerHTML = '<option value="">Yıl Seçiniz</option>';
    if (modelEl.value) {
        yearSelect.disabled = false;
        const customRanges = MODEL_YEAR_RANGES?.[brandVal]?.[modelEl.value];
        const rangesToUse = customRanges || YEAR_RANGES;
        rangesToUse.forEach(range => {
            const opt = document.createElement("option");
            opt.value = range;
            opt.textContent = range;
            yearSelect.appendChild(opt);
        });
    } else {
        yearSelect.disabled = true;
    }
}

function filterVehicle() {
    if (activeDetailProductId) {
        const detailEl = document.getElementById("urunDetayAlani");
        const catalogEl = document.getElementById("katalog-alani");
        const categoriesEl = document.getElementById("kategoriler");
        const showcaseEl = document.getElementById("multimedyaVitrin");
        activeDetailProductId = null;
        if (detailEl) { detailEl.style.display = "none"; detailEl.innerHTML = ""; }
        if (categoriesEl) categoriesEl.style.display = "";
        if (showcaseEl) showcaseEl.style.display = "";
        if (catalogEl) catalogEl.style.display = "";
    }

    const brand = document.getElementById("brandSelect")?.value || "";
    const model = document.getElementById("modelSelect")?.value || "";
    const year = document.getElementById("yearSelect")?.value || "";
    const resultBox = document.getElementById("filterResult");
    const resultText = document.getElementById("resultText");
    const waLink = document.getElementById("waLink");

    if (!brand) {
        alert("Lütfen önce araç markası seçiniz.");
        return;
    }

    activeVehicle = { brand, model, year };
    const titleStr = `${brand}${model && model !== "Diğer" ? " " + model : ""}${year ? " (" + year + ")" : ""} — Uyumlu Parçalar & Hizmetler`;
    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl) titleEl.innerText = titleStr;

    const infoStr = `${brand}${model && model !== "Diğer" ? " " + model : ""}${year ? " (" + year + ")" : ""}`;
    if (resultText) {
        resultText.innerHTML = `<strong>${infoStr}</strong> için multimedya, yan basamak, body kit, aksesuar ve yıkama hizmetleri listelenmiştir.`;
    }
    if (waLink) {
        waLink.href = `https://wa.me/905000000000?text=${encodeURIComponent("Merhaba Güven Oto, " + infoStr + " için parça ve hizmet bilgisi almak istiyorum.")}`;
    }
    if (resultBox) resultBox.style.display = "flex";

    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

function quickCategoryFilter(categoryName) {
    if (activeDetailProductId) {
        const detailEl = document.getElementById("urunDetayAlani");
        const catalogEl = document.getElementById("katalog-alani");
        const categoriesEl = document.getElementById("kategoriler");
        const showcaseEl = document.getElementById("multimedyaVitrin");
        activeDetailProductId = null;
        if (detailEl) { detailEl.style.display = "none"; detailEl.innerHTML = ""; }
        if (categoriesEl) categoriesEl.style.display = "";
        if (showcaseEl) showcaseEl.style.display = "";
        if (catalogEl) catalogEl.style.display = "";
    }

    activeShowcaseBrand = "";
    document.querySelectorAll('#categoryFilterList input[type="checkbox"]').forEach(cb => {
        cb.checked = (cb.value === categoryName);
    });
    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl && !activeVehicle.brand) {
        titleEl.innerText = categoryName;
    }
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

function applySidebarFilters() {
    renderCatalog();
}

function resetCatalogView() {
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

    activeVehicle = { brand: "", model: "", year: "" };
    activeShowcaseBrand = "";
    showcaseSort = "recommended";

    const brandSelect = document.getElementById("brandSelect");
    const modelSelect = document.getElementById("modelSelect");
    const yearSelect = document.getElementById("yearSelect");
    const searchInput = document.getElementById("searchInput");
    const filterResult = document.getElementById("filterResult");
    const titleEl = document.getElementById("selectedVehicleTitle");

    if (brandSelect) brandSelect.value = "";
    if (modelSelect) {
        modelSelect.innerHTML = '<option value="">Model Seçiniz</option>';
        modelSelect.disabled = true;
    }
    if (yearSelect) {
        yearSelect.innerHTML = '<option value="">Yıl Seçiniz</option>';
        yearSelect.disabled = true;
    }
    if (searchInput) searchInput.value = "";
    if (filterResult) filterResult.style.display = "none";
    if (titleEl) titleEl.innerText = "Tüm Parça, Aksesuar & Yıkama Hizmetleri";

    document.querySelectorAll('.sidebar-filters input[type="checkbox"]').forEach(cb => cb.checked = false);
    renderCatalog();
}

function searchCatalog() {
    if (activeDetailProductId) {
        const detailEl = document.getElementById("urunDetayAlani");
        const catalogEl = document.getElementById("katalog-alani");
        const categoriesEl = document.getElementById("kategoriler");
        const showcaseEl = document.getElementById("multimedyaVitrin");
        activeDetailProductId = null;
        if (detailEl) { detailEl.style.display = "none"; detailEl.innerHTML = ""; }
        if (categoriesEl) categoriesEl.style.display = "";
        if (showcaseEl) showcaseEl.style.display = "";
        if (catalogEl) catalogEl.style.display = "";
    }

    const typed = document.getElementById("searchInput")?.value.trim() || "";
    if (!typed) {
        resetCatalogView();
        return;
    }

    const lowerTyped = typed.toLowerCase();
    let matchedBrand = "";
    let matchedModel = "";

    for (const brand of Object.keys(carData)) {
        if (brand.toLowerCase() === lowerTyped) {
            matchedBrand = brand;
            break;
        }
        const foundModel = carData[brand].find(m =>
            m.toLowerCase() === lowerTyped ||
            `${brand} ${m}`.toLowerCase() === lowerTyped
        );
        if (foundModel) {
            matchedBrand = brand;
            matchedModel = foundModel;
            break;
        }
    }

    if (matchedBrand) {
        activeVehicle = { brand: matchedBrand, model: matchedModel, year: "" };
        const brandSelect = document.getElementById("brandSelect");
        if (brandSelect) {
            brandSelect.value = matchedBrand;
            updateModels();
            if (matchedModel) {
                const modelSelect = document.getElementById("modelSelect");
                if (modelSelect) {
                    modelSelect.value = matchedModel;
                    enableYears();
                }
            }
        }
        document.getElementById("searchInput").value = "";
        const titleEl = document.getElementById("selectedVehicleTitle");
        if (titleEl) {
            titleEl.innerText = `${matchedBrand}${matchedModel ? " " + matchedModel : ""} — Uyumlu Parçalar & Hizmetler`;
        }
    }

    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

function getProductsData() {
    const storageKey = "guven_oto_products_v13";
    const raw = localStorage.getItem(storageKey);
    let list = [];
    if (!raw) {
        list = [...defaultProducts];
    } else {
        try {
            list = JSON.parse(raw);
        } catch (e) {
            list = [...defaultProducts];
        }
    }
    const cleaned = list.filter(item => !removedCategories.includes(item.category));
    localStorage.setItem(storageKey, JSON.stringify(cleaned));
    return cleaned;
}

function saveProductsData(list) {
    const cleaned = list.filter(item => !removedCategories.includes(item.category));
    localStorage.setItem("guven_oto_products_v13", JSON.stringify(cleaned));
}

function normalizeYearGroup(yearVal) {
    if (!yearVal || yearVal === "Tümü") return yearVal || "";
    if (yearVal === "2010-2022" || yearVal === "2022 -") return yearVal;
    if (YEAR_RANGES.includes(yearVal)) return yearVal;
    const y = parseInt(yearVal, 10);
    if (!y) return yearVal;
    if (y >= 2024) return "2024 -";
    if (y >= 2016) return "2016-2023";
    if (y >= 2007) return "2007-2015";
    return "2001-2006";
}

function renderBrandShowcase(categoryName, allProducts, checkedYears, searchQuery) {
    const grid = document.getElementById("catalogGrid");
    const badge = document.getElementById("productCountBadge");
    const catalogLayout = document.getElementById("catalogLayout");
    const catalogSidebar = document.getElementById("catalogSidebar");

    if (catalogLayout) catalogLayout.style.gridTemplateColumns = "1fr";
    if (catalogSidebar) catalogSidebar.style.display = "none";

    const items = allProducts.filter(item => {
        if (item.category !== categoryName) return false;
        const isUniversal = (item.brand === "Tüm Araçlar");

        if (activeShowcaseBrand && item.brand.toLowerCase() !== activeShowcaseBrand.toLowerCase()) {
            return false;
        }
        if (activeVehicle.brand && !isUniversal && item.brand.toLowerCase() !== activeVehicle.brand.toLowerCase()) {
            return false;
        }
        if (activeVehicle.model && activeVehicle.model !== "Diğer" && !isUniversal && item.model && item.model.toLowerCase() !== "tümü" && item.model.toLowerCase() !== activeVehicle.model.toLowerCase()) {
            return false;
        }
        if (activeVehicle.year && !isUniversal) {
            const selectedYg = normalizeYearGroup(activeVehicle.year);
            const itemYg = normalizeYearGroup(item.yearGroup);
            if (selectedYg && itemYg && itemYg !== "Tümü" && itemYg !== selectedYg) {
                return false;
            }
        }
        if (checkedYears.length > 0 && item.yearGroup !== "Tümü") {
            const itemYg = normalizeYearGroup(item.yearGroup);
            if (!checkedYears.includes(itemYg)) return false;
        }
        if (searchQuery) {
            const hay = `${item.code || ""} ${item.title} ${item.brand} ${item.model} ${item.category}`.toLowerCase();
            if (!hay.includes(searchQuery)) return false;
        }
        return true;
    });

    if (showcaseSort === "price-asc") {
        items.sort((a, b) => parsePriceNumber(a.price) - parsePriceNumber(b.price));
    } else if (showcaseSort === "price-desc") {
        items.sort((a, b) => parsePriceNumber(b.price) - parsePriceNumber(a.price));
    }

    if (badge) badge.innerText = `(${items.length})`;

    const brandList = Object.keys(carData).sort((a, b) => a.localeCompare(b, "tr"));
    const upperCategory = categoryName.toUpperCase();

    const cardsHtml = items.length === 0
        ? `
            <div style="grid-column: 1 / -1; background:#F8FAFC; padding:28px; border-radius:8px; text-align:center;">
                <p style="color:#475569; margin-bottom:12px;">
                    <strong>${activeShowcaseBrand || activeVehicle.brand || categoryName}</strong> için henüz ${categoryName.toLowerCase()} ürünü eklenmedi. Sağ üstteki <strong>⚙️ Panel</strong> butonundan ürün ekleyebilirsiniz.
                </p>
                <button class="clear-all-btn" onclick="resetCatalogView()">Tüm Ürünleri Göster</button>
            </div>
        `
        : items.map(item => {
            const prefix = categoryName === "Yan Basamak" ? "BSK" : "GVN";
            const codeText = item.code || `${prefix}-${String(item.id).slice(-4)}`;
            const isFav = favoriteIds.has(item.id);
            const waMsg = encodeURIComponent(`Merhaba Güven Oto, ${codeText} - "${item.title}" (${categoryName}) hakkında bilgi ve fiyat almak istiyorum.`);

            return `
                <div class="mm-card" onclick="openProductDetail('${item.id}')" style="cursor:pointer;">
                    <div class="mm-card-top">
                        ${item.discount ? `<span class="mm-discount-badge">${item.discount}</span>` : `<span></span>`}
                        <button type="button" class="mm-fav-btn ${isFav ? "active" : ""}" onclick="toggleFavorite(${item.id}, event)" title="Favorilere Ekle">
                            ${isFav ? "♥" : "♡"}
                        </button>
                    </div>

                    <div class="mm-img-wrap">
                        <img src="${item.img}" alt="${item.title}">
                    </div>

                    <div class="mm-code">${codeText}</div>
                    <div class="mm-title">${item.title}</div>

                    <div class="mm-price-box">
                        <span class="mm-price ${item.oldPrice ? "sale" : ""}">${item.price || "Fiyat Sorunuz"}</span>
                        ${item.oldPrice ? `<span class="mm-old-price">${item.oldPrice}</span>` : ""}
                    </div>

                    <a href="https://wa.me/905000000000?text=${waMsg}" target="_blank" class="mm-wa-btn" onclick="event.stopPropagation()">
                        WhatsApp'tan Bilgi Al
                    </a>
                </div>
            `;
        }).join("");

    grid.innerHTML = `
        <div style="grid-column: 1 / -1;">
            <div class="mm-toolbar">
                <div class="mm-breadcrumb">ÜRÜN GRUPLARI / <span>${upperCategory}</span>${activeShowcaseBrand ? ` / <span>${activeShowcaseBrand.toUpperCase()}</span>` : ""}</div>
                <div class="mm-sort-controls">
                    <span class="mm-total-count">Toplam <strong>${items.length}</strong> ürün</span>
                    <select class="mm-sort-select" onchange="changeShowcaseSort(this.value)">
                        <option value="recommended" ${showcaseSort === "recommended" ? "selected" : ""}>Önerilen sıralama</option>
                        <option value="price-asc" ${showcaseSort === "price-asc" ? "selected" : ""}>Fiyat: Düşükten Yükseğe</option>
                        <option value="price-desc" ${showcaseSort === "price-desc" ? "selected" : ""}>Fiyat: Yüksekten Düşüğe</option>
                    </select>
                </div>
            </div>

            <div class="mm-layout">
                <aside class="mm-sidebar">
                    <div class="mm-sidebar-title">${upperCategory} MARKALARI</div>
                    <ul class="mm-brand-list">
                        <li>
                            <button type="button" class="mm-brand-btn ${activeShowcaseBrand === "" ? "active" : ""}" onclick="selectShowcaseBrand('')">
                                TÜM MARKALAR
                            </button>
                        </li>
                        ${brandList.map(b => {
                            const safeB = b.replace(/'/g, "\\'");
                            const isActive = activeShowcaseBrand.toLowerCase() === b.toLowerCase();
                            return `
                                <li>
                                    <button type="button" class="mm-brand-btn ${isActive ? "active" : ""}" onclick="selectShowcaseBrand('${safeB}')">
                                        ${b.toUpperCase()}
                                    </button>
                                </li>
                            `;
                        }).join("")}
                    </ul>
                </aside>

                <div class="mm-products-grid">
                    ${cardsHtml}
                </div>
            </div>
        </div>
    `;
}

function renderCatalog() {
    const grid = document.getElementById("catalogGrid");
    if (!grid) return;

    const allProducts = getProductsData();
    const checkedCategories = Array.from(document.querySelectorAll('#categoryFilterList input:checked')).map(c => c.value);
    const checkedYears = Array.from(document.querySelectorAll('#yearFilterList input:checked')).map(c => c.value);
    const searchQuery = document.getElementById("searchInput")?.value.trim().toLowerCase() || "";

    if (checkedCategories.length === 1 && SHOWCASE_CATEGORIES.includes(checkedCategories[0])) {
        renderBrandShowcase(checkedCategories[0], allProducts, checkedYears, searchQuery);
        return;
    }

    const catalogLayout = document.getElementById("catalogLayout");
    const catalogSidebar = document.getElementById("catalogSidebar");
    if (catalogLayout) catalogLayout.style.gridTemplateColumns = "";
    if (catalogSidebar) catalogSidebar.style.display = "";

    const filtered = allProducts.filter(item => {
        const isUniversal = (item.brand === "Tüm Araçlar");

        if (activeVehicle.brand && !isUniversal && item.brand.toLowerCase() !== activeVehicle.brand.toLowerCase()) {
            return false;
        }
        if (activeVehicle.model && activeVehicle.model !== "Diğer" && !isUniversal && item.model && item.model.toLowerCase() !== "tümü" && item.model.toLowerCase() !== activeVehicle.model.toLowerCase()) {
            return false;
        }
        if (activeVehicle.year && !isUniversal) {
            const selectedYg = normalizeYearGroup(activeVehicle.year);
            const itemYg = normalizeYearGroup(item.yearGroup);
            if (selectedYg && itemYg && itemYg !== "Tümü" && itemYg !== selectedYg) {
                return false;
            }
        }
        if (checkedCategories.length > 0 && !checkedCategories.includes(item.category)) {
            return false;
        }
        if (checkedYears.length > 0 && item.yearGroup !== "Tümü") {
            const itemYg = normalizeYearGroup(item.yearGroup);
            if (!checkedYears.includes(itemYg)) return false;
        }
        if (searchQuery) {
            const hay = `${item.code || ""} ${item.title} ${item.brand} ${item.model} ${item.category}`.toLowerCase();
            if (!hay.includes(searchQuery)) return false;
        }
        return true;
    });

    const badge = document.getElementById("productCountBadge");
    if (badge) badge.innerText = `(${filtered.length})`;
    grid.innerHTML = "";

    if (filtered.length === 0) {
        const currentLabel = activeVehicle.brand
            ? `${activeVehicle.brand}${activeVehicle.model && activeVehicle.model !== "Diğer" ? " " + activeVehicle.model : ""}${activeVehicle.year ? " (" + activeVehicle.year + ")" : ""}`
            : "seçili kriterlere";
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; background:#F8FAFC; padding:28px; border-radius:8px; text-align:center;">
                <p style="color:#475569; margin-bottom:12px;"><strong>${currentLabel}</strong> için henüz özel parça eklenmedi. Sağ üstteki <strong>⚙️ Panel</strong> butonundan bu araca ait yan basamak, multimedya, body kit veya aksesuar ekleyebilirsiniz.</p>
                <button class="clear-all-btn" onclick="resetCatalogView()">Tüm Ürün & Hizmetleri Göster</button>
            </div>
        `;
        return;
    }

    filtered.forEach(item => {
        grid.innerHTML += `
            <div class="catalog-card" onclick="openProductDetail('${item.id}')" style="cursor:pointer;">
                <div class="catalog-img-box">
                    <img src="${item.img}" alt="${item.title}">
                </div>
                <span style="display:inline-block; font-size:11px; font-weight:600; color:#0047AB; background:#EFF6FF; padding:2px 8px; border-radius:4px; margin-bottom:6px; align-self:flex-start;">${item.category}</span>
                <p class="catalog-card-title">${item.title}</p>
                ${item.price ? `<span class="catalog-card-price">${item.price}</span>` : ""}
            </div>
        `;
    });
}

function handleFileInput() {
    const fileInput = document.getElementById("prodFile");
    if (!fileInput) return;
    fileInput.addEventListener("change", (e) => {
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
    });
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
                const panelTitle = document.getElementById("panelTitle");
                if (panelTitle) panelTitle.innerText = `GÜVEN OTO // ${staff.toUpperCase()}`;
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
            const descInput = document.getElementById("prodDesc")?.value.trim() || "";
            const featInput = document.getElementById("prodFeatures")?.value.trim() || "";

            if (!title) {
                alert("Lütfen ürün veya hizmet adını giriniz.");
                return;
            }

            const splitUrls = urlInput
                ? urlInput.split(",").map(s => s.trim()).filter(Boolean)
                : [];

            const gallery = [];
            if (uploadedImageBase64) gallery.push(uploadedImageBase64);
            splitUrls.forEach(u => gallery.push(u));
            if (gallery.length === 0) {
                gallery.push("https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80");
            }

            const features = featInput
                ? featInput.split("\n").map(s => s.trim()).filter(Boolean)
                : [];

            const list = getProductsData();
            const prefix = category === "Yan Basamak" ? "BSK" : "GVN";
            list.unshift({
                id: Date.now(),
                code: `${prefix}-${String(Date.now()).slice(-4)}`,
                title,
                brand,
                model,
                category,
                yearGroup,
                price,
                oldPrice: "",
                discount: "",
                img: gallery[0],
                gallery,
                description: descInput,
                features
            });
            saveProductsData(list);

            document.getElementById("prodTitle").value = "";
            document.getElementById("prodFile").value = "";
            document.getElementById("prodUrl").value = "";
            document.getElementById("prodPrice").value = "";
            if (document.getElementById("prodDesc")) document.getElementById("prodDesc").value = "";
            if (document.getElementById("prodFeatures")) document.getElementById("prodFeatures").value = "";
            uploadedImageBase64 = "";

            renderCatalog();
            renderManageList();
            alert("Ürün / hizmet başarıyla eklendi.");
        };
    }
}

function renderManageList() {
    const container = document.getElementById("manageProductsList");
    if (!container) return;
    const list = getProductsData();
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p style='color:#64748B; font-size:13px;'>Henüz ürün yok.</p>";
        return;
    }

    list.forEach((item, idx) => {
        container.innerHTML += `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:8px 0; border-bottom:1px solid #F1F5F9; font-size:13px;">
                <span><strong>[${item.brand}${item.model && item.model !== "Tümü" ? " " + item.model : ""} • ${item.category}${item.yearGroup && item.yearGroup !== "Tümü" ? " • " + item.yearGroup : ""}]</strong> ${item.title}</span>
                <button onclick="deleteProductByIndex(${idx})" style="background:#EF4444; color:#fff; border:none; padding:4px 10px; border-radius:4px; cursor:pointer;">Sil</button>
            </div>
        `;
    });
}

function deleteProductByIndex(index) {
    const list = getProductsData();
    list.splice(index, 1);
    saveProductsData(list);
    renderCatalog();
    renderManageList();
}

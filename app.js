const staffPasswords = { "Dükkan Sahibi": "1234", "Personel": "1234" };
const IMAGE_BASE_PATH = "araba markaları/";

const assetUrl = (f) => {
    if (!f) return "";
    if (/^(https?:\/\/|data:|blob:)/i.test(f)) return f;
    const clean = String(f).replace(/^\/+/, "");
    if (clean.startsWith("araba markaları/") || clean.startsWith("360/") || clean.startsWith("site-gorseller/") || !clean.includes("/")) {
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

window.scrollToSection = function (id) {
    const el = document.getElementById(id);
    if (!el) return;
    const header = document.getElementById("goCorporateHeader");
    const offset = header ? header.offsetHeight + 12 : 12;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: "smooth" });
};

// Kategori/secim sonrasi kullaniciyi kataloga getirir (sayfa altina atmasini onler).
window.scrollToCatalog = function () {
    const sec = document.getElementById("katalog-alani");
    if (!sec) return;
    const header = document.getElementById("goCorporateHeader");
    const offset = header ? header.offsetHeight + 12 : 12;
    const top = sec.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
};

/* =========================================================================
   360° MULTİMEDYA GÖRÜNÜMLERİ
   Her araç için tek yapılacak: 360/<model>/ klasörüne sprite.jpg + poster.jpg
   koyup aşağıya bir kayıt eklemek. Ürün kaydına "view360: '<anahtar>'" yazınca
   ürün detayında 360° görüntüleyici otomatik açılır.

   Tek tek fotoğraf yüklemek isterseniz sprite yerine kare listesi kullanın:
   { title: "...", framesDir: "360/audi-q7/frames/", frameName: "frame-{i}.jpg",
     startIndex: 1, pad: 3, frames: 36, poster: "360/audi-q7/poster.jpg" }
   veya isimler karışıksa:
   { title: "...", frameList: ["360/audi-q7/1.jpg", "360/audi-q7/2.jpg"], poster: "..." }

   Yüksek çözünürlüklü TEK görselden "HD Derinlik" (parallax) modu eklemek için:
   { ..., hd: "360/<model>/hd-kokpit.webp", hdDefault: true, hdZoom: 1.12 }
   Panelde "360° Döndür" / "HD Derinlik" sekmeleri çıkar.
   ========================================================================= */
const CAR360_VIEWS = {
    "passat-b8": {
        title: "Volkswagen Passat B8 — 360° Multimedya & Kokpit İnceleme",
        sprite: "360/passat-b8/sprite.jpg",
        poster: "360/passat-b8/poster.jpg",
        frames: 48,
        cols: 8,
        rows: 6
    },
    "audi-q7": {
        title: "Audi Q7 — 360° Multimedya & Kokpit İnceleme",
        sprite: "360/audi-q7/sprite.jpg",
        poster: "360/audi-q7/poster.jpg",
        frames: 44,
        cols: 11,
        rows: 4,
        zoom: 1.45,
        focusX: 51,
        focusY: 43,
        hd: "360/audi-q7/hd-kokpit.webp",
        hdDefault: true,
        hdZoom: 1.12,
        hdPos: "center 35%"
    }
};

window.CAR360_VIEWS = CAR360_VIEWS;
window.CAR360_PRESETS = CAR360_VIEWS;

/* 360° kokpit görüntüleyici geçici olarak devre dışı (kaldırıldı). */
function getCar360Config(product) {
    return null;
}
window.getCar360Config = getCar360Config;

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

const CATEGORY_INFO = {
    "Yan Basamak": {
        desc: "yan basamak takımı — araca özel kalıp; araca binmeyi kolaylaştırır, gövdeyi ve kapıları korur.",
        features: ["Araca özel birebir uyum", "Alüminyum / çelik / paslanmaz seçenekleri", "Tüm bağlantı elemanları dahil"]
    },
    "Ön Korumalar": {
        desc: "ön koruma barı — darbelere karşı koruma ve şık görünüm.",
        features: ["Araca özel kalıp", "Darbeye karşı koruma", "Kolay montaj"]
    },
    "Arka Korumalar": {
        desc: "arka koruma / basamak koruması — dayanıklı malzeme, birebir uyum.",
        features: ["Araca özel kalıp", "Dayanıklı malzeme", "Kolay montaj"]
    },
    "Dodik": {
        desc: "çamurluk ve gövde koruması — çizilme ve darbelere karşı yüksek dayanım.",
        features: ["Araca özel kalıp", "Çizilmeye karşı koruma", "Yapıştırma / vida montaj"]
    },
    "Body Kit": {
        desc: "aero / tampon parçası — boyaya hazır yüzey, sportif görünüm.",
        features: ["Araca özel kalıp", "Boyaya hazır yüzey", "Profesyonel montaj önerilir"]
    },
    "Araç Aksesuarları": {
        desc: "araca özel uyumlu aksesuar — kaliteli malzeme.",
        features: ["Araca özel uyum", "Kaliteli malzeme", "Kolay montaj"]
    }
};

function productDescription(p) {
    if (p.desc) return p.desc;
    const info = CATEGORY_INFO[p.category] || CATEGORY_INFO["Araç Aksesuarları"];
    const veh = (p.brand && p.brand !== "Tüm Araçlar")
        ? `${p.brand}${p.model && p.model !== "Tümü" ? " " + p.model : ""} için uyumlu`
        : "Araca özel uyumlu";
    return `${veh} ${info.desc}`;
}

function productFeatures(p) {
    if (Array.isArray(p.features) && p.features.length > 0) return p.features;
    return (CATEGORY_INFO[p.category] || CATEGORY_INFO["Araç Aksesuarları"]).features;
}

const HEADER_NAV_ITEMS = [
    { label: "Ana sayfa", action: "reset" },
    { label: "Multimedya", filterValue: "Multimedya" },
    { label: "Cam Filmi", filterValue: "Cam Filmi" },
    { label: "Ses Sistemleri", filterValue: "Ses Sistemleri" },
    { label: "Yan Basamak", filterValue: "Yan Basamak" },
    { label: "Body Kit", filterValue: "Body Kit" },
    { label: "Aksesuarlar", filterValue: "Araç Aksesuarları" },
    { label: "Oto Yıkama", filterValue: "Oto Yıkama" },
    { label: "Cam Kireç Temizliği", filterValue: "Cam Kireç Temizliği" }
];

const SIDE_CATEGORIES = [
    { name: "Multimedya", filterValue: "Multimedya", icon: "📺" },
    { name: "Cam Filmi", filterValue: "Cam Filmi", icon: "🪟" },
    { name: "Ses Sistemleri", filterValue: "Ses Sistemleri", icon: "🔊" },
    { name: "Yan Basamak", filterValue: "Yan Basamak", icon: "🪜" },
    { name: "Body Kit", filterValue: "Body Kit", icon: "🏎️" },
    { name: "Aksesuarlar", filterValue: "Araç Aksesuarları", icon: "✨" },
    { name: "Oto Yıkama", filterValue: "Oto Yıkama", icon: "🫧" },
    { name: "Cam Kireç Temizliği", filterValue: "Cam Kireç Temizliği", icon: "💧" },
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
        img: "audi/audi a3/audi-a3-1.webp"
    },
    {
        badge: "4X4 & PICK-UP DÜNYASI",
        title: "YAN BASAMAK, DODİK & BODY KİT SETLERİ",
        sub: "Amarok & Binek Modeller İçin Dayanıklı Kalıp ve Profesyonel Uyum",
        cta: "Yan Basamakları Gör",
        filterCategory: "Yan Basamak",
        img: "yan basamak.webp"
    },
    {
        badge: "SPORTİF TASARIM",
        title: "BODY KİT & AKSESUAR MODELLERİ",
        sub: "Ön Tampon Eki • Difüzör • Araca Özel Uyumlu Kalıplar",
        cta: "Body Kit Ürünlerini Gör",
        filterCategory: "Body Kit",
        img: "body kit.webp"
    }
];

const defaultProducts = [
    {
        id: 1001,
        code: "VW-PSB8-MM",
        title: "Volkswagen Passat B8 / B8.5 Android Multimedya Teyp (10.25 İnç CarPlay)",
        brand: "Volkswagen",
        model: "Passat",
        category: "Multimedya",
        yearGroup: "B8 / B8.5 (2015 – 2023)",
        price: "",
        img: "passat-b8-multimedya-1.webp",
        gallery: ["passat-b8-multimedya-1.webp", "passat-b8-multimedya-2.webp"],
        desc: "Passat B8 ve B8.5 kasalara birebir uyumlu, kablosuz Apple CarPlay & Android Auto destekli, direksiyon tuşları ve araç bilgi ekranı entegreli yeni nesil multimedya sistemi.",
        features: [
            "Passat B8 / B8.5 (2015–2023) birebir soket sokete uyum",
            "Kablosuz Apple CarPlay ve Android Auto",
            "Orijinal park sensörü, klima ve araç ayarları entegrasyonu",
            "10.25 inç dokunmatik ekran ve geri görüş kamerası desteği"
        ]
    },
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
    { id: 4, code: "GVN-BDK1", title: "Volkswagen Passat B8 R-Line Ön Tampon Eki & Body Kit Seti", brand: "Volkswagen", model: "Passat", category: "Body Kit", yearGroup: "B8 / B8.5 (2015 – 2023)", price: "", img: "body kit.webp" },
    { id: 5, code: "GVN-AKS1", title: "Volkswagen Passat Yarasa Ayna Kapağı & Bagaj Spoyler Aksesuar", brand: "Volkswagen", model: "Passat", category: "Araç Aksesuarları", subCategory: "AYNA KAPAĞI", yearGroup: "B8 / B8.5 (2015 – 2023)", price: "", img: "araç aksesuarları.webp" },
    { id: 6, code: "GVN-YKM1", title: "İç & Dış Cilalı Köpük Oto Yıkama + Detaylı Jant Temizliği", brand: "Tüm Araçlar", model: "Tümü", category: "Oto Yıkama", yearGroup: "Tümü", price: "", img: "oto yıkama.webp" },
    { id: 7, code: "GVN-KRC1", title: "Profesyonel Cam Kireç & Su Lekesi Temizliği + Su İtici Kaplama", brand: "Tüm Araçlar", model: "Tümü", category: "Cam Kireç Temizliği", yearGroup: "Tümü", price: "", img: "kireç.webp" },
    { id: 8, code: "GVN-CFM1", title: "Profesyonel Cam Filmi Uygulaması — ELGARD / GUARD / ANTMAX Isı ve UV Kontrol Filmi", brand: "Tüm Araçlar", model: "Tümü", category: "Cam Filmi", yearGroup: "Tümü", price: "", img: "site-gorseller/cam-filmi.webp", desc: "Isı yalıtımı, UV koruma, mahremiyet ve kırılmaya karşı güvenlik için araca özel, kabarcıksız profesyonel cam filmi uygulaması.", features: ["%05–%50 arası ton seçenekleri", "Isı ve UV yalıtımı", "Kabarcıksız profesyonel montaj"] },
    { id: 9, code: "GVN-SES1", title: "Araç Ses Sistemleri Kurulumu — Amfi, DSP, Subwoofer ve Hoparlör Uygulaması", brand: "Tüm Araçlar", model: "Tümü", category: "Ses Sistemleri", yearGroup: "Tümü", price: "", img: "site-gorseller/ses-sistemi.webp", desc: "Net ve güçlü ses için profesyonel ses sistemi kurulumu; aracınıza uygun amfi, subwoofer ve hoparlör seçimiyle montaj ve ince ayar.", features: ["Komponent & koaksiyel hoparlör", "Amfi & DSP ayarı", "Subwoofer & bass uygulaması"] },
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
        view360: "audi-q7",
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
        view360: "audi-q7",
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

let activeHeroIndex = 0;
let activeCategoryFilter = "";
let activeSubCategoryFilter = "";
let activeVehicle = { brand: "", model: "", year: "" };
let vehicleAvailability = null;
const CATALOG_STEP = 60;
let catalogRenderLimit = CATALOG_STEP;
let lastCatalogSignature = "";
let uploadedImageBase64 = "";
let activeDetailProductId = null;
let activeGalleryIndex = 0;

function getExtraProducts() {
    return Array.isArray(window.EXTRA_PRODUCTS) ? window.EXTRA_PRODUCTS : [];
}

function getOmsaProducts() {
    return Array.isArray(window.OMSA_PRODUCTS) ? window.OMSA_PRODUCTS : [];
}

function getCkProducts() {
    return Array.isArray(window.CK_PRODUCTS) ? window.CK_PRODUCTS : [];
}

function getProducts() {
    const extras = [...getExtraProducts(), ...getOmsaProducts(), ...getCkProducts()];
    try {
        const saved = JSON.parse(localStorage.getItem("guvenOtoProducts") || "[]");
        const base = Array.isArray(saved) && saved.length > 0 ? [...saved, ...defaultProducts] : [...defaultProducts];
        return applyCkGallery(applyMultimediaMain(normalizeVehicleFields([...base, ...extras])));
    } catch (_) {
        return applyCkGallery(applyMultimediaMain(normalizeVehicleFields([...defaultProducts, ...extras])));
    }
}

// Ice aktarilan urunlerin marka/model alanlarini basliktan tamamlar (arac filtresi icin).
function normalizeVehicleFields(list) {
    if (typeof window.normalizeProductVehicles === "function") {
        try { return window.normalizeProductVehicles(list, carData); } catch (_) {}
    }
    return list;
}

// Goruntedu tekrarini onler: ayni icerikli yerel gorseller (IMG_CANON) ve ayni
// uzak gorsel (sorgu parametresi farkli) tek gorsele indirilir.
function imageKey(u) {
    let s = String(u || "").split("?")[0].replace(/\\/g, "/");
    const base = "araba markaları/";
    const rel = s.indexOf(base) === 0 ? s.slice(base.length) : s;
    const canon = (window.IMG_CANON || {})[rel] || rel;
    return canon.toLocaleLowerCase("tr-TR");
}

function dedupeImages(arr) {
    const seen = new Set();
    const out = [];
    (arr || []).forEach((u) => {
        if (!u) return;
        const k = imageKey(u);
        if (seen.has(k)) return;
        seen.add(k);
        out.push(u);
    });
    return out;
}

// Camkiran body kit: araca takili (monte) gorselleri ana gorsel + galeriye ekler.
// Tum urunlerin galerisindeki tekrarlari da temizler (idempotent).
function applyCkGallery(list) {
    const g = window.CK_GALLERY;
    const im = window.CK_INSTALL_MAP;
    for (const p of list) {
        const isCk = /^CK-/.test(p.code || "");
        if (isCk && g && g[p.id]) {
            const ex = g[p.id];
            p.img = ex[0];
            p.gallery = dedupeImages(ex.concat(p.gallery || [])).slice(0, 6);
        } else if (!isCk && im && im[p.id]) {
            p.img = im[p.id];
            p.gallery = dedupeImages([im[p.id]].concat(p.gallery || [])).slice(0, 6);
        } else if (Array.isArray(p.gallery) && p.gallery.length) {
            p.gallery = dedupeImages(p.gallery);
        }
    }
    return list;
}

// Multimedia: galerideki "araca takili" fotoğrafı ana görsel yapar
function applyMultimediaMain(list) {
    const mm = window.MM_MAIN;
    if (!mm) return list;
    for (const p of list) {
        if (mm[p.id] && p.img !== mm[p.id]) p.img = mm[p.id];
    }
    return list;
}

function saveCustomProducts(list) {
    vehicleAvailability = null;
    try {
        localStorage.setItem("guvenOtoProducts", JSON.stringify(list));
    } catch (err) {
        console.warn("LocalStorage kayıt hatası:", err);
    }
}

function getCustomOnlyProducts() {
    try {
        const saved = JSON.parse(localStorage.getItem("guvenOtoProducts") || "[]");
        return Array.isArray(saved) ? saved : [];
    } catch (_) {
        return [];
    }
}

function safeRun(fn) {
    try {
        fn();
    } catch (e) {
        console.error(e);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    safeRun(removeDuplicateLegacyHeaders);
    safeRun(hideLegacyTopVehicleFinder);
    safeRun(injectCorporateCatalogStyles);
    safeRun(buildCorporatePortalLayout);
    safeRun(ensureBrandsPopulated);
    safeRun(bindSidebarFilters);
    safeRun(renderCatalog);
    safeRun(handleFileInput);
    safeRun(bindModals);
});

function hideLegacyTopVehicleFinder() {
    const legacyBrandSel = document.getElementById("brandSelect");
    if (!legacyBrandSel) return;
    const legacyWrapper = legacyBrandSel.closest("section")
        || legacyBrandSel.closest(".vehicle-finder")
        || legacyBrandSel.closest(".car-finder")
        || legacyBrandSel.parentElement?.parentElement;
    if (legacyWrapper && legacyWrapper.id !== "goFindCarBar" && !legacyWrapper.closest("#goCorporateShell")) {
        legacyWrapper.style.display = "none";
    }
}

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
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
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
            font-weight: 600;
            cursor: pointer;
            padding: 6px 2px;
            white-space: nowrap;
        }
        .go-corp-nav button:hover,
        .go-corp-nav button.active {
            color: #1D4ED8;
            border-bottom-color: #1D4ED8;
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
            font-weight: 600;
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
            font-weight: 600;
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
        .go-corp-container.has-acc-drawer {
            grid-template-columns: 240px 245px minmax(0, 1fr);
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
        .go-acc-sub-box {
            display: none;
            background: #FFFFFF;
            border: 1px solid #CBD5E1;
            border-radius: 12px;
            padding: 14px;
            position: sticky;
            top: 74px;
            z-index: 21;
            box-shadow: 0 8px 20px rgba(15, 23, 42, 0.06);
        }
        .go-acc-sub-box.open {
            display: block;
        }
        .go-acc-sub-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            padding-bottom: 8px;
            margin-bottom: 10px;
            border-bottom: 1px solid #F1F5F9;
        }
        .go-acc-sub-title {
            font-size: 13px;
            font-weight: 800;
            color: #0F172A;
            margin: 0;
        }
        .go-acc-sub-close {
            background: #F1F5F9;
            border: 1px solid #E2E8F0;
            color: #475569;
            border-radius: 6px;
            font-size: 11px;
            padding: 3px 8px;
            cursor: pointer;
        }
        .go-acc-sub-close:hover {
            background: #E2E8F0;
            color: #0F172A;
        }
        .go-acc-sub-list {
            display: flex;
            flex-direction: column;
            gap: 4px;
            max-height: 360px;
            overflow-y: auto;
        }
        .go-acc-sub-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            border-radius: 8px;
            padding: 7px 10px;
            font-size: 11.5px;
            color: #334155;
            cursor: pointer;
            text-align: left;
            transition: all 0.14s ease;
        }
        .go-acc-sub-item:hover {
            background: #EFF6FF;
            border-color: #93C5FD;
            color: #1D4ED8;
        }
        .go-acc-sub-item.active {
            background: #1D4ED8;
            border-color: #1D4ED8;
            color: #FFFFFF;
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
            font-weight: 500;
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
            font-weight: 700;
        }
        .go-corp-main {
            display: flex;
            flex-direction: column;
            gap: 14px;
        }
        .go-hero-banner {
            position: relative;
            background:
                radial-gradient(680px 320px at 8% -10%, rgba(59, 130, 246, 0.30), transparent 62%),
                radial-gradient(520px 300px at 100% 120%, rgba(220, 38, 38, 0.22), transparent 60%),
                linear-gradient(120deg, #070B14 0%, #0F172A 55%, #1B2740 100%);
            color: #FFFFFF;
            border-radius: 18px;
            padding: 30px 32px;
            display: grid;
            grid-template-columns: 1.35fr 0.65fr;
            gap: 22px;
            align-items: center;
            overflow: hidden;
            border: 1px solid rgba(148, 163, 184, 0.18);
            box-shadow: 0 18px 44px rgba(15, 23, 42, 0.22);
        }
        .go-hero-banner::after {
            content: "";
            position: absolute;
            inset: 0;
            background-image: radial-gradient(rgba(255, 255, 255, 0.10) 1px, transparent 1px);
            background-size: 22px 22px;
            -webkit-mask-image: linear-gradient(110deg, #000 8%, transparent 55%);
            mask-image: linear-gradient(110deg, #000 8%, transparent 55%);
            pointer-events: none;
        }
        .go-hero-banner > div { position: relative; z-index: 1; }
        .go-hero-badge {
            display: inline-block;
            background: linear-gradient(90deg, rgba(59, 130, 246, 0.28), rgba(59, 130, 246, 0.10));
            color: #BFDBFE;
            border: 1px solid rgba(147, 197, 253, 0.42);
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.8px;
            padding: 5px 12px;
            border-radius: 999px;
            margin-bottom: 13px;
        }
        .go-hero-title {
            font-size: 28px;
            font-weight: 900;
            line-height: 1.16;
            letter-spacing: -0.4px;
            margin: 0 0 10px;
            text-shadow: 0 2px 18px rgba(0, 0, 0, 0.35);
        }
        .go-hero-sub {
            font-size: 13.5px;
            color: #CBD5E1;
            margin: 0 0 18px;
            max-width: 560px;
        }
        .go-hero-actions {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-wrap: wrap;
        }
        .go-hero-cta {
            background: linear-gradient(135deg, #EF4444, #B91C1C);
            color: #FFFFFF;
            border: none;
            border-radius: 11px;
            padding: 13px 22px;
            font-size: 14px;
            font-weight: 800;
            cursor: pointer;
            box-shadow: 0 10px 24px rgba(220, 38, 38, 0.38);
            transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .go-hero-cta:hover {
            transform: translateY(-2px);
            box-shadow: 0 14px 30px rgba(220, 38, 38, 0.5);
        }
        .go-hero-arrow {
            background: rgba(255, 255, 255, 0.10);
            color: #FFFFFF;
            border: 1px solid rgba(255, 255, 255, 0.24);
            border-radius: 999px;
            width: 40px;
            height: 40px;
            cursor: pointer;
            font-size: 15px;
            transition: background 0.15s ease, transform 0.15s ease;
        }
        .go-hero-arrow:hover { background: rgba(255, 255, 255, 0.22); transform: translateY(-2px); }
        .go-hero-visual {
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .go-hero-visual img {
            max-height: 210px;
            max-width: 100%;
            object-fit: contain;
            border-radius: 16px;
            background: linear-gradient(160deg, #FFFFFF, #E7EDF6);
            padding: 12px;
            border: 1px solid rgba(255, 255, 255, 0.55);
            box-shadow: 0 18px 40px rgba(2, 6, 23, 0.55), 0 0 60px rgba(59, 130, 246, 0.22);
            animation: goHeroFloat 5s ease-in-out infinite;
        }
        @keyframes goHeroFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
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
            font-weight: 600;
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
            font-weight: 800;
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
            font-weight: 700;
            cursor: pointer;
            white-space: nowrap;
        }
        .go-find-car-btn:hover {
            background: #1E40AF;
        }
        .catalog-header {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            padding: 14px 16px;
            margin-bottom: 14px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
        }
        .selected-vehicle-heading {
            margin: 0;
            font-size: 16px;
            font-weight: 800;
            color: #0F172A;
        }
        .clear-all-btn {
            background: #F1F5F9;
            border: 1px solid #CBD5E1;
            color: #334155;
            border-radius: 8px;
            padding: 7px 12px;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
        }
        .clear-all-btn:hover {
            background: #E2E8F0;
            color: #0F172A;
        }
        #catalogGrid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
            gap: 14px;
            width: 100%;
        }
        .catalog-card {
            border-radius: 12px !important;
            border: 1px solid #E2E8F0 !important;
            background: #FFFFFF !important;
            padding: 14px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            cursor: pointer;
            transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .catalog-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(15, 23, 42, 0.06);
        }
        .catalog-card-img-wrap {
            height: 155px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #F8FAFC;
            border-radius: 8px;
            margin-bottom: 10px;
            overflow: hidden;
            padding: 8px;
        }
        .catalog-card-img-wrap img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
        }
        .catalog-card-badge {
            display: inline-block;
            font-size: 10.5px;
            font-weight: 700;
            color: #1D4ED8;
            background: #EFF6FF;
            padding: 3px 8px;
            border-radius: 6px;
            margin-bottom: 6px;
        }
        .catalog-card-title {
            font-size: 13.5px;
            font-weight: 700;
            color: #0F172A;
            margin: 0 0 6px;
            line-height: 1.35;
        }
        .catalog-card-meta {
            font-size: 11.5px;
            color: #64748B;
            margin-bottom: 10px;
        }
        .catalog-card-btn {
            width: 100%;
            background: #0F172A;
            color: #FFFFFF;
            border: none;
            border-radius: 8px;
            padding: 8px 10px;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
        }
        .catalog-card-btn:hover {
            background: #1D4ED8;
        }
        .go-pd-box {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 14px;
            padding: 20px;
            box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
        }
        .go-pd-grid {
            display: grid;
            grid-template-columns: 1.1fr 0.9fr;
            gap: 22px;
            align-items: start;
        }
        .go-pd-gallery-wrap {
            display: grid;
            grid-template-columns: 68px minmax(0, 1fr);
            gap: 12px;
            align-items: start;
        }
        .go-pd-thumbs-col {
            display: flex;
            flex-direction: column;
            gap: 8px;
            max-height: 310px;
            overflow-y: auto;
        }
        .go-pd-thumb-btn {
            width: 64px;
            height: 54px;
            border: 2px solid #E2E8F0;
            border-radius: 8px;
            padding: 3px;
            background: #FFFFFF;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        .go-pd-thumb-btn.active {
            border-color: #1D4ED8;
            background: #EFF6FF;
        }
        .go-pd-thumb-btn img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            display: block;
        }
        .go-pd-main-img {
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            height: 310px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 14px;
        }
        .go-pd-main-img img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
        }
        .info-strip {
            max-width: 1280px;
            margin: 0 auto 24px;
            padding: 0 16px;
        }
        .info-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 14px;
        }
        .info-card {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            padding: 16px;
        }
        .info-card h3 {
            margin: 0 0 6px;
            font-size: 14px;
            font-weight: 800;
            color: #0F172A;
        }
        .info-card p {
            margin: 0;
            font-size: 12.5px;
            color: #475569;
            line-height: 1.5;
        }
        footer {
            text-align: center;
            padding: 16px;
            font-size: 12px;
            color: #64748B;
            border-top: 1px solid #E2E8F0;
            background: #FFFFFF;
        }
        .modal {
            display: none;
            position: fixed;
            inset: 0;
            background: rgba(15, 23, 42, 0.55);
            z-index: 100;
            align-items: center;
            justify-content: center;
            padding: 16px;
        }
        .modal-content {
            background: #FFFFFF;
            border-radius: 14px;
            padding: 22px;
            width: 100%;
            max-width: 420px;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
        }
        .modal-large {
            max-width: 640px;
        }
        .modal-content h2 {
            margin: 0 0 14px;
            font-size: 16px;
            font-weight: 800;
        }
        .modal-content label {
            display: block;
            font-size: 12px;
            font-weight: 600;
            margin: 10px 0 4px;
            color: #334155;
        }
        .modal-content input,
        .modal-content select,
        .modal-content textarea {
            width: 100%;
            padding: 8px 10px;
            border: 1px solid #CBD5E1;
            border-radius: 8px;
            font-size: 13px;
            box-sizing: border-box;
        }
        .two-col {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
        }
        .btn-primary-full {
            width: 100%;
            margin-top: 14px;
            background: #1D4ED8;
            color: #FFFFFF;
            border: none;
            border-radius: 8px;
            padding: 10px;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
        }
        .close, .close-upload {
            position: absolute;
            top: 14px;
            right: 16px;
            font-size: 22px;
            cursor: pointer;
            color: #64748B;
        }
        @media (max-width: 1120px) {
            .go-corp-container,
            .go-corp-container.has-acc-drawer {
                grid-template-columns: 230px minmax(0, 1fr);
            }
            .go-acc-sub-box {
                position: static;
                grid-column: 1 / -1;
            }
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
            .go-corp-container,
            .go-corp-container.has-acc-drawer {
                grid-template-columns: 1fr;
            }
            .go-corp-sidebar,
            .go-acc-sub-box {
                position: static;
            }
            .go-find-car-bar,
            .go-pd-grid,
            .info-grid {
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
        @media (max-width: 560px) {
            .go-pd-gallery-wrap {
                grid-template-columns: 1fr;
            }
            .go-pd-thumbs-col {
                flex-direction: row;
                max-height: none;
                overflow-x: auto;
            }
        }
    `;
    document.head.appendChild(style);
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
                    <img class="go-corp-brand-logo" src="logo-guven-oto.svg" alt="Güven Oto logo">
                </a>
                <nav class="go-corp-nav" id="goHeaderNav">
                    ${HEADER_NAV_ITEMS.map((item) => item.action === "reset"
                        ? `<button type="button" data-nav="reset" class="active" onclick="resetCatalogView()">${item.label}</button>`
                        : item.anchor
                            ? `<button type="button" data-nav="${item.anchor}" onclick="scrollToSection('${item.anchor}')">${item.label}</button>`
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
                    <button type="button" class="go-side-cat-item" data-cat="${c.filterValue || c.anchor}" onclick="${c.anchor ? `scrollToSection('${c.anchor}')` : `selectSideCategory('${c.filterValue}')`}">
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

        <aside class="go-acc-sub-box" id="goAccessorySubBox" aria-label="Aksesuar Alt Kategorileri">
            <div class="go-acc-sub-header">
                <h3 class="go-acc-sub-title">Aksesuar Kategorisi</h3>
                <button type="button" class="go-acc-sub-close" onclick="clearAccessorySubFilter()">Temizle</button>
            </div>
            <div class="go-acc-sub-list" id="goAccessorySubList">
                ${ACCESSORY_SUBCATEGORIES.map((sub) => `
                    <button type="button" class="go-acc-sub-item" data-subcat="${sub}" onclick="selectAccessorySubCategory('${sub}')">
                        <span>${sub}</span>
                        <span>›</span>
                    </button>
                `).join("")}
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
                    <img id="goHeroImg" src="${assetUrl(HERO_SLIDES[0].img)}" alt="${HERO_SLIDES[0].title}" onerror="handleImgFallback(this, '${HERO_SLIDES[0].img}')">
                </div>
            </section>

            <section class="go-trust-strip">
                <div class="go-trust-item">📦 Hızlı Kargo &amp; Stok</div>
                <div class="go-trust-item">🚗 Araca Özel Kalıp</div>
                <div class="go-trust-item">🛠️ Uzman Montaj Desteği</div>
                <div class="go-trust-item">🔒 Güvenli Katalog</div>
            </section>

            <section class="go-find-car-bar" id="goFindCarBar">
                <span class="go-find-car-label">Aracımı Bul</span>
                <select id="goCarBrand" onchange="onGoBrandChange()"><option value="">Marka Seçiniz</option></select>
                <select id="goCarModel" onchange="onGoModelChange()" disabled><option value="">Model Seçiniz</option></select>
                <select id="goCarYear" onchange="onGoYearChange()" disabled><option value="">Yıl / Kasa Seçiniz</option></select>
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

function syncAccessorySubBoxVisibility(categoryName) {
    const shell = document.getElementById("goCorporateShell");
    const subBox = document.getElementById("goAccessorySubBox");
    const isAccessory = categoryName === "Araç Aksesuarları";
    if (subBox) {
        subBox.classList.toggle("open", isAccessory);
    }
    if (shell) {
        shell.classList.toggle("has-acc-drawer", isAccessory);
    }
}

function updateActiveNavStates() {
    document.querySelectorAll("#goHeaderNav button").forEach((btn) => {
        const navKey = btn.dataset.nav;
        const isActive = (!activeCategoryFilter && navKey === "reset") || (activeCategoryFilter === navKey);
        btn.classList.toggle("active", isActive);
    });
    document.querySelectorAll("#goSideCategoryList .go-side-cat-item").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.cat === activeCategoryFilter);
    });
    document.querySelectorAll("#goAccessorySubList .go-acc-sub-item").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.subcat === activeSubCategoryFilter);
    });
}

// Arac filtresine (marka/model/yil) gore urun uyumunu kontrol eder.
// "Tüm Araçlar" urunleri her araca uyar; markaya ozel urunlerde model TAM eslesmeli
// (boylece model="Tümü" kalan marka urunleri yanlis model seciminde gorunmez).
function productMatchesVehicle(p) {
    if (activeVehicle.brand && p.brand !== "Tüm Araçlar" && p.brand !== activeVehicle.brand) return false;
    if (activeVehicle.model && p.brand !== "Tüm Araçlar" && p.model !== activeVehicle.model) return false;
    if (activeVehicle.year && p.yearGroup && p.yearGroup !== "Tümü" && !yearGroupsMatch(p.yearGroup, activeVehicle.year)) return false;
    return true;
}

// Secili araca (marka/model/yil) uygun urunu olan kategorileri dondurur.
// Arac secilmemisse null doner (tum kategoriler gorunur).
function computeAvailableCategories(allProducts) {
    const hasVehicle = !!(activeVehicle.brand || activeVehicle.model || activeVehicle.year);
    if (!hasVehicle) return null;
    const avail = Object.create(null);
    for (const p of allProducts) {
        if (avail[p.category]) continue;
        if (!productMatchesVehicle(p)) continue;
        avail[p.category] = true;
    }
    return avail;
}

// Kategorisi olmayan menü ogelerini gizler (kenar menu + ust menu).
function applyCategoryVisibility(avail) {
    document.querySelectorAll("#goSideCategoryList .go-side-cat-item[data-cat]").forEach((btn) => {
        btn.style.display = (!avail || avail[btn.dataset.cat]) ? "" : "none";
    });
    document.querySelectorAll("#goHeaderNav button[data-nav]").forEach((btn) => {
        const nav = btn.dataset.nav;
        if (nav === "reset") return;
        btn.style.display = (!avail || avail[nav]) ? "" : "none";
    });
}

window.stepHeroSlide = function (dir) {
    activeHeroIndex = (activeHeroIndex + dir + HERO_SLIDES.length) % HERO_SLIDES.length;
    const slide = HERO_SLIDES[activeHeroIndex];
    const badgeEl = document.getElementById("goHeroBadge");
    const titleEl = document.getElementById("goHeroTitle");
    const subEl = document.getElementById("goHeroSub");
    const ctaEl = document.getElementById("goHeroCta");
    const imgEl = document.getElementById("goHeroImg");

    if (badgeEl) badgeEl.textContent = slide.badge;
    if (titleEl) titleEl.textContent = slide.title;
    if (subEl) subEl.textContent = slide.sub;
    if (ctaEl) ctaEl.textContent = `${slide.cta} ›`;
    if (imgEl) {
        delete imgEl.dataset.fallbackTried;
        imgEl.style.display = "";
        imgEl.src = assetUrl(slide.img);
        imgEl.alt = slide.title;
    }
};

// Secili araca uygun urunu/verisi olan marka-model-yil bilgisini uretir.
function refreshVehicleAvailability(allProducts) {
    let all = allProducts;
    if (!Array.isArray(all)) {
        try { all = getProducts(); } catch (_) { all = []; }
    }
    const brands = new Set();
    const modelsByBrand = Object.create(null);
    const ygByBrandModel = Object.create(null);
    for (const p of all) {
        if (!p.brand || p.brand === "Tüm Araçlar") continue;
        brands.add(p.brand);
        const model = (p.model && p.model !== "Tümü") ? p.model : null;
        if (model) {
            (modelsByBrand[p.brand] || (modelsByBrand[p.brand] = new Set())).add(model);
        }
        if (p.yearGroup && p.yearGroup !== "Tümü") {
            const key = p.brand + "\u0001" + (model || "*");
            (ygByBrandModel[key] || (ygByBrandModel[key] = [])).push(p.yearGroup);
        }
    }
    vehicleAvailability = { brands, modelsByBrand, ygByBrandModel };
    return vehicleAvailability;
}

function getVehicleAvailability() {
    if (!vehicleAvailability) refreshVehicleAvailability();
    return vehicleAvailability;
}

function ensureBrandsPopulated() {
    let allProducts = [];
    try { allProducts = getProducts(); } catch (_) { allProducts = []; }

    // Ice aktarilan urunlerdeki marka/model'leri arac filtresine otomatik ekle
    try {
        allProducts.forEach((p) => {
            if (!p.brand || p.brand === "Tüm Araçlar") return;
            if (!Array.isArray(carData[p.brand])) carData[p.brand] = [];
            if (p.model && p.model !== "Tümü" && !carData[p.brand].includes(p.model)) {
                carData[p.brand].push(p.model);
            }
        });
    } catch (_) {}

    const brands = Object.keys(carData).sort((a, b) => a.localeCompare(b, "tr"));
    const avail = refreshVehicleAvailability(allProducts);
    const activeBrands = [...avail.brands].sort((a, b) => a.localeCompare(b, "tr"));

    const goBrand = document.getElementById("goCarBrand");
    const prodBrand = document.getElementById("prodBrand");

    // Arac filtresinde SADECE urunu olan markalar gorunur (urunu olmayan markalar gizlenir)
    if (goBrand && goBrand.options.length <= 1) {
        activeBrands.forEach((b) => {
            const opt = document.createElement("option");
            opt.value = b;
            opt.textContent = b;
            goBrand.appendChild(opt);
        });
    }

    if (prodBrand && prodBrand.options.length === 0) {
        const allOpt = document.createElement("option");
        allOpt.value = "Tüm Araçlar";
        allOpt.textContent = "Tüm Araçlar";
        prodBrand.appendChild(allOpt);

        // Panelde de sadece urunu olan markalar gorunur
        activeBrands.forEach((b) => {
            const opt = document.createElement("option");
            opt.value = b;
            opt.textContent = b;
            prodBrand.appendChild(opt);
        });

        prodBrand.addEventListener("change", () => {
            const prodModel = document.getElementById("prodModel");
            if (!prodModel) return;
            prodModel.innerHTML = `<option value="Tümü">Tüm Modeller</option>`;
            const a = getVehicleAvailability();
            const modelSet = a.modelsByBrand[prodBrand.value] || new Set();
            const list = (carData[prodBrand.value] || []).filter((m) => modelSet.has(m));
            modelSet.forEach((m) => { if (!list.includes(m)) list.push(m); });
            list.sort((x, y) => x.localeCompare(y, "tr"));
            list.forEach((m) => {
                const o = document.createElement("option");
                o.value = m;
                o.textContent = m;
                prodModel.appendChild(o);
            });
        });
    }
}

window.onGoBrandChange = function () {
    const brand = document.getElementById("goCarBrand")?.value || "";
    const modelSel = document.getElementById("goCarModel");
    const yearSel = document.getElementById("goCarYear");
    if (!modelSel || !yearSel) return;

    modelSel.innerHTML = `<option value="">Model Seçiniz</option>`;
    yearSel.innerHTML = `<option value="">Yıl / Kasa Seçiniz</option>`;
    yearSel.disabled = true;

    if (!brand || !carData[brand]) {
        modelSel.disabled = true;
    } else {
        // Sadece o marka icin urunu olan modelleri goster
        const avail = getVehicleAvailability();
        const modelSet = avail.modelsByBrand[brand] || new Set();
        const list = carData[brand].filter((m) => modelSet.has(m));
        modelSet.forEach((m) => { if (!list.includes(m)) list.push(m); });
        list.sort((a, b) => a.localeCompare(b, "tr"));
        list.forEach((m) => {
            const opt = document.createElement("option");
            opt.value = m;
            opt.textContent = m;
            modelSel.appendChild(opt);
        });
        modelSel.disabled = list.length === 0;
    }

    activeVehicle = { brand, model: "", year: "" };
    closeProductDetail();
    renderCatalog();
};

window.onGoModelChange = function () {
    const brand = document.getElementById("goCarBrand")?.value || "";
    const model = document.getElementById("goCarModel")?.value || "";
    const yearSel = document.getElementById("goCarYear");
    if (!yearSel) return;

    yearSel.innerHTML = `<option value="">Yıl / Kasa Seçiniz</option>`;
    if (!brand || !model) {
        yearSel.disabled = true;
    } else {
        // Sadece o arac icin urunu olan yil/kasa seceneklerini goster
        const baseYears = MODEL_YEAR_RANGES[brand]?.[model] || YEAR_RANGES;
        const avail = getVehicleAvailability();
        const groups = [];
        ["*", model].forEach((k) => {
            (avail.ygByBrandModel[brand + "\u0001" + k] || []).forEach((g) => groups.push(g));
        });
        let list = baseYears;
        if (groups.length > 0) {
            const filtered = baseYears.filter((y) => groups.some((g) => yearGroupsMatch(g, y)));
            if (filtered.length > 0) list = filtered;
        }
        list.forEach((y) => {
            const opt = document.createElement("option");
            opt.value = y;
            opt.textContent = y;
            yearSel.appendChild(opt);
        });
        yearSel.disabled = list.length === 0;
    }

    activeVehicle = { brand, model, year: "" };
    closeProductDetail();
    renderCatalog();
};

window.onGoYearChange = function () {
    const brand = document.getElementById("goCarBrand")?.value || "";
    const model = document.getElementById("goCarModel")?.value || "";
    const year = document.getElementById("goCarYear")?.value || "";
    activeVehicle = { brand, model, year };
    closeProductDetail();
    renderCatalog();
};

window.applyGoCarFilter = function () {
    const brand = document.getElementById("goCarBrand")?.value || "";
    const model = document.getElementById("goCarModel")?.value || "";
    const year = document.getElementById("goCarYear")?.value || "";
    activeVehicle = { brand, model, year };
    closeProductDetail();
    renderCatalog();
};

window.quickCategoryFilter = function (cat) {
    activeCategoryFilter = cat || "";
    if (cat !== "Araç Aksesuarları") {
        activeSubCategoryFilter = "";
    }
    syncAccessorySubBoxVisibility(activeCategoryFilter);
    updateActiveNavStates();
    closeProductDetail();
    renderCatalog();
    window.scrollToCatalog();
};

window.selectSideCategory = function (cat) {
    window.quickCategoryFilter(cat);
};

window.selectAccessorySubCategory = function (sub) {
    activeCategoryFilter = "Araç Aksesuarları";
    activeSubCategoryFilter = sub;
    syncAccessorySubBoxVisibility(activeCategoryFilter);
    updateActiveNavStates();
    closeProductDetail();
    renderCatalog();
    window.scrollToCatalog();
};

window.clearAccessorySubFilter = function () {
    activeSubCategoryFilter = "";
    updateActiveNavStates();
    renderCatalog();
};

window.runTopSearch = function () {
    const topVal = document.getElementById("goTopSearchInput")?.value || "";
    const sInput = document.getElementById("searchInput");
    if (sInput) sInput.value = topVal;
    closeProductDetail();
    renderCatalog();
    window.scrollToCatalog();
};

window.resetCatalogView = function () {
    activeCategoryFilter = "";
    activeSubCategoryFilter = "";
    activeVehicle = { brand: "", model: "", year: "" };

    const topSearch = document.getElementById("goTopSearchInput");
    const hiddenSearch = document.getElementById("searchInput");
    if (topSearch) topSearch.value = "";
    if (hiddenSearch) hiddenSearch.value = "";

    const bSel = document.getElementById("goCarBrand");
    const mSel = document.getElementById("goCarModel");
    const ySel = document.getElementById("goCarYear");
    if (bSel) bSel.value = "";
    if (mSel) { mSel.innerHTML = `<option value="">Model Seçiniz</option>`; mSel.disabled = true; }
    if (ySel) { ySel.innerHTML = `<option value="">Yıl / Kasa Seçiniz</option>`; ySel.disabled = true; }

    syncAccessorySubBoxVisibility("");
    updateActiveNavStates();
    closeProductDetail();
    renderCatalog();
};

function bindSidebarFilters() {
    updateActiveNavStates();
}

function parseYearRange(s) {
    if (!s) return null;
    const t = String(s);
    const nums = (t.match(/(?:19|20)\d{2}/g) || []).map(Number);
    if (nums.length === 0) return null;
    let start = Math.min(...nums);
    let end = Math.max(...nums);
    if (nums.length === 1) {
        const open = /(sonras|günümüz|gunumuz|güncel|guncel|\+)\s*$/i.test(t.trim()) || /-\s*$/.test(t.trim());
        end = open ? 3000 : nums[0];
    }
    return [start, end];
}

function yearGroupsMatch(a, b) {
    if (a === b) return true;
    const ra = parseYearRange(a);
    const rb = parseYearRange(b);
    if (ra && rb) return ra[0] <= rb[1] && rb[0] <= ra[1];
    return false;
}

function renderCatalog() {
    const grid = document.getElementById("catalogGrid");
    const titleEl = document.getElementById("selectedVehicleTitle");
    const countBadge = document.getElementById("productCountBadge");
    if (!grid) return;

    const searchVal = (document.getElementById("goTopSearchInput")?.value || document.getElementById("searchInput")?.value || "")
        .trim()
        .toLocaleLowerCase("tr-TR");

    const sig = `${searchVal}|${activeCategoryFilter}|${activeSubCategoryFilter}|${activeVehicle.brand}|${activeVehicle.model}|${activeVehicle.year}`;
    if (sig !== lastCatalogSignature) {
        lastCatalogSignature = sig;
        catalogRenderLimit = CATALOG_STEP;
    }

    const allProducts = getProducts();

    // Arac secilince o araca urunu olmayan kategorileri menuden gizle;
    // secili kategori artik yoksa filtreyi de temizle (bos liste olmasin).
    const availCats = computeAvailableCategories(allProducts);
    if (availCats && activeCategoryFilter && !availCats[activeCategoryFilter]) {
        activeCategoryFilter = "";
        activeSubCategoryFilter = "";
        syncAccessorySubBoxVisibility(activeCategoryFilter);
    }
    applyCategoryVisibility(availCats);
    updateActiveNavStates();

    const filtered = allProducts.filter((p) => {
        if (activeCategoryFilter && p.category !== activeCategoryFilter) return false;
        if (activeSubCategoryFilter && (p.subCategory || "").toLocaleUpperCase("tr-TR") !== activeSubCategoryFilter) return false;

        if (!productMatchesVehicle(p)) return false;

        if (searchVal) {
            const haystack = `${p.title} ${p.brand} ${p.model} ${p.category} ${p.yearGroup || ""} ${p.code || ""}`.toLocaleLowerCase("tr-TR");
            const tokens = searchVal.split(/\s+/).filter(Boolean);
            if (!tokens.every((t) => haystack.includes(t))) return false;
        }
        return true;
    });

    if (countBadge) countBadge.textContent = `(${filtered.length})`;

    if (titleEl) {
        const parts = [];
        if (activeVehicle.brand) parts.push(activeVehicle.brand);
        if (activeVehicle.model) parts.push(activeVehicle.model);
        if (activeVehicle.year) parts.push(activeVehicle.year);
        if (activeCategoryFilter) parts.push(activeCategoryFilter);
        if (activeSubCategoryFilter) parts.push(activeSubCategoryFilter);
        titleEl.textContent = parts.length > 0 ? parts.join(" • ") : "Tüm Parça, Aksesuar & Yıkama Hizmetleri";
    }

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column:1/-1;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;padding:32px;text-align:center;color:#64748B;">
                Aradığınız kriterlere uygun ürün bulunamadı. <button type="button" class="clear-all-btn" style="margin-left:8px;" onclick="resetCatalogView()">Tümünü Göster</button>
            </div>
        `;
        return;
    }

    const visible = filtered.slice(0, catalogRenderLimit);

    grid.innerHTML = visible.map((p) => {
        const car360 = getCar360Config(p);
        const has360 = !!car360;
        return `
            <article class="catalog-card" onclick="openProductDetail(${p.id})">
                <div>
                    <div class="catalog-card-img-wrap">
                        <img src="${assetUrl(p.img)}" alt="${p.title}" loading="lazy" onerror="handleImgFallback(this, '${p.img}')">
                    </div>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="catalog-card-badge">${p.category}</span>
                        ${has360 ? `<span class="catalog-card-badge" style="background:#DBEAFE;color:#1E40AF;">360° Görünüm</span>` : ""}
                    </div>
                    <h3 class="catalog-card-title">${p.title}</h3>
                    <div class="catalog-card-meta">${p.brand} ${p.model !== "Tümü" ? "• " + p.model : ""} ${p.yearGroup && p.yearGroup !== "Tümü" ? "• " + p.yearGroup : ""}</div>
                </div>
                <div>
                    ${p.price ? `<div style="font-size:14px;font-weight:800;color:#0F172A;margin-bottom:8px;">${p.price}</div>` : ""}
                    <button type="button" class="catalog-card-btn">${has360 ? "360° İncele & Detay" : "Ürünü İncele"}</button>
                </div>
            </article>
        `;
    }).join("");

    if (filtered.length > visible.length) {
        const more = document.createElement("div");
        more.style.cssText = "grid-column:1/-1;display:flex;flex-direction:column;align-items:center;gap:8px;padding:22px 10px;";
        more.innerHTML = `
            <div style="font-size:12px;color:#64748B;">${visible.length} / ${filtered.length} ürün gösteriliyor</div>
            <button type="button" onclick="showMoreCatalog()" style="background:#0F172A;color:#FFFFFF;border:none;border-radius:10px;padding:13px 26px;font-size:14px;font-weight:700;cursor:pointer;">Daha Fazla Göster</button>
        `;
        grid.appendChild(more);
    }
}

window.showMoreCatalog = function () {
    catalogRenderLimit += CATALOG_STEP;
    renderCatalog();
};

window.openProductDetail = function (id) {
    const product = getProducts().find((item) => Number(item.id) === Number(id));
    const detailEl = document.getElementById("urunDetayAlani");
    if (!product || !detailEl) return;

    activeDetailProductId = product.id;
    activeGalleryIndex = 0;

    const images = Array.isArray(product.gallery) && product.gallery.length > 0 ? product.gallery : [product.img];
    const car360 = getCar360Config(product);

    const waText = encodeURIComponent(`Merhaba Güven Oto, "${product.title}" (${product.code || ""}) hakkında bilgi ve fiyat almak istiyorum.`);

    detailEl.innerHTML = `
        <div class="go-pd-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
                <span style="font-size:12px;font-weight:700;color:#64748B;">Ürün Kodu: ${product.code || "GVN-" + product.id}</span>
                <button type="button" class="clear-all-btn" onclick="closeProductDetail()">✕ Detayı Kapat</button>
            </div>
            <div class="go-pd-grid">
                <div class="go-pd-gallery-wrap">
                    <div class="go-pd-thumbs-col">
                        ${images.map((imgPath, idx) => `
                            <button type="button" class="go-pd-thumb-btn ${idx === 0 ? "active" : ""}" onclick="switchDetailImage(${idx}, '${imgPath}')">
                                <img src="${assetUrl(imgPath)}" alt="Küçük görsel ${idx + 1}" onerror="handleImgFallback(this, '${imgPath}')">
                            </button>
                        `).join("")}
                    </div>
                    <div class="go-pd-main-img">
                        <img id="pdMainImage" src="${assetUrl(images[0])}" alt="${product.title}" onerror="handleImgFallback(this, '${images[0]}')">
                    </div>
                </div>
                <div>
                    <span class="catalog-card-badge">${product.category}</span>
                    <h2 class="detail-title" style="margin:6px 0 10px;font-size:20px;font-weight:800;color:#0F172A;">${product.title}</h2>
                    <p style="font-size:13px;color:#475569;margin:0 0 12px;line-height:1.55;">
                        ${productDescription(product)}
                    </p>
                    <ul style="margin:0 0 16px;padding-left:18px;font-size:13px;color:#334155;line-height:1.6;">
                        ${productFeatures(product).map((f) => `<li>${f}</li>`).join("")}
                    </ul>
                    ${product.price ? `<div style="font-size:20px;font-weight:900;color:#0F172A;margin-bottom:14px;">${product.price}</div>` : ""}
                    <div style="display:flex;gap:10px;flex-wrap:wrap;">
                        <a href="https://wa.me/905000000000?text=${waText}" target="_blank" style="display:inline-flex;align-items:center;justify-content:center;background:#16A34A;color:#FFFFFF;text-decoration:none;padding:11px 18px;border-radius:8px;font-size:13px;font-weight:700;">
                            WhatsApp'tan Fiyat &amp; Randevu Al
                        </a>
                        ${car360 ? `
                            <button type="button" onclick="openProduct360View(${product.id})" style="background:#1D4ED8;color:#FFFFFF;border:none;padding:11px 16px;border-radius:8px;font-size:13px;font-weight:700;cursor:pointer;">
                                360° Kokpit Görünümünü Aç
                            </button>
                        ` : ""}
                    </div>
                </div>
            </div>
        </div>
    `;

    detailEl.style.display = "block";
    detailEl.scrollIntoView({ behavior: "smooth", block: "nearest" });

    if (car360 && typeof window.openCar360 === "function") {
        window.openCar360(car360);
    } else if (typeof window.closeCar360Viewer === "function") {
        window.closeCar360Viewer();
    }
};

window.openProduct360View = function (id) {
    const product = getProducts().find((item) => Number(item.id) === Number(id));
    const cfg = getCar360Config(product);
    if (cfg && typeof window.openCar360 === "function") {
        window.openCar360(cfg);
    }
};

window.switchDetailImage = function (idx, imgPath) {
    activeGalleryIndex = idx;
    const mainImg = document.getElementById("pdMainImage");
    if (mainImg) {
        delete mainImg.dataset.fallbackTried;
        mainImg.style.display = "";
        mainImg.src = assetUrl(imgPath);
    }
    document.querySelectorAll(".go-pd-thumb-btn").forEach((btn, i) => {
        btn.classList.toggle("active", i === idx);
    });
};

window.closeProductDetail = function () {
    activeDetailProductId = null;
    const detailEl = document.getElementById("urunDetayAlani");
    if (detailEl) {
        detailEl.style.display = "none";
        detailEl.innerHTML = "";
    }
    if (typeof window.closeCar360Viewer === "function") {
        window.closeCar360Viewer();
    } else if (typeof window.closePassat360Viewer === "function") {
        window.closePassat360Viewer();
    }
};

/* Gerçek 3D model (glb / Luma AI / Sketchfab embed) için hazır görüntüleyici.
   Kullanım: open3DViewer("https://...", "Audi Q7 — 3D Göğüs İnceleme") */
window.open3DViewer = function (url, title) {
    const sec = document.getElementById("viewer3DSection");
    const frame = document.getElementById("dashboard3DFrame");
    const titleEl = document.getElementById("viewer3DTitle");
    if (!sec || !frame || !url) return;
    if (titleEl && title) titleEl.textContent = title;
    frame.src = url;
    sec.style.display = "block";
    sec.scrollIntoView({ behavior: "smooth", block: "nearest" });
};

window.close3DViewer = function () {
    const sec = document.getElementById("viewer3DSection");
    const frame = document.getElementById("dashboard3DFrame");
    if (sec) sec.style.display = "none";
    if (frame) frame.src = "";
};

function handleFileInput() {
    const fileInput = document.getElementById("prodFile");
    if (!fileInput) return;
    fileInput.addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            uploadedImageBase64 = reader.result || "";
        };
        reader.readAsDataURL(file);
    });
}

function renderManageProductsList() {
    const listEl = document.getElementById("manageProductsList");
    if (!listEl) return;
    const customList = getCustomOnlyProducts();
    if (customList.length === 0) {
        listEl.innerHTML = `<p style="font-size:12px;color:#64748B;">Henüz panelden eklenmiş özel ürün bulunmuyor.</p>`;
        return;
    }
    listEl.innerHTML = customList.map((p) => `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #F1F5F9;font-size:12.5px;">
            <span><strong>${p.title}</strong> (${p.brand} - ${p.category})</span>
            <button type="button" onclick="deleteCustomProduct(${p.id})" style="background:#FEE2E2;color:#B91C1C;border:none;border-radius:6px;padding:4px 8px;cursor:pointer;font-weight:700;">Sil</button>
        </div>
    `).join("");
}

window.deleteCustomProduct = function (id) {
    const updated = getCustomOnlyProducts().filter((item) => Number(item.id) !== Number(id));
    saveCustomProducts(updated);
    renderManageProductsList();
    renderCatalog();
};

function bindModals() {
    const openBtn = document.getElementById("openModalBtn");
    const authModal = document.getElementById("authModal");
    const uploadModal = document.getElementById("uploadModal");
    const closeAuth = authModal?.querySelector(".close");
    const closeUpload = uploadModal?.querySelector(".close-upload");
    const loginForm = document.getElementById("loginForm");
    const addProdBtn = document.getElementById("addProductBtn");

    if (openBtn && authModal) {
        openBtn.addEventListener("click", () => {
            authModal.style.display = "flex";
        });
    }
    if (closeAuth && authModal) {
        closeAuth.addEventListener("click", () => {
            authModal.style.display = "none";
        });
    }
    if (closeUpload && uploadModal) {
        closeUpload.addEventListener("click", () => {
            uploadModal.style.display = "none";
        });
    }
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const staff = document.getElementById("staffSelect")?.value || "Dükkan Sahibi";
            const pass = document.getElementById("staffPassword")?.value || "";
            if (staffPasswords[staff] === pass) {
                authModal.style.display = "none";
                uploadModal.style.display = "flex";
                renderManageProductsList();
            } else {
                const passInput = document.getElementById("staffPassword");
                if (passInput) {
                    passInput.value = "";
                    passInput.placeholder = "Hatalı şifre! Tekrar deneyin (1234)";
                }
            }
        });
    }
    if (addProdBtn) {
        addProdBtn.addEventListener("click", () => {
            const title = (document.getElementById("prodTitle")?.value || "").trim();
            if (!title) return;

            const brand = document.getElementById("prodBrand")?.value || "Tüm Araçlar";
            const model = document.getElementById("prodModel")?.value || "Tümü";
            const category = document.getElementById("prodCategory")?.value || "Multimedya";
            const yearGroup = (document.getElementById("prodYearGroup")?.value || "Tümü").trim();
            const rawUrls = (document.getElementById("prodUrl")?.value || "")
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean);
            const price = (document.getElementById("prodPrice")?.value || "").trim();
            const desc = (document.getElementById("prodDesc")?.value || "").trim();
            const features = (document.getElementById("prodFeatures")?.value || "")
                .split("\n")
                .map((s) => s.trim())
                .filter(Boolean);

            const gallery = uploadedImageBase64 ? [uploadedImageBase64, ...rawUrls] : rawUrls;
            const mainImg = gallery[0] || "araç aksesuarları.webp";

            const newItem = {
                id: Date.now(),
                code: "GVN-" + String(Date.now()).slice(-4),
                title,
                brand,
                model,
                category,
                yearGroup,
                price,
                desc,
                features,
                img: mainImg,
                gallery: gallery.length > 0 ? gallery : [mainImg]
            };

            const customList = getCustomOnlyProducts();
            customList.unshift(newItem);
            saveCustomProducts(customList);

            uploadedImageBase64 = "";
            document.getElementById("prodTitle").value = "";
            document.getElementById("prodUrl").value = "";
            document.getElementById("prodPrice").value = "";
            document.getElementById("prodDesc").value = "";
            document.getElementById("prodFeatures").value = "";

            renderManageProductsList();
            renderCatalog();
        });
    }
}

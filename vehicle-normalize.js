/* Arac bilgisi normalizasyonu.
   Ice aktarilan urunlerin basliklarindan marka ve model turetir; boylece arac
   filtresi (marka/model/yil) yalnizca o araca ait urunleri gosterir.
   Idempotenttir: zaten markasi/modeli belli urunlere dokunmaz. */
(function (root) {
    "use strict";

    var BRAND_ALIAS = {
        "volkswagen": "Volkswagen",
        "vw": "Volkswagen",
        "mercedes": "Mercedes-Benz",
        "mercedes benz": "Mercedes-Benz",
        "bmw": "BMW",
        "audi": "Audi",
        "ford": "Ford",
        "fiat": "Fiat",
        "renault": "Renault",
        "opel": "Opel",
        "peugeot": "Peugeot",
        "citroen": "Citroën",
        "toyota": "Toyota",
        "honda": "Honda",
        "hyundai": "Hyundai",
        "kia": "Kia",
        "nissan": "Nissan",
        "mazda": "Mazda",
        "mitsubishi": "Mitsubishi",
        "dacia": "Dacia",
        "seat": "Seat",
        "skoda": "Skoda",
        "volvo": "Volvo",
        "isuzu": "Isuzu",
        "iveco": "Iveco",
        "jeep": "Jeep",
        "suzuki": "Suzuki",
        "chevrolet": "Chevrolet",
        "dodge": "Dodge",
        "tesla": "Tesla",
        "byd": "BYD",
        "mg": "MG",
        "mini": "Mini",
        "porsche": "Porsche",
        "jaguar": "Jaguar",
        "lexus": "Lexus",
        "subaru": "Subaru",
        "ssangyong": "KGM (SsangYong)",
        "kgm": "KGM (SsangYong)",
        "land rover": "Land Rover",
        "range rover": "Land Rover",
        "chery": "Chery",
        "togg": "Togg",
        "cupra": "Cupra",
        "abarth": "Abarth",
        "ssanyong": "KGM (SsangYong)",
        "foton": "Foton",
        "gaz": "Gaz",
        "infiniti": "Infiniti",
        "maserati": "Maserati",
        "daewoo": "Daewoo",
        "smart": "Smart",
        "cadillac": "Cadillac",
        "chrysler": "Chrysler",
        "gmc": "GMC",
        "daihatsu": "Daihatsu",
        "hummer": "Hummer",
        "lada": "Lada",
        "alfa romeo": "Alfa Romeo",
        "lancia": "Lancia",
        "daci": "Dacia",
        "niisan": "Nissan",
        "reneult": "Renault",
        "porche": "Porsche",
        "citreon": "Citroën",
        "citoren": "Citroën",
        "chervolet": "Chevrolet",
        "toyoto": "Toyota",
        "wolkswagen": "Volkswagen",
        "merchedes": "Mercedes-Benz",
        "randrover": "Land Rover",
        "ranger rover": "Land Rover",
        "landrover": "Land Rover"
};
    var STOP = new Set(["sideline", "proside", "amazon", "nevada", "blackline", "opa", "faba", "dakar", "elegance", "dot", "dotline", "line", "bold", "bar", "ara", "atki", "kasa", "ustu", "yan", "basamak", "basamagi", "on", "arka", "koruma", "kaput", "ruzgarlik", "ruzgarligi", "tavan", "citasi", "cita", "kapi", "dodik", "bagaj", "omback", "omcap", "shark", "texas", "pars", "jant", "gobek", "halka", "ampul", "led", "xenon", "bi-xenon", "multimedia", "multimedya", "teyp", "ekran", "carplay", "android", "navigasyon", "kol", "dayama", "kolcak", "kolcagi", "kilit", "sistem", "sistemleri", "kamera", "gorus", "body", "kit", "tampon", "panjur", "difuzor", "egzoz", "spoiler", "spoyler", "far", "stop", "sis", "ayna", "sinyal", "kapak", "kapagi", "yarasa", "cam", "demir", "celik", "aluminyum", "paslanmaz", "siyah", "gri", "krom", "beyaz", "kirmizi", "mavi", "yesil", "bej", "mat", "parlak", "universal", "kit", "kiti", "set", "seti", "takim", "takimi", "parca", "2", "3", "4", "5", "6", "7", "8", "9", "cm", "mm", "cap", "capli", "sase", "uzun", "kisa", "model", "standart", "once", "sonrasi", "arasi", "icin", "uyumlu", "yeni", "orjinal", "oto", "arac", "araclar", "montaj", "kobra", "roll", "rollbar", "cadir", "sepetli", "sepet", "adaptor", "aparat", "aparati", "destek", "ayagi", "zemin", "tablasi", "ledli", "v1", "v2", "v3", "lips", "lip", "look", "gorunum", "gorunumlu", "donusum", "full", "drop", "dizayn", "design", "b2", "balik", "sirti", "boyasiz", "fume", "ithal", "soft", "shell", "mont", "mangal", "hayalet", "gosterge", "panel", "ruzgar", "deflektor", "deflektoru", "cob", "obd", "h1", "h3", "h4", "h7", "h8", "h11", "h15", "9005", "9006", "t10", "t15", "t20", "sofit", "serisi", "seri", "sinyali"]);
    var SPECIAL = {
        "Land Rover": [
                [
                        "rr sport",
                        "Range Rover Sport"
                ],
                [
                        "rr vogue",
                        "Range Rover"
                ],
                [
                        "rr velar",
                        "Range Rover Velar"
                ],
                [
                        "rr evoque",
                        "Range Rover Evoque"
                ],
                [
                        "vogue",
                        "Range Rover"
                ],
                [
                        "velar",
                        "Range Rover Velar"
                ],
                [
                        "evoque",
                        "Range Rover Evoque"
                ],
                [
                        "sport",
                        "Range Rover Sport"
                ],
                [
                        "range rover sport",
                        "Range Rover Sport"
                ]
        ],
        "BMW": [
                [
                        "3 series",
                        "3 Serisi"
                ],
                [
                        "5 series",
                        "5 Serisi"
                ],
                [
                        "1 series",
                        "1 Serisi"
                ],
                [
                        "7 series",
                        "7 Serisi"
                ],
                [
                        "4 series",
                        "4 Serisi"
                ],
                [
                        "2 series",
                        "2 Serisi"
                ]
        ],
        "Tesla": [
                [
                        "y otomatik",
                        "Model Y"
                ],
                [
                        "y",
                        "Model Y"
                ]
        ]
};
    var CONT = new Set(["multivan", "next", "cruiser", "cross", "grand", "pro", "plus", "verso", "g7", "ev", "touring", "variant", "sw", "gt", "rs"]);

    var _brandKeys = null;
    function brandKeys() {
        if (!_brandKeys) _brandKeys = Object.keys(BRAND_ALIAS).sort(function (a, b) { return b.length - a.length; });
        return _brandKeys;
    }

    function foldTr(s) {
        var t = String(s || "").toLocaleLowerCase("tr-TR");
        t = t.replace(/\u0131/g, "i").replace(/\u0130/g, "i")
             .replace(/\u015f/g, "s").replace(/\u011f/g, "g")
             .replace(/\u00fc/g, "u").replace(/\u00f6/g, "o")
             .replace(/\u00e7/g, "c").replace(/\u00e2/g, "a")
             .replace(/\u00ee/g, "i").replace(/\u00fb/g, "u");
        return t.replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
    }

    var _lookup = null, _lookupKey = "";
    function modelLookup(carData) {
        var key = carData ? Object.keys(carData).length : 0;
        if (_lookup && _lookupKey === key) return _lookup;
        var byBrand = Object.create(null);
        function add(brand, model) {
            if (!brand || brand === "T\u00fcm Ara\u00e7lar" || !model || model === "T\u00fcm\u00fc") return;
            var f = foldTr(model);
            if (!f) return;
            (byBrand[brand] || (byBrand[brand] = Object.create(null)))[f] = model;
        }
        if (carData) Object.keys(carData).forEach(function (b) { (carData[b] || []).forEach(function (m) { add(b, m); }); });
        var out = Object.create(null);
        Object.keys(byBrand).forEach(function (b) {
            out[b] = Object.keys(byBrand[b]).sort(function (x, y) { return y.length - x.length; })
                .map(function (f) { return [f, byBrand[b][f]]; });
        });
        _lookup = out; _lookupKey = key;
        return out;
    }

    function inferBrand(title) {
        var t = " " + foldTr(title) + " ";
        var keys = brandKeys();
        for (var i = 0; i < keys.length; i++) {
            if (t.indexOf(" " + keys[i] + " ") !== -1) return BRAND_ALIAS[keys[i]];
        }
        return "";
    }

    function restAfterBrand(brand, title) {
        var t = " " + foldTr(title) + " ";
        var keys = [];
        Object.keys(BRAND_ALIAS).forEach(function (k) { if (BRAND_ALIAS[k] === brand) keys.push(k); });
        keys.push(foldTr(brand));
        keys.sort(function (a, b) { return b.length - a.length; });
        var idx = -1, ln = 0;
        for (var i = 0; i < keys.length; i++) {
            var p = t.indexOf(" " + keys[i] + " ");
            if (p !== -1 && (idx === -1 || p < idx)) { idx = p; ln = keys[i].length + 1; }
        }
        if (idx === -1) return t.replace(/^\s+|\s+$/g, "");
        return t.slice(idx + ln).replace(/^\s+|\s+$/g, "");
    }

    function tidy(tok) {
        return /\d/.test(tok) ? tok.toUpperCase() : tok.charAt(0).toUpperCase() + tok.slice(1);
    }

    function inferModel(brand, title, lookup) {
        var rest = restAfterBrand(brand, title);
        if (!rest) return "";
        var toks = rest.split(" ").filter(function (x) { return x; });
        while (toks.length && (BRAND_ALIAS[toks[0]] || toks[0] === "kgm" || toks[0] === "ssangyong" || toks[0] === "ssanyong" || toks[0] === "benz")) toks.shift();
        var r = toks.join(" ");
        var sp = SPECIAL[brand];
        if (sp) {
            for (var i = 0; i < sp.length; i++) {
                var pre = sp[i][0];
                if (r === pre || r.indexOf(pre + " ") === 0) return sp[i][1];
            }
        }
        var ml = lookup[brand] || [];
        for (var j = 0; j < ml.length; j++) {
            var f = ml[j][0];
            if (r === f || r.indexOf(f + " ") === 0) return ml[j][1];
        }
        if (!toks.length) return "";
        var t0 = toks[0];
        if (STOP.has(t0) || (/^[\d.,/:-]+$/.test(t0) && !/[a-z]/.test(t0))) {
            return /^\d{3,4}$/.test(t0) ? t0 : "";
        }
        if (t0.length < 2) return "";
        if (toks.length >= 2) {
            var t1 = toks[1];
            if (t1 && !STOP.has(t1) && !/^[\d.,/:-]+$/.test(t1) && t1.length >= 2 && CONT.has(t1)) {
                return tidy(t0 + " " + t1);
            }
        }
        return tidy(t0);
    }

    function normalizeProductVehicles(list, carData) {
        if (!Array.isArray(list)) return list;
        var lookup = modelLookup(carData);
        for (var i = 0; i < list.length; i++) {
            var p = list[i];
            if (!p || typeof p !== "object") continue;
            var brand = p.brand;
            if (!brand || brand === "T\u00fcm Ara\u00e7lar") {
                var nb = inferBrand(p.title);
                if (nb) { p.brand = nb; brand = nb; }
            }
            if (brand && brand !== "T\u00fcm Ara\u00e7lar" && (!p.model || p.model === "T\u00fcm\u00fc")) {
                var nm = inferModel(brand, p.title, lookup);
                if (nm) p.model = nm;
            }
        }
        return list;
    }

    root.normalizeProductVehicles = normalizeProductVehicles;
    if (typeof module !== "undefined" && module.exports) {
        module.exports = { normalizeProductVehicles: normalizeProductVehicles, foldTr: foldTr, inferBrand: inferBrand, inferModel: inferModel, modelLookup: modelLookup };
    }
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));

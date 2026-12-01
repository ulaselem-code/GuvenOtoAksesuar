const staffPasswords = {
    "Dükkan Sahibi": "1234",
    "Personel": "1234"
};

// Türkiye'de yaygın otomobil, SUV ve hafif ticari markaları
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
    },
    {
        id: 4,
        title: "Renault Megane 4 Uyumlu 3D Havuzlu Paspas Seti",
        brand: "Renault",
        model: "Megane",
        category: "3D Paspas",
        yearGroup: "2016-2026",
        price: "1.350 TL",
        img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=80"
    }
];

let activeVehicle = { brand: "", model: "", year: "" };
let uploadedImageBase64 = "";

document.addEventListener("DOMContentLoaded", () => {
    populateBrands();
    initCarousel();
    renderCatalog();
    handleFileInput();
});

function populateBrands() {
    const brandNames = Object.keys(carData).sort((a, b) => a.localeCompare(b, "tr"));

    const brandSelect = document.getElementById("brandSelect");
    const prodBrandSelect = document.getElementById("prodBrand");
    const datalist = document.getElementById("turkeyBrandsList");

    brandSelect.innerHTML = '<option value="">Marka Seçiniz</option>';
    prodBrandSelect.innerHTML = '<option value="Tüm Araçlar">Tüm Araçlar</option>';
    datalist.innerHTML = "";

    brandNames.forEach(brand => {
        const opt1 = document.createElement("option");
        opt1.value = brand;
        opt1.textContent = brand;
        brandSelect.appendChild(opt1);

        const opt2 = document.createElement("option");
        opt2.value = brand;
        opt2.textContent = brand;
        prodBrandSelect.appendChild(opt2);

        const dataOpt = document.createElement("option");
        dataOpt.value = brand;
        datalist.appendChild(dataOpt);
    });
}

function initCarousel() {
    const track = document.getElementById("categoriesTrack");
    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");
    if (!track || !nextBtn || !prevBtn) return;

    nextBtn.addEventListener("click", () => track.scrollBy({ left: 260, behavior: "smooth" }));
    prevBtn.addEventListener("click", () => track.scrollBy({ left: -260, behavior: "smooth" }));
}

function updateModels() {
    const brand = document.getElementById("brandSelect").value;
    const modelSelect = document.getElementById("modelSelect");
    const yearSelect = document.getElementById("yearSelect");

    modelSelect.innerHTML = '<option value="">Model Seçiniz</option>';
    yearSelect.innerHTML = '<option value="">Yıl Seçiniz</option>';
    yearSelect.disabled = true;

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
    const model = document.getElementById("modelSelect").value;
    const yearSelect = document.getElementById("yearSelect");
    yearSelect.innerHTML = '<option value="">Yıl Seçiniz</option>';

    if (model) {
        yearSelect.disabled = false;
        for (let y = 2026; y >= 2001; y--) {
            const opt = document.createElement("option");
            opt.value = y;
            opt.textContent = y;
            yearSelect.appendChild(opt);
        }
    } else {
        yearSelect.disabled = true;
    }
}

function filterVehicle() {
    const brand = document.getElementById("brandSelect").value;
    const model = document.getElementById("modelSelect").value;
    const year = document.getElementById("yearSelect").value;
    const resultBox = document.getElementById("filterResult");
    const resultText = document.getElementById("resultText");
    const waLink = document.getElementById("waLink");

    if (!brand) {
        alert("Lütfen önce araç markası seçiniz.");
        return;
    }

    activeVehicle = { brand, model, year };
    const titleStr = `${brand}${model && model !== "Diğer" ? ' ' + model : ''}`;
    document.getElementById("selectedVehicleTitle").innerText = titleStr;

    const infoStr = `${year ? year + ' ' : ''}${brand}${model && model !== "Diğer" ? ' ' + model : ''}`;
    resultText.innerHTML = `<strong>${infoStr}</strong> için uyumlu multimedya ve aksesuar ürünleri aşağıda listelenmiştir.`;
    waLink.href = `https://wa.me/905000000000?text=${encodeURIComponent("Merhaba Güven Oto Yıkama, " + infoStr + " için multimedya ve aksesuar bilgisi almak istiyorum.")}`;
    resultBox.style.display = "flex";

    renderCatalog();
    document.getElementById("katalog-alani").scrollIntoView({ behavior: "smooth" });
}

function quickCategoryFilter(categoryName) {
    document.querySelectorAll('#categoryFilterList input[type="checkbox"]').forEach(cb => {
        cb.checked = (cb.value === categoryName);
    });
    renderCatalog();
    document.getElementById("katalog-alani").scrollIntoView({ behavior: "smooth" });
}

function applySidebarFilters() {
    renderCatalog();
}

function resetCatalogView() {
    activeVehicle = { brand: "", model: "", year: "" };
    document.getElementById("brandSelect").value = "";
    document.getElementById("modelSelect").innerHTML = '<option value="">Model Seçiniz</option>';
    document.getElementById("modelSelect").disabled = true;
    document.getElementById("yearSelect").innerHTML = '<option value="">Yıl Seçiniz</option>';
    document.getElementById("yearSelect").disabled = true;
    document.getElementById("searchInput").value = "";
    document.getElementById("filterResult").style.display = "none";
    document.getElementById("selectedVehicleTitle").innerText = "Tüm Multimedya & Aksesuar Ürünleri";

    document.querySelectorAll('.sidebar-filters input[type="checkbox"]').forEach(cb => cb.checked = false);
    renderCatalog();
}

function searchCatalog() {
    const typed = document.getElementById("searchInput").value.trim();
    if (typed) {
        const matchedBrand = Object.keys(carData).find(b => b.toLowerCase() === typed.toLowerCase());
        if (matchedBrand) {
            activeVehicle.brand = matchedBrand;
            document.getElementById("selectedVehicleTitle").innerText = matchedBrand;
        }
    }
    renderCatalog();
    document.getElementById("katalog-alani").scrollIntoView({ behavior: "smooth" });
}

function getProductsData() {
    const raw = localStorage.getItem("guven_oto_products_v3");
    if (!raw) {
        localStorage.setItem("guven_oto_products_v3", JSON.stringify(defaultProducts));
        return defaultProducts;
    }
    return JSON.parse(raw);
}

function saveProductsData(list) {
    localStorage.setItem("guven_oto_products_v3", JSON.stringify(list));
}

function getYearGroupForYear(yearNum) {
    const y = parseInt(yearNum, 10);
    if (!y) return "";
    if (y >= 2016) return "2016-2026";
    if (y >= 2007) return "2007-2015";
    return "2001-2006";
}

function renderCatalog() {
    const allProducts = getProductsData();
    const checkedCategories = Array.from(document.querySelectorAll('#categoryFilterList input:checked')).map(c => c.value);
    const checkedYears = Array.from(document.querySelectorAll('#yearFilterList input:checked')).map(c => c.value);
    const searchQuery = document.getElementById("searchInput").value.trim().toLowerCase();

    const filtered = allProducts.filter(item => {
        if (activeVehicle.brand && item.brand !== "Tüm Araçlar" && item.brand.toLowerCase() !== activeVehicle.brand.toLowerCase()) {
            return false;
        }
        if (activeVehicle.model && activeVehicle.model !== "Diğer" && item.model && item.model.toLowerCase() !== "tümü" && item.model.toLowerCase() !== activeVehicle.model.toLowerCase()) {
            return false;
        }
        if (activeVehicle.year) {
            const yg = getYearGroupForYear(activeVehicle.year);
            if (yg && item.yearGroup && item.yearGroup !== yg) {
                return false;
            }
        }
        if (checkedCategories.length > 0 && !checkedCategories.includes(item.category)) {
            return false;
        }
        if (checkedYears.length > 0 && !checkedYears.includes(item.yearGroup)) {
            return false;
        }
        if (searchQuery) {
            const hay = `${item.title} ${item.brand} ${item.model} ${item.category}`.toLowerCase();
            if (!hay.includes(searchQuery)) return false;
        }
        return true;
    });

    document.getElementById("productCountBadge").innerText = `(${filtered.length})`;
    const grid = document.getElementById("catalogGrid");
    grid.innerHTML = "";

    if (filtered.length === 0) {
        const currentLabel = activeVehicle.brand
            ? `${activeVehicle.brand}${activeVehicle.model && activeVehicle.model !== "Diğer" ? " " + activeVehicle.model : ""}`
            : "seçili kriterlere";
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; background:#F8FAFC; padding:28px; border-radius:8px; text-align:center;">
                <p style="color:#475569; margin-bottom:12px;"><strong>${currentLabel}</strong> için henüz ürün eklenmedi. Sağ üstteki <strong>Panel</strong> butonundan bu marka için multimedya fotoğrafı ve ürün ekleyebilirsiniz.</p>
                <button class="clear-all-btn" onclick="resetCatalogView()">Tüm Ürünleri Göster</button>
            </div>
        `;
        return;
    }

    filtered.forEach(item => {
        const waMsg = encodeURIComponent(`Merhaba Güven Oto Yıkama, "${item.title}" ürünü hakkında bilgi almak istiyorum.`);
        grid.innerHTML += `
            <a href="https://wa.me/905000000000?text=${waMsg}" target="_blank" class="catalog-card" style="text-decoration:none;">
                <div class="catalog-img-box">
                    <img src="${item.img}" alt="${item.title}">
                </div>
                <p class="catalog-card-title">${item.title}</p>
                ${item.price ? `<span class="catalog-card-price">${item.price}</span>` : ""}
            </a>
        `;
    });
}

function handleFileInput() {
    const fileInput = document.getElementById("prodFile");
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

const authModal = document.getElementById("authModal");
const uploadModal = document.getElementById("uploadModal");
document.getElementById("openModalBtn").onclick = () => authModal.style.display = "flex";
document.querySelector(".close").onclick = () => authModal.style.display = "none";
document.querySelector(".close-upload").onclick = () => uploadModal.style.display = "none";

document.getElementById("loginForm").onsubmit = (e) => {
    e.preventDefault();
    const staff = document.getElementById("staffSelect").value;
    const pass = document.getElementById("staffPassword").value;

    if (staffPasswords[staff] === pass) {
        authModal.style.display = "none";
        document.getElementById("panelTitle").innerText = `GÜVEN OTO // ${staff.toUpperCase()}`;
        uploadModal.style.display = "flex";
        renderManageList();
    } else {
        alert("Hatalı şifre! Varsayılan şifre: 1234");
    }
};

document.getElementById("addProductBtn").onclick = () => {
    const title = document.getElementById("prodTitle").value.trim();
    const brand = document.getElementById("prodBrand").value;
    const model = document.getElementById("prodModel").value.trim() || "Tümü";
    const category = document.getElementById("prodCategory").value;
    const yearGroup = document.getElementById("prodYearGroup").value;
    const urlInput = document.getElementById("prodUrl").value.trim();
    const price = document.getElementById("prodPrice").value.trim();

    if (!title) {
        alert("Lütfen ürün adını giriniz.");
        return;
    }

    const finalImg = uploadedImageBase64 || urlInput || "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80";

    const list = getProductsData();
    list.unshift({
        id: Date.now(),
        title,
        brand,
        model,
        category,
        yearGroup,
        price,
        img: finalImg
    });
    saveProductsData(list);

    document.getElementById("prodTitle").value = "";
    document.getElementById("prodModel").value = "";
    document.getElementById("prodFile").value = "";
    document.getElementById("prodUrl").value = "";
    document.getElementById("prodPrice").value = "";
    uploadedImageBase64 = "";

    renderCatalog();
    renderManageList();
    alert("Multimedya / ürün başarıyla eklendi.");
};

function renderManageList() {
    const container = document.getElementById("manageProductsList");
    const list = getProductsData();
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p style='color:#64748B; font-size:13px;'>Henüz ürün yok.</p>";
        return;
    }

    list.forEach((item, idx) => {
        container.innerHTML += `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:8px 0; border-bottom:1px solid #F1F5F9; font-size:13px;">
                <span><strong>[${item.brand} - ${item.category}]</strong> ${item.title}</span>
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

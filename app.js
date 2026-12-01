const staffPasswords = {
    "Dükkan Sahibi": "1234",
    "Usta / Personel": "1234"
};

// Varsayılan Başlangıç Ürün ve Hizmetleri (Site ilk açıldığında boş görünmemesi için)
const defaultCatalog = [
    {
        title: "İç & Dış Cilalı Köpük Yıkama",
        category: "İç & Dış Yıkama",
        price: "350 TL",
        mediaUrl: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=600&q=80",
        desc: "PH nötr fırçasız cilalı köpük yıkama, jant temizliği ve detaylı iç süpürme."
    },
    {
        title: "4D Havuzlu Araca Özel Oto Paspas",
        category: "Oto Paspas",
        price: "1.150 TL",
        mediaUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80",
        desc: "Koku yapmayan kauçuk malzeme, tüm marka ve modellere birebir kalıp uyumu."
    },
    {
        title: "Paslanmaz Krom Cam Çıtası & Kapı Kolu",
        category: "Krom Aksesuar",
        price: "950 TL",
        mediaUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=600&q=80",
        desc: "304 kalite paslanmaz çelik, yüksek mukavemetli bant ile ücretsiz montaj."
    },
    {
        title: "Araca Özel Bagaj Havuzu",
        category: "Bagaj Havuzu",
        price: "750 TL",
        mediaUrl: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=80",
        desc: "Sıvı geçirmez, kaymaz yüzeyli ve yüksek kenar bariyerli bagaj koruma."
    }
];

const carData = {
    "Volkswagen": ["Passat", "Golf", "Polo", "Tiguan", "Caddy", "Transporter"],
    "Renault": ["Megane", "Clio", "Symbol", "Austral", "Kangoo"],
    "Fiat": ["Egea", "Doblo", "Fiorino", "Linea"],
    "Toyota": ["Corolla", "C-HR", "Hilux", "Yaris"],
    "Ford": ["Focus", "Fiesta", "Courier", "Transit", "Kuga"],
    "Hyundai": ["i20", "Tucson", "Accent Blue", "Elantra"]
};

let currentLoggedInStaff = null;

document.addEventListener("DOMContentLoaded", () => {
    renderProducts("Tümü");
    initCarousel();
});

// Kategori Kaydırma Okları
function initCarousel() {
    const track = document.getElementById("categoriesTrack");
    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");

    if (!track || !nextBtn || !prevBtn) return;

    nextBtn.addEventListener("click", () => {
        track.scrollBy({ left: 260, behavior: "smooth" });
    });

    prevBtn.addEventListener("click", () => {
        track.scrollBy({ left: -260, behavior: "smooth" });
    });
}

// Aracımı Bul Dinamik Seçim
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
            const option = document.createElement("option");
            option.value = model;
            option.textContent = model;
            modelSelect.appendChild(option);
        });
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
        for (let y = 2026; y >= 2005; y--) {
            const option = document.createElement("option");
            option.value = y;
            option.textContent = y;
            yearSelect.appendChild(option);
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

    const aracBilgisi = `${year ? year + ' ' : ''}${brand} ${model ? model : ''}`.trim();
    resultText.innerHTML = `<strong>${aracBilgisi}</strong> için uyumlu paspas, bagaj havuzu, rüzgarlık ve detaylı yıkama paketleri mevcuttur.`;
    waLink.href = `https://wa.me/905000000000?text=${encodeURIComponent("Merhaba Güven Oto Yıkama, " + aracBilgisi + " aracım için aksesuar ve yıkama bilgisi almak istiyorum.")}`;
    resultBox.style.display = "flex";
}

// LocalStorage Veri Yönetimi (Senin app.js yapın)
function getCatalogData() {
    const data = localStorage.getItem("guven_oto_catalog");
    if (!data) {
        localStorage.setItem("guven_oto_catalog", JSON.stringify(defaultCatalog));
        return defaultCatalog;
    }
    return JSON.parse(data);
}

function saveCatalogData(data) {
    localStorage.setItem("guven_oto_catalog", JSON.stringify(data));
}

// Modal Kontrolleri
const authModal = document.getElementById("authModal");
const uploadModal = document.getElementById("uploadModal");
document.getElementById("openModalBtn").onclick = () => authModal.style.display = "flex";
document.querySelector(".close").onclick = () => authModal.style.display = "none";
document.querySelector(".close-upload").onclick = () => uploadModal.style.display = "none";

// Şifreli Giriş İşlemi
document.getElementById("loginForm").onsubmit = (e) => {
    e.preventDefault();
    const selectedStaff = document.getElementById("staffSelect").value;
    const passwordInput = document.getElementById("staffPassword").value;

    if (staffPasswords[selectedStaff] === passwordInput) {
        currentLoggedInStaff = selectedStaff;
        authModal.style.display = "none";
        document.getElementById("panelTitle").innerText = `GÜVEN OTO // ${selectedStaff.toUpperCase()}`;
        uploadModal.style.display = "flex";
        loadMyItems();
    } else {
        alert("HATA: Geçersiz Giriş Şifresi!");
    }
};

// Vitrine Yeni Ürün / Hizmet Ekleme
document.getElementById("addItemBtn").onclick = () => {
    const title = document.getElementById("itemTitle").value.trim();
    const category = document.getElementById("itemCategory").value;
    const price = document.getElementById("itemPrice").value.trim() || "Fiyat Sorunuz";
    const mediaUrl = document.getElementById("itemMediaUrl").value.trim() || "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=600&q=80";
    const desc = document.getElementById("itemDesc").value.trim() || "Güven Oto Yıkama & Aksesuar garantisiyle.";

    if (!title) {
        alert("Lütfen ürün veya hizmet adını giriniz!");
        return;
    }

    let catalog = getCatalogData();
    catalog.unshift({ title, category, price, mediaUrl, desc });
    saveCatalogData(catalog);

    document.getElementById("itemTitle").value = "";
    document.getElementById("itemPrice").value = "";
    document.getElementById("itemMediaUrl").value = "";
    document.getElementById("itemDesc").value = "";

    loadMyItems();
    renderProducts("Tümü");
    alert("Ürün / Hizmet vitrine eklendi.");
};

function loadMyItems() {
    const listDiv = document.getElementById("myItemsList");
    listDiv.innerHTML = "";
    let catalog = getCatalogData();

    if (catalog.length === 0) {
        listDiv.innerHTML = "<p style='color:#64748B;'>Kayıtlı ürün bulunamadı.</p>";
        return;
    }

    catalog.forEach((item, index) => {
        listDiv.innerHTML += `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #F1F5F9;">
                <span><strong>[${item.category}]</strong> ${item.title} - <em>${item.price}</em></span>
                <button onclick="deleteItem(${index})" style="background:#EF4444; color:white; border:none; padding:4px 10px; cursor:pointer; border-radius:4px; font-size:12px;">Sil</button>
            </div>
        `;
    });
}

function deleteItem(index) {
    let catalog = getCatalogData();
    catalog.splice(index, 1);
    saveCatalogData(catalog);
    loadMyItems();
    renderProducts("Tümü");
}

function filterByCategory(categoryName) {
    renderProducts(categoryName);
    document.getElementById("vitrin").scrollIntoView({ behavior: "smooth" });
}

function searchCatalog() {
    const query = document.getElementById("searchInput").value.trim().toLowerCase();
    if (!query) {
        renderProducts("Tümü");
        return;
    }
    const catalog = getCatalogData();
    const filtered = catalog.filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query)
    );
    drawGrid(filtered, true);
    document.getElementById("vitrin").scrollIntoView({ behavior: "smooth" });
}

function renderProducts(categoryFilter) {
    const catalog = getCatalogData();
    const isFiltered = categoryFilter !== "Tümü";
    const items = isFiltered ? catalog.filter(i => i.category === categoryFilter) : catalog;
    drawGrid(items, isFiltered);
}

function drawGrid(items, showReset) {
    const grid = document.getElementById("productsGrid");
    const resetBtn = document.getElementById("resetFilterBtn");
    resetBtn.style.display = showReset ? "inline-block" : "none";
    grid.innerHTML = "";

    if (items.length === 0) {
        grid.innerHTML = "<p style='color:#64748B;'>Bu kategoride henüz ürün eklenmemiş. Sağ üstteki Panel butonundan ekleyebilirsiniz.</p>";
        return;
    }

    items.forEach(item => {
        const isVideo = item.mediaUrl.endsWith(".mp4") || item.mediaUrl.endsWith(".webm");
        const mediaTag = isVideo
            ? `<video controls src="${item.mediaUrl}" class="product-media"></video>`
            : `<img src="${item.mediaUrl}" alt="${item.title}" class="product-media">`;

        const waMsg = encodeURIComponent(`Merhaba Güven Oto Yıkama, "${item.title}" (${item.price}) hakkında bilgi almak istiyorum.`);

        grid.innerHTML += `
            <div class="product-card">
                ${mediaTag}
                <div class="product-body">
                    <span class="product-badge">${item.category}</span>
                    <h3 class="product-title">${item.title}</h3>
                    <p class="product-desc">${item.desc}</p>
                    <div class="product-footer">
                        <span class="product-price">${item.price}</span>
                        <a href="https://wa.me/905000000000?text=${waMsg}" target="_blank" class="product-wa">WhatsApp</a>
                    </div>
                </div>
            </div>
        `;
    });
}

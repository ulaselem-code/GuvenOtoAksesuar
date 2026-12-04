const DEFAULT_CAR_DATA = {
  "Volkswagen": ["Passat B8", "B7", "Jetta", "Polo 6", "Tiguan", "Touareg", "Caddy", "Golf 6"],
  "Ford": ["Connect", "Courier", "Fiesta", "Focus", "Focus 2 Dijital", "Kuga", "Mondeo", "Ranger", "S-Max", "Transit", "Transit Custom Tourneo"],
  "Renault": ["Clio 4", "Clio 5", "Kadjar", "Megane 2", "Megane 3", "Megane 4", "Fluence"],
  "BMW": ["3 Serisi F30", "3 Serisi G20", "4 Serisi F32", "4 Serisi F36"],
  "Audi": ["A3", "A4", "A5", "A6", "Q3"],
  "Mercedes-Benz": ["A Serisi W176", "C Serisi W205", "E Serisi W213"],
  "Hyundai": ["Accent Blue", "Elantra", "i10", "i20", "i30", "ix35", "ix45", "Santa Fe", "Tucson"],
  "Toyota": ["Avensis", "Corolla", "Hilux", "Land Cruiser VX100", "Prado", "RAV4"],
  "Honda": ["Civic", "CR-V", "Jazz", "Accord", "City"],
  "Peugeot": ["107", "206", "207", "208", "301", "307", "308", "407", "508", "Bipper", "Rifter"],
  "Opel": ["Astra H", "Astra J", "Corsa F", "Insignia", "Vectra C"],
  "Fiat": ["Egea", "Doblo", "Fiorino"],
  "Skoda": ["Fabia", "Octavia", "Superb", "Kodiaq"],
  "Seat": ["Leon", "Ibiza", "Altea", "Toledo"],
  "Kia": ["Ceed", "Cerato", "K4", "Picanto", "Sorento", "Sportage"],
  "Nissan": ["Juke", "Micra", "Navara", "Qashqai", "X-Trail"],
  "Mazda": ["2", "3", "6"],
  "Mitsubishi": ["ASX", "L200", "Lancer", "Outlander"],
  "Suzuki": ["Grand Vitara", "Baleno", "S-Cross", "Swift", "SX4"],
  "Jeep": ["Cherokee", "Renegade"],
  "Dacia": ["Duster"],
  "Land Rover": ["Discovery", "Evoque"]
};

const carData = window.CAR_DATA || DEFAULT_CAR_DATA;

function makeThumb(label, bg1, bg2) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='360' viewBox='0 0 640 360'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%25' stop-color='${encodeURIComponent(bg1)}'/><stop offset='100%25' stop-color='${encodeURIComponent(bg2)}'/></linearGradient></defs><rect width='640' height='360' fill='url(%23g)'/><rect x='24' y='24' width='592' height='312' rx='18' fill='none' stroke='rgba(255,255,255,0.22)' stroke-width='2'/><text x='320' y='168' text-anchor='middle' fill='%23ffffff' font-family='Inter,Arial,sans-serif' font-size='28' font-weight='800'>${encodeURIComponent(label)}</text><text x='320' y='206' text-anchor='middle' fill='rgba(255,255,255,0.78)' font-family='Inter,Arial,sans-serif' font-size='15'>GUVEN OTO KATALOG</text></svg>`;
  return `data:image/svg+xml;utf8,${svg}`;
}

const STARTER_PRODUCTS = [
  {
    id: "starter_passat_android",
    title: "Volkswagen Passat B8 Android Multimedya",
    brand: "Volkswagen",
    model: "Passat B8",
    category: "Multimedya",
    yearGroup: "2015 - 2023",
    images: [makeThumb("PASSAT B8 ANDROID TEYIP", "#0f172a", "#1d4ed8")],
    price: "12.500 TL",
    desc: "Passat B8 kasa ile birebir uyumlu çerçeve ve soket seti, kablosuz CarPlay ve Android Auto destekli multimedya ünitesi.",
    features: ["Kablosuz CarPlay & Android Auto", "Orijinal direksiyon ve park sensörü uyumu", "Hızlı IPS dokunmatik ekran"]
  },
  {
    id: "starter_passat_carplay",
    title: "Volkswagen Passat B8 CarPlay Çerçeve Seti",
    brand: "Volkswagen",
    model: "Passat B8",
    category: "Multimedya",
    yearGroup: "2015 - 2023",
    images: [makeThumb("PASSAT B8 CARPLAY SET", "#1e293b", "#2563eb")],
    price: "10.800 TL",
    desc: "Passat B8 kokpit hatlarına uyumlu multimedya ve özel kalıp çerçeve kiti.",
    features: ["Birebir kokpit uyumu", "Geri görüş kamera girişi", "Bluetooth & GPS navigasyon"]
  },
  {
    id: "starter_golf6_mm",
    title: "Volkswagen Golf 6 Android Multimedya",
    brand: "Volkswagen",
    model: "Golf 6",
    category: "Multimedya",
    yearGroup: "2008 - 2012",
    images: [makeThumb("GOLF 6 MULTIMEDYA", "#111827", "#374151")],
    price: "9.500 TL",
    desc: "Golf 6 için kesintisiz soket bağlantılı multimedya ekran.",
    features: ["CarPlay & Android Auto", "Canbus uyumlu"]
  },
  {
    id: "starter_clio4_mm",
    title: "Renault Clio 4 Android Multimedya",
    brand: "Renault",
    model: "Clio 4",
    category: "Multimedya",
    yearGroup: "2012 - 2019",
    images: [makeThumb("CLIO 4 MULTIMEDYA", "#1e293b", "#0f766e")],
    price: "9.200 TL",
    desc: "Clio 4 uyumlu çerçeve ve multimedya cihazı.",
    features: ["Kablosuz bağlantı", "HD ekran"]
  },
  {
    id: "starter_passat_bodykit",
    title: "Volkswagen Passat B8 R-Line Body Kit Seti",
    brand: "Volkswagen",
    model: "Passat B8",
    category: "Body Kit",
    yearGroup: "2015 - 2023",
    images: [makeThumb("PASSAT B8 BODY KIT", "#0f172a", "#475569")],
    price: "16.000 TL",
    desc: "Ön ek, marşpiyel ve arka difüzör uyumlu dış gövde seti.",
    features: ["Esnek dayanıklı malzeme", "Boyaya hazır yüzey"]
  },
  {
    id: "starter_tiguan_basamak",
    title: "Volkswagen Tiguan Yan Basamak Takımı",
    brand: "Volkswagen",
    model: "Tiguan",
    category: "Yan Basamak",
    yearGroup: "2016 - 2023",
    images: [makeThumb("TIGUAN YAN BASAMAK", "#1e293b", "#334155")],
    price: "11.000 TL",
    desc: "Araç altı şasi noktalarına montajlanan kaymaz yüzeyli yan basamak.",
    features: ["Sağlam çelik ayak", "Kaymaz üst kaplama"]
  },
  {
    id: "starter_detay_yikama",
    title: "Cilalı Köpük Yıkama & İç Detay",
    brand: "Tüm Araçlar",
    model: "Tümü",
    category: "Oto Yıkama",
    yearGroup: "Tümü",
    images: [makeThumb("CILALI KOPUK YIKAMA", "#0f172a", "#0284c7")],
    price: "1.250 TL",
    desc: "Boya dostu köpük yıkama, jant temizliği ve iç detaylı temizlik.",
    features: ["Parlak koruma katmanı", "İç-dış komple temizlik"]
  },
  {
    id: "starter_cam_kirec",
    title: "Cam Kireç & Su Lekesi Temizliği",
    brand: "Tüm Araçlar",
    model: "Tümü",
    category: "Cam Kireç Temizliği",
    yearGroup: "Tümü",
    images: [makeThumb("CAM KIREC TEMIZLIGI", "#0f172a", "#0369a1")],
    price: "1.500 TL",
    desc: "Cam yüzeylerde biriken kireç ve su lekelerinin polisaj ile giderilmesi.",
    features: ["Net görüş açısı", "Yağmur kaydırıcı uygulama"]
  }
];

const CATEGORIES = [
  "Tümü",
  "Multimedya",
  "Body Kit",
  "Araç Aksesuarları",
  "Yan Basamak",
  "Dodik",
  "Ön Korumalar",
  "Arka Korumalar",
  "Oto Yıkama",
  "Cam Kireç Temizliği"
];

let activeCategory = "Tümü";
let activeMmModel = "";
let activeMmUnit = "";
let isStaffLoggedIn = false;
let uploadedFileBase64 = "";

function getProducts() {
  const extra = Array.isArray(window.EXTRA_PRODUCTS) ? window.EXTRA_PRODUCTS : [];
  let custom = [];
  try {
    const saved = JSON.parse(localStorage.getItem("guvenOtoProducts") || "[]");
    if (Array.isArray(saved)) custom = saved;
  } catch (_) {}
  return [...custom, ...extra, ...STARTER_PRODUCTS];
}

function saveCustomProducts(list) {
  localStorage.setItem("guvenOtoProducts", JSON.stringify(list));
}

function getAvailableCatalogTree() {
  const tree = {};
  const products = getProducts().filter(p => p.brand && p.brand !== "Tüm Araçlar");

  products.forEach(p => {
    const brand = p.brand.trim();
    const model = (p.model && p.model !== "Tümü") ? p.model.trim() : "";
    const year = (p.yearGroup && p.yearGroup !== "Tümü") ? p.yearGroup.trim() : "";

    if (!tree[brand]) tree[brand] = { models: {}, hasGeneral: false };
    if (!model) {
      tree[brand].hasGeneral = true;
      return;
    }
    if (!tree[brand].models[model]) tree[brand].models[model] = new Set();
    if (year) tree[brand].models[model].add(year);
  });

  return tree;
}

function ensureBrandsPopulated() {
  const tree = getAvailableCatalogTree();
  const availableBrands = Object.keys(tree).sort((a, b) => a.localeCompare(b, "tr"));
  const goBrand = document.getElementById("goCarBrand");
  const prodBrand = document.getElementById("prodBrand");

  if (goBrand) {
    const prev = goBrand.value;
    goBrand.innerHTML = `<option value="">1. Marka Seçiniz (${availableBrands.length})</option>`;
    availableBrands.forEach(b => {
      const opt = document.createElement("option");
      opt.value = b;
      opt.textContent = b;
      goBrand.appendChild(opt);
    });
    if (prev && availableBrands.includes(prev)) goBrand.value = prev;
  }

  if (prodBrand && prodBrand.options.length === 0) {
    const allBrands = Object.keys(carData).sort((a, b) => a.localeCompare(b, "tr"));
    prodBrand.innerHTML = `<option value="Tüm Araçlar">Tüm Araçlar</option>`;
    allBrands.forEach(b => {
      const opt = document.createElement("option");
      opt.value = b;
      opt.textContent = b;
      prodBrand.appendChild(opt);
    });
    onProdBrandChange();
  }
}

window.onProdBrandChange = function () {
  const brand = document.getElementById("prodBrand")?.value || "";
  const modelSel = document.getElementById("prodModel");
  if (!modelSel) return;
  modelSel.innerHTML = `<option value="Tümü">Tüm Modeller</option>`;
  const models = carData[brand] || [];
  models.forEach(m => {
    const opt = document.createElement("option");
    opt.value = m;
    opt.textContent = m;
    modelSel.appendChild(opt);
  });
};

window.onGoBrandChange = function () {
  const brand = document.getElementById("goCarBrand")?.value || "";
  const modelSel = document.getElementById("goCarModel");
  const yearSel = document.getElementById("goCarYear");
  if (!modelSel || !yearSel) return;

  modelSel.innerHTML = `<option value="">2. Model Seçiniz</option>`;
  yearSel.innerHTML = `<option value="">3. Yıl / Kasa Seçiniz</option>`;
  yearSel.disabled = true;

  closePassat360Viewer();

  const tree = getAvailableCatalogTree();
  if (!brand || !tree[brand]) {
    modelSel.disabled = true;
    applyGoCarFilter();
    return;
  }

  const availableModels = Object.keys(tree[brand].models).sort((a, b) => a.localeCompare(b, "tr"));
  if (availableModels.length === 0) {
    modelSel.innerHTML = `<option value="">Tüm Modeller</option>`;
    modelSel.disabled = true;
    applyGoCarFilter();
    return;
  }

  availableModels.forEach(m => {
    const opt = document.createElement("option");
    opt.value = m;
    opt.textContent = m;
    modelSel.appendChild(opt);
  });
  modelSel.disabled = false;
  applyGoCarFilter();
};

window.onGoModelChange = function () {
  const brand = document.getElementById("goCarBrand")?.value || "";
  const model = document.getElementById("goCarModel")?.value || "";
  const yearSel = document.getElementById("goCarYear");
  if (!yearSel) return;

  yearSel.innerHTML = `<option value="">3. Yıl / Kasa (Tümü)</option>`;
  closePassat360Viewer();

  const tree = getAvailableCatalogTree();
  const yearsSet = tree[brand]?.models?.[model];

  if (!yearsSet || yearsSet.size === 0) {
    yearSel.disabled = true;
    applyGoCarFilter();
    return;
  }

  Array.from(yearsSet).sort().forEach(y => {
    const opt = document.createElement("option");
    opt.value = y;
    opt.textContent = y;
    yearSel.appendChild(opt);
  });
  yearSel.disabled = false;
  applyGoCarFilter();
};

window.applyGoCarFilter = function () {
  renderCatalog();
};

/* 360° Sprite Görüntüleyici */
function initCar360(root) {
  if (!root || root.dataset.car360Initialized === "1") return;
  root.dataset.car360Initialized = "1";

  const view = root.querySelector(".car360__view");
  const spriteUrl = root.dataset.sprite;
  const posterUrl = root.dataset.poster;
  const totalFrames = parseInt(root.dataset.frames || "48", 10);
  const cols = parseInt(root.dataset.cols || "8", 10);
  const rows = parseInt(root.dataset.rows || "6", 10);

  let currentFrame = Math.floor(totalFrames / 2);
  let isDragging = false;
  let startX = 0;
  let startFrame = currentFrame;
  let isReady = false;

  if (posterUrl) {
    view.style.backgroundImage = `url("${posterUrl}")`;
  }

  function renderFrame(index) {
    const normalized = ((index % totalFrames) + totalFrames) % totalFrames;
    currentFrame = normalized;
    const col = normalized % cols;
    const row = Math.floor(normalized / cols);
    const posX = cols > 1 ? (col / (cols - 1)) * 100 : 0;
    const posY = rows > 1 ? (row / (rows - 1)) * 100 : 0;
    view.style.backgroundPosition = `${posX}% ${posY}%`;
  }

  const spriteImg = new Image();
  spriteImg.onload = function () {
    isReady = true;
    root.classList.add("is-ready");
    view.style.backgroundImage = `url("${spriteUrl}")`;
    view.style.backgroundSize = `${cols * 100}% ${rows * 100}%`;
    renderFrame(currentFrame);
  };
  spriteImg.onerror = function () {
    root.classList.add("is-ready");
  };
  spriteImg.src = spriteUrl;

  function onPointerDown(e) {
    if (!isReady) return;
    isDragging = true;
    startX = e.clientX;
    startFrame = currentFrame;
    root.classList.add("is-dragging", "is-touched");
    if (root.setPointerCapture && e.pointerId !== undefined) {
      root.setPointerCapture(e.pointerId);
    }
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    const deltaX = e.clientX - startX;
    const pixelsPerFrame = Math.max(8, root.clientWidth / (totalFrames * 0.85));
    const frameDelta = Math.round(deltaX / pixelsPerFrame);
    renderFrame(startFrame - frameDelta);
  }

  function onPointerUp(e) {
    if (!isDragging) return;
    isDragging = false;
    root.classList.remove("is-dragging");
    if (root.releasePointerCapture && e.pointerId !== undefined) {
      try { root.releasePointerCapture(e.pointerId); } catch (_) {}
    }
  }

  root.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);
}

window.openPassat360Viewer = function () {
  const showcase = document.getElementById("passat360Showcase");
  if (!showcase) return;
  showcase.style.display = "block";
  const root = showcase.querySelector(".car360");
  if (root) initCar360(root);
};

window.closePassat360Viewer = function () {
  const showcase = document.getElementById("passat360Showcase");
  if (showcase) showcase.style.display = "none";
};

window.close3DViewer = function () {
  const sec = document.getElementById("viewer3DSection");
  const frame = document.getElementById("dashboard3DFrame");
  if (frame) frame.src = "";
  if (sec) sec.style.display = "none";
};

function syncMultimedia360State() {
  const isPassatB8Android =
    activeCategory === "Multimedya" &&
    activeMmModel === "Passat B8" &&
    activeMmUnit === "Passat Android Teyip";

  if (isPassatB8Android) {
    openPassat360Viewer();
  } else {
    closePassat360Viewer();
  }
}

function renderMultimediaSelector() {
  const panel = document.getElementById("multimediaSelectorPanel");
  const modelBtnsWrap = document.getElementById("mmModelButtons");
  const unitRow = document.getElementById("mmUnitRow");
  const unitBtnsWrap = document.getElementById("mmUnitButtons");
  if (!panel || !modelBtnsWrap || !unitRow || !unitBtnsWrap) return;

  if (activeCategory !== "Multimedya") {
    panel.style.display = "none";
    unitRow.style.display = "none";
    activeMmModel = "";
    activeMmUnit = "";
    closePassat360Viewer();
    return;
  }

  panel.style.display = "block";
  const models = ["Passat B8", "Golf 6", "Clio 4", "Focus", "Corolla"];

  modelBtnsWrap.innerHTML = "";
  models.forEach(m => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mm-choice-btn" + (activeMmModel === m ? " active" : "");
    btn.textContent = m;
    btn.onclick = () => {
      activeMmModel = m;
      activeMmUnit = "";
      closePassat360Viewer();
      renderMultimediaSelector();
      renderCatalog();
    };
    modelBtnsWrap.appendChild(btn);
  });

  if (!activeMmModel) {
    unitRow.style.display = "none";
    closePassat360Viewer();
    return;
  }

  unitRow.style.display = "flex";
  const units = activeMmModel === "Passat B8"
    ? ["Passat Android Teyip", "CarPlay Çerçeve Seti"]
    : [`${activeMmModel} Android Multimedya`, `${activeMmModel} CarPlay Ekran`];

  unitBtnsWrap.innerHTML = "";
  units.forEach(u => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mm-choice-btn" + (activeMmUnit === u ? " active" : "");
    btn.textContent = u;
    btn.onclick = () => {
      activeMmUnit = u;
      renderMultimediaSelector();
      renderCatalog();
      syncMultimedia360State();
    };
    unitBtnsWrap.appendChild(btn);
  });

  syncMultimedia360State();
}

window.openMultimediaPassatB8Flow = function () {
  activeCategory = "Multimedya";
  activeMmModel = "Passat B8";
  activeMmUnit = "Passat Android Teyip";
  renderSidebarCategories();
  renderMultimediaSelector();
  renderCatalog();
  syncMultimedia360State();
  document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
};

function renderSidebarCategories() {
  const wrap = document.getElementById("goSideCategoryList");
  if (!wrap) return;
  const products = getProducts();
  wrap.innerHTML = "";

  CATEGORIES.forEach(cat => {
    const count = cat === "Tümü"
      ? products.length
      : products.filter(p => (p.category || "") === cat).length;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "go-side-cat-item" + (activeCategory === cat ? " active" : "");
    btn.innerHTML = `<span>${cat}</span><span>(${count})</span>`;
    btn.onclick = () => {
      activeCategory = cat;
      if (cat !== "Multimedya") {
        activeMmModel = "";
        activeMmUnit = "";
        closePassat360Viewer();
      }
      renderSidebarCategories();
      renderMultimediaSelector();
      renderCatalog();
    };
    wrap.appendChild(btn);
  });
}

function getProductImage(prod) {
  if (Array.isArray(prod.images) && prod.images.length > 0) return prod.images[0];
  if (typeof prod.image === "string" && prod.image.trim()) return prod.image.trim();
  return makeThumb(prod.title || "URUN", "#1e293b", "#475569");
}

function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  const countBadge = document.getElementById("productCountBadge");
  const titleEl = document.getElementById("selectedVehicleTitle");
  if (!grid) return;

  const brand = document.getElementById("goCarBrand")?.value || "";
  const model = document.getElementById("goCarModel")?.value || "";
  const year = document.getElementById("goCarYear")?.value || "";
  const search = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();

  let list = getProducts();

  if (activeCategory !== "Tümü") {
    list = list.filter(p => (p.category || "") === activeCategory);
  }

  if (activeCategory === "Multimedya" && activeMmModel) {
    list = list.filter(p => (p.model || "").toLowerCase().includes(activeMmModel.toLowerCase()) || (p.title || "").toLowerCase().includes(activeMmModel.toLowerCase()));
  }

  if (brand) {
    list = list.filter(p => p.brand === brand || p.brand === "Tüm Araçlar");
  }
  if (model) {
    list = list.filter(p => p.model === model || p.model === "Tümü");
  }
  if (year) {
    list = list.filter(p => p.yearGroup === year || p.yearGroup === "Tümü");
  }
  if (search) {
    list = list.filter(p =>
      [p.title, p.brand, p.model, p.category, p.yearGroup, p.desc]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(search)
    );
  }

  if (titleEl) {
    const parts = [];
    if (brand) parts.push(brand);
    if (model) parts.push(model);
    if (activeCategory !== "Tümü") parts.push(activeCategory);
    if (activeMmModel) parts.push(activeMmModel);
    if (activeMmUnit) parts.push(activeMmUnit);
    titleEl.textContent = parts.length ? parts.join(" / ") : "Tüm Parça, Aksesuar & Yıkama Hizmetleri";
  }

  if (countBadge) {
    countBadge.textContent = `(${list.length})`;
  }

  grid.innerHTML = "";
  if (list.length === 0) {
    grid.innerHTML = `<div class="product-detail-card" style="grid-column:1/-1;">Bu filtreye uygun kayıt bulunamadı.</div>`;
    return;
  }

  list.forEach(prod => {
    const card = document.createElement("div");
    card.className = "catalog-card";
    card.innerHTML = `
      <div class="catalog-card-img-wrap">
        <img src="${getProductImage(prod)}" alt="${prod.title || ""}" loading="lazy">
      </div>
      <h3 class="catalog-card-title">${prod.title || "Ürün"}</h3>
      <div class="catalog-card-meta">${[prod.brand, prod.model, prod.category].filter(Boolean).join(" • ")}</div>
    `;
    card.onclick = () => openProductDetail(prod);
    grid.appendChild(card);
  });
}

function openProductDetail(prod) {
  const detailArea = document.getElementById("urunDetayAlani");
  if (!detailArea) return;

  const featuresHtml = Array.isArray(prod.features) && prod.features.length
    ? `<ul>${prod.features.map(f => `<li>${f}</li>`).join("")}</ul>`
    : "";

  detailArea.style.display = "block";
  detailArea.innerHTML = `
    <div class="product-detail-card">
      <div class="product-detail-top">
        <h2 style="margin:0;font-size:20px;">${prod.title || ""}</h2>
        <button type="button" class="clear-all-btn" onclick="closeProductDetail()">Kapat</button>
      </div>
      <p style="color:#64748b;font-size:13px;">${[prod.brand, prod.model, prod.yearGroup, prod.category].filter(Boolean).join(" • ")}</p>
      <img src="${getProductImage(prod)}" alt="${prod.title || ""}" style="max-width:420px;width:100%;border-radius:10px;margin:10px 0;">
      ${prod.price ? `<p style="font-weight:800;font-size:16px;color:#1d4ed8;">${prod.price}</p>` : ""}
      ${prod.desc ? `<p style="font-size:14px;line-height:1.5;">${prod.desc}</p>` : ""}
      ${featuresHtml}
    </div>
  `;
  detailArea.scrollIntoView({ behavior: "smooth" });
}

window.closeProductDetail = function () {
  const detailArea = document.getElementById("urunDetayAlani");
  if (detailArea) {
    detailArea.style.display = "none";
    detailArea.innerHTML = "";
  }
};

window.resetCatalogView = function () {
  activeCategory = "Tümü";
  activeMmModel = "";
  activeMmUnit = "";

  const b = document.getElementById("goCarBrand");
  const m = document.getElementById("goCarModel");
  const y = document.getElementById("goCarYear");
  const s = document.getElementById("searchInput");

  if (b) b.value = "";
  if (m) { m.innerHTML = `<option value="">2. Model Seçiniz</option>`; m.disabled = true; }
  if (y) { y.innerHTML = `<option value="">3. Yıl / Kasa Seçiniz</option>`; y.disabled = true; }
  if (s) s.value = "";

  closePassat360Viewer();
  close3DViewer();
  closeProductDetail();
  renderSidebarCategories();
  renderMultimediaSelector();
  renderCatalog();
};

function renderManageList() {
  const box = document.getElementById("manageProductsList");
  if (!box) return;
  let custom = [];
  try { custom = JSON.parse(localStorage.getItem("guvenOtoProducts") || "[]"); } catch (_) {}

  if (!custom.length) {
    box.innerHTML = `<p style="font-size:13px;color:#64748b;">Panelden eklenmiş özel ürün bulunmuyor.</p>`;
    return;
  }

  box.innerHTML = "";
  custom.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "manage-item-row";
    row.innerHTML = `
      <span><strong>${item.title}</strong> (${item.brand || ""} ${item.model || ""})</span>
      <button type="button" class="manage-del-btn">Sil</button>
    `;
    row.querySelector("button").onclick = () => {
      custom.splice(idx, 1);
      saveCustomProducts(custom);
      renderManageList();
      ensureBrandsPopulated();
      renderSidebarCategories();
      renderCatalog();
    };
    box.appendChild(row);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  ensureBrandsPopulated();
  renderSidebarCategories();
  renderMultimediaSelector();
  renderCatalog();

  const authModal = document.getElementById("authModal");
  const uploadModal = document.getElementById("uploadModal");
  const openModalBtn = document.getElementById("openModalBtn");
  const closeAuth = document.querySelector("#authModal .close");
  const closeUpload = document.querySelector("#uploadModal .close-upload");
  const loginForm = document.getElementById("loginForm");
  const searchInput = document.getElementById("searchInput");
  const prodFile = document.getElementById("prodFile");
  const addProductBtn = document.getElementById("addProductBtn");

  if (openModalBtn) {
    openModalBtn.onclick = () => {
      if (isStaffLoggedIn) {
        renderManageList();
        if (uploadModal) uploadModal.style.display = "flex";
      } else if (authModal) {
        authModal.style.display = "flex";
      }
    };
  }

  if (closeAuth && authModal) {
    closeAuth.onclick = () => { authModal.style.display = "none"; };
  }
  if (closeUpload && uploadModal) {
    closeUpload.onclick = () => { uploadModal.style.display = "none"; };
  }
  window.addEventListener("click", e => {
    if (e.target === authModal) authModal.style.display = "none";
    if (e.target === uploadModal) uploadModal.style.display = "none";
  });

  if (loginForm) {
    loginForm.onsubmit = e => {
      e.preventDefault();
      const pass = document.getElementById("staffPassword")?.value || "";
      if (pass === "1234" || pass.trim().length >= 4) {
        isStaffLoggedIn = true;
        authModal.style.display = "none";
        document.getElementById("staffPassword").value = "";
        renderManageList();
        if (uploadModal) uploadModal.style.display = "flex";
      } else {
        alert("Hatalı şifre.");
      }
    };
  }

  if (prodFile) {
    prodFile.onchange = e => {
      const file = e.target.files?.[0];
      if (!file) { uploadedFileBase64 = ""; return; }
      const reader = new FileReader();
      reader.onload = ev => { uploadedFileBase64 = ev.target?.result || ""; };
      reader.readAsDataURL(file);
    };
  }

  if (addProductBtn) {
    addProductBtn.onclick = () => {
      const title = (document.getElementById("prodTitle")?.value || "").trim();
      if (!title) { alert("Lütfen ürün / hizmet adı girin."); return; }

      const brand = document.getElementById("prodBrand")?.value || "Tüm Araçlar";
      const model = document.getElementById("prodModel")?.value || "Tümü";
      const category = document.getElementById("prodCategory")?.value || "Multimedya";
      const yearGroup = (document.getElementById("prodYearGroup")?.value || "Tümü").trim() || "Tümü";
      const rawUrl = (document.getElementById("prodUrl")?.value || "").trim();
      const price = (document.getElementById("prodPrice")?.value || "").trim();
      const desc = (document.getElementById("prodDesc")?.value || "").trim();
      const features = (document.getElementById("prodFeatures")?.value || "")
        .split("\n")
        .map(s => s.trim())
        .filter(Boolean);

      const images = [];
      if (uploadedFileBase64) images.push(uploadedFileBase64);
      if (rawUrl) {
        rawUrl.split(",").map(s => s.trim()).filter(Boolean).forEach(u => images.push(u));
      }

      const newItem = {
        id: "custom_" + Date.now(),
        title,
        brand,
        model,
        category,
        yearGroup,
        images,
        price,
        desc,
        features
      };

      let custom = [];
      try { custom = JSON.parse(localStorage.getItem("guvenOtoProducts") || "[]"); } catch (_) {}
      custom.unshift(newItem);
      saveCustomProducts(custom);

      document.getElementById("prodTitle").value = "";
      document.getElementById("prodUrl").value = "";
      document.getElementById("prodPrice").value = "";
      document.getElementById("prodDesc").value = "";
      document.getElementById("prodFeatures").value = "";
      if (prodFile) prodFile.value = "";
      uploadedFileBase64 = "";

      renderManageList();
      ensureBrandsPopulated();
      renderSidebarCategories();
      renderCatalog();
      alert("Ürün kataloga eklendi.");
    };
  }

  if (searchInput) {
    searchInput.oninput = () => renderCatalog();
  }
});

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

const CATEGORIES = [
  { name: "Multimedya", icon: "📺" },
  { name: "Yan Basamak", icon: "🪜" },
  { name: "Body Kit", icon: "🏎️" },
  { name: "Araç Aksesuarları", label: "Aksesuarlar", icon: "✨" },
  { name: "Oto Yıkama", icon: "🫧" },
  { name: "Cam Kireç Temizliği", icon: "💧" },
  { name: "Dodik", icon: "🛡️" },
  { name: "Ön Korumalar", icon: "🚗" },
  { name: "Arka Korumalar", icon: "🔧" }
];

let activeCategory = "Tümü";
let activeMmModel = "";
let activeMmUnit = "";
let isStaffLoggedIn = false;
let uploadedFileBase64 = "";
let activeDetailProd = null;
let activeDetailGallery = [];
let activeDetailIndex = 0;

function safeEncodePath(rawPath) {
  if (!rawPath || typeof rawPath !== "string") return "";
  const clean = rawPath.trim().replace(/\\/g, "/").replace(/^\/+/, "");
  if (!clean) return "";
  if (
    clean.startsWith("http://") ||
    clean.startsWith("https://") ||
    clean.startsWith("data:") ||
    clean.startsWith("blob:")
  ) {
    return clean;
  }
  return encodeURI(clean)
    .replace(/&/g, "%26")
    .replace(/\+/g, "%2B")
    .replace(/#/g, "%23");
}

function getCandidateImages(prod) {
  const rawList = [];

  if (typeof prod.img === "string" && prod.img.trim()) rawList.push(prod.img.trim());
  if (typeof prod.image === "string" && prod.image.trim()) rawList.push(prod.image.trim());
  if (Array.isArray(prod.gallery)) {
    prod.gallery.forEach(item => {
      if (typeof item === "string" && item.trim()) rawList.push(item.trim());
    });
  }
  if (Array.isArray(prod.images)) {
    prod.images.forEach(item => {
      if (typeof item === "string" && item.trim()) rawList.push(item.trim());
    });
  }

  const urls = [];
  rawList.forEach(p => {
    const clean = p.replace(/\\/g, "/").replace(/^\/+/, "");
    if (!clean) return;

    if (
      clean.startsWith("http://") ||
      clean.startsWith("https://") ||
      clean.startsWith("data:") ||
      clean.startsWith("blob:")
    ) {
      urls.push(clean);
      return;
    }

    const candidates = [
      clean,
      `araba markaları/${clean}`,
      `audi/${clean}`
    ];

    if (clean.toLowerCase().startsWith("audi/")) {
      const file = clean.slice(5).split("/").pop() || "";
      const low = file.toLowerCase();
      if (low.includes("a3")) candidates.push(`audi/audi a3/${file}`);
      if (low.includes("a4")) candidates.push(`audi/audi a4/${file}`);
      if (low.includes("a6")) candidates.push(`audi/audi a6/${file}`);
      if (low.includes("q5")) candidates.push(`audi/audi q5/${file}`);
      if (low.includes("q7")) candidates.push(`audi/audi q7/${file}`);
    }

    candidates.forEach(c => {
      const enc = safeEncodePath(c);
      if (enc) urls.push(enc);
    });
  });

  return [...new Set(urls)];
}

function attachSmartImageLoader(imgEl, prod, onAllFailed) {
  const list = getCandidateImages(prod);
  if (!imgEl || list.length === 0) {
    if (typeof onAllFailed === "function") onAllFailed();
    return;
  }

  let idx = 0;
  imgEl.style.display = "";
  imgEl.alt = "";
  imgEl.src = list[idx];

  imgEl.onerror = function () {
    idx += 1;
    if (idx < list.length) {
      imgEl.src = list[idx];
    } else {
      imgEl.onerror = null;
      imgEl.alt = "";
      if (typeof onAllFailed === "function") onAllFailed();
    }
  };
}

function getProducts() {
  const extra = Array.isArray(window.EXTRA_PRODUCTS) ? window.EXTRA_PRODUCTS : [];
  let custom = [];
  try {
    const saved = JSON.parse(localStorage.getItem("guvenOtoProducts") || "[]");
    if (Array.isArray(saved)) custom = saved;
  } catch (_) {}
  return [...custom, ...extra];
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

function initCar360(root) {
  if (!root || root.dataset.car360Initialized === "1") return;
  root.dataset.car360Initialized = "1";

  const view = root.querySelector(".car360__view");
  const spriteUrl = safeEncodePath(root.dataset.sprite);
  const posterUrl = safeEncodePath(root.dataset.poster);
  const totalFrames = parseInt(root.dataset.frames || "48", 10);
  const cols = parseInt(root.dataset.cols || "8", 10);
  const rows = parseInt(root.dataset.rows || "6", 10);

  let currentFrame = Math.floor(totalFrames / 2);
  let isDragging = false;
  let startX = 0;
  let startFrame = currentFrame;
  let isReady = false;

  if (posterUrl && view) {
    view.style.backgroundImage = `url("${posterUrl}")`;
  }

  function renderFrame(index) {
    if (!view) return;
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
    if (view) {
      view.style.backgroundImage = `url("${spriteUrl}")`;
      view.style.backgroundSize = `${cols * 100}% ${rows * 100}%`;
    }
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
  wrap.innerHTML = "";

  CATEGORIES.forEach(cat => {
    const isActive = activeCategory === cat.name;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "go-side-cat-item" + (isActive ? " active" : "");
    btn.innerHTML = `<span><span style="margin-right:8px;">${cat.icon}</span>${cat.label || cat.name}</span><span>&rsaquo;</span>`;
    btn.onclick = () => {
      activeCategory = cat.name;
      if (cat.name !== "Multimedya") {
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

  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "go-side-cat-item";
  resetBtn.style.marginTop = "8px";
  resetBtn.style.color = "#475569";
  resetBtn.innerHTML = `<span>&#8635; Tüm Ürünleri Göster</span><span></span>`;
  resetBtn.onclick = () => window.resetCatalogView();
  wrap.appendChild(resetBtn);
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
    list = list.filter(p =>
      (p.model || "").toLowerCase().includes(activeMmModel.toLowerCase()) ||
      (p.title || "").toLowerCase().includes(activeMmModel.toLowerCase())
    );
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
    titleEl.textContent = parts.length ? parts.join(" • ") : "Tüm Parça, Aksesuar & Yıkama Hizmetleri";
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
        <img loading="lazy">
      </div>
      <h3 class="catalog-card-title">${prod.title || "Ürün"}</h3>
      <div class="catalog-card-meta">${[prod.brand, prod.model, prod.category].filter(Boolean).join(" • ")}</div>
    `;
    attachSmartImageLoader(card.querySelector("img"), prod);
    card.onclick = () => openProductDetail(prod);
    grid.appendChild(card);
  });
}

function selectDetailPhoto(index) {
  if (!activeDetailGallery.length || !activeDetailProd) return;
  activeDetailIndex = Math.max(0, Math.min(index, activeDetailGallery.length - 1));
  const mainImg = document.getElementById("detailMainImg");
  const thumbs = document.querySelectorAll("#detailThumbsList .detail-thumb-item");

  thumbs.forEach((t, i) => {
    t.classList.toggle("active", i === activeDetailIndex);
  });

  if (mainImg) {
    const src = activeDetailGallery[activeDetailIndex];
    attachSmartImageLoader(
      mainImg,
      { ...activeDetailProd, img: src, gallery: [src], images: [src] },
      () => {
        const nextValid = activeDetailGallery.findIndex((_, i) => i !== activeDetailIndex);
        if (nextValid !== -1) {
          selectDetailPhoto(nextValid);
        } else {
          mainImg.style.display = "none";
        }
      }
    );
  }
}

function openProductDetail(prod) {
  const detailArea = document.getElementById("urunDetayAlani");
  if (!detailArea) return;

  activeDetailProd = prod;
  const rawGallery = Array.isArray(prod.gallery) && prod.gallery.length
    ? prod.gallery
    : (Array.isArray(prod.images) && prod.images.length
      ? prod.images
      : (prod.img ? [prod.img] : []));

  activeDetailGallery = [...new Set(rawGallery.filter(Boolean))];
  activeDetailIndex = 0;

  const sku = prod.sku || ("IMP-" + (prod.id || "001").toString().replace(/[^a-zA-Z0-9-]/g, "-"));
  const features = Array.isArray(prod.features) && prod.features.length
    ? prod.features
    : [
        "Araca özel kalıp ve soket uyumu",
        "Yüksek dayanımlı malzeme",
        "Profesyonel montaj ve uygulama desteği"
      ];

  const wpText = encodeURIComponent(`Merhaba, ${prod.title || "ürün"} (${sku}) hakkında fiyat ve randevu bilgisi almak istiyorum.`);

  detailArea.style.display = "block";
  detailArea.innerHTML = `
    <div class="product-detail-card">
      <div class="product-detail-top">
        <span class="detail-sku">Ürün Kodu: ${sku}</span>
        <button type="button" class="detail-close-btn" onclick="closeProductDetail()">&times; Detayı Kapat</button>
      </div>
      <div class="detail-layout">
        <div class="detail-gallery-box">
          <div id="detailThumbsList" class="detail-thumbs-col"></div>
          <div class="detail-main-stage">
            <img id="detailMainImg" class="detail-main-img">
          </div>
        </div>
        <div class="detail-info-box">
          ${prod.category ? `<span class="detail-cat-pill">${prod.category}</span>` : ""}
          <h2 class="detail-title">${prod.title || ""}</h2>
          ${prod.desc ? `<p class="detail-desc">${prod.desc}</p>` : ""}
          <ul class="detail-features">
            ${features.map(f => `<li>${f}</li>`).join("")}
          </ul>
          ${prod.price ? `<div class="detail-price">${prod.price}</div>` : ""}
          <a class="detail-wa-btn" href="https://wa.me/905000000000?text=${wpText}" target="_blank" rel="noopener">
            WhatsApp'tan Fiyat &amp; Randevu Al
          </a>
        </div>
      </div>
    </div>
  `;

  const thumbsWrap = document.getElementById("detailThumbsList");
  if (thumbsWrap && activeDetailGallery.length) {
    activeDetailGallery.forEach((src, i) => {
      const thumbBtn = document.createElement("button");
      thumbBtn.type = "button";
      thumbBtn.className = "detail-thumb-item" + (i === 0 ? " active" : "");
      const thumbImg = document.createElement("img");
      attachSmartImageLoader(
        thumbImg,
        { ...prod, img: src, gallery: [src], images: [src] },
        () => {
          thumbBtn.remove();
          activeDetailGallery = activeDetailGallery.filter((_, idx) => idx !== i);
          if (activeDetailGallery.length && activeDetailIndex >= activeDetailGallery.length) {
            selectDetailPhoto(0);
          }
        }
      );
      thumbBtn.appendChild(thumbImg);
      thumbBtn.onclick = () => selectDetailPhoto(i);
      thumbsWrap.appendChild(thumbBtn);
    });
  }

  selectDetailPhoto(0);
  detailArea.scrollIntoView({ behavior: "smooth" });
}

window.closeProductDetail = function () {
  const detailArea = document.getElementById("urunDetayAlani");
  if (detailArea) {
    detailArea.style.display = "none";
    detailArea.innerHTML = "";
  }
  activeDetailProd = null;
  activeDetailGallery = [];
  activeDetailIndex = 0;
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
        img: images[0] || "",
        gallery: images,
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

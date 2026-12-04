// Sadece katalogda aktif ürünü olan Marka -> Model -> Yıl ağacını otomatik çıkarır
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
        goBrand.innerHTML = `<option value="">1. Marka Seçiniz (${availableBrands.length})</option>`;
        availableBrands.forEach(b => {
            const opt = document.createElement("option");
            opt.value = b;
            opt.textContent = b;
            goBrand.appendChild(opt);
        });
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
    }
}

window.onGoBrandChange = function () {
    const brand = document.getElementById("goCarBrand")?.value || "";
    const modelSel = document.getElementById("goCarModel");
    const yearSel = document.getElementById("goCarYear");
    if (!modelSel || !yearSel) return;

    modelSel.innerHTML = `<option value="">2. Model Seçiniz</option>`;
    yearSel.innerHTML = `<option value="">3. Yıl / Kasa Seçiniz</option>`;
    yearSel.disabled = true;

    const tree = getAvailableCatalogTree();
    if (!brand || !tree[brand]) {
        modelSel.disabled = true;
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
    applyGoCarFilter(); // Marka seçildiği an ürünleri hemen listeler
};

window.onGoModelChange = function () {
    const brand = document.getElementById("goCarBrand")?.value || "";
    const model = document.getElementById("goCarModel")?.value || "";
    const yearSel = document.getElementById("goCarYear");
    if (!yearSel) return;

    yearSel.innerHTML = `<option value="">3. Yıl / Kasa (Tümü)</option>`;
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
    applyGoCarFilter(); // Model seçildiği an ürünleri hemen listeler
};

// Product grid and routine bag

const BAG_KEY = 'dermaDemoBag';
let bag = loadBag(); // [{ id, qty }]
let productFilter = 'all';

function loadBag() {
    try {
        const saved = JSON.parse(sessionStorage.getItem(BAG_KEY)) || [];
        return saved.filter(i => formulations.some(f => f.id === i.id) && i.qty > 0);
    } catch (err) {
        return [];
    }
}

function saveBag() {
    try {
        sessionStorage.setItem(BAG_KEY, JSON.stringify(bag));
    } catch (err) {
        // Storage blocked: the bag lasts until reload
    }
}

function productName(p) {
    return currentLang === 'bn' ? p.nameBn : p.nameEn;
}
function productSub(p) {
    return currentLang === 'bn' ? p.subBn : p.subEn;
}

// Photo on top of a drawn bottle, so the card still looks right if the photo fails to load
function productThumb(p) {
    return `
        <div class="thumb" style="--art-bg:${p.art.bg}">
            <svg viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <circle cx="150" cy="50" r="62" fill="#fff" opacity=".55"/>
                <ellipse cx="100" cy="196" rx="58" ry="9" fill="#13231d" opacity=".12"/>
                <rect x="84" y="34" width="32" height="30" rx="6" fill="#13231d"/>
                <rect x="90" y="60" width="20" height="16" fill="${p.art.body}"/>
                <rect x="60" y="72" width="80" height="122" rx="22" fill="${p.art.body}"/>
                <rect x="70" y="108" width="60" height="54" rx="8" fill="#fff" opacity=".92"/>
                <path d="M100 118c10 10 10 20 0 26-10-6-10-16 0-26z" fill="${p.art.body}"/>
                <rect x="80" y="150" width="40" height="4" rx="2" fill="#13231d" opacity=".35"/>
            </svg>
            <img src="${p.image}" alt="" loading="lazy" onerror="this.remove()">
        </div>`;
}

function skinTypesFor(id) {
    return Object.keys(mapBySkinType).filter(type => mapBySkinType[type].includes(id));
}

function filterProducts(type) {
    productFilter = type;
    document.querySelectorAll('.filter').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === type)));
    renderProductGrid();
}

function renderProductGrid() {
    if (!document.getElementById('product-grid')) return;
    const list = formulations.filter(p => productFilter === 'all' || mapBySkinType[productFilter].includes(p.id));
    document.getElementById('product-grid').innerHTML = list.map(p => `
        <article class="product">
            <div style="position:relative">
                <span class="price">$${p.price}</span>
                ${productThumb(p)}
            </div>
            <div class="product-body">
                <h3>${productName(p)}</h3>
                <p>${productSub(p)}</p>
                <div class="tags">${skinTypesFor(p.id).map(t => `<span class="t-${t}">${tr(`stype_${t}`)}</span>`).join('')}</div>
                <button type="button" class="btn btn-dark btn-block" onclick="addToBag('${p.id}')">${icon('plus')}${tr('add')}</button>
            </div>
        </article>
    `).join('');
}

function addToBag(id) {
    if (!formulations.some(p => p.id === id)) return;
    changeQty(id, 1);
    const badge = document.getElementById('bag-count');
    badge.classList.remove('pop');
    void badge.offsetWidth; // restart the animation
    badge.classList.add('pop');
    showToast(tr('bag_added', { name: productName(formulations.find(p => p.id === id)) }));
}

function changeQty(id, delta) {
    const item = bag.find(i => i.id === id);
    if (item) item.qty += delta;
    else if (delta > 0) bag.push({ id, qty: delta });
    bag = bag.filter(i => i.qty > 0);
    saveBag();
    updateBagUI();
}

function removeFromBag(id) {
    bag = bag.filter(i => i.id !== id);
    saveBag();
    updateBagUI();
}

function updateBagUI() {
    const lines = bag.map(i => ({ ...formulations.find(f => f.id === i.id), qty: i.qty }));
    const count = lines.reduce((s, i) => s + i.qty, 0);
    const total = lines.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById('bag-count').textContent = count;
    document.getElementById('bag-total').textContent = `$${total}`;
    document.getElementById('checkout-btn').disabled = count === 0;

    document.getElementById('bag-items').innerHTML = lines.length === 0
        ? `<div class="empty"><p>${tr('bag_empty')}</p><a class="btn btn-outline btn-sm" href="#formulations" onclick="closeDialog('bag-drawer')">${tr('bag_browse')}</a></div>`
        : lines.map(item => `
            <div class="bag-row">
                <div><strong>${productName(item)}</strong><small>Qty: ${item.qty} × $${item.price}</small></div>
                <div class="qty">
                    <button type="button" class="icon-btn" onclick="changeQty('${item.id}', -1)" aria-label="${tr('less')}">${icon('minus')}</button>
                    <b>${item.qty}</b>
                    <button type="button" class="icon-btn" onclick="changeQty('${item.id}', 1)" aria-label="${tr('more')}">${icon('plus')}</button>
                </div>
                <button type="button" class="icon-btn" onclick="removeFromBag('${item.id}')" aria-label="${tr('remove')}">${icon('trash')}</button>
            </div>
        `).join('');
}

function toggleBagDrawer() {
    const drawer = document.getElementById('bag-drawer');
    if (drawer.open) drawer.close();
    else drawer.showModal();
}

function reserveRoutine() {
    if (!bag.length) return;
    bag = [];
    saveBag();
    updateBagUI();
    closeDialog('bag-drawer');
    showToast(tr('bag_reserved'));
}

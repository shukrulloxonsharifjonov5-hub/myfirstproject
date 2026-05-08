/* ════ STATE ════ */
const LS_KEY = 'ob_v5';

function loadState() {
    try { const r = localStorage.getItem(LS_KEY); return r ? JSON.parse(r) : null; } catch (e) { return null; }
}

const DEFAULTS = {
    pantry: [],
    filter: 0,
    countryFilter: null,
    calLog: [],
    // weekData[6] = today, [5]=yesterday, [4]=2days ago, etc.
    weekData: [1200, 1850, 2100, 1650, 0, 0, 0],
    // Per-day logs: key = "d0"(today), "d1"(yesterday), "d2"...
    dayLogs: { d0: [], d1: [], d2: [], d3: [], d4: [], d5: [], d6: [] },
    monthData: Array(30).fill(0),
    yearData: Array(12).fill(0),
    aiPeriod: 'kunlik',
    viewedRecipes: 0,
    viewedHistory: {},
    profile: { name: '', age: 25, weight: 70, height: 170 },
    statsPeriod: 'kun0',
    currentTab: 'match'
};

const S = Object.assign({}, DEFAULTS, loadState() || {});
if (!Array.isArray(S.weekData) || S.weekData.length !== 7) S.weekData = [...DEFAULTS.weekData];
if (!Array.isArray(S.monthData) || S.monthData.length !== 30) S.monthData = Array(30).fill(0);
if (!Array.isArray(S.yearData) || S.yearData.length !== 12) S.yearData = Array(12).fill(0);
if (!S.viewedHistory) S.viewedHistory = {};
if (!S.profile) S.profile = { ...DEFAULTS.profile };
if (!S.dayLogs) S.dayLogs = { d0: [], d1: [], d2: [], d3: [], d4: [], d5: [], d6: [] };
// Migrate old calLog into d0 if dayLogs.d0 is empty
if (S.calLog && S.calLog.length && (!S.dayLogs.d0 || !S.dayLogs.d0.length)) {
    S.dayLogs.d0 = [...S.calLog];
}

function saveState() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) { }
}

/* ════ INIT ════ */
function init() {
    buildQuickChips();
    buildCatSlider();
    buildFeatured();
    buildCarousel();       // NEW
    bindIngredientSearch();
    bindCalSearch();
    bindHeaderSearch();    // FIX
    renderPantry();
    updateSidebarCal();
    renderCalLog();
    buildWeekChart();
    loadProfileUI();
    startCatSlider();

    setTimeout(() => {
        document.getElementById('splash').classList.add('out');
        setTimeout(() => {
            document.getElementById('splash').style.display = 'none';
            document.getElementById('app').classList.remove('hidden');
        }, 500);
    }, 2600);
}
window.addEventListener('DOMContentLoaded', init);

/* ════ MOBILE MENU ════ */
function openMobMenu() { document.getElementById('mobMenu').classList.add('open'); document.getElementById('mobOverlay').classList.add('open'); }
function closeMobMenu() { document.getElementById('mobMenu').classList.remove('open'); document.getElementById('mobOverlay').classList.remove('open'); }

/* ════ THEME ════ */
function setTheme(t, el) {
    const dark = t === 'dark';
    const vars = dark ? {
        '--bg': '#0f1117', '--bg2': '#161b27', '--card': '#1a2035',
        '--border': '#2a3350', '--border2': '#3d4f70',
        '--ink': '#f1f5f9', '--ink2': '#cbd5e1',
        '--muted': '#7c8aaa', '--dim': '#4a5578',
        '--blue': '#3b82f6', '--blue2': '#60a5fa',
        '--blue-light': 'rgba(59,130,246,0.12)', '--accent': '#f1f5f9',
        '--shadow': '0 2px 12px rgba(0,0,0,0.3)',
        '--shadow2': '0 8px 32px rgba(0,0,0,0.4)',
        '--shadow3': '0 20px 60px rgba(0,0,0,0.5)'
    } : {
        '--bg': '#f8f9fc', '--bg2': '#ffffff', '--card': '#ffffff',
        '--border': '#e8eaf0', '--border2': '#c8ccd8',
        '--ink': '#0a0c14', '--ink2': '#1e2235',
        '--muted': '#6b7290', '--dim': '#b0b5cc',
        '--blue': '#2563eb', '--blue2': '#3b82f6',
        '--blue-light': '#eff6ff', '--accent': '#0f172a',
        '--shadow': '0 2px 12px rgba(10,12,20,0.08)',
        '--shadow2': '0 8px 32px rgba(10,12,20,0.12)',
        '--shadow3': '0 20px 60px rgba(10,12,20,0.15)'
    };
    Object.entries(vars).forEach(([k, v]) => document.documentElement.style.setProperty(k, v));
    document.body.style.background = dark ? '#0f1117' : '#f8f9fc';
    document.getElementById('thLight').classList.toggle('on', !dark);
    document.getElementById('thDark').classList.toggle('on', dark);
}

/* ════ HEADER SEARCH — FIX ════ */
function bindHeaderSearch() {
    // Already bound via oninput="globalSearch()" in HTML
}

function globalSearch(val) {
    const q = val.trim().toLowerCase();
    if (!q) {
        // Hide search results, show normal home
        document.getElementById('searchResultsSection').style.display = 'none';
        document.getElementById('featuredSection').style.display = 'block';
        document.getElementById('recipeCarouselSection').style.display = 'block';
        return;
    }

    // Hide featured/carousel, show search results
    document.getElementById('featuredSection').style.display = 'none';
    document.getElementById('recipeCarouselSection').style.display = 'none';
    document.getElementById('tabsRow').style.display = 'none';
    document.getElementById('resultsBar').style.display = 'none';
    document.getElementById('recipeGrid').style.display = 'none';
    document.getElementById('hero').style.display = 'none';
    document.getElementById('searchResultsSection').style.display = 'block';

    // Search in recipe names, countries, ingredients
    const results = RECIPES.filter(r => {
        if (r.name.toLowerCase().includes(q)) return true;
        if (r.country.toLowerCase().includes(q)) return true;
        if (r.heritage.toLowerCase().includes(q)) return true;
        if (r.ingredients.some(i => i.n.toLowerCase().includes(q))) return true;
        return false;
    }).map(r => ({ ...r, ...getMatch(r) }));

    const title = document.getElementById('searchResultsTitle');
    title.textContent = `🔍 "${val}" bo'yicha ${results.length} ta natija`;

    const grid = document.getElementById('searchResultsGrid');
    if (!results.length) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px 20px">
            <div style="font-size:48px;margin-bottom:12px">🤔</div>
            <p style="color:var(--muted)">"${val}" bo'yicha hech narsa topilmadi</p>
        </div>`;
        return;
    }
    grid.innerHTML = results.map(buildRecCard).join('');
    setTimeout(() => {
        document.querySelectorAll('#searchResultsGrid .rec-fill[data-w]').forEach(el => {
            el.style.width = el.dataset.w + '%';
        });
    }, 80);
}

/* ════ RECIPE CAROUSEL — NEW ════ */
let carouselIdx = 0, carouselTimer = null;

function buildCarousel() {
    const track = document.getElementById('carouselTrack');
    const dots = document.getElementById('carouselDots');

    // Pick 8 varied recipes for carousel
    const picks = RECIPES.filter(r => r.featured || r.popular).slice(0, 8);

    track.innerHTML = picks.map(r => `
        <div class="carousel-slide" onclick="openRecipe(${r.id})">
            <div class="carousel-emoji">${r.emoji}</div>
            <div class="carousel-info">
                <div class="carousel-country">${r.flag} ${r.country}</div>
                <div class="carousel-name">${r.name}</div>
                <div class="carousel-desc">${r.heritage}</div>
                <div class="carousel-meta">
                    <span class="carousel-badge kcal">🔥 ${r.cal} kcal</span>
                    <span class="carousel-badge time">⏱ ${r.time}</span>
                    <span class="carousel-badge">${r.diff}</span>
                </div>
                <div class="carousel-cta">Retseptni ko'rish →</div>
            </div>
        </div>
    `).join('');

    dots.innerHTML = picks.map((_, i) =>
        `<div class="carousel-dot ${i === 0 ? 'on' : ''}" onclick="goCarousel(${i})"></div>`
    ).join('');

    // Auto-rotate every 5 seconds
    carouselTimer = setInterval(() => {
        carouselIdx = (carouselIdx + 1) % picks.length;
        goCarousel(carouselIdx);
    }, 5000);
}

function goCarousel(idx) {
    carouselIdx = idx;
    const track = document.getElementById('carouselTrack');
    track.style.transform = `translateX(-${idx * 100}%)`;
    document.querySelectorAll('.carousel-dot').forEach((d, i) =>
        d.classList.toggle('on', i === idx)
    );
}

/* ════ CATEGORY SLIDER — FIX flags ════ */
let catIdx = 0, catTimer = null;

function buildCatSlider() {
    const track = document.getElementById('catTrack');
    const dots = document.getElementById('catDots');
    const VIS = 4;

    // FIX: Use <img> twemoji-style OR just ensure emoji renders
    // We render each flag as a span with explicit emoji font
    track.innerHTML = COUNTRIES.map((c, i) =>
        `<div class="cat-slide" id="cs_${i}" onclick="selectCountry('${esc(c.name)}',${i})">
            <div class="cat-slide-flag">${c.flag}</div>
            <div class="cat-slide-name">${c.name}</div>
        </div>`
    ).join('');

    const pages = Math.ceil(COUNTRIES.length / VIS);
    dots.innerHTML = Array.from({ length: pages }, (_, i) =>
        `<div class="cat-dot ${i === 0 ? 'on' : ''}" id="cd_${i}" onclick="goToPage(${i})"></div>`
    ).join('');
}

function goToPage(p) {
    catIdx = p;
    const track = document.getElementById('catTrack');
    const item = track.children[0];
    const itemW = item ? (item.offsetWidth + 8) : 68; // gap=8
    track.style.transform = `translateX(-${p * 4 * itemW}px)`;
    document.querySelectorAll('.cat-dot').forEach((d, i) => d.classList.toggle('on', i === p));
}

function startCatSlider() {
    const pages = Math.ceil(COUNTRIES.length / 4);
    catTimer = setInterval(() => { catIdx = (catIdx + 1) % pages; goToPage(catIdx); }, 5000);
}

function selectCountry(name) {
    S.countryFilter = S.countryFilter === name ? null : name;
    document.querySelectorAll('.cat-slide').forEach((el, i) =>
        el.classList.toggle('on', S.countryFilter && COUNTRIES[i].name === name)
    );
    showResultsView();
    renderRecipes();
    saveState();
}

/* ════ FEATURED + 2 NEW ROWS ════ */
function buildFeatured() {
    document.getElementById('featuredScroll').innerHTML = RECIPES.filter(r => r.featured).map(buildFeatCard).join('');
    document.getElementById('popularScroll').innerHTML = RECIPES.filter(r => r.popular).map(buildFeatCard).join('');

    // NEW ROW 1: O'zbek taomlar
    const uzbek = RECIPES.filter(r => r.country === "O'zbekiston");
    document.getElementById('uzbekScroll').innerHTML = uzbek.map(buildFeatCard).join('');

    // NEW ROW 2: Dunyo taomlari (non-uzbek)
    const world = RECIPES.filter(r => r.country !== "O'zbekiston");
    document.getElementById('worldScroll').innerHTML = world.map(buildFeatCard).join('');
}

function buildFeatCard(r) {
    return `<div class="feat-card" onclick="openRecipe(${r.id})">
        <div class="feat-thumb">${r.emoji}
            <span class="feat-flag">${r.flag}</span>
            <span class="feat-kcal">🔥${r.cal}</span>
        </div>
        <div class="feat-body">
            <div class="feat-name">${r.name}</div>
            <div class="feat-country">${r.country}</div>
        </div>
    </div>`;
}

/* ════ TABS ════ */
function switchTab(tab, el) {
    S.currentTab = tab;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('on'));
    el.classList.add('on');
    if (tab === 'featured') {
        document.getElementById('featuredSection').style.display = 'block';
        document.getElementById('recipeCarouselSection').style.display = 'block';
        document.getElementById('recipeGrid').style.display = 'none';
        document.getElementById('resultsBar').style.display = 'none';
    } else {
        document.getElementById('featuredSection').style.display = 'none';
        document.getElementById('recipeCarouselSection').style.display = 'none';
        document.getElementById('recipeGrid').style.display = 'grid';
        renderRecipes();
    }
}

/* ════ PANTRY ════ */
function addToPantry(name) {
    const n = name.trim();
    if (!n || S.pantry.includes(n)) return;
    S.pantry.push(n);
    renderPantry(); showResultsView(); renderRecipes(); updateQC(n, true); updateSidebarCal(); saveState();
}
function removeFromPantry(n) {
    S.pantry = S.pantry.filter(x => x !== n);
    renderPantry(); renderRecipes(); updateQC(n, false); updateSidebarCal(); saveState();
    if (!S.pantry.length && !S.countryFilter) showHome();
}
function clearPantry() {
    S.pantry = [];
    renderPantry(); renderRecipes();
    document.querySelectorAll('.q-chip').forEach(el => el.classList.remove('on'));
    updateSidebarCal(); showHome(); saveState();
}
function renderPantry() {
    const c = document.getElementById('pantryChips');
    if (!S.pantry.length) { c.innerHTML = '<div class="pantry-hint">Mahsulot qo\'shing 👇</div>'; return; }
    c.innerHTML = S.pantry.map(p => {
        const it = INGREDIENTS_DB.find(i => i.n === p) || { e: '🌱' };
        return `<div class="p-chip">${it.e} ${p}<button class="chip-rm" onclick="removeFromPantry('${esc(p)}')">×</button></div>`;
    }).join('');
}
function updateQC(n, on) { const el = document.getElementById('qc_' + sid(n)); if (el) el.classList.toggle('on', on); }
function updateSidebarCal() {
    const total = (S.dayLogs.d0 || []).reduce((s, x) => s + (x.kcal || 0), 0);
    document.getElementById('sidebarCalTotal').textContent = total ? total + ' kcal' : '0 kcal';
}
function buildQuickChips() {
    document.getElementById('quickChips').innerHTML = QUICK_ADD.map(n => {
        const it = INGREDIENTS_DB.find(i => i.n === n) || { e: '🌱' };
        return `<button class="q-chip ${S.pantry.includes(n) ? 'on' : ''}" id="qc_${sid(n)}" onclick="toggleQ('${esc(n)}')">${it.e} ${n}</button>`;
    }).join('');
}
function toggleQ(n) { S.pantry.includes(n) ? removeFromPantry(n) : addToPantry(n); }

/* ════ VIEWS ════ */
function showHome() {
    document.getElementById('featuredSection').style.display = 'block';
    document.getElementById('recipeCarouselSection').style.display = 'block';
    document.getElementById('hero').style.display = '';
    document.getElementById('resultsBar').style.display = 'none';
    document.getElementById('recipeGrid').style.display = 'none';
    document.getElementById('tabsRow').style.display = 'none';
    document.getElementById('searchResultsSection').style.display = 'none';
    // Clear header search
    const hs = document.getElementById('hdrSearch');
    if (hs) hs.value = '';
}
function showResultsView() {
    document.getElementById('featuredSection').style.display = 'none';
    document.getElementById('recipeCarouselSection').style.display = 'none';
    document.getElementById('hero').style.display = 'none';
    document.getElementById('tabsRow').style.display = 'flex';
    document.getElementById('recipeGrid').style.display = 'grid';
    document.getElementById('searchResultsSection').style.display = 'none';
}

/* ════ INGREDIENT SEARCH ════ */
function bindIngredientSearch() {
    const inp = document.getElementById('searchInput');
    const ac = document.getElementById('acDrop');
    inp.addEventListener('input', () => {
        const v = inp.value.trim();
        if (!v) { ac.classList.remove('open'); return; }
        const hits = INGREDIENTS_DB.filter(i => i.n.toLowerCase().includes(v.toLowerCase())).slice(0, 7);
        if (!hits.length) { ac.classList.remove('open'); return; }
        ac.innerHTML = hits.map(h =>
            `<div class="ac-item" onclick="pickIng('${esc(h.n)}')">
                <span class="ac-em">${h.e}</span><span class="ac-name">${h.n}</span>
                <span class="ac-kcal">${h.kcal} kcal</span><span class="ac-cat">${h.c}</span>
            </div>`
        ).join('');
        ac.classList.add('open');
    });
    inp.addEventListener('keydown', e => {
        if (e.key === 'Enter') { const v = inp.value.trim(); if (v) { addToPantry(v); clearIngSearch(); } }
        if (e.key === 'Escape') ac.classList.remove('open');
    });
    document.addEventListener('click', e => {
        if (!document.getElementById('searchWrap').contains(e.target)) ac.classList.remove('open');
    });
}
function pickIng(n) { addToPantry(n); clearIngSearch(); }
function clearIngSearch() { document.getElementById('searchInput').value = ''; document.getElementById('acDrop').classList.remove('open'); }

/* ════ RECIPE MATCHING ════ */
function normIng(s) { return s.toLowerCase().replace(/[''']/g, "'").replace(/\s+/g, ' ').trim(); }
function pantryHas(n) {
    const nn = normIng(n);
    return S.pantry.some(p => {
        const pn = normIng(p);
        return pn === nn || (pn.length >= 3 && nn.includes(pn)) || (nn.length >= 3 && pn.includes(nn));
    });
}
function getMatch(r) {
    let have = 0, miss = [];
    r.ingredients.forEach(i => { if (pantryHas(i.n)) have++; else miss.push(i.n); });
    return { pct: Math.round(have / r.ingredients.length * 100), have, total: r.ingredients.length, missing: miss };
}
function setFilter(n) {
    S.filter = n;
    document.querySelectorAll('.f-btn').forEach(el => el.classList.remove('on'));
    document.querySelectorAll(`.f-btn[data-f="${n}"]`).forEach(el => el.classList.add('on'));
    renderRecipes(); saveState();
}
function getFiltered() {
    let list = RECIPES.map(r => ({ ...r, ...getMatch(r) }));
    if (S.countryFilter) list = list.filter(r => r.country.includes(S.countryFilter));
    if (S.pantry.length) {
        list = list.filter(r => {
            if (S.filter === 0) return r.pct >= 85;
            if (S.filter === 1) return r.pct >= 50 && r.missing.length <= 2;
            return r.pct >= 20;
        });
    }
    const sort = document.getElementById('sortSelect')?.value || 'match';
    if (sort === 'match') list.sort((a, b) => b.pct - a.pct);
    else if (sort === 'cal') list.sort((a, b) => a.cal - b.cal);
    else list.sort((a, b) => a.timeMin - b.timeMin);
    return list;
}
function renderRecipes() {
    const grid = document.getElementById('recipeGrid');
    const rb = document.getElementById('resultsBar');
    let list;
    if (S.currentTab === 'all') {
        list = RECIPES.map(r => ({ ...r, ...getMatch(r) }));
        rb.style.display = 'flex';
        document.getElementById('resultsCount').textContent = `${list.length} ta taom`;
        document.getElementById('resultsSub').textContent = 'Barcha retseptlar';
    } else if (S.currentTab === 'featured') { return; }
    else {
        list = getFiltered();
        rb.style.display = (S.pantry.length || S.countryFilter) ? 'flex' : 'none';
        document.getElementById('resultsCount').textContent = `${list.length} ta taom topildi`;
        document.getElementById('resultsSub').textContent = S.pantry.length ? `${S.pantry.length} ta mahsulot asosida` : '';
    }
    if (!list.length) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:50px 20px">
            <div style="font-size:56px;margin-bottom:12px">🤔</div>
            <h2 style="font-family:'Playfair Display',serif;font-size:20px;margin-bottom:8px">Moslik topilmadi</h2>
            <p style="color:var(--muted)">"1–2 ta kam" yoki "Barcha moslar" filtri bilan urinib ko'ring</p>
        </div>`; return;
    }
    grid.innerHTML = list.map(buildRecCard).join('');
    setTimeout(() => {
        document.querySelectorAll('#recipeGrid .rec-fill[data-w]').forEach(el => { el.style.width = el.dataset.w + '%'; });
    }, 80);
}
function buildRecCard(r) {
    const cls = r.pct >= 78 ? 'h' : r.pct >= 50 ? 'm' : 'l';
    const cm = { h: 'var(--green)', m: 'var(--amber)', l: 'var(--red)' };
    const showPct = S.pantry.length && S.currentTab !== 'all';
    const miss = r.missing && r.missing.length
        ? `Yetishmaydi: ${r.missing.slice(0, 2).join(', ')}${r.missing.length > 2 ? ' +' + (r.missing.length - 2) : ''}`
        : null;
    return `<div class="rec-card" onclick="openRecipe(${r.id})">
        <div class="rec-thumb">${r.emoji}
            <span class="rec-flag">${r.flag}</span>
            <span class="rec-kcal-badge">🔥 ${r.cal} kcal</span>
            ${showPct ? `<span class="rec-match-badge mb-${cls}">${r.pct}%</span>` : ''}
        </div>
        <div class="rec-body">
            <div class="rec-name">${r.name}</div>
            <div class="rec-country">🌍 ${r.country}</div>
            ${showPct ? `<div class="rec-pct-row">
                <div class="rec-track"><div class="rec-fill fill-${cls}" style="width:0" data-w="${r.pct}"></div></div>
                <span class="rec-pct-lbl" style="color:${cm[cls]}">${r.pct}%</span>
            </div>`: ''}
            ${miss ? `<div class="rec-miss">${miss}</div>` : (showPct && r.pct > 0 ? `<div class="rec-ok">✓ Hamma ingrediyent bor!</div>` : '')}
            <div class="rec-tags">
                <span class="rec-tag">⏱ ${r.time}</span>
                <span class="rec-tag">${r.diff}</span>
                <span class="rec-tag">💪 ${r.prot}g</span>
            </div>
        </div>
    </div>`;
}

/* ════ RECIPE MODAL ════ */
async function openRecipe(id) {
    const r = RECIPES.find(x => x.id === id); if (!r) return;
    S.viewedRecipes++;
    if (!S.viewedHistory[id]) S.viewedHistory[id] = 0;
    S.viewedHistory[id]++;
    saveState();
    const { pct, missing } = getMatch(r);
    document.getElementById('rmEmoji').textContent = r.emoji;
    document.getElementById('rmFlagRow').textContent = `${r.flag} ${r.country}`;
    document.getElementById('rmName').textContent = r.name;
    document.getElementById('rmMeta').innerHTML = `⏱ ${r.time} &nbsp;·&nbsp; 📊 ${r.diff} &nbsp;·&nbsp; ${r.ingredients.length} ta ingrediyent`;
    document.getElementById('rmMatch').textContent = S.pantry.length ? pct + '%' : '—';
    document.getElementById('rmCal').textContent = r.cal + ' kcal';
    document.getElementById('rmTime').textContent = r.time;
    const bar = document.getElementById('rmBarFill');
    bar.style.width = '0';
    setTimeout(() => { bar.style.width = (S.pantry.length ? pct : 100) + '%'; }, 120);
    document.getElementById('rmHeritage').textContent = r.heritage;
    document.getElementById('rmIngList').innerHTML = r.ingredients.map(ing => {
        const have = pantryHas(ing.n);
        const db = INGREDIENTS_DB.find(i => i.n === ing.n);
        return `<div class="rm-ing-item">
            <div class="rm-ing-dot ${have ? 'dot-have' : 'dot-miss'}"></div>
            <div style="flex:1">
                <div class="rm-ing-name ${have ? '' : 'miss'}">${ing.n}</div>
                <div class="rm-ing-measure">${ing.m}</div>
            </div>
            ${db ? `<div class="rm-ing-cal">${db.kcal}kcal</div>` : ''}
        </div>`;
    }).join('');
    document.getElementById('rmNutrition').innerHTML = `
        <div class="nut-item"><span class="nut-val">${r.cal}</span><span class="nut-lbl">🔥 Kaloriya</span></div>
        <div class="nut-item"><span class="nut-val">${r.prot}g</span><span class="nut-lbl">💪 Oqsil</span></div>
        <div class="nut-item"><span class="nut-val">${r.fat}g</span><span class="nut-lbl">🧈 Yog'</span></div>
        <div class="nut-item"><span class="nut-val">${r.carb}g</span><span class="nut-lbl">🌾 Uglevod</span></div>`;
    document.getElementById('rmSteps').innerHTML = '<div class="step-loading"><div class="spinner"></div> AI pishirish bosqichlarini yaratmoqda…</div>';
    openModal('recipeModal');
    try {
        const pt = S.pantry.length ? S.pantry.join(', ') : "ko'rsatilmagan";
        const mt = missing.length ? missing.join(', ') : "yo'q";
        const prompt = `Sen professional oshpaz. "${r.name}" (${r.country}) taomini 6 ta bosqichda pishirish yo'riqnomasi yoz. Aniq o'lchovlar va vaqt ko'rsat. Mavjud: ${pt}. Yetishmayotgan: ${mt}. O'zbek tilida. FAQAT JSON massiv: ["1","2","3","4","5","6"]`;
        const res = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 1500, messages: [{ role: 'user', content: prompt }] })
        });
        const data = await res.json();
        const text = (data.content || []).map(i => i.text || '').join('');
        const steps = JSON.parse(text.replace(/```json|```/g, '').trim());
        document.getElementById('rmSteps').innerHTML = steps.map((s, i) =>
            `<div class="step-item" style="animation-delay:${i * 0.07}s">
                <div class="step-num">${i + 1}</div>
                <div class="step-text">${s}</div>
            </div>`
        ).join('');
    } catch (e) {
        document.getElementById('rmSteps').innerHTML = `<p style="color:var(--muted);font-size:14px;line-height:1.75">AI bosqichlarni yuklashda xato. Qaytadan urinib ko'ring.</p>`;
    }
}

/* ════ CAMERA ════ */
let camStream = null;
async function openCameraModal() {
    document.getElementById('scanResult').style.display = 'none';
    document.getElementById('captureBtn').textContent = '📸 Skanerlash';
    document.getElementById('captureBtn').disabled = false;
    openModal('cameraModal');
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
        camStream = stream; const vid = document.getElementById('camVideo'); vid.srcObject = stream; vid.play();
    } catch (e) { showToast('❌ Kameraga ruxsat berilmagan'); closeModal('cameraModal', null, true); }
}
function closeCameraModal(event, force) {
    if (!force && event && event.target !== document.getElementById('cameraModal')) return;
    stopCam(); closeModal('cameraModal', null, true);
}
function stopCam() {
    if (camStream) { camStream.getTracks().forEach(t => t.stop()); camStream = null; }
    const v = document.getElementById('camVideo'); if (v) v.srcObject = null;
}
async function captureAndAnalyze() {
    const btn = document.getElementById('captureBtn'), vid = document.getElementById('camVideo'), canvas = document.getElementById('camCanvas');
    const resBox = document.getElementById('scanResult'), resTitle = document.getElementById('scanResultTitle'), ingList = document.getElementById('scanIngList');
    btn.textContent = '⏳ Tahlil qilinmoqda…'; btn.disabled = true;
    resBox.style.display = 'block'; resBox.className = 'scan-result-box';
    resTitle.textContent = 'AI rasm tahlil qilmoqda…'; ingList.innerHTML = '';
    canvas.width = vid.videoWidth || 640; canvas.height = vid.videoHeight || 480;
    canvas.getContext('2d').drawImage(vid, 0, 0);
    const imgData = canvas.toDataURL('image/jpeg', 0.75).split(',')[1];
    try {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'claude-sonnet-4-20250514', max_tokens: 700, messages: [{
                    role: 'user', content: [
                        { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: imgData } },
                        { type: 'text', text: `Bu rasmda oziq-ovqat mahsulotlari bormi? FAQAT JSON:\n{"detected":true,"items":[{"name_uz":"o'zbekcha nomi","emoji":"emoji","note":"izoh"}]}\nYo'q bo'lsa: {"detected":false,"items":[]}` }
                    ]
                }]
            })
        });
        const data = await res.json();
        const text = (data.content || []).map(i => i.text || '').join('');
        const parsed = JSON.parse(text.replace(/```json|```/g, '').trim());
        if (!parsed.detected || !parsed.items.length) {
            resBox.className = 'scan-result-box err';
            resTitle.textContent = "⚠️ Mahsulot aniqlanmadi.";
            btn.textContent = '📸 Skanerlash'; btn.disabled = false; return;
        }
        resBox.className = 'scan-result-box ok';
        resTitle.textContent = `✅ ${parsed.items.length} ta mahsulot aniqlandi:`;
        const added = [];
        ingList.innerHTML = parsed.items.map(item => {
            const low = (item.name_uz || '').toLowerCase();
            let found = INGREDIENTS_DB.find(i => i.n.toLowerCase() === low);
            if (!found) found = INGREDIENTS_DB.find(i => i.n.toLowerCase().includes(low) || low.includes(i.n.toLowerCase()));
            const dbItem = found || { e: item.emoji || '🌱', n: item.name_uz || '', kcal: '—', c: '' };
            const alreadyIn = S.pantry.includes(dbItem.n);
            if (!alreadyIn && dbItem.n) { addToPantry(dbItem.n); added.push(dbItem.n); }
            return `<div class="scan-ing-row">
                <span class="scan-ing-em">${dbItem.e}</span>
                <div class="scan-ing-info">
                    <div class="scan-ing-name">${dbItem.n}</div>
                    ${dbItem.kcal !== '—' ? `<span class="scan-ing-kcal">${dbItem.kcal} kcal/100g</span>` : ''}
                    ${item.note ? `<div style="font-size:11px;color:var(--muted)">${item.note}</div>` : ''}
                </div>
                <span class="scan-ing-check">${alreadyIn ? '✓' : '+'}</span>
            </div>`;
        }).join('');
        if (added.length) showToast(`✅ ${added.length} ta mahsulot qo'shildi`);
        setTimeout(() => closeCameraModal(null, true), 3500);
    } catch (e) {
        resBox.className = 'scan-result-box err';
        resTitle.textContent = "❌ Tahlilda xatolik.";
        btn.textContent = '📸 Skanerlash'; btn.disabled = false;
    }
}

/* ════ CALORIE — with per-day storage ════ */
let calSel = null;
function openCalorieModal() { buildWeekChart(); renderCalLog(); openModal('calorieModal'); }
function bindCalSearch() {
    const inp = document.getElementById('calSearchInput'), ac = document.getElementById('calAc');
    inp.addEventListener('input', () => {
        const v = inp.value.trim(); calSel = null;
        if (!v) { ac.classList.remove('open'); return; }
        const hits = INGREDIENTS_DB.filter(i => i.n.toLowerCase().includes(v.toLowerCase())).slice(0, 8);
        if (!hits.length) { ac.classList.remove('open'); return; }
        ac.innerHTML = hits.map(h => `<div class="ac-item" onclick="pickCal('${esc(h.n)}')">
            <span class="ac-em">${h.e}</span><span class="ac-name">${h.n}</span><span class="ac-kcal">${h.kcal} kcal</span>
        </div>`).join('');
        ac.classList.add('open');
    });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') addCalItem(); if (e.key === 'Escape') ac.classList.remove('open'); });
}
function pickCal(n) { calSel = n; document.getElementById('calSearchInput').value = n; document.getElementById('calAc').classList.remove('open'); }
function addCalItem() {
    const name = calSel || document.getElementById('calSearchInput').value.trim();
    const amount = parseFloat(document.getElementById('calAmount').value) || 100;
    if (!name) return;
    const it = INGREDIENTS_DB.find(i => i.n.toLowerCase() === name.toLowerCase()) || { n: name, e: '🍽️', kcal: 100, prot: 5, fat: 3, carb: 15 };
    const m = amount / 100;
    const entry = {
        id: Date.now(), name: it.n, emoji: it.e, amount,
        kcal: Math.round(it.kcal * m), prot: Math.round(it.prot * m * 10) / 10, fat: Math.round(it.fat * m * 10) / 10, carb: Math.round(it.carb * m * 10) / 10
    };
    if (!S.dayLogs.d0) S.dayLogs.d0 = [];
    S.dayLogs.d0.push(entry);
    S.calLog = S.dayLogs.d0; // keep calLog in sync
    S.weekData[6] = getTodayTotal();
    renderCalLog(); buildWeekChart(); saveState();
    document.getElementById('calSearchInput').value = ''; document.getElementById('calAc').classList.remove('open'); calSel = null;
}
function removeCalItem(id) {
    S.dayLogs.d0 = (S.dayLogs.d0 || []).filter(x => x.id !== id);
    S.calLog = S.dayLogs.d0;
    S.weekData[6] = getTodayTotal(); renderCalLog(); buildWeekChart(); saveState();
}
function clearCalLog() {
    S.dayLogs.d0 = []; S.calLog = []; S.weekData[6] = 0; renderCalLog(); buildWeekChart(); saveState();
}
function getTodayTotal() { return (S.dayLogs.d0 || []).reduce((s, x) => s + (x.kcal || 0), 0); }
function getDayTotal(dayKey) { return (S.dayLogs[dayKey] || []).reduce((s, x) => s + (x.kcal || 0), 0); }

function renderCalLog() {
    const log = S.dayLogs.d0 || [];
    const total = getTodayTotal();
    const tp = log.reduce((s, x) => s + (x.prot || 0), 0);
    const tf = log.reduce((s, x) => s + (x.fat || 0), 0);
    const tc = log.reduce((s, x) => s + (x.carb || 0), 0);
    document.getElementById('calLog').innerHTML = !log.length
        ? '<div class="cal-empty">Hech narsa qo\'shilmagan.</div>'
        : log.map(it => `<div class="cal-li">
            <span class="cal-li-em">${it.emoji}</span>
            <span class="cal-li-name">${it.name}</span>
            <span class="cal-li-amount">${it.amount}g</span>
            <span class="cal-li-kcal">${it.kcal} kcal</span>
            <button class="cal-li-rm" onclick="removeCalItem(${it.id})">×</button>
        </div>`).join('');
    document.getElementById('calTotal').textContent = total + ' kcal';
    const pct = Math.min(Math.round(total / 2000 * 100), 100);
    document.getElementById('calPct').textContent = pct + '%';
    document.getElementById('calFill').style.width = pct + '%';
    document.getElementById('calFill').style.background =
        pct > 90 ? 'linear-gradient(90deg,var(--red),#f97316)' :
            pct > 70 ? 'linear-gradient(90deg,var(--amber),var(--blue2))' :
                'linear-gradient(90deg,var(--blue),#60a5fa)';
    document.getElementById('calMacros').innerHTML = `
        <div class="macro-item"><span class="macro-val">${Math.round(tp)}g</span><span class="macro-lbl">💪 Oqsil</span></div>
        <div class="macro-item"><span class="macro-val">${Math.round(tf)}g</span><span class="macro-lbl">🧈 Yog'</span></div>
        <div class="macro-item"><span class="macro-val">${Math.round(tc)}g</span><span class="macro-lbl">🌾 Uglevod</span></div>`;
    const pmEl = document.getElementById('pmStatCal'); if (pmEl) pmEl.textContent = total;
    updateSidebarCal();
}
function buildWeekChart() {
    const days = ['Yak', 'Du', 'Se', 'Ch', 'Pa', 'Sh', 'Bgun'];
    const max = Math.max(...S.weekData, 2000);
    document.getElementById('weekChart').innerHTML = S.weekData.map((v, i) => {
        const h = Math.max(Math.round((v / max) * 56), 3);
        return `<div class="wc-wrap" onclick="openStatsModal()">
            <div class="wc-val">${v || ''}</div>
            <div class="wc-fill ${i === 6 ? 'today' : ''}" style="height:${h}px"></div>
            <div class="wc-lbl">${days[i]}</div>
        </div>`;
    }).join('');
}

/* ════ STATISTICS — FIX: per-day food log ════ */
function openStatsModal() { renderStats(); openModal('statsModal'); }

function setStatsPeriod(p, el) {
    S.statsPeriod = p;
    document.querySelectorAll('.sp-btn').forEach(b => b.classList.remove('on'));
    el.classList.add('on');
    renderStats();
}

function renderStats() {
    const p = S.statsPeriod;
    let data, labels, activeIdx;

    // Day-specific log rendering
    const dayLogWrap = document.getElementById('statsDayLog');

    if (p === 'kun0' || p === 'kun1' || p === 'kun2') {
        const dayKey = p.replace('kun', 'd'); // kun0->d0, kun1->d1, kun2->d2
        const dayNames = ['Bugun', 'Kecha', '2 kun oldin'];
        const dayIdx = parseInt(p.replace('kun', ''));
        const log = S.dayLogs[dayKey] || [];
        const total = getDayTotal(dayKey);

        dayLogWrap.innerHTML = `<div class="day-log-section">
            <div class="day-log-title">
                <span>${dayNames[dayIdx]} ovqatlar</span>
                <span class="day-log-total">${total} kcal</span>
            </div>
            <div class="day-log-list">
                ${!log.length
                ? '<div class="day-log-empty">Bu kunda hech narsa kiritilmagan</div>'
                : log.map(it => `<div class="day-log-item">
                        <span class="day-log-em">${it.emoji}</span>
                        <span class="day-log-name">${it.name} <span style="color:var(--dim);font-weight:400">${it.amount}g</span></span>
                        <span class="day-log-kcal">${it.kcal} kcal</span>
                    </div>`).join('')
            }
            </div>
        </div>`;

        data = [...S.weekData]; labels = ['Yak', 'Du', 'Se', 'Ch', 'Pa', 'Sh', 'Bgun'];
        activeIdx = 6 - dayIdx;
    } else if (p === 'haftalik') {
        dayLogWrap.innerHTML = '';
        data = S.weekData; labels = ['Yak', 'Du', 'Se', 'Ch', 'Pa', 'Sh', 'Ya']; activeIdx = 6;
    } else if (p === 'oylik') {
        dayLogWrap.innerHTML = '';
        data = S.monthData; labels = Array.from({ length: 30 }, (_, i) => String(i + 1)); activeIdx = new Date().getDate() - 1;
    } else {
        dayLogWrap.innerHTML = '';
        data = S.yearData; labels = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek']; activeIdx = new Date().getMonth();
    }

    const todayCal = getTodayTotal();
    const nonZero = data.filter(x => x > 0);
    const avg = nonZero.length ? Math.round(nonZero.reduce((a, b) => a + b, 0) / nonZero.length) : 0;

    document.getElementById('statsCardsRow').innerHTML = `
        <div class="stat-card"><span class="stat-card-val">${todayCal}</span><div class="stat-card-lbl">🔥 Bugungi kcal</div></div>
        <div class="stat-card"><span class="stat-card-val">${avg}</span><div class="stat-card-lbl">📊 O'rtacha kcal</div></div>
        <div class="stat-card"><span class="stat-card-val">${S.viewedRecipes}</span><div class="stat-card-lbl">👁 Ko'rilgan</div></div>`;

    const max = Math.max(...data, 500);
    document.getElementById('statsBarChart').innerHTML = data.map((v, i) => {
        const h = Math.max(Math.round((v / max) * 90), 3);
        const act = i === activeIdx;
        const showL = data.length <= 12 ? true : i % 5 === 0 || i === data.length - 1;
        return `<div class="bc-wrap"><div class="bc-val">${v > 0 ? v : ''}</div>
            <div class="bc-fill ${act ? 'on' : ''}" style="height:${h}px"></div>
            <div class="bc-lbl">${showL ? labels[i] : ''}</div>
        </div>`;
    }).join('');

    const top = Object.entries(S.viewedHistory)
        .map(([id, c]) => { const r = RECIPES.find(x => x.id == id); return r ? { ...r, count: c } : null; })
        .filter(Boolean).sort((a, b) => b.count - a.count).slice(0, 5);

    document.getElementById('statsTopRecipes').innerHTML = top.length
        ? top.map((r, i) => `<tr>
            <td>${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</td>
            <td>${r.emoji} ${r.name} ${i === 0 ? '<span class="top-badge">TOP</span>' : ''}</td>
            <td>${r.count} marta</td><td>${r.cal} kcal</td>
        </tr>`).join('')
        : '<tr><td colspan="4" style="text-align:center;color:var(--muted);padding:20px">Hali retsept ko\'rilmagan</td></tr>';
}

/* ════ AI ════ */
function openAiModal() { openModal('aiModal'); }
function setPeriod(p, el) {
    S.aiPeriod = p;
    document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('on'));
    el.classList.add('on');
}
async function generateAiAdvice() {
    const btn = document.querySelector('.ai-gen-btn'), label = document.getElementById('aiGenLabel'), result = document.getElementById('aiResult');
    const age = document.getElementById('apAge').value, weight = document.getElementById('apWeight').value;
    const height = document.getElementById('apHeight').value, gender = document.getElementById('apGender').value;
    const goal = document.getElementById('apGoal').value, activity = document.getElementById('apActivity').value;
    btn.classList.add('loading'); label.textContent = '⏳ Tahlil qilinmoqda…';
    result.innerHTML = '<div class="step-loading"><div class="spinner"></div> Profilingiz tahlil qilinmoqda…</div>';
    try {
        const prompt = `Sen professional dietolog. Quyidagi ma'lumotlar asosida ${S.aiPeriod} tavsiya tayyorla:
- Yosh: ${age}, Vazn: ${weight}kg, Bo'y: ${height}sm, Jins: ${gender}
- Maqsad: ${goal}, Faollik: ${activity}
- Bugungi iste'mol: ${getTodayTotal()} kcal
- Mavjud mahsulotlar: ${S.pantry.join(', ') || "ko'rsatilmagan"}
FAQAT JSON, boshqa matn yo'q:
{"kunlik_kaloriya_norma":2000,"BMI":22.5,"tahlil":"tahlil matni","tavsiyalar":["1","2","3","4"],"menyu":[
{"vaqt":"Nonushta","taom":"taom","kaloriya":400},{"vaqt":"Tushlik","taom":"taom","kaloriya":600},
{"vaqt":"Kechki ovqat","taom":"taom","kaloriya":500},{"vaqt":"Oraliq","taom":"snack","kaloriya":200}]}`;
        const res = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 2000, messages: [{ role: 'user', content: prompt }] })
        });
        const data = await res.json();
        const text = (data.content || []).map(i => i.text || '').join('');
        const ai = JSON.parse(text.replace(/```json\s*/gi, '').replace(/```/g, '').trim());
        const menu = ai.menyu || [];
        result.innerHTML = `
<div style="margin-bottom:16px">
    <div class="ai-sec-title">🎯 Kunlik kaloriya normasi</div>
    <div style="display:flex;gap:12px;margin-bottom:8px">
        <div style="flex:1;background:var(--bg);border-radius:10px;padding:14px;text-align:center;border:1px solid var(--border)">
            <div style="font-family:'Playfair Display',serif;font-size:30px;font-weight:900;color:var(--blue)">${ai.kunlik_kaloriya_norma}</div>
            <div style="font-size:12px;color:var(--muted)">Kaloriya/kun</div>
        </div>
        ${ai.BMI ? `<div style="flex:1;background:var(--bg);border-radius:10px;padding:14px;text-align:center;border:1px solid var(--border)">
            <div style="font-family:'Playfair Display',serif;font-size:30px;font-weight:900;color:var(--green)">${ai.BMI}</div>
            <div style="font-size:12px;color:var(--muted)">BMI</div>
        </div>`: ''}
    </div>
</div>
<div style="margin-bottom:16px">
    <div class="ai-sec-title">📊 Tahlil</div>
    <p class="ai-text" style="background:var(--bg);padding:14px;border-radius:10px;border:1px solid var(--border)">${ai.tahlil}</p>
</div>
<div style="margin-bottom:16px">
    <div class="ai-sec-title">💡 Tavsiyalar</div>
    ${(ai.tavsiyalar || []).map((t, i) => `<div style="display:flex;gap:10px;margin-bottom:10px;align-items:flex-start">
        <div style="width:28px;height:28px;border-radius:50%;background:var(--ink);color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0">${i + 1}</div>
        <p class="ai-text" style="padding-top:3px">${t}</p>
    </div>`).join('')}
</div>
${menu.length ? `<div>
    <div class="ai-sec-title">🍽️ ${S.aiPeriod.charAt(0).toUpperCase() + S.aiPeriod.slice(1)} menyu</div>
    <div class="ai-menu-grid">${menu.map(m => `<div class="ai-menu-item">
        <div class="ai-menu-day">${m.vaqt || ''}</div>
        <div class="ai-menu-meal">${m.taom}</div>
        <div class="ai-menu-cal">🔥 ${m.kaloriya} kcal</div>
    </div>`).join('')}</div>
</div>`: ''}`;
    } catch (e) {
        result.innerHTML = `<div style="color:var(--muted);padding:16px;text-align:center">
            <div style="font-size:40px;margin-bottom:8px">⚠️</div>
            <p>Xatolik yuz berdi. Qaytadan urinib ko'ring.</p>
            <p style="font-size:12px;margin-top:6px;color:var(--dim)">${e.message}</p>
        </div>`;
    }
    btn.classList.remove('loading'); label.textContent = '✨ AI Tavsiya Olish';
}

/* ════ PROFILE ════ */
function loadProfileUI() {
    if (S.profile.name) document.getElementById('pmName').value = S.profile.name;
    document.getElementById('pmAge').value = S.profile.age || 25;
    document.getElementById('pmWeight').value = S.profile.weight || 70;
    document.getElementById('pmHeight').value = S.profile.height || 170;
    document.getElementById('apAge').value = S.profile.age || 25;
    document.getElementById('apWeight').value = S.profile.weight || 70;
    document.getElementById('apHeight').value = S.profile.height || 170;
}
function openProfileModal() {
    document.getElementById('pmStatRecipes').textContent = S.viewedRecipes;
    document.getElementById('pmStatPantry').textContent = S.pantry.length;
    document.getElementById('pmStatCal').textContent = getTodayTotal();
    loadProfileUI(); openModal('profileModal');
}
function togglePref(el) { el.classList.toggle('on'); }
function saveProfile() {
    S.profile.name = document.getElementById('pmName').value;
    S.profile.age = parseInt(document.getElementById('pmAge').value) || 25;
    S.profile.weight = parseInt(document.getElementById('pmWeight').value) || 70;
    S.profile.height = parseInt(document.getElementById('pmHeight').value) || 170;
    document.getElementById('apAge').value = S.profile.age;
    document.getElementById('apWeight').value = S.profile.weight;
    document.getElementById('apHeight').value = S.profile.height;
    saveState(); closeModal('profileModal', null, true); showToast('✅ Profil saqlandi!');
}

/* ════ MODALS ════ */
function openModal(id) {
    const el = document.getElementById(id);
    el.style.display = 'flex';
    requestAnimationFrame(() => el.classList.add('open'));
    document.body.style.overflow = 'hidden';
}
function closeModal(id, event, force) {
    if (!force && event && event.target !== document.getElementById(id)) return;
    const el = document.getElementById(id);
    el.classList.remove('open');
    setTimeout(() => { el.style.display = 'none'; document.body.style.overflow = ''; }, 350);
    if (id === 'cameraModal') stopCam();
}

/* ════ MOBILE NAV ════ */
function mobNav(view, idx) {
    document.querySelectorAll('.bn-item').forEach((el, i) => el.classList.toggle('on', i === idx));
    const sb = document.getElementById('sidebar');
    if (view === 'scan') {
        if (window.innerWidth <= 900) { document.getElementById('mainContent').style.display = 'none'; sb.style.display = 'flex'; }
    } else {
        sb.style.display = ''; document.getElementById('mainContent').style.display = '';
        showResultsView(); renderRecipes();
    }
}

/* ════ TOAST ════ */
function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.style.opacity = '1'; t.style.transform = 'translateX(-50%) translateY(0)';
    setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(-50%) translateY(20px)'; }, 2500);
}

/* ════ HELPERS ════ */
function sid(s) { return s.replace(/[^a-zA-Z0-9]/g, '_'); }
function esc(s) { return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '\\"'); }
// Bilingual engine (English <-> Bangla)

const LANG_KEY = 'dermaLang';
const i18n = { en: I18N_EN, bn: I18N_BN };
let currentLang = loadLang();

function loadLang() {
    try {
        return localStorage.getItem(LANG_KEY) === 'bn' ? 'bn' : 'en';
    } catch (err) {
        return 'en';
    }
}

// Look up a string and fill {placeholders}
function tr(key, values = {}) {
    const text = i18n[currentLang][key] || I18N_EN[key] || key;
    return text.replace(/\{(\w+)\}/g, (match, name) => (name in values ? values[name] : match));
}

function formatNumber(n) {
    return Number(n).toLocaleString(currentLang === 'bn' ? 'bn-BD' : 'en-US');
}

function applyLanguage() {
    document.documentElement.lang = currentLang;
    document.getElementById('lang-label').textContent = currentLang === 'en' ? 'বাংলা' : 'EN';
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.innerHTML = tr(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', tr(el.dataset.i18nPlaceholder));
    });
}

// Redraw everything that was built by script
function refreshDynamicText() {
    updateVideoSubtitle();
    renderNavbarUser();
    switchAuthTab(authMode);
    renderProductGrid();
    updateBagUI();
    renderAttachmentsTray();
    renderResult();
    updateVoiceButton();
    if (document.getElementById('skin-consultation-form')) updateWizard();
}

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'bn' : 'en';
    try {
        localStorage.setItem(LANG_KEY, currentLang);
    } catch (err) {
        // Storage blocked: the choice lasts until reload
    }
    applyLanguage();
    refreshDynamicText();
    showToast(tr('lang_changed'));
}

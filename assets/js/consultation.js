// Step-by-step skin check and result card

const TOTAL_STEPS = 3;
let currentStep = 1;
const RESULT_KEY = 'dermaDemoResult';
let lastResult = null;

function saveResult() {
    try {
        if (lastResult) sessionStorage.setItem(RESULT_KEY, JSON.stringify(lastResult));
        else sessionStorage.removeItem(RESULT_KEY);
    } catch (err) {
        // Storage blocked: the result lasts until the page changes
    }
}

function showResultCard() {
    document.getElementById('skin-consultation-form').hidden = true;
    const card = document.getElementById('consultation-result-card');
    card.hidden = false;
    renderResult();
    return card;
}

// Which two products suit each skin type
const mapBySkinType = {
    oily: ['azelaic-essence', 'osmolyte-dew'],
    dry: ['ceramide-nectar', 'osmolyte-dew'],
    combination: ['azelaic-essence', 'ceramide-nectar'],
    sensitive: ['postbiotic-veil', 'ceramide-nectar'],
    normal: ['osmolyte-dew', 'postbiotic-veil']
};

function checkedValue(name) {
    const input = document.querySelector(`input[name="${name}"]:checked`);
    return input ? input.value : null;
}

function syncAgeFromInput(val) {
    const n = Number(val);
    if (n >= 13 && n <= 100) setSlider(n);
}
function setSlider(n) {
    const slider = document.getElementById('age-slider');
    slider.value = n;
    slider.style.setProperty('--fill', `${(Math.max(0, Math.min(77, n - 13)) / 77) * 100}%`);
}
function setAge(val) {
    const n = Math.max(13, Math.min(100, Math.round(Number(val)) || 18));
    document.getElementById('age-input').value = n;
    setSlider(n);
}
function nudgeAge(delta) {
    setAge(Number(document.getElementById('age-input').value) + delta);
}

// The first step that still needs an answer before `target` can open
function firstMissingStep(target) {
    if (target > 1 && !checkedValue('gender')) return { step: 1, error: 'err_gender' };
    if (target > 2 && !checkedValue('skinType')) return { step: 2, error: 'err_type' };
    return null;
}

function showStepError(key) {
    const el = document.getElementById('step-error');
    el.hidden = !key;
    if (key) {
        el.dataset.i18n = key;
        el.textContent = tr(key);
    }
}

function goToStep(target, scroll = true) {
    const wanted = Math.max(1, Math.min(TOTAL_STEPS, target));
    const missing = firstMissingStep(wanted);
    currentStep = missing ? missing.step : wanted;
    showStepError(missing ? missing.error : null);
    updateWizard();
    const form = document.getElementById('skin-consultation-form');
    if (scroll && form.getBoundingClientRect().top < 80) {
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function updateWizard() {
    document.querySelectorAll('.panel').forEach(panel => {
        panel.hidden = Number(panel.dataset.step) !== currentStep;
    });
    document.querySelectorAll('.step-tab').forEach((tab, i) => {
        const step = i + 1;
        if (step === currentStep) tab.setAttribute('aria-current', 'step');
        else tab.removeAttribute('aria-current');
        tab.classList.toggle('is-done', step < currentStep);
    });
    document.getElementById('step-meter').style.width = `${(currentStep / TOTAL_STEPS) * 100}%`;
    document.getElementById('back-btn').hidden = currentStep === 1;
    document.getElementById('next-btn').hidden = currentStep === TOTAL_STEPS;
    document.getElementById('submit-btn').hidden = currentStep !== TOTAL_STEPS;
}

// Skin type chips in the hero: choose the type, then jump into the check
function startWithType(type) {
    restartConsultation(false);
    document.querySelector(`input[name="skinType"][value="${type}"]`).checked = true;
    goToStep(checkedValue('gender') ? 3 : 1, false);
    showStepError(null);
    document.getElementById('consultation-section').scrollIntoView({ behavior: 'smooth' });
}

function submitConsultation(e) {
    e.preventDefault();
    // Pressing Enter on an earlier step moves forward instead of submitting
    if (currentStep < TOTAL_STEPS) return goToStep(currentStep + 1);
    if (firstMissingStep(TOTAL_STEPS)) return goToStep(TOTAL_STEPS);
    if (isRecordingVoice) stopVoiceRecording();

    lastResult = {
        age: Number(document.getElementById('age-input').value),
        type: checkedValue('skinType'),
        concerns: Array.from(document.querySelectorAll('input[name="concern"]:checked'), i => i.value),
        hasNote: document.getElementById('concern-textarea').value.trim() !== '',
        files: attachments.length
    };
    saveResult();
    const card = showResultCard();
    card.focus({ preventScroll: true });
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderResult() {
    if (!lastResult) return;
    const { age, type, concerns, hasNote, files = 0 } = lastResult;
    const typeName = tr(`stype_${type}`);
    const names = concerns.map(c => tr(`tag_${c}`));

    document.getElementById('result-headline').textContent = tr('result_headline');

    const pills = [
        tr('result_age', { age: formatNumber(age) }),
        typeName.toUpperCase(),
        tr('result_files', { n: formatNumber(files) }),
        ...names
    ];
    document.getElementById('result-meta').innerHTML = pills.map(p => `<span>${p}</span>`).join('');
    document.getElementById('result-summary-text').textContent = tr('result_summary', {
        age: formatNumber(age),
        type: currentLang === 'en' ? typeName.toLowerCase() : typeName,
        concerns: names.length ? tr('result_targeting', { list: names.join(', ') }) : '',
        notes: hasNote ? tr('result_notes') : ''
    });

    document.getElementById('result-products-grid').innerHTML = mapBySkinType[type].map((id, i) => {
        const p = formulations.find(f => f.id === id);
        return `
            <div class="step-product">
                ${productThumb(p)}
                <div>
                    <small>${tr('result_step', { n: formatNumber(i + 1) })}</small>
                    <strong>${productName(p)}</strong>
                    <p>${productSub(p)} · $${p.price}</p>
                    <button type="button" class="btn btn-dark btn-sm" onclick="addToBag('${p.id}')">+ $${p.price}</button>
                </div>
            </div>
        `;
    }).join('');
}

function addRoutineToBag() {
    if (lastResult) mapBySkinType[lastResult.type].forEach(addToBag);
}

function restartConsultation(scroll = true) {
    lastResult = null;
    saveResult();
    document.getElementById('consultation-result-card').hidden = true;
    const form = document.getElementById('skin-consultation-form');
    form.hidden = false;
    if (scroll) {
        form.reset();
        setAge(document.getElementById('age-input').value);
        attachments = [];
        renderAttachmentsTray();
        goToStep(1, false);
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function initConsultation() {
    if (!document.getElementById('skin-consultation-form')) return;
    document.getElementById('skin-consultation-form').addEventListener('change', e => {
        if (e.target.name === 'gender' || e.target.name === 'skinType') showStepError(null);
    });
    setAge(document.getElementById('age-input').value);
    updateWizard();
    try {
        const saved = JSON.parse(sessionStorage.getItem(RESULT_KEY));
        if (saved && mapBySkinType[saved.type]) {
            lastResult = saved;
            showResultCard();
        }
    } catch (err) {
        // Nothing saved to restore
    }
}

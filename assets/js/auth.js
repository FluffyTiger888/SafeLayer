// Sign up / log in (front-end demo only: nothing is verified or stored)

let authMode = 'login';
const USER_KEY = 'dermaDemoUser'; // also read by profile.html
let currentUser = loadUser();

function loadUser() {
    try {
        return JSON.parse(sessionStorage.getItem(USER_KEY));
    } catch (err) {
        return null;
    }
}

function saveUser() {
    try {
        if (currentUser) sessionStorage.setItem(USER_KEY, JSON.stringify(currentUser));
        else sessionStorage.removeItem(USER_KEY);
    } catch (err) {
        // Storage blocked: the login simply lasts until the page changes
    }
}

function openAuthModal(mode = 'login') {
    switchAuthTab(mode);
    openDialog('auth-modal');
}

function closeAuthModal() {
    closeDialog('auth-modal');
}

function switchAuthTab(mode) {
    authMode = mode;
    const signup = mode === 'signup';
    document.getElementById('auth-tab-login').setAttribute('aria-pressed', String(!signup));
    document.getElementById('auth-tab-signup').setAttribute('aria-pressed', String(signup));
    document.getElementById('auth-name-field').hidden = !signup;
    document.getElementById('auth-submit-btn').textContent = tr(signup ? 'auth_signup_submit' : 'auth_login_submit');
}

function togglePassword(btn) {
    const input = document.getElementById('auth-password');
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.dataset.i18n = show ? 'auth_hide' : 'auth_show';
    btn.textContent = tr(btn.dataset.i18n);
}

function handleAuthSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('auth-email').value.trim();
    const rawName = authMode === 'signup' ? document.getElementById('auth-name').value.trim() : '';
    const displayName = rawName || email.split('@')[0];

    currentUser = { name: displayName, email };
    saveUser();
    renderNavbarUser();
    e.target.reset();
    closeAuthModal();
    showToast(tr('auth_welcome', { name: displayName }));
}

function logoutUser() {
    currentUser = null;
    saveUser();
    renderNavbarUser();
    showToast(tr('auth_out'));
}

// Login card under the headline on the home page
function renderHeroLogin() {
    const card = document.getElementById('hero-login');
    if (!card) return;
    card.innerHTML = currentUser
        ? `<span class="avatar">${escapeHTML(currentUser.name.charAt(0))}</span>
           <div><strong>${tr('login_hello', { name: escapeHTML(currentUser.name) })}</strong><small>${escapeHTML(currentUser.email)}</small></div>
           <a class="btn btn-outline btn-sm" href="profile.html">${tr('auth_profile')}</a>`
        : `<span class="avatar">${icon('user')}</span>
           <div><strong>${tr('login_title')}</strong><small>${tr('login_desc')}</small></div>
           <button type="button" class="btn btn-outline btn-sm" onclick="openAuthModal('login')">${tr('nav_auth_text')}</button>`;
}

function renderNavbarUser() {
    renderHeroLogin();
    const container = document.getElementById('auth-nav-container');
    if (currentUser) {
        container.innerHTML = `
            <div class="pill user-pill">
                <a href="profile.html" title="${tr('auth_profile')}">
                    <span class="avatar">${escapeHTML(currentUser.name.charAt(0))}</span>
                    <span class="user-name">${escapeHTML(currentUser.name)}</span>
                </a>
                <button type="button" class="icon-btn" onclick="logoutUser()" aria-label="${tr('auth_logout')}" title="${tr('auth_logout')}">${icon('logout')}</button>
            </div>
        `;
    } else {
        container.innerHTML = `
            <button type="button" class="pill" onclick="openAuthModal('login')" aria-label="${tr('nav_auth_text')}">
                ${icon('user')}<span class="auth-label">${tr('nav_auth_text')}</span>
            </button>
        `;
    }
}

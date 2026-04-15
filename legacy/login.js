const root = document.documentElement;

// Theme Sync
function syncTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    root.setAttribute('data-theme', savedTheme);
}

// Spotlight Interaction
function initSpotlight() {
    document.addEventListener('mousemove', (e) => {
        root.style.setProperty('--mouse-x', `${(e.clientX / window.innerWidth) * 100}%`);
        root.style.setProperty('--mouse-y', `${(e.clientY / window.innerHeight) * 100}%`);
    });
}

// Form Toggling Logic
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const authTitle = document.getElementById('authTitle');
const authSubtitle = document.getElementById('authSubtitle');
const toggleToReg = document.getElementById('toggleToReg');
const toggleToLogin = document.getElementById('toggleToLogin');

function showRegister() {
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
    authTitle.textContent = "Create Account";
    authSubtitle.textContent = "Register a new security operator profile";
}

function showLogin() {
    registerForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
    authTitle.textContent = "Welcome Back";
    authSubtitle.textContent = "Access the ObserOne Control Center";
}

// Initializations
document.addEventListener('DOMContentLoaded', () => {
    syncTheme();
    initSpotlight();

    if (toggleToReg) toggleToReg.addEventListener('click', (e) => {
        e.preventDefault();
        showRegister();
    });

    if (toggleToLogin) toggleToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        showLogin();
    });
});

// Theme Handling
const themeToggle = document.getElementById('theme-toggle');
const sunIcon = document.querySelector('.sun');
const moonIcon = document.querySelector('.moon');

const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (themeToggle && sunIcon && moonIcon) {
        if (theme === 'light') {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        } else {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        }
    }
};

const savedTheme = localStorage.getItem('theme') || 'dark';
setTheme(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
}

if (document.querySelector('.apps-container')) {
    const appsThemeStyles = document.createElement('style');
    appsThemeStyles.textContent = `
        :root[data-theme="light"] body { background: radial-gradient(circle at top left, rgba(16,185,129,.08), transparent 26%), radial-gradient(circle at bottom right, rgba(52,211,153,.07), transparent 28%), var(--bg-main) !important; }
        :root[data-theme="light"] .topbar { background: rgba(255,255,255,.82) !important; border-color: var(--border) !important; box-shadow: 0 10px 28px rgba(17,24,39,.06) !important; }
        :root[data-theme="light"] .app-card { background: linear-gradient(145deg, rgba(255,255,255,.96), rgba(249,250,251,.98)) !important; border-color: var(--border) !important; }
        :root[data-theme="light"] .app-icon { background: var(--bg-card) !important; border-color: var(--border) !important; }
        :root[data-theme="light"] .btn.secondary { background: rgba(255,255,255,.78) !important; border-color: var(--border) !important; color: var(--text-main) !important; }
    `;
    document.head.appendChild(appsThemeStyles);
}

console.log('Ansar Portfolio Loaded Successfully 🚀');

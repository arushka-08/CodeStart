// R1 — open and close the mobile menu on every page.
const burger = document.querySelector('#burger');
const menu = document.querySelector('#main-nav');
function closeMenu() {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open navigation');
}
burger.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
// R2 — remember and apply the theme across pages.
const themeButton = document.querySelector('#theme-toggle');
function applyTheme(dark) {
    document.body.classList.toggle('dark', dark);
    themeButton.textContent = dark ? '☀' : '☾';
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
}
let savedTheme = 'dark';
try { savedTheme = localStorage.getItem('codestart-theme') || 'dark'; } catch (error) { /* storage may be blocked */ }
applyTheme(savedTheme === 'dark');
themeButton.addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark');
    applyTheme(dark);
    try { localStorage.setItem('codestart-theme', dark ? 'dark' : 'light'); } catch (error) { /* theme still works */ }
});

const ThemeManager = (() => {
    const THEME_KEY = 'lms_theme';
    const getStoredTheme = () => {
        return localStorage.getItem(THEME_KEY) || 'light';
    };
    const setTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(THEME_KEY, theme);
        const toggle = document.getElementById('theme-toggle');
        if (toggle) {
            toggle.checked = theme === 'dark';
        }
    };
    const toggleTheme = () => {
        const currentTheme = getStoredTheme();
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    };
    const init = () => {
        const storedTheme = getStoredTheme();
        setTheme(storedTheme);
        const toggle = document.getElementById('theme-toggle');
        if (toggle) {
            toggle.addEventListener('change', toggleTheme);
        }
    };
    return {
        init,
        toggleTheme
    };
})();
document.addEventListener('DOMContentLoaded', ThemeManager.init);

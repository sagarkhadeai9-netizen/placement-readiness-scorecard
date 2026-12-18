/**
 * theme.js
 * Placement Readiness Scorecard - Global UI & Theme Controller
 *
 * - Supports modern Light & Dark mode with localStorage persistence ('prs_theme')
 * - Wires any #themeToggle button or injects a subtle floating theme toggle pill
 * - Preserves Ctrl+K / Cmd+K global search focus shortcut
 */

(function () {
    var STORAGE_KEY = 'prs_theme';

    function getInitialTheme() {
        try {
            var saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'dark' || saved === 'light') return saved;
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                return 'dark';
            }
        } catch (e) {}
        return 'light';
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (e) {}
        updateToggleIcons(theme);
    }

    function updateToggleIcons(theme) {
        var btns = document.querySelectorAll('[data-theme-toggle]');
        btns.forEach(function (btn) {
            var isDark = theme === 'dark';
            btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
            btn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
            var sun = btn.querySelector('.icon-sun');
            var moon = btn.querySelector('.icon-moon');
            var label = btn.querySelector('.theme-label');
            if (sun && moon) {
                sun.style.display = isDark ? 'inline-flex' : 'none';
                moon.style.display = isDark ? 'none' : 'inline-flex';
            }
            if (label) {
                label.textContent = isDark ? 'Light' : 'Dark';
            }
        });
    }

    function toggleTheme() {
        var current = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark');
    }

    // Apply immediately before paint
    var initialTheme = getInitialTheme();
    document.documentElement.setAttribute('data-theme', initialTheme);

    document.addEventListener('DOMContentLoaded', function () {
        updateToggleIcons(initialTheme);

        // Bind existing toggle buttons (e.g. navbar)
        var existingToggles = document.querySelectorAll('[data-theme-toggle]');
        existingToggles.forEach(function (btn) {
            btn.addEventListener('click', toggleTheme);
        });

        // Inject a sleek floating toggle pill if the page has no built-in toggle
        if (existingToggles.length === 0 && document.body) {
            var fab = document.createElement('button');
            fab.type = 'button';
            fab.setAttribute('data-theme-toggle', '');
            fab.className = 'prs-theme-fab';
            fab.innerHTML =
                '<span class="icon-sun" style="display:none;align-items:center;">' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
                        '<circle cx="12" cy="12" r="5"></circle>' +
                        '<line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line>' +
                        '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>' +
                        '<line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line>' +
                        '<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>' +
                    '</svg>' +
                '</span>' +
                '<span class="icon-moon" style="display:inline-flex;align-items:center;">' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
                        '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>' +
                    '</svg>' +
                '</span>';
            fab.style.cssText =
                'position:fixed;bottom:20px;right:20px;z-index:9999;width:42px;height:42px;border-radius:999px;' +
                'display:inline-flex;align-items:center;justify-content:center;cursor:pointer;' +
                'background:var(--clr-surface, #ffffff);color:var(--clr-text-main, #0f172a);' +
                'border:1px solid var(--clr-border, #e2e8f0);box-shadow:0 8px 24px rgba(15,23,42,0.14);' +
                'backdrop-filter:blur(10px);transition:transform 0.2s ease, box-shadow 0.2s ease;';
            fab.addEventListener('click', toggleTheme);
            fab.addEventListener('mouseenter', function () { fab.style.transform = 'translateY(-2px)'; });
            fab.addEventListener('mouseleave', function () { fab.style.transform = 'translateY(0)'; });
            document.body.appendChild(fab);
            updateToggleIcons(document.documentElement.getAttribute('data-theme') || 'light');
        }
    });

    // Global keyboard shortcut: Ctrl + K (focus search bar)
    document.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
            e.preventDefault();
            var searchInput = document.getElementById('globalSearchInput') ||
                              document.querySelector('.search-input-pill') ||
                              document.querySelector('.search-input');
            if (searchInput) {
                searchInput.focus();
                searchInput.select();
            }
        }
    });
})();

/**
 * Shared Portal UI Utilities (Theme, Mobile Menu, Modals, Clipboard, Toast)
 * Used across SL Lab, Java Lab, Languages Guide, and DBMS Lab.
 */
(function (global) {
    'use strict';

    let lastFocusedEl = null;
    let toastTimer = null;

    function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function cleanId(str) {
        return String(str || '').replace(/[^a-zA-Z0-9]/g, '_');
    }

    function updateThemeIcons(isDark) {
        const sun = document.getElementById('themeIconSun');
        const moon = document.getElementById('themeIconMoon');
        const btn = document.getElementById('themeToggleBtn');
        if (sun && moon) {
            sun.classList.toggle('hidden', !isDark);
            moon.classList.toggle('hidden', isDark);
        }
        if (btn) {
            btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        }
    }

    function applyTheme(isDark) {
        document.documentElement.classList.toggle('dark', isDark);
        updateThemeIcons(isDark);
        try {
            const val = isDark ? 'dark' : 'light';
            localStorage.setItem('sl_theme', val);
            localStorage.setItem('sql_finder_theme', val);
        } catch (e) {}
    }

    function initTheme() {
        let saved = 'light';
        try {
            saved = localStorage.getItem('sl_theme') || localStorage.getItem('sql_finder_theme') || 'light';
        } catch (e) {}
        applyTheme(saved === 'dark');
    }

    function toggleTheme() {
        const isDark = !document.documentElement.classList.contains('dark');
        applyTheme(isDark);
        return isDark;
    }

    function showToast(message) {
        const toast = document.getElementById('toastNotification') || document.getElementById('toast');
        if (!toast) return;
        const msgEl = document.getElementById('toastMessage');
        if (msgEl) {
            msgEl.textContent = message;
        } else {
            toast.textContent = message;
        }

        if (toast.id === 'toastNotification') {
            toast.classList.remove('hidden');
            toast.classList.add('flex');
        } else {
            toast.classList.remove('opacity-0');
            toast.classList.add('opacity-100');
        }

        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            if (toast.id === 'toastNotification') {
                toast.classList.add('hidden');
                toast.classList.remove('flex');
            } else {
                toast.classList.remove('opacity-100');
                toast.classList.add('opacity-0');
            }
        }, 2500);
    }

    function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-999999px';
        ta.style.top = '-999999px';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        let ok = false;
        try {
            ok = document.execCommand('copy');
        } catch (e) {}
        ta.remove();
        return ok;
    }

    function copyText(text, successMsg, onSuccess, onFailure) {
        const done = () => {
            if (successMsg) showToast(successMsg);
            if (typeof onSuccess === 'function') onSuccess();
        };
        const fail = () => {
            showToast('Copy failed — please select and copy manually.');
            if (typeof onFailure === 'function') onFailure();
        };

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(done).catch(() => {
                if (fallbackCopy(text)) done();
                else fail();
            });
        } else {
            if (fallbackCopy(text)) done();
            else fail();
        }
    }

    function initMobileMenu() {
        const btn = document.getElementById('mobileMenuBtn');
        const menu = document.getElementById('mobileMenu');
        if (!btn || !menu) return;

        function setOpen(open) {
            menu.classList.toggle('hidden', !open);
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
            const openIcon = document.getElementById('menuIconOpen');
            const closeIcon = document.getElementById('menuIconClose');
            if (openIcon && closeIcon) {
                openIcon.classList.toggle('hidden', open);
                closeIcon.classList.toggle('hidden', !open);
            }
        }

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = btn.getAttribute('aria-expanded') === 'true';
            setOpen(!isOpen);
        });

        document.addEventListener('click', (e) => {
            if (btn.getAttribute('aria-expanded') === 'true' && !menu.contains(e.target) && !btn.contains(e.target)) {
                setOpen(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
                setOpen(false);
                btn.focus();
            }
        });

        menu.querySelectorAll('a, button').forEach((item) => {
            item.addEventListener('click', () => setOpen(false));
        });
    }

    function openDialog(modalEl, focusSelector) {
        if (!modalEl) return;
        lastFocusedEl = document.activeElement;
        modalEl.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        const target = focusSelector ? modalEl.querySelector(focusSelector) : modalEl.querySelector('button, [href], input, [tabindex]:not([tabindex="-1"])');
        if (target) {
            requestAnimationFrame(() => target.focus());
        }
    }

    function closeDialog(modalEl) {
        if (!modalEl) return;
        modalEl.classList.add('hidden');
        document.body.style.overflow = '';
        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
            lastFocusedEl.focus();
            lastFocusedEl = null;
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        initTheme();
        initMobileMenu();
    });

    global.PortalUI = {
        escapeHtml,
        cleanId,
        initTheme,
        toggleTheme,
        applyTheme,
        showToast,
        copyText,
        openDialog,
        closeDialog
    };
    global.toggleTheme = toggleTheme;
})(window);

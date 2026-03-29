/* ===========================
   MAIN.JS — Theme Toggle
   =========================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'theme';
  const DARK = 'dark';
  const LIGHT = 'light';

  const body = document.body;
  const toggle = document.getElementById('theme-toggle');

  /**
   * Detecta o tema inicial:
   * 1. localStorage (preferência salva)
   * 2. prefers-color-scheme do sistema
   * 3. Default: dark
   */
  function getInitialTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === DARK || saved === LIGHT) return saved;

    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return LIGHT;
    }

    return DARK;
  }

  /**
   * Aplica o tema no body
   */
  function applyTheme(theme) {
    body.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }

  /**
   * Alterna entre dark e light
   */
  function toggleTheme() {
    const current = body.getAttribute('data-theme');
    const next = current === DARK ? LIGHT : DARK;
    applyTheme(next);
  }

  // Inicializar
  applyTheme(getInitialTheme());

  // Event listener
  if (toggle) {
    toggle.addEventListener('click', toggleTheme);
  }
})();

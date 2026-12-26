/* Light and dark mode. A classic script loaded in <head>, so that the right
   colours are set before the first paint. Saved per device under its own key and
   therefore not part of the backup. The CV site has its own setting, 'pk-theme'. */
(() => {
  const KEY = 'lt-theme';
  const CHOICES = ['system', 'light', 'dark'];
  const HEADER_COLOR = { light: '#1f45a8', dark: '#14204a' }; // same as --header in style.css
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  function stored() {
    try {
      const value = localStorage.getItem(KEY);
      return CHOICES.includes(value) ? value : 'system';
    } catch { return 'system'; }
  }
  let choice = stored();

  function apply() {
    const theme = choice === 'system' ? (systemDark.matches ? 'dark' : 'light') : choice;
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = HEADER_COLOR[theme];
  }

  window.siteTheme = {
    get: () => choice,
    set(value) {
      choice = value;
      try { localStorage.setItem(KEY, value); } catch { /* applies until the page is closed */ }
      apply();
    },
  };
  systemDark.addEventListener('change', apply);
  window.addEventListener('storage', (e) => {
    if (e.key === KEY || e.key === null) { choice = stored(); apply(); }
  });
  apply();
})();

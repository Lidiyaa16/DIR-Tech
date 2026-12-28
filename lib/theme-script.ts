export const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('dir-theme-v2');
    if (saved !== 'light') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
  } catch (e) {}
})();
`

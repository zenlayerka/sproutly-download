(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    toggle.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
    toggle.setAttribute('aria-pressed', String(dark));
    document.querySelector('meta[name="theme-color"]').content = dark ? '#151e19' : '#f7f7f0';
    document.querySelectorAll('img[data-screen]').forEach((img) => {
      img.src = `assets/${img.dataset.screen}${dark ? '-dark' : ''}.png?v=021`;
    });
  };
  applyTheme(root.dataset.theme || (systemTheme.matches ? 'dark' : 'light'));
  toggle.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try { localStorage.setItem('sproutly-theme', theme); } catch (_) {}
  });
  systemTheme.addEventListener('change', () => {
    let preference;
    try { preference = localStorage.getItem('sproutly-theme'); } catch (_) {}
    if (!preference) applyTheme(systemTheme.matches ? 'dark' : 'light');
  });
  const dialog = document.getElementById('download-dialog');
  const trigger = document.getElementById('download');
  const cancel = document.getElementById('download-cancel');
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    dialog.showModal();
    cancel.focus();
  });
  cancel.addEventListener('click', () => dialog.close());
  document.getElementById('download-close').addEventListener('click', () => dialog.close());
  document.getElementById('download-confirm').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  if (/iPhone|iPad|iPod/.test(navigator.userAgent)) document.getElementById('ios').hidden = false;
})();

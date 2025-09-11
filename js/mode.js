// js/mode.js
(() => {
  const themeLink = document.getElementById('theme');
  const btn = document.getElementById('switchMode');

  // Apply saved theme on load
  const saved = localStorage.getItem('theme');
  themeLink.href = saved === 'style2' ? 'css/style2.css' : 'css/style1.css';

  // Toggle on click (if button exists on page)
  if (btn) {
    btn.addEventListener('click', () => {
      const isStyle1 = themeLink.getAttribute('href').includes('style1.css');
      const next = isStyle1 ? 'style2' : 'style1';
      themeLink.href = `css/${next}.css`;
      localStorage.setItem('theme', next);
    });
  }
})();

(function () {
  var mode = 'dark';
  try {
    var saved = localStorage.getItem('maithresh-theme');
    if (saved === 'light' || saved === 'dark') {
      mode = saved;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      mode = 'light';
    }
  } catch (e) {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      mode = 'light';
    }
  }
  var root = document.documentElement;
  root.dataset.theme = mode;
  root.style.colorScheme = mode;
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', mode === 'light' ? '#f7f4ee' : '#0b0d11');
  }
})();

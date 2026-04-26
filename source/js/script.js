(function() {
  var toggle = document.getElementById('themeToggle');
  var html = document.documentElement;

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  function getPreferredTheme() {
    var saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  setTheme(getPreferredTheme());

  if (toggle) {
    toggle.addEventListener('click', function() {
      var current = html.getAttribute('data-theme');
      setTheme(current === 'light' ? 'dark' : 'light');
    });
  }
})();

(function() {
  function updateClock() {
    var el = document.getElementById('clock');
    if (!el) return;
    var now = new Date();
    var hours = String(now.getHours()).padStart(2, '0');
    var minutes = String(now.getMinutes()).padStart(2, '0');
    var seconds = String(now.getSeconds()).padStart(2, '0');
    el.textContent = 'Now time: ' + hours + ':' + minutes + ':' + seconds;
  }
  updateClock();
  setInterval(updateClock, 1000);
})();

(function() {
  var copyLinks = document.querySelectorAll('.contact-link-copy');
  copyLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      var content = this.getAttribute('data-content');
      if (content) {
        navigator.clipboard.writeText(content).then(function() {
          var span = link.querySelector('span');
          var original = span.textContent;
          span.textContent = 'Copied!';
          setTimeout(function() {
            span.textContent = original;
          }, 1500);
        });
      }
    });
  });
})();
// Navigation : le menu à gauche change la vue affichée à droite.
(function () {
  var DEFAULT_VIEW = 'exhibitions';
  var views = document.querySelectorAll('.view');
  var menuLinks = document.querySelectorAll('[data-view-link]');
  var content = document.getElementById('content');

  function showView(name) {
    var target = document.getElementById('view-' + name);
    if (!target) { name = DEFAULT_VIEW; target = document.getElementById('view-' + name); }

    views.forEach(function (v) { v.classList.toggle('is-active', v === target); });

    menuLinks.forEach(function (a) {
      if (a.closest('.sidebar') && a.getAttribute('data-view-link') === name) {
        a.setAttribute('aria-current', 'page');
      } else {
        a.removeAttribute('aria-current');
      }
    });

    content.scrollTop = 0;
    window.scrollTo(0, 0);
    document.title = 'franco:frank';
  }

  function route() {
    showView(location.hash.replace('#', '') || DEFAULT_VIEW);
  }

  window.addEventListener('hashchange', route);
  route();

  // Liens internes (noms d'artistes, « Top »)
  document.addEventListener('click', function (e) {
    var scrollLink = e.target.closest('[data-scroll]');
    if (scrollLink) {
      e.preventDefault();
      var el = document.getElementById(scrollLink.getAttribute('data-scroll'));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (e.target.closest('[data-scroll-top]')) {
      e.preventDefault();
      content.scrollTo({ top: 0, behavior: 'smooth' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
})();

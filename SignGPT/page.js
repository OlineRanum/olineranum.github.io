/* Shared behaviour for the project pages: section nav, lightbox, BibTeX copy. */

/* Highlight the section being read */
(function () {
  var nav = document.querySelector('.sec-nav');
  var links = Array.from(document.querySelectorAll('.sec-link'));
  var active = null;

  function setActive(id) {
    if (active === id) return;
    active = id;
    links.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('active', on);
      /* Keep the active link in view when the row scrolls on small screens */
      if (on) nav.scrollLeft = a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
    });
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: '-20% 0px -70% 0px' });

  links.forEach(function (a) {
    var target = document.getElementById(a.getAttribute('href').slice(1));
    if (target) io.observe(target);
  });

  /* A short last section never reaches the reading line, so handle page end */
  window.addEventListener('scroll', function () {
    var atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atEnd && links.length) setActive(links[links.length - 1].getAttribute('href').slice(1));
  }, { passive: true });
})();

/* Click (or Enter) on a figure to enlarge it */
(function () {
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Enlarged figure');
  box.innerHTML = '<button class="lightbox-close" aria-label="Close">&times;</button><img alt="">';
  document.body.appendChild(box);
  var big = box.querySelector('img');
  var closeBtn = box.querySelector('button');
  var opener = null;

  function open(img) {
    opener = img;
    big.src = img.src;
    big.alt = img.alt;
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function close() {
    box.classList.remove('open');
    document.body.style.overflow = '';
    if (opener) opener.focus({ preventScroll: true });
  }

  document.querySelectorAll('figure img').forEach(function (img) {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.addEventListener('click', function () { open(img); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); open(img); }
    });
  });
  box.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && box.classList.contains('open')) close();
  });
})();

/* Copy BibTeX */
(function () {
  var btn = document.getElementById('copy-bibtex');
  if (!btn) return;
  var label = btn.innerHTML;
  btn.addEventListener('click', function () {
    navigator.clipboard.writeText(document.getElementById('bibtex-code').textContent).then(function () {
      btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
      setTimeout(function () { btn.innerHTML = label; }, 2000);
    });
  });
})();

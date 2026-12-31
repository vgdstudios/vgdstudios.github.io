// VGD Studios site: phone menu, games filter, support topics, upload label, sent notice.
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }

  function pick(buttons, current) {
    buttons.forEach(function (b) {
      var on = b === current;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  var filters = document.querySelectorAll('[data-filter]');
  filters.forEach(function (b) {
    b.addEventListener('click', function () {
      pick(filters, b);
      var f = b.getAttribute('data-filter');
      document.querySelectorAll('.grow').forEach(function (row) {
        row.hidden = !(f === 'all' || row.getAttribute('data-group') === f);
      });
    });
  });

  var titles = document.querySelectorAll('button[data-title]');
  titles.forEach(function (b) {
    b.addEventListener('click', function () {
      pick(titles, b);
      var t = b.getAttribute('data-title');
      document.querySelectorAll('.faqgroup').forEach(function (g) {
        g.hidden = g.getAttribute('data-title') !== t;
      });
      var sel = document.querySelector('select[name=title]');
      if (sel) sel.value = b.textContent;
    });
  });

  var file = document.querySelector('.file');
  if (file) {
    file.addEventListener('change', function () {
      var title = document.querySelector('.drop-title');
      if (title && file.files && file.files[0]) title.textContent = file.files[0].name;
    });
  }

  if (/[?&]sent=1/.test(location.search)) {
    var sent = document.getElementById('sent');
    if (sent) sent.hidden = false;
  }
})();

// Sound button on videos that have sound: they start silent (browsers require it), a tap turns sound on.
(function () {
  var btns = document.querySelectorAll('.soundbtn');
  if (!btns.length) return;
  function set(b, on) {
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.setAttribute('aria-label', on ? (b.dataset.offLabel || 'Turn sound off') : (b.dataset.onLabel || 'Turn sound on'));
    b.querySelector('.sb-txt').textContent = on ? (b.dataset.onText || 'Sound on') : (b.dataset.offText || 'Tap for sound');
  }
  btns.forEach(function (b) {
    var v = b.parentNode.querySelector('video');
    if (!v) return;
    set(b, false);
    b.addEventListener('click', function () {
      var turnOn = v.muted;
      btns.forEach(function (o) { var ov = o.parentNode.querySelector('video'); if (ov && o !== b) { ov.muted = true; set(o, false); } });
      v.muted = !turnOn;
      if (turnOn) { v.volume = 1; v.play(); }
      set(b, turnOn);
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (!e.isIntersecting && !v.muted) { v.muted = true; set(b, false); } });
      }, { threshold: 0.15 }).observe(v);
    }
  });
})();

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

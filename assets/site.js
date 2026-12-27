// Small extras for every page. Each part checks that its elements exist, and the site reads fine without it.
(function () {
  'use strict';
  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  // 1. Recipe pages: tick off ingredients as you go. Ticks last until the tab is closed.
  var card = document.querySelector('.index-card');
  if (card) {
    var key = 'ticks:' + location.pathname;
    var ticks = {};
    try { ticks = JSON.parse(sessionStorage.getItem(key) || '{}') || {}; } catch (e) {}
    all('li', card).forEach(function (li, i) {
      if (li.querySelector('ul, ol')) return;
      var label = document.createElement('label');
      var box = document.createElement('input');
      var text = document.createElement('span');
      label.className = 'check';
      box.type = 'checkbox';
      box.id = 'ingredient-' + i;
      box.checked = !!ticks[i];
      while (li.firstChild) text.appendChild(li.firstChild);
      label.appendChild(box);
      label.appendChild(text);
      li.appendChild(label);
      box.addEventListener('change', function () {
        ticks[i] = box.checked;
        try { sessionStorage.setItem(key, JSON.stringify(ticks)); } catch (e) {}
      });
    });
  }

  // 2. Recipe pages: Print, Share, Keep screen on.
  var actions = document.querySelector('.actions');
  if (actions) {
    var printBtn = document.getElementById('act-print');
    var shareBtn = document.getElementById('act-share');
    var awakeBtn = document.getElementById('act-awake');
    var url = location.origin + location.pathname;
    actions.hidden = false;
    printBtn.addEventListener('click', function () { window.print(); });

    if (navigator.share) {
      shareBtn.addEventListener('click', function () {
        navigator.share({ title: document.title, url: url }).catch(function () {});
      });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      shareBtn.textContent = 'Copy link';
      shareBtn.addEventListener('click', function () {
        navigator.clipboard.writeText(url).then(function () {
          shareBtn.textContent = 'Link copied';
          setTimeout(function () { shareBtn.textContent = 'Copy link'; }, 2000);
        }, function () {});
      });
    } else {
      shareBtn.hidden = true;
    }

    if ('wakeLock' in navigator) {
      var lock = null;
      var wanted = false;
      var show = function () {
        awakeBtn.setAttribute('aria-pressed', lock ? 'true' : 'false');
        awakeBtn.textContent = lock ? 'Screen stays on' : 'Keep screen on';
      };
      var acquire = function () {
        navigator.wakeLock.request('screen').then(function (l) {
          lock = l;
          lock.addEventListener('release', function () { lock = null; show(); });
          show();
        }, function () { lock = null; wanted = false; show(); });
      };
      awakeBtn.hidden = false;
      awakeBtn.addEventListener('click', function () {
        wanted = !wanted;
        if (wanted) acquire(); else if (lock) lock.release();
      });
      document.addEventListener('visibilitychange', function () {
        if (wanted && !lock && document.visibilityState === 'visible') acquire();
      });
    }
  }

  // 3. Photos open large on the same page instead of leaving it.
  var links = all('.recipe-photo a, .gallery a');
  if (links.length && window.HTMLDialogElement) {
    var photos = [];
    links.forEach(function (a) {
      var href = a.getAttribute('href');
      var at = -1;
      photos.forEach(function (p, i) { if (p.href === href) at = i; });
      if (at === -1) {
        var cap = a.parentNode.querySelector('figcaption');
        var img = a.querySelector('img');
        photos.push({ href: href, caption: cap ? cap.textContent : '', alt: img ? img.alt : '' });
        at = photos.length - 1;
      }
      a.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
        e.preventDefault();
        open(at);
      });
    });

    var box = document.createElement('dialog');
    box.className = 'lightbox';
    box.setAttribute('aria-label', 'Photo');
    box.innerHTML = '<button type="button" class="lb-close" aria-label="Close">\u00d7</button>' +
      '<button type="button" class="lb-prev" aria-label="Previous photo">\u2039</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button type="button" class="lb-next" aria-label="Next photo">\u203a</button>';
    document.body.appendChild(box);
    var big = box.querySelector('img');
    var caption = box.querySelector('figcaption');
    var prev = box.querySelector('.lb-prev');
    var next = box.querySelector('.lb-next');
    var now = 0;

    function draw() {
      var p = photos[now];
      big.src = p.href;
      big.alt = p.alt || p.caption;
      caption.textContent = p.caption;
      prev.hidden = next.hidden = photos.length < 2;
    }
    function open(i) { now = i; draw(); if (!box.open) box.showModal(); }
    function step(d) { now = (now + d + photos.length) % photos.length; draw(); }

    box.querySelector('.lb-close').addEventListener('click', function () { box.close(); });
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  // 4. Holidays: mark the next one coming up. Slugs match _data/holidays.yml.
  var marks = all('[data-holiday]');
  if (marks.length) {
    var nth = function (y, m, dow, n) {            // nth weekday of a month
      var first = new Date(y, m, 1).getDay();
      return new Date(y, m, 1 + ((dow - first + 7) % 7) + 7 * (n - 1));
    };
    var lastOf = function (y, m, dow) {            // last weekday of a month
      var end = new Date(y, m + 1, 0);
      return new Date(y, m, end.getDate() - ((end.getDay() - dow + 7) % 7));
    };
    var easter = function (y) {                    // Gregorian Easter Sunday
      var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
      var f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
      var i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
      var m = Math.floor((a + 11 * h + 22 * l) / 451);
      var month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
      return new Date(y, month - 1, day);
    };
    var rules = {
      'new-years-day': function (y) { return new Date(y, 0, 1); },
      'valentines-day': function (y) { return new Date(y, 1, 14); },
      'st-patricks-day': function (y) { return new Date(y, 2, 17); },
      'easter': easter,
      'mothers-day': function (y) { return nth(y, 4, 0, 2); },
      'memorial-day': function (y) { return lastOf(y, 4, 1); },
      'fathers-day': function (y) { return nth(y, 5, 0, 3); },
      'fourth-of-july': function (y) { return new Date(y, 6, 4); },
      'labor-day': function (y) { return nth(y, 8, 1, 1); },
      'halloween': function (y) { return new Date(y, 9, 31); },
      'thanksgiving': function (y) { return nth(y, 10, 4, 4); },
      'christmas': function (y) { return new Date(y, 11, 25); },
      'new-years-eve': function (y) { return new Date(y, 11, 31); }
    };
    var t = new Date();
    var today = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    var best = null;
    var bestDays = Infinity;
    marks.forEach(function (el) {
      var rule = rules[el.getAttribute('data-holiday')];
      if (!rule) return;
      var when = rule(today.getFullYear());
      if (when < today) when = rule(today.getFullYear() + 1);
      var days = Math.round((when - today) / 86400000);
      if (days < bestDays) { bestDays = days; best = el; }
    });
    if (best && bestDays <= 42) {             // only when it is within six weeks
      var note = document.createElement('span');
      note.className = 'soon';
      note.textContent = bestDays === 0 ? 'Today' : bestDays === 1 ? 'Tomorrow' : 'In ' + bestDays + ' days';
      best.classList.add('next');
      best.appendChild(note);
    }
  }
})();

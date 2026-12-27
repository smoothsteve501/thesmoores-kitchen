// Filters the Recipes page as you type. Every word typed must start a word in the recipe's
// title, category, tags, source, description or ingredients (see _includes/recipe-item.html).
// The home page search box sends its text here as /recipes/?q=...
(function () {
  var form = document.getElementById('recipe-search');
  if (!form) return;
  var input = document.getElementById('q');
  var status = document.getElementById('search-status');
  var chips = document.getElementById('cat-chips');
  var sections = Array.prototype.slice.call(document.querySelectorAll('section.cat'));

  function clean(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'\u2018\u2019]/g, '')
      .replace(/[^a-z0-9]+/g, ' ').trim();
  }

  var items = Array.prototype.slice.call(document.querySelectorAll('li[data-search]')).map(function (li) {
    return { li: li, text: ' ' + clean(li.getAttribute('data-search')) };
  });

  function run() {
    var q = clean(input.value);
    var words = q ? q.split(' ') : [];
    var n = 0;
    items.forEach(function (it) {
      var hit = words.every(function (w) { return it.text.indexOf(' ' + w) !== -1; });
      it.li.hidden = !hit;
      if (hit) n++;
    });
    sections.forEach(function (s) { s.hidden = !s.querySelector('li:not([hidden])'); });
    if (chips) chips.hidden = words.length > 0;
    status.textContent = !words.length ? '' : n === 0 ? 'No recipes found.' : n + (n === 1 ? ' recipe' : ' recipes');
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); });
  input.addEventListener('input', run);
  form.hidden = false;
  try {
    var asked = new URLSearchParams(location.search).get('q');
    if (asked) input.value = asked;
  } catch (e) {}
  if (location.hash === '#q') input.focus();
  run(); // the browser may restore the last search when you come back
  window.addEventListener('pageshow', run);
})();

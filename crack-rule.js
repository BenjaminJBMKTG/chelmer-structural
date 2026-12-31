/* The 0 to 30 mm crack rule. On the home page it reads its categories out of the BRE table further down;
   on the monitoring page it moves with the width checker and uses the checker's own answers. */
(function () {
  var range = document.querySelector('.scale input[type="range"]');
  if (!range) return;
  var scale = range.parentNode;
  var bands = scale.querySelectorAll('.bands i');
  var middles = [0, 0.5, 3, 10, 20, 28];

  function category(w) {
    return w < 0.1 ? 0 : w <= 1 ? 1 : w <= 5 ? 2 : w <= 15 ? 3 : w <= 25 ? 4 : 5;
  }
  function draw(w) {
    var c = category(w);
    scale.style.setProperty('--p', Math.min(w, 30) / 30 * 100 + '%');
    bands.forEach(function (b, i) { b.classList.toggle('on', i === c); });
    return c;
  }
  bands.forEach(function (b, i) {
    b.addEventListener('click', function () {
      range.value = middles[i];
      range.dispatchEvent(new Event('input', { bubbles: true }));
      range.dispatchEvent(new Event('change', { bubbles: true }));
    });
  });

  var form = document.getElementById('crack-width-form');
  if (form) {
    var typed = document.getElementById('crack-width');
    range.addEventListener('input', function () { typed.value = range.value; draw(+range.value); });
    range.addEventListener('change', function () { form.requestSubmit(); });
    form.addEventListener('submit', function () {
      var w = parseFloat(typed.value.trim().replace(',', '.'));
      if (typed.getAttribute('aria-invalid') === 'true' || !(w >= 0)) return;
      range.value = w;
      draw(w);
    });
    return;
  }

  var rows = document.querySelectorAll('#bre-251 .bre-table tbody tr');
  function put(id, text) { document.getElementById(id).textContent = text; }
  function read() {
    var w = +range.value;
    var cells = rows[draw(w)].cells;
    var shown = w >= 30 ? '30+' : String(w);
    put('rule-mm', shown);
    put('rule-category', cells[0].textContent);
    put('rule-width', cells[1].textContent);
    put('rule-means', cells[3].textContent);
    put('rule-next', cells[4].textContent);
    range.setAttribute('aria-valuetext', shown + ' mm, ' + cells[0].textContent);
  }
  range.addEventListener('input', read);
  read();
})();

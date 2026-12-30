/* Chelmer Structural crack width checker. Runs entirely in the browser: no storage, no network calls. */
(function () {
  var form = document.getElementById("crack-width-form");
  var input = document.getElementById("crack-width");
  var result = document.getElementById("crack-width-result");
  if (!form || !input || !result) return;

  var categories = [
    { cat: 0, band: "under 0.1 mm", meaning: "Marks this fine are barely visible and usually sit in the surface finish.", next: "No action is normally needed beyond ordinary decorating." },
    { cat: 1, band: "0.1 mm to 1 mm", meaning: "Thin cracks, mostly noticed indoors, which can normally be dealt with when the room is redecorated.", next: "Take a dated photograph with a ruler in shot and look again in a few months." },
    { cat: 2, band: "over 1 mm to 5 mm", meaning: "Noticeable cracks. Filling may be needed, outside mortar joints may need renewing, and doors or windows can begin to catch.", next: "Start a dated record. If the crack is new, diagonal or getting wider, consider an independent engineer inspection." },
    { cat: 3, band: "over 5 mm to 15 mm", meaning: "Wider cracks that can let in weather, and nearby pipes may be damaged.", next: "Arrange an independent structural engineer inspection and have nearby drains checked." },
    { cat: 4, band: "over 15 mm to 25 mm", meaning: "Wide cracks with clear distortion, such as frames out of square or walls out of plumb.", next: "Get a structural engineer to inspect the building promptly." },
    { cat: 5, band: "over 25 mm", meaning: "Very wide cracking, where the wall may be unstable.", next: "Arrange an urgent structural engineer inspection and keep people away from any area that looks unsafe." }
  ];

  function categorise(w) {
    if (w < 0.1) return categories[0];
    if (w <= 1) return categories[1];
    if (w <= 5) return categories[2];
    if (w <= 15) return categories[3];
    if (w <= 25) return categories[4];
    return categories[5];
  }

  function show(html, isError) {
    result.innerHTML = html;
    result.classList.toggle("is-error", !!isError);
  }

  function escapeText(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var raw = input.value.trim().replace(",", ".");
    if (raw === "") {
      input.setAttribute("aria-invalid", "true");
      show("<p>Enter a crack width in millimetres.</p>", true);
      return;
    }
    if (!/^\d*\.?\d+$|^\d+\.$/.test(raw)) {
      input.setAttribute("aria-invalid", "true");
      show("<p>Enter the width as a number in millimetres, for example 2.5.</p>", true);
      return;
    }
    var w = parseFloat(raw);
    if (!isFinite(w) || w < 0) {
      input.setAttribute("aria-invalid", "true");
      show("<p>Enter a width of 0 mm or more.</p>", true);
      return;
    }
    if (w > 200) {
      input.setAttribute("aria-invalid", "true");
      show("<p>That is wider than 200 mm. Check the figure, and arrange an urgent structural engineer inspection if it is right.</p>", true);
      return;
    }
    input.setAttribute("aria-invalid", "false");
    var c = categorise(w);
    var shown = escapeText(raw.replace(/\.$/, ""));
    show(
      '<p class="checker__category">Category ' + c.cat + " <span>(" + c.band + ")</span></p>" +
      "<p>A width of " + shown + " mm falls in BRE Digest 251 category " + c.cat + ".</p>" +
      "<p>" + c.meaning + "</p>" +
      "<p><strong>Sensible next step:</strong> " + c.next + "</p>" +
      '<p class="checker__caveat">Width alone is not a diagnosis. Direction, taper, pattern and change over time also matter.</p>',
      false
    );
  });

  input.addEventListener("input", function () {
    if (input.getAttribute("aria-invalid") === "true") input.setAttribute("aria-invalid", "false");
  });
})();

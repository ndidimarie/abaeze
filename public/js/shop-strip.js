import { fetchProducts } from "/js/wix/catalog.js";

const el = document.getElementById("strip");
function esc(v) { return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function price(p) {
  if (p.fromPrice) return "From " + esc(p.price);
  if (p.maxPrice && p.maxPrice !== p.price) return esc(p.price) + " – " + esc(p.maxPrice);
  return esc(p.price) + (p.compareAtPrice ? " <s>" + esc(p.compareAtPrice) + "</s>" : "");
}
function load() {
  el.innerHTML = '<div class="sskel"></div>'.repeat(5);
  fetchProducts({ limit: 24 }).then(function (list) {
    if (!list.length) { el.innerHTML = '<p class="ssmsg">New drops are on the way. Check back soon.</p>'; return; }
    el.innerHTML = list.map(function (p) {
      const href = "/product/?slug=" + encodeURIComponent(p.slug);
      return '<a class="stile" href="' + href + '"><div class="sph">'
        + (p.imageUrl ? '<img src="' + esc(p.imageUrl) + '" alt="' + esc(p.name) + '" loading="lazy">' : "")
        + '</div><div class="sinfo"><h4>' + esc(p.name) + '</h4><span>' + price(p) + "</span>"
        + (p.availability === "OUT_OF_STOCK" ? "<small>Sold out</small>" : "<small>Shop now →</small>") + "</div></a>";
    }).join("");
  }).catch(function () {
    el.innerHTML = '<p class="ssmsg">The shop couldn\'t load. <button type="button" id="ssretry">Try again</button></p>';
    document.getElementById("ssretry").addEventListener("click", load);
  });
}
document.querySelectorAll(".ssarrow").forEach(function (b) {
  b.addEventListener("click", function () { el.scrollBy({ left: Number(b.dataset.dir) * el.clientWidth * 0.8, behavior: "smooth" }); });
});
load();

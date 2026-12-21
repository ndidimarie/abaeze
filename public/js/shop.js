import { createShopStore, SORTS } from "/js/wix/shop-store.js";
import { addLine, subscribeCart } from "/js/wix/cart-store.js";
import { esc } from "/js/cart-ui.js";

const shop = createShopStore({ pageSize: 24 });
const sortEl = document.getElementById("sort");
const listEl = document.getElementById("list");
const catsEl = document.getElementById("cats");
const countEl = document.getElementById("count");
const moreEl = document.getElementById("more");
let pending = null;

Object.keys(SORTS).forEach(function (k) { sortEl.add(new Option(SORTS[k].label, k)); });
sortEl.addEventListener("change", function () { shop.setSort(sortEl.value); });
moreEl.addEventListener("click", function () { shop.loadMore(); });
catsEl.addEventListener("click", function (e) {
  const b = e.target.closest("button[data-cat]");
  if (b) shop.setActiveCategoryId(b.dataset.cat || null);
});
listEl.addEventListener("click", function (e) {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.add) addLine(b.dataset.add, b.dataset.variant || null, 1).catch(function () {});
  else if ("retry" in b.dataset) shop.retry();
});
subscribeCart(function (s) {
  pending = s.pendingProductId;
  listEl.querySelectorAll("button[data-add]").forEach(function (b) { b.disabled = b.dataset.add === pending; });
});

function ribbonText(r) { return typeof r === "string" ? r : (r && (r.name || r.text || r.label)) || ""; }
function priceHtml(p) {
  if (p.fromPrice) return "From " + esc(p.price);
  if (p.maxPrice && p.maxPrice !== p.price) return esc(p.price) + " – " + esc(p.maxPrice);
  return esc(p.price) + (p.compareAtPrice ? "<s>" + esc(p.compareAtPrice) + "</s>" : "");
}
function tile(p) {
  const href = "/product/?slug=" + encodeURIComponent(p.slug);
  const rib = (p.ribbons || []).map(ribbonText).filter(Boolean)[0];
  let act;
  if (p.availability === "OUT_OF_STOCK") act = '<a href="' + href + '" class="btn btn-line">Sold out</a>';
  else if (p.quickAddable && !p.hasSubscriptions) act = '<button type="button" class="btn btn-gold" data-add="' + esc(p.id) + '" data-variant="' + esc(p.minPriceVariantId || "") + '"' + (pending === p.id ? " disabled" : "") + ">Add to cart</button>";
  else act = '<a href="' + href + '" class="btn btn-line">Choose options</a>';
  const dots = (p.swatches || []).slice(0, 8).map(function (s) { const c = typeof s === "string" ? s : s.colorCode; return c ? '<i style="background:' + esc(c) + '" title="' + esc(s.name || "") + '"></i>' : ""; }).join("");
  return '<article class="tile">'
    + '<a href="' + href + '" class="ph" aria-label="' + esc(p.name) + '">' + (rib ? '<span class="rib">' + esc(rib) + "</span>" : "")
    + (p.imageUrl ? '<img src="' + esc(p.imageUrl) + '" alt="' + esc(p.name) + '" loading="lazy">' : "")
    + (p.hoverImageUrl ? '<img class="hov" src="' + esc(p.hoverImageUrl) + '" alt="" loading="lazy">' : "") + "</a>"
    + '<div class="info"><h3><a href="' + href + '">' + esc(p.name) + "</a></h3>"
    + '<div class="pr">' + priceHtml(p) + "</div>"
    + ((p.discountNames || []).length ? '<div class="meta">' + esc(p.discountNames.join(" · ")) + "</div>" : "")
    + (dots ? '<div class="dots">' + dots + "</div>" : "")
    + (p.optionsSummary ? '<div class="meta">' + esc(p.optionsSummary) + "</div>" : "")
    + '<div class="act">' + act + "</div></div></article>";
}
function render(s) {
  sortEl.value = s.sort;
  countEl.textContent = s.total == null ? "" : s.total + (s.total === 1 ? " item" : " items");
  moreEl.hidden = !s.hasMore;
  moreEl.disabled = s.loadingMore;
  moreEl.textContent = s.loadingMore ? "Loading…" : "Load more";
  const cats = (s.categories || []).filter(function (c) { return c && c.name && c.visible !== false; });
  catsEl.innerHTML = cats.length > 1 ? ['<button type="button" class="chip" data-cat="" aria-pressed="' + (!s.activeCategoryId) + '">All</button>']
    .concat(cats.map(function (c) { return '<button type="button" class="chip" data-cat="' + esc(c.id) + '" aria-pressed="' + (s.activeCategoryId === c.id) + '">' + esc(c.name) + "</button>"; })).join("") : "";
  if (s.error && !s.products) { listEl.innerHTML = '<div class="state"><h3>We couldn\'t load the shop</h3><p>' + esc(s.error) + '</p><p style="margin-top:16px"><button type="button" class="btn btn-line" data-retry>Try again</button></p></div>'; return; }
  if (!s.products) { listEl.innerHTML = '<div class="grid">' + '<div class="skel"></div>'.repeat(8) + "</div>"; return; }
  if (!s.products.length) { listEl.innerHTML = '<div class="state"><h3>New drops are on the way</h3><p>The collection is being restocked. Check back soon.</p></div>'; return; }
  listEl.innerHTML = '<div class="grid' + (s.loading ? " dim" : "") + '">' + s.products.map(tile).join("") + "</div>";
}
shop.subscribe(render);
render(shop.getState());
shop.start();

import { subscribeCart, setCartOpen, updateLineQuantity, removeCartLine, goToCheckout } from "/js/wix/cart-store.js";

function esc(v) { return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
export { esc };

const bk = document.createElement("div");
bk.className = "cbk";
const dr = document.createElement("aside");
dr.className = "drawer";
dr.setAttribute("role", "dialog");
dr.setAttribute("aria-modal", "true");
dr.setAttribute("aria-label", "Your cart");
dr.tabIndex = -1;
document.body.append(bk, dr);

let lastFocus = null;
let wasOpen = false;
bk.addEventListener("click", function () { setCartOpen(false); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape" && wasOpen) setCartOpen(false); });
const btn = document.getElementById("cartBtn");
if (btn) btn.addEventListener("click", function () { lastFocus = btn; setCartOpen(true); });

dr.addEventListener("click", function (e) {
  const b = e.target.closest("button");
  if (!b) return;
  if ("close" in b.dataset) setCartOpen(false);
  else if (b.dataset.q) updateLineQuantity(b.dataset.line, Number(b.dataset.q)).catch(function () {});
  else if ("remove" in b.dataset) removeCartLine(b.dataset.line).catch(function () {});
  else if ("checkout" in b.dataset) { b.textContent = "Opening secure checkout…"; goToCheckout().catch(function () { b.textContent = "Checkout"; }); }
});

function descLine(d) {
  if (d == null) return "";
  if (typeof d === "string") return d;
  if (d.name && d.value) return d.name + ": " + d.value;
  return d.text || d.value || d.name || "";
}

subscribeCart(function (s) {
  const c = s.cart;
  const n = c ? c.itemCount : 0;
  const cnt = document.getElementById("cartCount");
  if (cnt) cnt.textContent = n ? String(n) : "";
  bk.classList.toggle("open", s.open);
  dr.classList.toggle("open", s.open);
  document.body.classList.toggle("locked", s.open);
  if (s.open && !wasOpen) { lastFocus = lastFocus || document.activeElement; setTimeout(function () { dr.focus(); }, 50); }
  if (!s.open && wasOpen && lastFocus) { lastFocus.focus(); lastFocus = null; }
  wasOpen = s.open;
  const lines = c ? c.lines : [];
  let h = '<div class="dh"><h2 class="goldtext">YOUR CART</h2><button type="button" data-close aria-label="Close cart">×</button></div>';
  if (!c) h += '<div class="dl"><p class="empty">Loading…</p></div>';
  else if (!lines.length) h += '<div class="dl"><div class="empty"><p>Your cart is empty.</p><a href="/shop/" class="btn btn-line">Shop the collection</a></div></div>';
  else {
    h += '<div class="dl">';
    lines.forEach(function (l) {
      const dis = s.busy ? " disabled" : "";
      const cap = l.availableQuantity != null ? l.availableQuantity : 99;
      h += '<div class="line">' + (l.imageUrl ? '<img src="' + esc(l.imageUrl) + '" alt="">' : "<span></span>")
        + "<div><h4>" + esc(l.productName) + "</h4>"
        + (l.descriptionLines || []).map(function (d) { const t = descLine(d); return t ? "<small>" + esc(t) + "</small>" : ""; }).join("")
        + (l.status && l.status !== "IN_STOCK" ? '<small class="err">Not available right now</small>' : "")
        + '<div class="ctl"><button type="button" aria-label="Decrease" data-line="' + esc(l.lineItemId) + '" data-q="' + Math.max(1, l.quantity - 1) + '"' + (l.quantity <= 1 ? " disabled" : dis) + ">−</button>"
        + "<span>" + l.quantity + "</span>"
        + '<button type="button" aria-label="Increase" data-line="' + esc(l.lineItemId) + '" data-q="' + (l.quantity + 1) + '"' + (l.quantity >= cap ? " disabled" : dis) + ">+</button></div>"
        + '<button type="button" class="rm" data-remove data-line="' + esc(l.lineItemId) + '"' + dis + ">Remove</button></div>"
        + '<div class="lp">' + esc(l.linePrice) + "</div></div>";
    });
    h += "</div>";
    h += '<div class="df"><div class="row"><span>Subtotal</span><span>' + esc(c.subtotal) + "</span></div>";
    if (c.total && c.total !== c.subtotal) h += '<div class="row tot"><span>Total</span><span>' + esc(c.total) + "</span></div>";
    h += '<p class="note">Shipping and taxes calculated at checkout. 50% of proceeds go back into the ABAEZE platform.</p>';
    if (s.error) h += '<p class="err" role="alert">' + esc(s.error) + "</p>";
    h += '<button type="button" class="btn btn-gold" data-checkout' + (s.busy ? " disabled" : "") + ">Checkout</button></div>";
  }
  if (s.error && (!c || !lines.length)) h += '<p class="err" role="alert" style="padding:0 24px 20px">' + esc(s.error) + "</p>";
  dr.innerHTML = h;
});

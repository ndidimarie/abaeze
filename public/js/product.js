import { createProductDetailStore, ONE_TIME_PLAN } from "/js/wix/product-detail-store.js";
import { esc } from "/js/cart-ui.js";

const slug = new URLSearchParams(location.search).get("slug");
const root = document.getElementById("pdp");
let picked = null;
let titled = false;

if (!slug) { root.innerHTML = '<div class="state"><h3>Product not found</h3><p><a class="btn btn-line" href="/shop/">Back to the shop</a></p></div>'; }
else {
  const store = createProductDetailStore({ slug });
  root.addEventListener("click", function (e) {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.option) { picked = null; store.selectOption(b.dataset.option, b.dataset.choice); }
    else if (b.dataset.img != null) { picked = b.dataset.img; render(store.getState()); }
    else if (b.dataset.step) store.setQuantity(store.getState().quantity + Number(b.dataset.step));
    else if (b.dataset.plan) store.selectPlan(b.dataset.plan === "one" ? ONE_TIME_PLAN : b.dataset.plan);
    else if ("add" in b.dataset) store.add().catch(function () {});
  });
  root.addEventListener("input", function (e) {
    const t = e.target;
    if (t.dataset.mod) store.setModifier(t.dataset.mod, t.value);
  });

  function render(s) {
    if (!s.product) {
      root.innerHTML = s.notFound ? '<div class="state"><h3>This item isn\'t available</h3><p><a class="btn btn-line" href="/shop/">Back to the shop</a></p></div>' : '<div class="state">Loading…</div>';
      return;
    }
    const p = s.product;
    if (!titled) {
      titled = true;
      document.title = p.name + " — ABAEZE Shop";
      const tmp = document.createElement("div"); tmp.innerHTML = p.descriptionHtml || "";
      const first = (tmp.textContent || "").trim().split("\n")[0].slice(0, 155);
      if (first) document.querySelector('meta[name="description"]').setAttribute("content", first);
    }
    const gallery = (p.gallery || []).filter(Boolean);
    const mainImg = picked != null ? gallery[Number(picked)] : (s.imageUrl || gallery[0]);
    const focusedInput = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.mod : null;
    let h = '<div class="pdp"><div>'
      + '<div class="main">' + (mainImg ? '<img src="' + esc(mainImg) + '" alt="' + esc(p.name) + '">' : "") + "</div>";
    if (gallery.length > 1) {
      h += '<div class="thumbs">' + gallery.slice(0, 10).map(function (g, i) {
        return '<button type="button" data-img="' + i + '" aria-label="Image ' + (i + 1) + '" aria-pressed="' + (g === mainImg) + '"><img src="' + esc(g) + '" alt=""></button>';
      }).join("") + "</div>";
    }
    h += '</div><div class="pinfo"><div class="eyebrow">ABAEZE · Band of Kings</div><h1>' + esc(p.name) + "</h1>"
      + '<div class="pprice">' + esc(s.price) + (s.compareAtPrice ? "<s>" + esc(s.compareAtPrice) + "</s>" : "") + "</div>"
      + (s.pricePerUnit ? '<div class="why">' + esc(s.pricePerUnit) + "</div>" : "");
    s.optionGroups.forEach(function (g) {
      const sel = g.choices.filter(function (c) { return c.selected; })[0];
      h += "<fieldset><legend>" + esc(g.name) + (sel ? "<em>" + esc(sel.name) + "</em>" : "") + '</legend><div class="opts">';
      g.choices.forEach(function (c) {
        const off = !c.inStock || !c.exists;
        if (g.isColor && c.colorCode) h += '<button type="button" class="opt sw" style="background:' + esc(c.colorCode) + '" title="' + esc(c.name) + '" aria-label="' + esc(c.name) + '" data-option="' + esc(g.id) + '" data-choice="' + esc(c.choiceId) + '" aria-pressed="' + c.selected + '"' + (off ? " disabled" : "") + "></button>";
        else h += '<button type="button" class="opt" data-option="' + esc(g.id) + '" data-choice="' + esc(c.choiceId) + '" aria-pressed="' + c.selected + '"' + (off ? " disabled" : "") + ">" + esc(c.name) + "</button>";
      });
      h += "</div></fieldset>";
    });
    (p.modifiers || []).forEach(function (m) {
      if (m.type === "choices") {
        h += "<fieldset><legend>" + esc(m.name || m.title) + '</legend><div class="opts">' + (m.choices || []).map(function (c) {
          return '<button type="button" class="opt" data-mod-choice data-modkey="' + esc(m.key) + '" data-modval="' + esc(c.key) + '" aria-pressed="' + (s.modifierValues[m.key] === c.key) + '">' + esc(c.name || c.key) + "</button>";
        }).join("") + "</div></fieldset>";
      } else if (m.type === "text") {
        h += "<fieldset><legend>" + esc(m.name || m.title) + '</legend><input data-mod="' + esc(m.key) + '" value="' + esc(s.modifierValues[m.key] || "") + '"' + (m.maxChars ? ' maxlength="' + m.maxChars + '"' : "") + ' style="width:100%;padding:12px;background:var(--panel);color:var(--cream);border:1px solid var(--line);font:inherit"></fieldset>';
      }
    });
    if (s.plans && s.plans.length) {
      h += '<fieldset><legend>Purchase</legend><div class="opts">' + (p.allowOneTimePurchase ? '<button type="button" class="opt" data-plan="one" aria-pressed="' + !s.subscriptionPlanId + '">One-time</button>' : "")
        + s.plans.map(function (pl) { return '<button type="button" class="opt" data-plan="' + esc(pl.id) + '" aria-pressed="' + pl.selected + '">' + esc(pl.name) + " · " + esc(pl.price) + "</button>"; }).join("") + "</div></fieldset>";
    }
    h += '<div class="buy"><div class="qty"><button type="button" data-step="-1" aria-label="Decrease"' + (s.quantity <= 1 ? " disabled" : "") + '>−</button><span>' + s.quantity + '</span><button type="button" data-step="1" aria-label="Increase"' + (s.quantity >= s.maxQuantity ? " disabled" : "") + '>+</button></div>'
      + '<button type="button" class="btn btn-gold" data-add' + (s.canAdd && !s.adding ? "" : " disabled") + ">" + (s.adding ? "Adding…" : s.isPreorder ? "Pre-order" : "Add to cart") + "</button></div>";
    if (s.blockedReason && !s.canAdd) h += '<p class="why">' + esc(s.blockedReason) + "</p>";
    if (s.isPreorder && s.preorderMessage) h += '<p class="why">' + esc(s.preorderMessage) + "</p>";
    if (s.remaining != null && s.remaining > 0 && s.remaining <= 5) h += '<p class="why">Only ' + s.remaining + " left</p>";
    if (s.error) h += '<p class="err" role="alert">' + esc(s.error) + "</p>";
    h += '<div class="give sm"><b class="goldtext">50%</b><span>of proceeds go back into building the ABAEZE platform.</span></div>';
    if (p.descriptionHtml) h += '<div class="desc">' + p.descriptionHtml + "</div>";
    (p.infoSections || []).forEach(function (sec) { h += "<details><summary>" + esc(sec.title) + "</summary><div>" + (sec.html || "") + "</div></details>"; });
    h += "</div></div>";
    root.innerHTML = h;
    if (focusedInput) { const el = root.querySelector('[data-mod="' + focusedInput + '"]'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }
  }
  root.addEventListener("click", function (e) {
    const b = e.target.closest("button[data-mod-choice]");
    if (b) store.setModifier(b.dataset.modkey, b.dataset.modval);
  });
  store.subscribe(render);
  render(store.getState());
  store.start();
}

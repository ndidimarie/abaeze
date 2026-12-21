// Contact form: a Wix Form ("ABAEZE Contact"), saved to Wix Contacts.
import { createFormStore, FORM_ERROR } from "/js/wix/form-store.js";

var FORM_ID = "860d7806-039a-4491-89ee-36ef2b191d11";
var formEl = document.getElementById("contactForm");
var fieldsEl = formEl.querySelector(".lf-fields");
var btn = formEl.querySelector("button");
var formErr = document.getElementById("contactError");
var thanks = document.getElementById("contactThanks");
var built = false;

function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

function build(s) {
  var html = "";
  s.form.fields.forEach(function (f) {
    if (f.hidden) return;
    var id = "lf-" + f.target;
    var label = '<label for="' + id + '">' + esc(f.label) + (f.required ? "" : ' <span class="opt">(optional)</span>') + "</label>";
    var control;
    if (f.control === "select" || f.control === "radio") {
      control = '<select id="' + id + '" name="' + esc(f.target) + '"' + (f.required ? " required" : "") + '><option value="">Choose one</option>' +
        f.choices.map(function (c) { return '<option value="' + esc(c.value) + '">' + esc(c.label) + "</option>"; }).join("") + "</select>";
    } else if (f.control === "textarea" || f.identifier === "TEXT_AREA") {
      control = '<textarea id="' + id + '" name="' + esc(f.target) + '" placeholder="' + esc(f.placeholder || f.label) + '"' + (f.required ? " required" : "") + '></textarea>';
    } else {
      control = '<input id="' + id + '" name="' + esc(f.target) + '" type="' + (f.control === "email" ? "email" : "text") + '" placeholder="' + esc(f.placeholder || f.label) + '"' +
        (f.required ? " required" : "") + (f.control === "email" ? ' autocomplete="email"' : f.identifier === "CONTACTS_FIRST_NAME" ? ' autocomplete="given-name"' : "") + ">";
    }
    html += '<div class="lf-field">' + label + control + '<p class="lf-err" role="alert" data-for="' + esc(f.target) + '"></p></div>';
  });
  fieldsEl.innerHTML = html;
  if (s.form.submitText) btn.textContent = s.form.submitText;
  built = true;
}

function render(s) {
  if (s.outcome) {
    if (s.outcome.url) { location.href = s.outcome.url; return; }
    formEl.style.display = "none";
    formErr.textContent = "";
    thanks.textContent = s.outcome.message || "Thanks. Your message is in, and we'll get back to you soon.";
    thanks.style.display = "block";
    return;
  }
  if (!s.form) { btn.disabled = true; formErr.textContent = s.errors[FORM_ERROR] || ""; return; }
  if (s.closed) {
    formEl.style.display = "none";
    thanks.textContent = s.form.disabledMessage || "The contact form is closed for now.";
    thanks.style.display = "block";
    return;
  }
  if (!built) build(s);
  fieldsEl.querySelectorAll(".lf-err").forEach(function (p) {
    var t = p.getAttribute("data-for"), e = s.errors[t] || "";
    p.textContent = e;
    var input = formEl.querySelector('[name="' + t + '"]');
    if (input) { if (e) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid"); }
  });
  formErr.textContent = s.errors[FORM_ERROR] || "";
  btn.disabled = !!s.loading;
  btn.setAttribute("aria-busy", s.loading ? "true" : "false");
}

var store = createFormStore({ formId: FORM_ID });
store.subscribe(render);
render(store.getState());
store.start();

formEl.addEventListener("input", function (e) { if (e.target.name) store.setValue(e.target.name, e.target.value); });
formEl.addEventListener("change", function (e) { if (e.target.name) store.setValue(e.target.name, e.target.value); });
formEl.addEventListener("focusout", function (e) { if (e.target.name && e.target.value) store.validate(e.target.name); });
formEl.addEventListener("submit", function (e) { store.submit(e); });
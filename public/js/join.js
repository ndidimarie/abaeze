// ABAEZE early-access sign-up: a Wix Form (fields mapped to Wix Contacts), rendered from its schema.
import { createFormStore, FORM_ERROR } from "/js/wix/form-store.js";

var FORM_ID = "752bc0c5-75c1-40c4-8df6-5e0fd3f50e38";
var formEl = document.getElementById("joinForm");
var fieldsEl = formEl.querySelector(".jf-fields");
var btn = formEl.querySelector("button");
var formErr = document.getElementById("joinError");
var thanks = document.getElementById("joinThanks");
var built = false;

function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function inputType(c) { return { email: "email", url: "url", phone: "tel", number: "number", date: "date", time: "time", datetime: "datetime-local" }[c] || "text"; }

function build(s) {
  var html = "";
  s.form.fields.forEach(function (f) {
    var id = "jf-" + f.target;
    html += '<div class="jf-field">' +
      '<label class="sr" for="' + id + '">' + esc(f.label) + (f.required ? " (required)" : "") + "</label>" +
      '<input id="' + id + '" name="' + esc(f.target) + '" type="' + inputType(f.control) + '" placeholder="' +
      esc(f.placeholder || f.label) + (f.required ? "" : " (optional)") + '"' + (f.required ? " required" : "") +
      (f.control === "email" ? ' autocomplete="email"' : f.identifier === "CONTACTS_FIRST_NAME" ? ' autocomplete="given-name"' : "") + ">" +
      '<p class="jf-err" role="alert" data-for="' + esc(f.target) + '"></p></div>';
  });
  fieldsEl.innerHTML = html;
  if (s.form.submitText) btn.textContent = s.form.submitText;
  built = true;
}

function render(s) {
  if (s.outcome) {
    if (s.outcome.url) { if (s.outcome.newTab) window.open(s.outcome.url, "_blank"); else location.href = s.outcome.url; return; }
    formEl.style.display = "none";
    formErr.textContent = "";
    thanks.textContent = s.outcome.message || "Welcome to the Band of Kings. We'll be in touch.";
    thanks.style.display = "block";
    return;
  }
  if (!s.form) {
    btn.disabled = true;
    formErr.textContent = s.errors[FORM_ERROR] || "";
    return;
  }
  if (s.closed) {
    formEl.style.display = "none";
    thanks.textContent = s.form.disabledMessage || "Early access sign-ups are closed for now.";
    thanks.style.display = "block";
    return;
  }
  if (!built) build(s);
  fieldsEl.querySelectorAll(".jf-err").forEach(function (p) {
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
formEl.addEventListener("focusout", function (e) { if (e.target.name && e.target.value) store.validate(e.target.name); });
formEl.addEventListener("submit", function (e) { store.submit(e); });
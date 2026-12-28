/* Local replacement for the few helpers these pages used from https://yexex.github.io/js-addons/addons.js.
 * elem(selector) returns the element, or the list when several match; val/attr/html read or write a value. */
(function () {
  "use strict";
  window.elem = function (selector) {
    var list = document.querySelectorAll(selector);
    return list.length > 1 ? list : list[0] || null;
  };
  function add(name, fn) {
    if (!(name in Element.prototype)) Object.defineProperty(Element.prototype, name, { value: fn, configurable: true, writable: true });
  }
  if (!Storage.prototype.includes) Storage.prototype.includes = function (k) { return this.getItem(k) !== null; };
  add("val", function (v) { if (v === undefined) return this.value; this.value = v === null ? "" : v; return this; });
  add("attr", function (k, v) { if (v === undefined) return this.getAttribute(k); this.setAttribute(k, v); return this; });
  add("css", function (k, v) { if (typeof k === "object") { Object.assign(this.style, k); return this; } if (v === undefined) return getComputedStyle(this).getPropertyValue(k); this.style.setProperty(k, v); return this; });
  var nativeSubmit = HTMLFormElement.prototype.submit;
  HTMLFormElement.prototype.submit = function (fn) {
    if (typeof fn === "function") { this.addEventListener("submit", fn); return this; }
    return nativeSubmit.call(this);
  };
  add("html", function (v) { if (v === undefined) return this.innerHTML; this.innerHTML = v; return this; });
})();

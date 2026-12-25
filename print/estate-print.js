/*! @ploutosservices/estate-print 1.1.0 | source 10058aa | Apache-2.0 | see NOTICE */
(function() {
  "use strict";
  var ID = "estate-print-corners";
  var BOX = "font-family: system-ui, sans-serif; font-size: 8pt; color: rgb(71 85 105);";
  function text(sel) {
    var el = document.querySelector(sel);
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function quoted(s) {
    return '"' + s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ") + '"';
  }
  function corners() {
    var tenant = text(".estate-bar-context") || text(".estate-bar-app");
    var title = text("h1") || document.title;
    var bar = document.querySelector(".estate-bar");
    var who = bar ? (bar.getAttribute("data-estate-print-who") || "").trim() : "";
    var when = (/* @__PURE__ */ new Date()).toLocaleString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
    var left = [tenant, title].filter(Boolean).join(" \xB7 ");
    var printed = "Printed " + when + (who ? " by " + who : "");
    return "@page { @top-left { content: " + quoted(left) + "; " + BOX + " } @top-right { content: " + quoted(location.href) + "; " + BOX + " } @bottom-left { content: " + quoted(printed) + "; " + BOX + " } }";
  }
  var PORTRAIT = "180mm";
  function tooWide() {
    var probe = document.createElement("div");
    probe.style.cssText = "position:absolute;visibility:hidden;width:" + PORTRAIT;
    document.body.appendChild(probe);
    var sheet = probe.getBoundingClientRect().width;
    probe.remove();
    var tables = document.querySelectorAll(".estate-table");
    for (var i = 0; i < tables.length; i++) {
      var t = tables[i];
      if (!t.getClientRects().length) continue;
      var was = t.style.width;
      t.style.width = "min-content";
      var narrowest = t.getBoundingClientRect().width;
      t.style.width = was;
      if (narrowest > sheet) return true;
    }
    return false;
  }
  window.addEventListener("beforeprint", function() {
    var style = document.getElementById(ID);
    if (!style) {
      style = document.createElement("style");
      style.id = ID;
      document.head.appendChild(style);
    }
    style.textContent = corners() + (tooWide() ? " @page { size: landscape; }" : "");
  });
  window.addEventListener("afterprint", function() {
    var style = document.getElementById(ID);
    if (style) style.remove();
  });
})();

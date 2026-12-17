(function () {
  "use strict";
  var G = window.GUIDE;
  var UI = {
    ar: {
      skip: "تخطي إلى المحتوى", brandSub: "دليل القالب", search: "ابحث عن أي إعداد… مثل: لون القضيب",
      start: "ابدأ هنا", sections: "الأقسام", main: "الأقسام الرئيسية", all: "كل الأقسام", themeSet: "إعدادات القالب",
      settings: "إعداد", controls: "التحكمات", what: "ما هذا القسم؟", setup: "كيف تضبطه", tips: "نصائح",
      def: "الافتراضي", options: "الخيارات", range: "المدى", unit: "الوحدة", upTo: "الحد الأقصى", items: "عنصر",
      on: "مفعّل", off: "معطّل", empty: "فارغ", none: "لا توجد نتائج", showWhen: "يظهر عند تفعيل", copied: "تم نسخ الرابط",
      home: "الرئيسية", browse: "تصفح الأقسام", browseSub: "اختر قسماً لترى كل تحكماته", themeSub: "الألوان والخطوط والهيدر والفوتر وشاشة الترحيب",
      updated: "يُولَّد هذا المرجع تلقائياً من ملفات إعدادات القالب نفسه، فهو يطابق القالب دائماً.", fields: "حقول كل عنصر", step: "الخطوات"
    },
    en: {
      skip: "Skip to content", brandSub: "Theme guide", search: "Search any setting… e.g. rail colour",
      start: "Start here", sections: "Sections", main: "Main sections", all: "All sections", themeSet: "Theme settings",
      settings: "settings", controls: "Controls", what: "What is this section?", setup: "How to set it up", tips: "Tips",
      def: "Default", options: "Options", range: "Range", unit: "Unit", upTo: "up to", items: "items",
      on: "On", off: "Off", empty: "empty", none: "No results", showWhen: "Shown when this is on:", copied: "Link copied",
      home: "Home", browse: "Browse sections", browseSub: "Pick a section to see all of its controls", themeSub: "Colors, fonts, header, footer and the welcome loader",
      updated: "This reference is generated from the theme’s own settings files, so it always matches the theme.", fields: "Fields of each item", step: "Steps"
    }
  };
  var MAIN = ["hero", "clothing-rail", "product-customizer", "countdown", "gallery"];
  var lang = "ar", D = null, flat = [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var main = $("#main"), side = $("#side");

  function t(k) { return UI[lang][k] || k; }
  function L(o) { return (o && (o[lang] || o.en || o.ar)) || ""; }
  function h(tag, attrs) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "class") e.className = attrs[k];
      else if (k === "text") e.textContent = attrs[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null || c === false) continue;
      if (Array.isArray(c)) { c.forEach(function (x) { e.appendChild(x); }); continue; }
      e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return e;
  }
  function norm(s) { return String(s || "").toLowerCase().replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[_\-]+/g, " ").replace(/colou?r/g, "colour").replace(/(^|\s)الرف(?=\s|$)/g, "$1القضيب"); }

  /* ---------------- data ---------------- */
  function indexSettings(list, base, path, out) {
    list.forEach(function (s) {
      out.push({ s: s, base: base, path: path, key: norm(s.l.ar + " " + s.l.en + " " + s.id) });
      if (s.s) indexSettings(s.s, base, path.concat([s]), out);
    });
  }
  function buildIndex() {
    D.sections.forEach(function (sec) { indexSettings(sec.settings, { type: "s", key: sec.key, name: sec.name }, [], flat); });
    D.theme.forEach(function (th) {
      th.groups.forEach(function (g) { indexSettings(g.settings, { type: "t", key: th.key, name: { ar: th.name.ar + " › " + g.name.ar, en: th.name.en + " › " + g.name.en } }, [], flat); });
    });
  }

  /* ---------------- control rendering ---------------- */
  function optLabel(s, v) {
    for (var i = 0; s.o && i < s.o.length; i++) if (String(s.o[i].v) === String(v)) return L(s.o[i].l);
    return String(v);
  }
  function defaultNode(s) {
    if (!("d" in s)) return null;
    var d = s.d;
    if (s.t === "checkbox") return h("span", null, h("b", { text: t("def") + ": " }), d === true || d === "true" || d === 1 || d === "1" ? t("on") : t("off"));
    if (s.t === "color") return h("span", null, h("b", { text: t("def") + ": " }), h("i", { class: "sw", style: "background:" + String(d).replace(/[^#\w(),.% -]/g, "") }), String(d));
    if (s.t === "select") return h("span", null, h("b", { text: t("def") + ": " }), optLabel(s, d));
    var v = String(d);
    if (!v) return null;
    if (v.length > 70) v = v.slice(0, 70) + "…";
    return h("span", null, h("b", { text: t("def") + ": " }), v);
  }
  function viText(s, siblings) {
    var keys = Object.keys(s.vi || {});
    if (!keys.length) return null;
    var k = keys[0], ref = null;
    (siblings || []).forEach(function (x) { if (x.id === k) ref = x; });
    return h("div", { class: "vi" }, t("showWhen") + " ", h("b", { text: ref ? L(ref.l) : k }));
  }
  function control(s, siblings) {
    var ty = G.types[s.t] || { ar: s.t, en: s.t, h: { ar: "", en: "" } };
    var el = h("div", { class: "ctl", id: "c-" + s.id });
    el.appendChild(h("div", { class: "ch" },
      h("span", { class: "cl", text: L(s.l) }),
      h("span", { class: "ty", text: L(ty) }),
      h("button", { class: "id", type: "button", title: "copy link", text: s.id, onclick: function () { copyLink(s.id); } })
    ));
    var how = ["checkbox", "text", "number", "textarea"].indexOf(s.t) >= 0 ? "" : L(ty.h);
    if (how) el.appendChild(h("p", { class: "cb", text: how }));
    if (s.i && L(s.i)) el.appendChild(h("p", { class: "cb", text: L(s.i) }));
    var meta = h("div", { class: "meta" });
    var dn = defaultNode(s);
    if (dn) meta.appendChild(dn);
    if (s.t === "range" || s.t === "number") {
      if ("min" in s || "max" in s) meta.appendChild(h("span", null, h("b", { text: t("range") + ": " }), (s.min != null ? s.min : "") + " – " + (s.max != null ? s.max : "") + (s.u ? " " + s.u : "") + (s.step ? "  (step " + s.step + ")" : "")));
    }
    if (s.mx) meta.appendChild(h("span", null, h("b", { text: t("upTo") + " " }), s.mx + " " + t("items")));
    if (meta.childNodes.length) el.appendChild(meta);
    if (s.o && s.o.length) {
      var chips = h("div", { class: "chips", "aria-label": t("options") });
      s.o.forEach(function (o) { chips.appendChild(h("span", { class: "chip" + (String(o.v) === String(s.d) ? " d" : ""), text: L(o.l) })); });
      el.appendChild(chips);
    }
    var vi = viText(s, siblings);
    if (vi) el.appendChild(vi);
    if (s.s && s.s.length) {
      var nest = h("details", { class: "nest" }, h("summary", { text: t("fields") + " (" + s.s.length + ")" }));
      s.s.forEach(function (c) { nest.appendChild(control(c, s.s)); });
      el.appendChild(nest);
    }
    return el;
  }
  function copyLink(id) {
    var url = location.href.split("#")[0] + location.hash.split("/").slice(0, 3).join("/") + "/" + id;
    try { navigator.clipboard.writeText(url); toast(t("copied")); } catch (e) { location.hash = location.hash.split("/").slice(0, 3).join("/") + "/" + id; }
  }
  function toast(msg) {
    var x = h("div", { text: msg, style: "position:fixed;bottom:24px;inset-inline:0;margin:auto;width:max-content;background:var(--ink);color:var(--bg);padding:8px 18px;border-radius:999px;z-index:90;font-size:14px" });
    document.body.appendChild(x); setTimeout(function () { x.remove(); }, 1600);
  }
  function group(title, count, ctrls, open) {
    var d = h("details", { class: "grp" }, h("summary", null, title, h("span", { class: "c", text: String(count) })), h("div", { class: "ctrls" }, ctrls));
    if (open) d.open = true;
    return d;
  }

  /* ---------------- pages ---------------- */
  function secByKey(k) { return D.sections.filter(function (s) { return s.key === k; })[0]; }
  function sortedSections() {
    return D.sections.slice().sort(function (a, b) { return L(a.name).localeCompare(L(b.name), lang); });
  }
  function pageStart() {
    var g = G.start, wrap = h("div");
    wrap.appendChild(h("h1", { text: L(g.title) }));
    wrap.appendChild(h("p", { class: "lead", text: L(g.lead) }));
    var ol = h("ol", { class: "steps" });
    g.steps.forEach(function (s) { ol.appendChild(h("li", null, h("div", null, h("b", { text: L(s.t) }), h("span", { text: L(s.b) })))); });
    wrap.appendChild(ol);
    wrap.appendChild(h("h2", { text: L(g.how.title) }));
    var tips = h("div", { class: "tips" });
    g.how.items.forEach(function (i) { tips.appendChild(h("div", { class: "tip", text: L(i) })); });
    wrap.appendChild(tips);
    wrap.appendChild(h("h2", { text: t("browse") }));
    wrap.appendChild(h("p", { class: "lead", text: t("browseSub") }));
    var cards = h("div", { class: "cards" });
    MAIN.forEach(function (k) {
      var s = secByKey(k); if (!s) return;
      cards.appendChild(h("a", { class: "tile", href: "#/s/" + k }, h("b", null, h("span", { class: "star", text: "★" }), L(s.name)), h("span", { text: s.n + " " + t("settings") })));
    });
    D.theme.forEach(function (th) { cards.appendChild(h("a", { class: "tile", href: "#/t/" + th.key }, h("b", { text: L(th.name) }), h("span", { text: t("themeSet") }))); });
    wrap.appendChild(cards);
    var th = G.theme;
    ["loader", "speed"].forEach(function (k) { wrap.appendChild(h("h2", { text: L(th[k].title) })); wrap.appendChild(h("div", { class: "card", text: L(th[k].b) })); });
    wrap.appendChild(h("p", { class: "foot", text: t("updated") }));
    return wrap;
  }
  function pageSection(key, focus) {
    var sec = secByKey(key);
    if (!sec) return h("p", { text: t("none") });
    var wrap = h("div"), guide = G.sections[key];
    wrap.appendChild(h("div", { class: "crumbs" }, h("a", { href: "#/start", text: t("home") }), " › " + t("sections")));
    wrap.appendChild(h("h1", null, MAIN.indexOf(key) >= 0 ? h("span", { class: "star", text: "★" }) : null, L(sec.name)));
    wrap.appendChild(h("p", { class: "lead" }, h("span", { class: "pill", text: sec.n + " " + t("settings") }), h("code", { class: "id", text: "sections/" + key })));
    if (guide) {
      wrap.appendChild(h("h2", { text: t("what") }));
      wrap.appendChild(h("div", { class: "what", text: L(guide.what) }));
      wrap.appendChild(h("h2", { text: t("setup") }));
      var ol = h("ol", { class: "steps" });
      guide.steps.forEach(function (s) { ol.appendChild(h("li", null, h("div", { text: L(s) }))); });
      wrap.appendChild(ol);
      if (guide.tips && guide.tips.length) {
        wrap.appendChild(h("h2", { text: t("tips") }));
        var tp = h("div", { class: "tips" });
        guide.tips.forEach(function (x) { tp.appendChild(h("div", { class: "tip", text: L(x) })); });
        wrap.appendChild(tp);
      }
    }
    wrap.appendChild(h("h2", { text: t("controls") }));
    ["content", "style", "motion", "vis"].forEach(function (g, gi) {
      var items = sec.settings.filter(function (s) { return s.g === g; });
      if (!items.length) return;
      var holders = items.map(function (s) { return control(s, sec.settings); });
      var open = g === "content" || !!(focus && items.some(function (s) { return JSON.stringify(s).indexOf('"id":"' + focus + '"') >= 0; }));
      wrap.appendChild(group(L(G.groups[g]), items.length, holders, open));
    });
    return wrap;
  }
  function pageTheme(key, focus) {
    var th = D.theme.filter(function (x) { return x.key === key; })[0];
    if (!th) return h("p", { text: t("none") });
    var wrap = h("div");
    wrap.appendChild(h("div", { class: "crumbs" }, h("a", { href: "#/start", text: t("home") }), " › " + t("themeSet")));
    wrap.appendChild(h("h1", { text: L(th.name) }));
    var total = th.groups.reduce(function (n, g) { return n + g.settings.length; }, 0);
    wrap.appendChild(h("p", { class: "lead" }, h("span", { class: "pill", text: total + " " + t("settings") }), h("code", { class: "id", text: key + ".schema.json" })));
    th.groups.forEach(function (g, i) {
      var open = i === 0 || !!(focus && JSON.stringify(g).indexOf('"id":"' + focus + '"') >= 0);
      wrap.appendChild(group(L(g.name), g.settings.length, g.settings.map(function (s) { return control(s, g.settings); }), open));
    });
    return wrap;
  }

  /* ---------------- nav + routing ---------------- */
  function buildNav(cur) {
    side.textContent = "";
    var link = function (href, label, count, star) {
      var a = h("a", { href: href }, h("span", null, star ? h("span", { class: "star", text: "★" }) : null, label), count != null ? h("span", { class: "c", text: String(count) }) : null);
      if (href === cur) a.setAttribute("aria-current", "page");
      return a;
    };
    side.appendChild(link("#/start", t("start")));
    side.appendChild(h("h3", { text: t("main") }));
    MAIN.forEach(function (k) { var s = secByKey(k); if (s) side.appendChild(link("#/s/" + k, L(s.name), s.n, true)); });
    side.appendChild(h("h3", { text: t("themeSet") }));
    D.theme.forEach(function (th) { side.appendChild(link("#/t/" + th.key, L(th.name))); });
    side.appendChild(h("h3", { text: t("all") }));
    sortedSections().forEach(function (s) { if (MAIN.indexOf(s.key) < 0) side.appendChild(link("#/s/" + s.key, L(s.name), s.n)); });
  }
  function route() {
    var p = (location.hash || "#/start").replace(/^#\/?/, "").split("/");
    var page = p[0] || "start", key = p[1], focus = p[2];
    var node, cur;
    if (page === "s" && key) { node = pageSection(key, focus); cur = "#/s/" + key; }
    else if (page === "t" && key) { node = pageTheme(key, focus); cur = "#/t/" + key; }
    else { node = pageStart(); cur = "#/start"; }
    main.textContent = ""; main.appendChild(node);
    buildNav(cur);
    document.title = (node.querySelector("h1") ? node.querySelector("h1").textContent + " · " : "") + (lang === "ar" ? "دليل قالب أتيليه" : "Atelier Theme Guide");
    document.body.classList.remove("nav");
    $("#menu").setAttribute("aria-expanded", "false");
    if (focus) {
      var el = document.getElementById("c-" + focus);
      if (el) {
        for (var d = el.parentElement; d; d = d.parentElement) if (d.tagName === "DETAILS") d.open = true;
        requestAnimationFrame(function () { el.scrollIntoView({ block: "center" }); el.classList.add("flash"); });
      }
    } else window.scrollTo(0, 0);
  }

  /* ---------------- language ---------------- */
  function setLang(l, keepRoute) {
    lang = l;
    document.documentElement.lang = l; document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
    document.querySelectorAll("[data-i]").forEach(function (e) { e.textContent = t(e.dataset.i); });
    $("#q").placeholder = t("search");
    try { localStorage.setItem("at-guide-lang", l); } catch (e) {}
    if (!keepRoute) route();
  }

  /* ---------------- search ---------------- */
  var res = $("#results"), q = $("#q"), sel = -1, hits = [];
  function search(v) {
    var n = norm(v).trim();
    res.textContent = ""; sel = -1; hits = [];
    if (!n) { res.hidden = true; return; }
    var words = n.split(/\s+/);
    hits = flat.filter(function (f) { return words.every(function (w) { return f.key.indexOf(w) >= 0; }); }).slice(0, 16);
    if (!hits.length) { res.appendChild(h("li", { class: "none", text: t("none") })); res.hidden = false; return; }
    hits.forEach(function (f, i) {
      var li = h("li", { role: "option", "data-i": i, onclick: function () { go(f); } },
        h("span", { class: "rl", text: L(f.s.l) }),
        h("span", { class: "rp", text: L(f.base.name) + (f.path.length ? " › " + f.path.map(function (p) { return L(p.l); }).join(" › ") : "") }));
      res.appendChild(li);
    });
    res.hidden = false;
  }
  function go(f) {
    var id = f.path.length ? f.s.id : f.s.id;
    location.hash = "#/" + f.base.type + "/" + f.base.key + "/" + id;
    res.hidden = true; q.blur();
    if (location.hash === "#/" + f.base.type + "/" + f.base.key + "/" + id) route();
  }
  function mark(i) {
    var items = res.querySelectorAll("li[role=option]");
    items.forEach(function (x, k) { x.setAttribute("aria-selected", String(k === i)); });
    if (items[i]) items[i].scrollIntoView({ block: "nearest" });
  }
  q.addEventListener("input", function () { search(q.value); });
  q.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(sel + 1, hits.length - 1); mark(sel); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(sel - 1, 0); mark(sel); }
    else if (e.key === "Enter" && hits.length) { go(hits[Math.max(sel, 0)]); }
    else if (e.key === "Escape") { res.hidden = true; q.blur(); }
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".search")) res.hidden = true; });
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && !/input|textarea/i.test((e.target.tagName || ""))) { e.preventDefault(); q.focus(); }
  });
  window.addEventListener("beforeprint", function () { document.querySelectorAll("details").forEach(function (d) { d.open = true; }); });

  /* ---------------- boot ---------------- */
  document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.lang); }); });
  $("#menu").addEventListener("click", function () { var o = document.body.classList.toggle("nav"); this.setAttribute("aria-expanded", String(o)); });
  $("#scrim").addEventListener("click", function () { document.body.classList.remove("nav"); });
  window.addEventListener("hashchange", route);

  var saved = null; try { saved = localStorage.getItem("at-guide-lang"); } catch (e) {}
  if (!saved && navigator.language && navigator.language.toLowerCase().indexOf("ar") !== 0) saved = "en";
  fetch("data.json").then(function (r) { return r.json(); }).then(function (d) {
    D = d; buildIndex();
    setLang(saved === "en" ? "en" : "ar", true);
    route();
  }).catch(function (e) { main.textContent = "Could not load the guide: " + e; if (window.console) console.error(e); });
})();

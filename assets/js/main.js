// ahrend.cloud – kleine Helfer ohne Frameworks:
// Modus-Schalter, Handy-Menü, Konfig-Tabs, Kopieren, TOC + Lesefortschritt, E-Mail.
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.remove("no-js");

  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (e) { return null; }
  }

  // ---------- Modus ----------
  function currentTheme() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      store("theme", next);
    });
  });

  // ---------- Handy-Menü ----------
  var menuBtn = document.querySelector("[data-menu-toggle]");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }

  // ---------- Konfig-Tabs (Tastatur: Pfeile, Pos1, Ende) ----------
  document.querySelectorAll("[data-konfig]").forEach(function (box) {
    var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") n = tabs[0];
        if (e.key === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  });

  // ---------- Kopieren ----------
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); resolve(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    var label = btn.querySelector("[data-copy-label]");
    var original = label ? label.textContent : "";
    btn.addEventListener("click", function () {
      var src = document.getElementById(btn.getAttribute("data-copy"));
      if (!src) return;
      var text = src.getAttribute("data-copy-text") || src.textContent;
      copyText(text.replace(/\s+$/, "")).then(function () {
        btn.classList.add("is-copied");
        if (label) label.textContent = btn.getAttribute("data-copied") || original;
        setTimeout(function () {
          btn.classList.remove("is-copied");
          if (label) label.textContent = original;
        }, 1600);
      });
    });
  });

  // ---------- Inhaltsverzeichnis + Lesefortschritt ----------
  var article = document.querySelector("[data-article]");
  var bar = document.querySelector(".progress__bar");
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a[href^='#']"));
  var headings = tocLinks.map(function (a) {
    return document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1)));
  });

  function onScroll() {
    if (article && bar) {
      var rect = article.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var pct = total > 0 ? Math.min(100, Math.max(0, (-rect.top / total) * 100)) : 100;
      bar.style.width = pct + "%";
    }
    if (tocLinks.length) {
      var active = -1;
      for (var i = 0; i < headings.length; i++) {
        if (headings[i] && headings[i].getBoundingClientRect().top < 120) active = i;
      }
      tocLinks.forEach(function (a) { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
      if (active >= 0) {
        // gleiche Überschrift kann in Desktop- und Handy-TOC stehen
        var href = tocLinks[active].getAttribute("href");
        tocLinks.forEach(function (a) {
          if (a.getAttribute("href") === href) { a.classList.add("is-active"); a.setAttribute("aria-current", "location"); }
        });
      }
    }
  }
  if (article || tocLinks.length) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(function () { onScroll(); ticking = false; }); ticking = true; }
    }, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }
  // Handy-TOC schließt nach Auswahl
  document.querySelectorAll(".toc-mobile a").forEach(function (a) {
    a.addEventListener("click", function () {
      var d = a.closest("details"); if (d) d.open = false;
    });
  });

  // ---------- Suche (Index liegt auf der Seite selbst, wird beim ersten Öffnen geladen) ----------
  var dlg = document.getElementById("search");
  if (dlg && typeof dlg.showModal === "function") {
    var input = document.getElementById("search-input");
    var list = document.getElementById("search-results");
    var status = document.getElementById("search-status");
    var index = null, loading = null, active = -1, timer = null;

    function norm(s) {
      return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    }
    function esc(s) {
      return (s || "").replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    }
    function mark(text, words) {
      var out = esc(text);
      words.forEach(function (w) {
        if (w.length < 2) return;
        var re = new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
        out = out.replace(re, "<mark>$1</mark>");
      });
      return out;
    }
    function snippet(item, words) {
      var text = item.d || "";
      var x = item.x || "", nx = norm(x);
      for (var i = 0; i < words.length; i++) {
        var pos = nx.indexOf(words[i]);
        if (pos >= 0 && norm(text).indexOf(words[i]) < 0) {
          var start = Math.max(0, pos - 60);
          text = (start > 0 ? "… " : "") + x.substr(start, 180).trim() + " …";
          break;
        }
      }
      return text;
    }
    function load() {
      if (index) return Promise.resolve(index);
      if (!loading) {
        loading = fetch(dlg.getAttribute("data-search-index"))
          .then(function (r) { return r.json(); })
          .then(function (data) {
            index = data.map(function (it) {
              it._t = norm(it.t); it._d = norm(it.d); it._k = norm(it.k + " " + it.l); it._x = norm(it.x);
              return it;
            });
            return index;
          });
      }
      return loading;
    }
    function setActive(i) {
      var hits = list.querySelectorAll(".search__hit");
      hits.forEach(function (h, n) { h.classList.toggle("is-active", n === i); h.setAttribute("aria-selected", n === i ? "true" : "false"); });
      active = i;
      if (hits[i]) hits[i].scrollIntoView({ block: "nearest" });
    }
    function render() {
      var q = norm(input.value).trim();
      list.innerHTML = "";
      active = -1;
      if (!q) { status.textContent = status.getAttribute("data-hint"); return; }
      var words = q.split(/\s+/).filter(Boolean);
      load().then(function (items) {
        var results = items.map(function (it) {
          var score = 0;
          for (var i = 0; i < words.length; i++) {
            var w = words[i], s = 0;
            if (it._t.indexOf(w) >= 0) s += 10;
            if (it._k.indexOf(w) >= 0) s += 6;
            if (it._d.indexOf(w) >= 0) s += 4;
            if (it._x.indexOf(w) >= 0) s += 1;
            if (!s) return null; // alle Wörter müssen vorkommen
            score += s;
          }
          return { it: it, score: score };
        }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).slice(0, 10);
        status.textContent = results.length
          ? results.length + " " + status.getAttribute("data-count")
          : status.getAttribute("data-empty");
        results.forEach(function (r) {
          var li = document.createElement("li");
          li.innerHTML = '<a class="search__hit" role="option" href="' + esc(r.it.u) + '">' +
            '<span class="label label--acc">' + esc(r.it.l) + "</span>" +
            '<span class="search__hit-title">' + mark(r.it.t, words) + "</span>" +
            '<span class="search__hit-text">' + mark(snippet(r.it, words), words) + "</span></a>";
          list.appendChild(li);
        });
        if (results.length) setActive(0);
      }).catch(function () { status.textContent = status.getAttribute("data-empty"); });
    }
    function open() {
      if (dlg.open) return;
      dlg.showModal();
      input.focus();
      input.select();
      load().catch(function () {});
    }
    document.querySelectorAll("[data-search-open]").forEach(function (b) { b.addEventListener("click", open); });
    dlg.querySelector("[data-search-close]").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    input.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(render, 80); });
    input.addEventListener("keydown", function (e) {
      var hits = list.querySelectorAll(".search__hit");
      if (e.key === "ArrowDown" && hits.length) { e.preventDefault(); setActive((active + 1) % hits.length); }
      if (e.key === "ArrowUp" && hits.length) { e.preventDefault(); setActive((active - 1 + hits.length) % hits.length); }
      if (e.key === "Enter" && hits[active]) { e.preventDefault(); window.location.href = hits[active].href; }
    });
    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName) || "";
      var typing = /INPUT|TEXTAREA|SELECT/.test(tag) || (e.target && e.target.isContentEditable);
      if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) { e.preventDefault(); open(); }
      else if (e.key === "/" && !typing && !dlg.open) { e.preventDefault(); open(); }
    });
  }

  // ---------- E-Mail (gegen Spam-Bots verschleiert) ----------
  document.querySelectorAll("[data-mail]").forEach(function (el) {
    var parts;
    try { parts = window.atob(el.getAttribute("data-mail")).split("|"); } catch (e) { return; }
    if (parts.length !== 2) return;
    var addr = parts[1] + "@" + parts[0];
    var a = document.createElement("a");
    a.href = "mailto:" + addr;
    a.textContent = addr;
    el.textContent = "";
    el.appendChild(a);
  });
})();

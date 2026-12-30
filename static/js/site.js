// velkoprevorskypalac.eu — progressive enhancement only; every page works without this file.
(function () {
  // ---- the menu bar stays at the top once the page scrolls past it (see .site-header.sticky in site.css)
  var header = document.querySelector(".site-header"), bar = header && header.querySelector(".mainnav");
  if (header && bar) {
    var pin = function () {
      var toggle = bar.querySelector(".menu-toggle");
      header.style.setProperty("--stick", bar.offsetTop + "px");
      document.documentElement.style.setProperty("--nav-h", ((toggle && toggle.offsetHeight) || bar.offsetHeight) + "px");
    };
    pin();
    header.classList.add("sticky");
    document.documentElement.classList.add("has-sticky");
    window.addEventListener("resize", pin);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(pin);
  }

  // ---- main menu (mobile) and submenus
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("open", open);
    });
  }
  document.querySelectorAll(".sub-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var li = btn.parentElement;
      var open = !li.classList.contains("open");
      li.classList.remove("closed");
      li.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".has-sub.open").forEach(function (li) {
      li.classList.remove("open");
      var b = li.querySelector(".sub-toggle");
      if (b) b.setAttribute("aria-expanded", "false");
    });
    var li = document.activeElement && document.activeElement.closest(".has-sub");
    if (li) {
      if (document.activeElement.closest(".sub")) {
        var top = li.querySelector("a");
        if (top) top.focus();
      }
      li.classList.add("closed");  // focus stays on the item, so :focus-within would keep the submenu open; .closed holds it shut until focus leaves
    }
  });
  document.addEventListener("focusout", function (e) {
    var li = e.target.closest && e.target.closest(".has-sub.closed");
    if (li && !li.contains(e.relatedTarget)) li.classList.remove("closed");
  });
  document.addEventListener("pointerover", function (e) {  // the mouse re-opens it as usual
    var li = e.target.closest && e.target.closest(".has-sub.closed");
    if (li) li.classList.remove("closed");
  });

  // ---- images still downloading develop out of the paper tone once they arrive (see .is-loading)
  document.querySelectorAll("img.ph-img").forEach(function (img) {
    if (img.complete || img.naturalWidth) return;  // already shown (or progressively painting): leave it alone
    img.classList.add("is-loading");
    var done = function () { img.classList.remove("is-loading"); };
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  });

  // ---- room galleries: each photograph links to its 1600 px file; here it opens in a viewer instead,
  // with previous/next buttons, arrow keys, swipe, and Escape to close (native <dialog>)
  document.querySelectorAll(".room-gallery").forEach(function (list) {
    var links = Array.prototype.slice.call(list.querySelectorAll("a.g-photo"));
    if (!links.length || !window.HTMLDialogElement) return;
    var d = document.createElement("dialog"), i = 0, x0 = null;
    d.className = "viewer";
    d.innerHTML = '<button class="v-close" type="button"></button><button class="v-prev" type="button"></button>' +
      '<img alt=""><button class="v-next" type="button"></button><p class="v-count" aria-live="polite"></p>';
    var img = d.querySelector("img"), count = d.querySelector(".v-count");
    [["v-close", "data-close"], ["v-prev", "data-prev"], ["v-next", "data-next"]].forEach(function (b) {
      d.querySelector("." + b[0]).setAttribute("aria-label", list.getAttribute(b[1]));
    });
    function show(n) {
      i = (n + links.length) % links.length;
      img.onload = img.onerror = function () {
        img.style.opacity = "";
        new Image().src = links[(i + 1) % links.length].getAttribute("href");  // the next one is ready when asked for
      };
      img.src = links[i].getAttribute("href");
      img.style.opacity = img.complete ? "" : 0.35;  // the previous photograph dims until the new one is here
      img.alt = links[i].querySelector("img").alt;
      count.textContent = (i + 1) + " / " + links.length;
    }
    d.querySelector(".v-close").addEventListener("click", function () { d.close(); });
    d.querySelector(".v-prev").addEventListener("click", function () { show(i - 1); });
    d.querySelector(".v-next").addEventListener("click", function () { show(i + 1); });
    d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
    d.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(i - 1);
      else if (e.key === "ArrowRight") show(i + 1);
    });
    d.addEventListener("wheel", function (e) { if (!e.ctrlKey) e.preventDefault(); }, { passive: false });  // the page behind stays still
    // enlarged with two fingers: one finger moves the photograph then and does not turn it
    var zoomed = function () { return !!window.visualViewport && visualViewport.scale > 1.01; };
    if (window.visualViewport) visualViewport.addEventListener("resize", function () { d.style.touchAction = zoomed() ? "auto" : ""; });
    d.addEventListener("pointerdown", function (e) { x0 = e.clientX; });
    d.addEventListener("pointerup", function (e) {
      if (x0 !== null && !zoomed() && Math.abs(e.clientX - x0) > 50) show(i + (e.clientX < x0 ? 1 : -1));
      x0 = null;
    });
    d.addEventListener("close", function () { links[i].focus(); });
    document.body.appendChild(d);
    links.forEach(function (a, n) {
      a.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        show(n);
        d.showModal();
      });
    });
  });
})();

// A button whose icon or label changes (password eye, "Odesílám…", "Uloženo"…) blurs softly into its new
// state. Content-only when the button holds just elements (icon, spans), so its background stays crisp; off for reduced motion.
(function () {
  if (!window.MutationObserver || !Element.prototype.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var last = new WeakMap();
  var html = function (nodes) { return [].map.call(nodes, function (n) { return n.outerHTML || n.textContent; }).join(""); };
  new MutationObserver(function (list) {
    var seen = new Set(), now = performance.now();
    list.forEach(function (m) {
      var node = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      var b = node && node.closest("button, .btn, [role=button]");
      if (!b || seen.has(b) || now - (last.get(b) || -1e4) < 250) return;
      if (m.type === "attributes" ? m.oldValue === m.target.getAttribute(m.attributeName)
        : m.type === "characterData" ? m.oldValue === m.target.data : html(m.removedNodes) === html(m.addedNodes)) return;  // rewritten, not changed
      seen.add(b); last.set(b, now);
      var bare = [].some.call(b.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); });
      (bare ? [b] : [].slice.call(b.children)).forEach(function (t) {
        t.animate(bare ? [{ filter: "blur(1.5px)", opacity: 0.55 }, { filter: "blur(0)", opacity: 1 }]
                       : [{ filter: "blur(3px)", opacity: 0.2 }, { filter: "blur(0)", opacity: 1 }],
                  { duration: 260, easing: "cubic-bezier(.2,.7,.2,1)" });
      });
    });
  }).observe(document.body, { subtree: true, childList: true, characterData: true, characterDataOldValue: true,
      attributes: true, attributeOldValue: true, attributeFilter: ["aria-pressed", "aria-checked", "data-state"] });
})();

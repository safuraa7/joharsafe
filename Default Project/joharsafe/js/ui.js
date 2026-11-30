/* JoharSafe — shared UI helpers: icons, layout pieces, sheets, toasts. */
(function () {
  "use strict";

  var ICONS = {
    logo: '<path d="M7.2 13.6c2.6-.9 3.6-3.3 3.6-6.1M16.8 13.6c-2.6-.9-3.6-3.3-3.6-6.1" stroke-width="2.2"/><circle cx="12" cy="16.2" r="2.3" fill="currentColor" stroke="none"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8.8 21h6.4"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor" stroke="none"/>',
    play: '<path d="M8 5.2c0-.8.9-1.3 1.6-.9l10 6.8c.6.4.6 1.4 0 1.8l-10 6.8c-.7.4-1.6-.1-1.6-.9z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="7" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.4" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/>',
    speaker: '<path d="M4 9.5v5h3.6l4.9 3.8V5.7L7.6 9.5H4z"/><path d="M16 8.6a5 5 0 0 1 0 6.8M18.7 6a9 9 0 0 1 0 12"/>',
    speakerOff: '<path d="M4 9.5v5h3.6l4.9 3.8V5.7L7.6 9.5H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
    check: '<path d="M5 12.5l4.6 4.6L19 6.5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.8 2.8L16.4 9"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    xCircle: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
    chevronRight: '<path d="M9 5l7 7-7 7"/>',
    chevronLeft: '<path d="M15 5l-7 7 7 7"/>',
    chevronDown: '<path d="M5 9l7 7 7-7"/>',
    arrowRight: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
    home: '<path d="M4 10.4L12 4l8 6.4V20a1 1 0 0 1-1 1h-4.4v-6H9.4v6H5a1 1 0 0 1-1-1z"/>',
    book: '<path d="M5 4.5h8.5A3.5 3.5 0 0 1 17 8v12.5H8.5A3.5 3.5 0 0 1 5 17z"/><path d="M8.5 4.5v12.8"/>',
    chart: '<path d="M4 20V10M9.3 20V4M14.7 20v-6.5M20 20V7M3 21h18"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.3 9a2.8 2.8 0 1 1 4 2.5c-.8.4-1.3 1-1.3 2"/><circle cx="12" cy="17.2" r=".9" fill="currentColor" stroke="none"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.2 5.2l1.9 1.9M16.9 16.9l1.9 1.9M18.8 5.2l-1.9 1.9M7.1 16.9l-1.9 1.9"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.5 4 5.6 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.6-4-9s1.4-6.5 4-9z"/>',
    shield: '<path d="M12 3l7.5 3v5.6c0 4.2-3.1 7.6-7.5 9.4-4.4-1.8-7.5-5.2-7.5-9.4V6z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20c.7-3.5 3.6-5.4 7.2-5.4s6.5 1.9 7.2 5.4"/>',
    users: '<circle cx="9" cy="8.4" r="3.1"/><path d="M3 19.6c.5-3 2.8-4.7 6-4.7s5.5 1.7 6 4.7"/><path d="M15.6 5.8a3.1 3.1 0 0 1 0 5.6M17.4 15.3c2 .5 3.4 1.9 3.8 4.3"/>',
    lock: '<rect x="4.5" y="10" width="15" height="10.5" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/><circle cx="12" cy="15.2" r="1.1" fill="currentColor" stroke="none"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 4l3 3M14 6l2 2"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.4"/><path d="M15.4 15.4L21 21"/>',
    download: '<path d="M12 3v12M7 10.5l5 5 5-5M4 20h16"/>',
    upload: '<path d="M12 16V4M7 8.5l5-5 5 5M4 20h16"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 14h9l1-14M10 11v6M14 11v6"/>',
    print: '<path d="M7 9V3.5h10V9"/><rect x="4" y="9" width="16" height="7.5" rx="2"/><path d="M7 15.5h10v5H7z"/>',
    qr: '<rect x="3.5" y="3.5" width="6" height="6" rx="1"/><rect x="14.5" y="3.5" width="6" height="6" rx="1"/><rect x="3.5" y="14.5" width="6" height="6" rx="1"/><path d="M14.5 14.5h2.7v2.7h-2.7zM20.5 14.5h-1M20.5 20.5h-6v-1.8"/>',
    badge: '<circle cx="12" cy="8.6" r="5"/><path d="M8.7 12.6L7.2 21l4.8-2.7 4.8 2.7-1.5-8.4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".9" fill="currentColor" stroke="none"/>',
    warning: '<path d="M12 3.6L21 19.5H3z"/><path d="M12 9v4.4"/><circle cx="12" cy="16.5" r=".9" fill="currentColor" stroke="none"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.3l3.4 2"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4.5V10h-5.5"/>',
    wifi: '<path d="M2.5 8.5a15 15 0 0 1 19 0M5.5 12a10.5 10.5 0 0 1 13 0M8.5 15.4a6 6 0 0 1 7 0"/><circle cx="12" cy="19" r="1" fill="currentColor" stroke="none"/>',
    wifiOff: '<path d="M3 3l18 18"/><path d="M8.5 15.4a6 6 0 0 1 7 0M5.5 12a10.5 10.5 0 0 1 5-2.7M13.6 9.2a10.5 10.5 0 0 1 4.9 2.8M2.5 8.5a15 15 0 0 1 5-3.1M13.4 5.1a15 15 0 0 1 8.1 3.4"/><circle cx="12" cy="19" r="1" fill="currentColor" stroke="none"/>',
    eye: '<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    edit: '<path d="M4 20h4l11-11-4-4L4 16z"/><path d="M13.5 5.5l4 4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    phone: '<path d="M7.5 3.5h-2A2.5 2.5 0 0 0 3 6.3C3 14 10 21 17.7 21a2.5 2.5 0 0 0 2.8-2.5v-2l-4.3-1.4-1.9 2.1a13.8 13.8 0 0 1-5.5-5.5l2.1-1.9z"/>',
    mapPin: '<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
    building: '<path d="M4 21V7l8-3.5V21M12 21h8V10l-8-3.5"/><path d="M7 10h2M7 14h2M7 18h2M15 13h2M15 17h2"/>',
    logout: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 8l-4 4 4 4M6 12h9"/>',
    copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 5.5H6a2 2 0 0 0-2 2V16"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M4.5 17l5-5 3.5 3.5 2.5-2.5 4 4"/>',
    message: '<path d="M4 5.5h16v10H9l-5 4z"/>',
    fire: '<path d="M12.5 3c.6 3.6-2.5 4.8-2.5 7.4a2.6 2.6 0 0 0 5.2.3c0-1-.3-1.8-.8-2.6 3 1.7 4.6 4 4.6 6.8A7 7 0 0 1 5 15c0-4.5 4.6-6.9 7.5-12z"/><path d="M12 21a3.4 3.4 0 0 1-3.4-3.3c0-2 1.7-3.2 3.4-5.2 1.7 2 3.4 3.2 3.4 5.2A3.4 3.4 0 0 1 12 21z"/>',
    gas: '<path d="M5.5 17.5a4.5 4.5 0 0 1 .7-8.9A6.5 6.5 0 0 1 18.7 9a4.2 4.2 0 0 1 .8 8.3"/><path d="M8 20.5h.01M12 20.5h.01M16 20.5h.01" stroke-width="2.6"/>',
    machine: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/><rect x="3" y="20" width="18" height="1.4" rx=".7" fill="currentColor" stroke="none"/>',
    alert: '<path d="M12 3.6L21 19.5H3z"/><path d="M12 9v4.4"/><circle cx="12" cy="16.5" r=".9" fill="currentColor" stroke="none"/>',
    height: '<path d="M6 21V8l6-4 6 4v13"/><path d="M3 21h18M9 12h6M9 16h6M12 8v4"/>',
    server: '<rect x="3" y="3.5" width="18" height="6.5" rx="2"/><rect x="3" y="14" width="18" height="6.5" rx="2"/><path d="M7 6.8h.01M7 17.2h.01" stroke-width="2.6"/>',
    cloud: '<path d="M6.5 18.5A4.5 4.5 0 0 1 6 9.6 6 6 0 0 1 17.7 8a4 4 0 0 1 .8 7.9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    filter: '<path d="M3.5 5h17l-6.5 7.5V20l-4-2v-5.5z"/>',
    flag: '<path d="M5 21V4M5 4h11l-1.8 3.5L16 11H5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.7a4.1 4.1 0 0 1 7.5 2.9C19.5 15.4 12 20 12 20z"/>',
    note: '<path d="M6 3.5h8l4 4v13H6z"/><path d="M14 3.5v4h4M9 12h6M9 16h6"/>',
    undo: '<path d="M9 7L4 12l5 5"/><path d="M4 12h9a6 6 0 0 1 6 6v1"/>'
  };

  function icon(name, cls) {
    var body = ICONS[name] || ICONS.info;
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + "</svg>";
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function t(key, vars) {
    return Johar.t(key, vars);
  }

  function loc(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return Johar.i18n.pick(value).text || "";
  }

  function langId() {
    try { return Johar.store.S.settings.lang; } catch (e) { return "hi"; }
  }

  function fmtDate(iso, withTime) {
    if (!iso) return "—";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "—";
    try {
      var date = d.toLocaleDateString(langId() === "hi" ? "hi-IN" : "en-IN", {
        day: "numeric", month: "short", year: "numeric"
      });
      if (!withTime) return date;
      var time = d.toLocaleTimeString(langId() === "hi" ? "hi-IN" : "en-IN", {
        hour: "2-digit", minute: "2-digit"
      });
      return date + ", " + time;
    } catch (e) {
      return d.toISOString().slice(0, 10);
    }
  }

  function initials(name) {
    var parts = String(name || "?").trim().split(/\s+/);
    return (parts[0] ? parts[0][0] : "?") + (parts.length > 1 ? parts[parts.length - 1][0] : "");
  }

  function rating(r) {
    r = Math.round(Number(r) || 0);
    if (r < 0) r = 0;
    if (r > 100) r = 100;
    return r;
  }

  function appbar(opts) {
    opts = opts || {};
    var back = opts.back
      ? '<button class="icon-btn icon-btn--plain" data-action="back" data-to="' + esc(opts.back) + '" aria-label="' + esc(t("back")) + '">' + icon("chevronLeft") + "</button>"
      : "";
    var brandAction = opts.brandAction || "nav-home";
    var actions = opts.actions != null ? opts.actions : (
      '<button class="lang-chip" data-action="nav-lang" aria-label="' + esc(t("language")) + '">' +
      icon("globe") + "<span>" + esc((Johar.i18n.LANGS[langId()] || {}).short || "HI") + "</span></button>" +
      '<button class="icon-btn" data-action="nav-settings" aria-label="' + esc(t("settings")) + '">' + icon("settings") + "</button>"
    );
    return '<header class="appbar"><div class="appbar__inner wrap' + (opts.wide ? " wrap--wide" : "") + '">' +
      back +
      '<button class="brand" data-action="' + esc(brandAction) + '">' +
      '<span class="brand__mark">' + icon("logo") + "</span>" +
      '<span translate="no">' + esc(t("appName")) + "</span><small>" + esc(t("brandSub")) + "</small>" +
      "</button>" +
      '<div class="appbar__actions">' + actions + "</div>" +
      "</div></header>";
  }

  function ribbon(text, danger) {
    return '<div class="ribbon' + (danger ? " ribbon--danger" : "") + '" role="note">' +
      '<div class="ribbon__inner">' + icon(danger ? "warning" : "info") + "<span>" + esc(text) + "</span></div></div>";
  }

  function bottomNav(active) {
    var items = [
      { id: "home", icon: "home", label: t("home"), action: "nav-home" },
      { id: "progress", icon: "chart", label: t("progress"), action: "nav-progress" },
      { id: "ask", icon: "mic", label: t("askAnything"), action: "ask-open", mic: true },
      { id: "help", icon: "help", label: t("help"), action: "nav-help" }
    ];
    return '<nav class="bottom-nav" aria-label="' + esc(t("primaryNav")) + '"><div class="bottom-nav__inner">' +
      items.map(function (it) {
        var current = active === it.id ? ' aria-current="page"' : "";
        if (it.mic) {
          return '<button class="nav-item nav-item--mic" data-action="' + it.action + '">' +
            '<span class="nav-mic">' + icon(it.icon) + "</span><span>" + esc(it.label) + "</span></button>";
        }
        return '<button class="nav-item" data-action="' + it.action + '"' + current + ">" +
          icon(it.icon) + "<span>" + esc(it.label) + "</span></button>";
      }).join("") +
      "</div></nav>";
  }

  function guide(text, opts) {
    opts = opts || {};
    return '<div class="guide">' +
      '<button class="guide__btn" data-action="speak" data-text="' + esc(text) + '" aria-label="' + esc(t("listen")) + '">' + icon("speaker") + "</button>" +
      '<div class="guide__body"><div class="guide__label">' + icon("spark") + " " + esc(opts.label || t("voiceGuide")) + "</div>" +
      '<div class="guide__text' + (opts.fallback ? " guide__text--fallback" : "") + '">' + esc(text) + "</div></div></div>";
  }

  function stat(label, value, foot, brand) {
    return '<div class="stat' + (brand ? " stat--brand" : "") + '">' +
      '<div class="stat__label">' + esc(label) + "</div>" +
      '<div class="stat__value">' + value + "</div>" +
      (foot ? '<div class="stat__foot">' + foot + "</div>" : "") + "</div>";
  }

  function chip(label, kind, iconName) {
    return '<span class="chip' + (kind ? " chip--" + kind : "") + '">' + (iconName ? icon(iconName) : "") + esc(label) + "</span>";
  }

  function notice(kind, html, iconName) {
    return '<div class="notice' + (kind ? " notice--" + kind : "") + '">' + icon(iconName || "info") + "<div>" + html + "</div></div>";
  }

  function progressLine(label, pct, kind) {
    pct = rating(pct);
    return '<div class="progress-line"><div class="progress-bar' + (kind ? " progress-bar--" + kind : "") + '"><i style="width:' + pct + '%"></i></div><b>' + pct + "%</b>" + (label ? '<span class="small muted">' + esc(label) + "</span>" : "") + "</div>";
  }

  function ring(pct, opts) {
    opts = opts || {};
    pct = rating(pct);
    var r = 50;
    var c = 2 * Math.PI * r;
    var off = c * (1 - pct / 100);
    return '<div class="ring ' + (opts.pass ? "ring--pass" : "ring--fail") + '">' +
      '<svg viewBox="0 0 116 116" aria-hidden="true">' +
      '<circle class="ring__bg" cx="58" cy="58" r="' + r + '"></circle>' +
      '<circle class="ring__fg" cx="58" cy="58" r="' + r + '" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + off.toFixed(2) + '"></circle>' +
      "</svg>" +
      '<div class="ring__text">' + pct + "<small>" + esc(opts.label || t("scoreLabel")) + "</small></div></div>";
  }

  function empty(text, iconName) {
    return '<div class="empty">' + icon(iconName || "info") + "<p>" + esc(text) + "</p></div>";
  }

  function announce(text) {
    var live = document.getElementById("live");
    if (!live) return;
    live.textContent = "";
    window.setTimeout(function () { live.textContent = text; }, 60);
  }

  function toastStack() {
    var stack = document.getElementById("toasts");
    if (!stack) {
      stack = document.createElement("div");
      stack.id = "toasts";
      stack.className = "toast-stack";
      stack.setAttribute("aria-live", "polite");
      stack.setAttribute("aria-atomic", "true");
      document.body.appendChild(stack);
    }
    return stack;
  }

  function toast(message, kind) {
    var stack = toastStack();
    var el = document.createElement("div");
    el.className = "toast" + (kind === "danger" ? " toast--danger" : "");
    el.innerHTML = icon(kind === "danger" ? "warning" : "check");
    var span = document.createElement("span");
    span.textContent = message;
    el.appendChild(span);
    stack.appendChild(el);
    announce(message);
    window.setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3800);
  }

  /* --- sheets ----------------------------------------------------------- */

  var lastFocus = null;
  var pendingConfirm = null;
  var sheetOpen = false;

  function openSheet(opts) {
    opts = opts || {};
    closeSheet();
    var layer = document.getElementById("layer");
    if (!layer) return null;
    lastFocus = document.activeElement;
    var wrap = document.createElement("div");
    wrap.className = "overlay" + (opts.center ? " overlay--center" : "");
    wrap.setAttribute("data-overlay", "");
    wrap.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">' +
      (opts.center ? "" : '<div class="sheet__grab"></div>') +
      '<div class="sheet__head"><div><h2 id="sheet-title">' + esc(opts.title || "") + "</h2>" +
      (opts.sub ? "<p>" + esc(opts.sub) + "</p>" : "") + "</div>" +
      '<button class="sheet__close" data-action="sheet-close" aria-label="' + esc(t("close")) + '">' + icon("x") + "</button></div>" +
      '<div class="sheet__body">' + (opts.body || "") + "</div>" +
      (opts.foot ? '<div class="sheet__foot">' + opts.foot + "</div>" : "") +
      "</div>";
    layer.innerHTML = "";
    layer.appendChild(wrap);
    sheetOpen = true;
    document.documentElement.style.overflow = "hidden";
    wrap.addEventListener("click", function (e) {
      if (e.target === wrap && opts.dismissible !== false) closeSheet();
    });
    var focusable = wrap.querySelector("input, textarea, select, button, [href]");
    if (focusable) window.setTimeout(function () { try { focusable.focus(); } catch (e) { /* ignore */ } }, 40);
    return wrap;
  }

  function closeSheet() {
    var layer = document.getElementById("layer");
    if (layer) layer.innerHTML = "";
    sheetOpen = false;
    document.documentElement.style.overflow = "";
    if (lastFocus && lastFocus.focus) {
      try { lastFocus.focus(); } catch (e) { /* ignore */ }
    }
    lastFocus = null;
  }

  function isSheetOpen() {
    return sheetOpen;
  }

  function confirmSheet(opts) {
    opts = opts || {};
    pendingConfirm = opts.onYes || null;
    openSheet({
      center: true,
      title: opts.title || "",
      body: '<p class="lead">' + esc(opts.body || "") + "</p>" +
        (opts.note ? '<div class="mt-3">' + notice("amber", esc(opts.note), "warning") + "</div>" : ""),
      foot: '<button class="btn btn--ghost" data-action="confirm-no">' + esc(opts.noLabel || t("cancel")) + "</button>" +
        '<button class="btn ' + (opts.danger ? "btn--danger" : "btn--primary") + '" data-action="confirm-yes">' + esc(opts.yesLabel || t("confirm")) + "</button>"
    });
  }

  function resolveConfirm(yes) {
    var fn = pendingConfirm;
    pendingConfirm = null;
    closeSheet();
    if (yes && typeof fn === "function") fn();
  }

  function emergencySheet() {
    var body = '<div class="emergency-panel">' +
      "<h2>" + esc(t("emgTitle")) + "</h2>" +
      "<p>" + esc(t("emgBody")) + "</p>" +
      '<div class="mt-3">' + '<div class="notice" style="background:rgba(0,0,0,.18);border-color:rgba(255,255,255,.25);color:#fff">' +
      icon("warning") + "<div>" + esc(t("emgNoNumbers")) + "</div></div></div>" +
      "</div>";
    openSheet({
      center: true,
      title: t("needHelp"),
      sub: t("emgBadge"),
      body: body,
      dismissible: true,
      foot: '<button class="btn btn--ghost" data-action="emg-close">' + esc(t("emgSafe")) + "</button>" +
        '<button class="btn btn--danger" data-action="emg-exit">' + esc(t("emgExit")) + "</button>"
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) resolve();
        else reject(new Error("copy failed"));
      } catch (e) {
        reject(e);
      }
    });
  }

  function download(filename, content, mime) {
    var blob = content instanceof Blob ? content : new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
  }

  function csv(rows) {
    return rows.map(function (row) {
      return row.map(function (cell) {
        var s = String(cell == null ? "" : cell);
        return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(",");
    }).join("\r\n");
  }

  function applyTheme() {
    var s;
    try { s = Johar.store.S.settings; } catch (e) { return; }
    var root = document.documentElement;
    root.classList.toggle("large-text", !!s.largeText);
    root.classList.toggle("high-contrast", !!s.highContrast);
    root.lang = s.lang || "hi";
  }

  function micButton(action, recording, label) {
    return '<div class="mic-zone">' +
      '<button class="mic' + (recording ? " is-recording" : "") + '" data-action="' + esc(action) + '" aria-label="' + esc(label) + '" aria-pressed="' + (recording ? "true" : "false") + '">' +
      icon(recording ? "stop" : "mic") + "</button>" +
      '<div class="mic__label">' + esc(label) + "</div></div>";
  }

  function langCard(code, selected) {
    var meta = Johar.i18n.LANGS[code];
    var cover = Johar.i18n.coverage(code);
    return '<button type="button" class="lang-card" data-action="lang-pick" data-lang="' + esc(code) + '" aria-pressed="' + (selected ? "true" : "false") + '">' +
      '<span class="lang-card__code">' + esc(meta.short) + "</span>" +
      '<span><span class="lang-card__name">' + esc(meta.name) + "</span><br>" +
      '<span class="lang-card__meta">' + esc(meta.english) + " · " + (meta.status === "draft" ? esc(t("draft")) + " " + cover + "%" : esc(t("langFull"))) + "</span></span>" +
      '<span class="lang-card__tick">' + icon("check") + "</span></button>";
  }

  window.Johar = window.Johar || {};
  Johar.ui = {
    icon: icon,
    esc: esc,
    loc: loc,
    t: t,
    fmtDate: fmtDate,
    initials: initials,
    appbar: appbar,
    ribbon: ribbon,
    bottomNav: bottomNav,
    guide: guide,
    stat: stat,
    chip: chip,
    notice: notice,
    progressLine: progressLine,
    ring: ring,
    empty: empty,
    toast: toast,
    announce: announce,
    openSheet: openSheet,
    closeSheet: closeSheet,
    isSheetOpen: isSheetOpen,
    confirmSheet: confirmSheet,
    resolveConfirm: resolveConfirm,
    emergencySheet: emergencySheet,
    copyText: copyText,
    download: download,
    csv: csv,
    applyTheme: applyTheme,
    micButton: micButton,
    langCard: langCard
  };
})();

/*
 * Tranquility content script. Runs at document_start on every YouTube page.
 *
 * Hiding is done with one stylesheet whose rules are all gated on
 * attributes of <html>:  html.tq-on[data-tq-hideComments] ytd-comments …
 * Changing a setting only flips an attribute, so it applies instantly,
 * without a reload, and survives YouTube's single-page navigation.
 */
"use strict";

(function () {
  var api = typeof browser !== "undefined" ? browser : chrome;
  var root = document.documentElement;
  var CACHE_KEY = "tranquility:settings";
  var settings = tqDefaults();
  if (location.hostname.indexOf("m.") === 0) root.setAttribute("data-tq-mobile", "");

  /* ------------------------------------------------------------ stylesheet */

  function buildCss() {
    var out = [];
    TQ_FEATURES.forEach(function (f) {
      var gate = "html.tq-on[data-tq-" + f.key.toLowerCase() + "]";
      function scoped(sel) {
        return sel.charAt(0) === "&" ? gate + sel.slice(1) : gate + " " + sel;
      }
      (f.css || []).forEach(function (sel) {
        // one rule per selector: an unsupported selector drops only itself
        out.push(scoped(sel) + "{display:none !important}");
      });
      (f.style || []).forEach(function (pair) {
        var sels = splitSelectors(pair[0]).map(scoped);
        out.push(sels.join(",") + "{" + pair[1] + "}");
      });
    });
    return out.join("\n");
  }

  // split "a, b:is(c, d)" on top-level commas only
  function splitSelectors(list) {
    var parts = [], depth = 0, start = 0;
    for (var i = 0; i < list.length; i++) {
      var c = list.charAt(i);
      if (c === "(" || c === "[") depth++;
      else if (c === ")" || c === "]") depth--;
      else if (c === "," && depth === 0) {
        parts.push(list.slice(start, i).trim());
        start = i + 1;
      }
    }
    parts.push(list.slice(start).trim());
    return parts.filter(Boolean);
  }

  function injectStyle() {
    if (document.getElementById("tranquility-style")) return;
    var style = document.createElement("style");
    style.id = "tranquility-style";
    style.textContent = buildCss();
    (document.head || root).appendChild(style);
  }

  /* -------------------------------------------------------------- settings */

  function apply(s) {
    settings = Object.assign(tqDefaults(), s || {});
    root.classList.toggle("tq-on", !!settings.enabled);
    TQ_FEATURES.forEach(function (f) {
      var attr = "data-tq-" + f.key.toLowerCase();
      if (settings[f.key]) root.setAttribute(attr, "");
      else root.removeAttribute(attr);
    });
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(settings));
    } catch (e) {}
    if (on("disableAutoplay")) enforceAutoplayOff();
    blockPlayables();
  }

  function on(key) {
    return settings.enabled && !!settings[key];
  }

  // 1. apply the last known settings synchronously so nothing flashes
  try {
    var cached = localStorage.getItem(CACHE_KEY);
    if (cached) apply(JSON.parse(cached));
    else apply(settings);
  } catch (e) {
    apply(settings);
  }
  injectStyle();

  // 2. then load the real settings from extension storage
  api.storage.local.get(null).then(apply);

  api.storage.onChanged.addListener(function (changes, area) {
    if (area !== "local") return;
    var next = Object.assign({}, settings);
    Object.keys(changes).forEach(function (k) {
      next[k] = changes[k].newValue;
    });
    apply(next);
  });

  /* ------------------------------------------------------- page detection */

  function pageType() {
    var p = location.pathname;
    if (p === "/" || p === "/index") return "home";
    if (p.indexOf("/watch") === 0) return "watch";
    if (p.indexOf("/results") === 0) return "search";
    if (p.indexOf("/shorts/") === 0) return "shorts";
    if (p.indexOf("/feed/subscriptions") === 0) return "subscriptions";
    if (p.indexOf("/playables") === 0) return "playables";
    if (p.indexOf("/feed/") === 0) return "feed";
    return "other";
  }

  var lastUrl = "";
  function onNavigate() {
    if (location.href === lastUrl) return;
    lastUrl = location.href;
    root.setAttribute("data-tq-page", pageType());
    blockPlayables();
    if (on("disableAutoplay")) enforceAutoplayOff();
  }
  onNavigate();
  // desktop fires yt-navigate-finish; mobile fires state-navigateend
  ["yt-navigate-finish", "yt-page-data-updated", "state-navigateend", "popstate"].forEach(
    function (ev) {
      window.addEventListener(ev, onNavigate, true);
      document.addEventListener(ev, onNavigate, true);
    }
  );
  setInterval(onNavigate, 1000); // fallback for anything the events miss

  function blockPlayables() {
    if (on("hidePlayables") && pageType() === "playables") location.replace("/");
  }

  /* -------------------------------------------------------------- autoplay */

  function enforceAutoplayOff() {
    // desktop player switch
    var desktop = document.querySelectorAll(
      '.ytp-autonav-toggle-button[aria-checked="true"]'
    );
    desktop.forEach(function (el) {
      var btn = el.closest("button") || el.closest(".ytp-button") || el;
      if (isVisible(btn)) btn.click();
    });
    // mobile player switch
    var mobile = document.querySelectorAll(
      '.ytm-autonav-toggle-button-container[aria-pressed="true"],' +
        'button.ytm-autonav-toggle-button-container[aria-pressed="true"]'
    );
    mobile.forEach(function (el) {
      el.click();
    });
    // a countdown that already started: cancel it
    var cancel = document.querySelector(
      ".ytp-autonav-endscreen-upnext-cancel-button, .ytp-upnext-cancel-button"
    );
    if (cancel && isVisible(cancel)) cancel.click();
  }

  function isVisible(el) {
    return !!(el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length));
  }

  // The player is built late and rebuilt on navigation; watch for it.
  var pending = false;
  var observer = new MutationObserver(function () {
    if (pending || !on("disableAutoplay")) return;
    pending = true;
    setTimeout(function () {
      pending = false;
      enforceAutoplayOff();
    }, 400);
  });
  function startObserver() {
    observer.observe(document.body || root, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["aria-checked", "aria-pressed"],
    });
  }
  if (document.body) startObserver();
  else document.addEventListener("DOMContentLoaded", startObserver);

  // Last line of defence: when a video ends outside a playlist, stop YouTube
  // from moving on by cancelling the countdown as soon as it shows.
  document.addEventListener(
    "ended",
    function (e) {
      if (!on("disableAutoplay")) return;
      if (!(e.target instanceof HTMLVideoElement)) return;
      setTimeout(enforceAutoplayOff, 50);
      setTimeout(enforceAutoplayOff, 500);
    },
    true
  );
})();

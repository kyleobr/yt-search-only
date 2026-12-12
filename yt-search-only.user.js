// ==UserScript==
// @name         YouTube: search box only
// @namespace    https://github.com/kyleobr/yt-search-only
// @version      0.1.0
// @description  Hides the home feed, Shorts shelves, the watch-page sidebar and the end screen. Search still works.
// @match        https://www.youtube.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  // Flip any of these to false and reload; the sheet is rebuilt from this map,
  // so there is no second place to edit.
  var HIDE = {
    homeFeed: true,
    shorts: true,
    watchSidebar: true,
    endScreen: true,
    comments: true,
    chipBar: true
  };

  var RULES = {
    homeFeed: [
      'ytd-browse[page-subtype="home"] ytd-rich-grid-renderer',
      'ytd-browse[page-subtype="home"] ytd-rich-section-renderer'
    ],
    shorts: [
      'ytd-reel-shelf-renderer',
      'ytd-rich-shelf-renderer[is-shorts]',
      'ytd-guide-entry-renderer:has(a[title="Shorts"])',
      'ytd-mini-guide-entry-renderer:has(a[title="Shorts"])'
    ],
    watchSidebar: [
      'ytd-watch-flexy #secondary'
    ],
    endScreen: [
      '.ytp-ce-element',
      '.ytp-endscreen-content',
      '.ytp-suggestion-set'
    ],
    comments: [
      'ytd-comments#comments'
    ],
    chipBar: [
      'ytd-feed-filter-chip-bar-renderer'
    ]
  };

  var SHEET_ID = 'ytso-sheet';

  function buildCss() {
    var out = [];
    Object.keys(HIDE).forEach(function (key) {
      if (!HIDE[key]) {
        return;
      }
      out.push('/* ' + key + ' */');
      (RULES[key] || []).forEach(function (selector) {
        out.push(selector + ' { display: none !important; }');
      });
    });
    return out.join('\n');
  }

  function mount() {
    var parent = document.head || document.documentElement;
    if (!parent) {
      // document-start can land before <html> exists; a few ticks and it is there
      setTimeout(mount, 10);
      return;
    }
    if (!document.getElementById(SHEET_ID)) {
      var el = document.createElement('style');
      el.id = SHEET_ID;
      el.textContent = buildCss();
      parent.appendChild(el);
    }
  }

  mount();
})();

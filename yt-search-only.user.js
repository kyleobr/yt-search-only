// ==UserScript==
// @name         YouTube: search box only
// @namespace    https://github.com/kyleobr/yt-search-only
// @version      0.1.1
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
  var OFF_KEY = 'ytso:off';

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

  function sheet() {
    return document.getElementById(SHEET_ID);
  }

  function mount() {
    var parent = document.head || document.documentElement;
    if (!parent) {
      // document-start can land before <html> exists; a few ticks and it is there
      setTimeout(mount, 10);
      return;
    }
    if (!sheet()) {
      var el = document.createElement('style');
      el.id = SHEET_ID;
      el.textContent = buildCss();
      parent.appendChild(el);
    }
    var off = false;
    try {
      off = sessionStorage.getItem(OFF_KEY) === '1';
    } catch (e) {
      // private mode; the toggle just will not survive a reload
    }
    apply(off);
    window.addEventListener('keydown', onKey, true);
  }

  function apply(off) {
    var el = sheet();
    if (el) {
      // disabling the element is cheaper than removing and re-adding it, and
      // it keeps the sheet in the head where the browser already parsed it
      el.disabled = !!off;
    }
    document.documentElement.setAttribute('data-ytso', off ? 'off' : 'on');
    try {
      sessionStorage.setItem(OFF_KEY, off ? '1' : '0');
    } catch (e) {
      /* ignore */
    }
  }

  function onKey(event) {
    if (event.repeat || !event.ctrlKey || !event.altKey) {
      return;
    }
    if (String(event.key).toLowerCase() !== 'h') {
      return;
    }
    event.preventDefault();
    var next = !(sheet() && sheet().disabled);
    apply(next);
    console.info('[yt-search-only] sheet ' + (next ? 'off' : 'on'));
  }

  mount();
})();

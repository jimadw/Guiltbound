/* App Shell Bootstrap, Global [I | II] Switcher, Companion Worlds & Mobile Drawer (window.GBApp.Main) */
(function (global) {
  'use strict';

  var GBApp = (global.GBApp = global.GBApp || {});

  var MODE_LABELS = {
    archive: 'Archive',
    bosses: 'Bosses',
    evaluator: 'Evaluator',
    map: 'Map',
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderWorldsList() {
    var worlds = (global.APP_DATA && global.APP_DATA.otherWorlds) || [];
    var extIcon =
      '<svg class="world-ext-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>' +
      '<polyline points="15 3 21 3 21 9"/>' +
      '<line x1="10" y1="14" x2="21" y2="3"/>' +
      '</svg>';

    return worlds.map(function (w) {
      if (w.live && w.url) {
        return (
          '<a class="world-item" href="' + esc(w.url) + '" target="_blank" rel="noopener noreferrer" role="menuitem">' +
          '<span class="world-item-copy">' +
          '<span class="world-item-title"><span class="world-item-name">' + esc(w.title) + '</span>' + extIcon + '</span>' +
          '<span class="world-item-sub">' + esc(w.subtitle) + '</span>' +
          '</span>' +
          '<span class="world-badge is-live">' + esc(w.badge) + '</span>' +
          '</a>'
        );
      }
      return (
        '<button type="button" class="world-item is-disabled" disabled aria-disabled="true" role="menuitem">' +
        '<span class="world-item-copy">' +
        '<span class="world-item-title"><span class="world-item-name">' + esc(w.title) + '</span></span>' +
        '<span class="world-item-sub">' + esc(w.subtitle) + '</span>' +
        '</span>' +
        '<span class="world-badge is-soon">' + esc(w.badge) + '</span>' +
        '</button>'
      );
    }).join('');
  }

  global.document.addEventListener('DOMContentLoaded', function () {
    var doc = global.document;

    var desktopWorlds = doc.getElementById('worlds-menu-list');
    var mobileWorlds = doc.getElementById('mobile-worlds-list');
    var worldsHtml = renderWorldsList();
    if (desktopWorlds) desktopWorlds.innerHTML = worldsHtml;
    if (mobileWorlds) mobileWorlds.innerHTML = worldsHtml;

    var panels = {
      archive: doc.getElementById('view-archive'),
      bosses: doc.getElementById('view-bosses'),
      evaluator: doc.getElementById('view-evaluator'),
      map: doc.getElementById('view-map'),
    };

    GBApp.Views.Archive.mount(panels.archive);
    GBApp.Views.Bosses.mount(panels.bosses);
    GBApp.Views.Evaluator.mount(panels.evaluator);
    GBApp.Views.Map.mount(panels.map);

    var worldsTrigger = doc.getElementById('worlds-trigger');
    var worldsMenu = doc.getElementById('worlds-menu');
    var hamburgerBtn = doc.getElementById('hamburger-btn');
    var mobileDrawer = doc.getElementById('mobile-drawer');
    var mobilePill = doc.getElementById('mobile-active-pill');
    var footerScope = doc.getElementById('footer-game-scope');
    var toastEl = doc.getElementById('status-toast');

    function closeWorlds() {
      worldsMenu.hidden = true;
      worldsTrigger.setAttribute('aria-expanded', 'false');
    }

    function closeDrawer() {
      mobileDrawer.hidden = true;
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    }

    worldsTrigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var nextOpen = worldsMenu.hidden;
      closeDrawer();
      worldsMenu.hidden = !nextOpen;
      worldsTrigger.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
    });

    hamburgerBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var nextOpen = mobileDrawer.hidden;
      closeWorlds();
      mobileDrawer.hidden = !nextOpen;
      hamburgerBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
    });

    doc.addEventListener('click', function (e) {
      var gameBtn = e.target.closest('[data-game]');
      if (gameBtn) {
        GBApp.State.setGame(gameBtn.getAttribute('data-game'));
        closeDrawer();
        closeWorlds();
        return;
      }

      var modeBtn = e.target.closest('[data-mode]');
      if (modeBtn) {
        GBApp.State.setMode(modeBtn.getAttribute('data-mode'));
        closeDrawer();
        closeWorlds();
        return;
      }

      if (e.target.closest('#worlds-menu a.world-item') || e.target.closest('#mobile-drawer a.world-item')) {
        closeWorlds();
        closeDrawer();
        return;
      }

      if (!worldsMenu.hidden && !e.target.closest('.worlds-wrap')) {
        closeWorlds();
      }
      if (!mobileDrawer.hidden && !e.target.closest('#mobile-drawer') && !e.target.closest('#hamburger-btn')) {
        closeDrawer();
      }
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeWorlds();
        closeDrawer();
      }
    });

    function renderApp(state) {
      var mode = state.activeMode;
      var game = state.activeGame;

      var gameButtons = doc.querySelectorAll('[data-game]');
      for (var gIdx = 0; gIdx < gameButtons.length; gIdx++) {
        var gb = gameButtons[gIdx];
        var isG = gb.getAttribute('data-game') === game;
        gb.classList.toggle('is-active', isG);
        gb.setAttribute('aria-pressed', isG ? 'true' : 'false');
      }

      var navButtons = doc.querySelectorAll('[data-mode]');
      for (var i = 0; i < navButtons.length; i++) {
        var btn = navButtons[i];
        if (btn.classList.contains('brand-btn')) continue;
        var isAct = btn.getAttribute('data-mode') === mode;
        btn.classList.toggle('is-active', isAct);
        if (btn.getAttribute('role') === 'tab') {
          btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
        }
        if (isAct) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
      }

      if (mobilePill) mobilePill.textContent = MODE_LABELS[mode] || '';
      if (footerScope) {
        footerScope.textContent = game === 'b1'
          ? 'Blasphemous I (+ Stir of Dawn & Wounds of Eventide) · Bundled Offline'
          : 'Blasphemous II (+ Mea Culpa DLC) · Bundled Offline';
      }

      Object.keys(panels).forEach(function (k) {
        panels[k].hidden = k !== mode;
      });

      if (mode === 'archive') GBApp.Views.Archive.render(panels.archive, state);
      else if (mode === 'bosses') GBApp.Views.Bosses.render(panels.bosses, state);
      else if (mode === 'evaluator') GBApp.Views.Evaluator.render(panels.evaluator, state);
      else if (mode === 'map') GBApp.Views.Map.render(panels.map, state);

      if (state.toast) {
        toastEl.textContent = state.toast.message;
        toastEl.classList.toggle('is-crimson', Boolean(state.toast.isCrimson));
        toastEl.hidden = false;
      } else {
        toastEl.hidden = true;
      }
    }

    GBApp.State.subscribe(renderApp);
    renderApp(GBApp.State.get());
  });
})(window);

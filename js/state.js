/* Central Dual-Game Reactive Store, Artwork Helper & Accessible CustomSelect (window.GBApp) */
(function (global) {
  'use strict';

  var GBApp = (global.GBApp = global.GBApp || {});
  var STORAGE_KEY = 'guiltbound_state_v1';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fallbackSvg(kind) {
    if (kind === 'boss') {
      return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c93434" stroke-width="1.6"><path d="M12 2L6 13l-1 6 7 3 7-3-1-6z"/><path d="M9 14h2M13 14h2"/></svg>';
    }
    if (kind === 'weapon' || kind === 'heart') {
      return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c59b46" stroke-width="1.6"><path d="M12 3v18M8 8h8M9 17h6"/></svg>';
    }
    if (kind === 'figure') {
      return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c59b46" stroke-width="1.6"><rect x="7" y="4" width="10" height="16" rx="2"/><circle cx="12" cy="9" r="2"/></svg>';
    }
    if (kind === 'prayer') {
      return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="1.6"><path d="M12 3l4 6-4 12-4-12z"/></svg>';
    }
    return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c59b46" stroke-width="1.6"><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>';
  }

  /* Render ONLY the centered <img>; swap to minimal fallback SVG strictly inside onerror */
  GBApp.renderArt = function (item, size) {
    if (!item) return '';
    var kind = item.category || item.kind || 'bead';
    var isBoss = kind === 'boss';
    var sizeCls = 'entity-art-' + (size || 'sm') + (isBoss && size === 'sm' ? ' is-boss' : '');
    var imgHtml = item.image
      ? '<img src="' + esc(item.image) + '" alt="' + esc(item.name) + '" class="pixel-art" onerror="this.style.display=\'none\';if(this.nextElementSibling)this.nextElementSibling.hidden=false;">' +
        '<span class="art-fallback" hidden>' + fallbackSvg(kind) + '</span>'
      : '<span class="art-fallback">' + fallbackSvg(kind) + '</span>';

    return (
      '<div class="entity-art ' + sizeCls + '">' +
      '<div class="entity-art-halo" aria-hidden="true"></div>' +
      imgHtml +
      '</div>'
    );
  };

  /* Accessible Custom Dark Select (single global listener registry; zero native OS select popups) */
  var selectInstances = [];
  var selectListenersBound = false;

  function pruneDetachedSelects() {
    selectInstances = selectInstances.filter(function (inst) {
      return global.document.documentElement && (
        typeof global.document.contains === 'function' ? global.document.contains(inst.wrap) : true
      );
    });
  }

  function closeOtherSelects(exceptWrap) {
    pruneDetachedSelects();
    for (var i = 0; i < selectInstances.length; i++) {
      var inst = selectInstances[i];
      if (!exceptWrap || inst.wrap !== exceptWrap) inst.close();
    }
  }

  function bindGlobalSelectListeners() {
    if (selectListenersBound || !global.document || typeof global.document.addEventListener !== 'function') return;
    selectListenersBound = true;

    global.document.addEventListener('click', function (e) {
      pruneDetachedSelects();
      for (var i = 0; i < selectInstances.length; i++) {
        var inst = selectInstances[i];
        if (!inst.menu.hidden && !inst.wrap.contains(e.target)) {
          inst.close();
        }
      }
    });

    global.document.addEventListener('keydown', function (e) {
      pruneDetachedSelects();
      for (var i = 0; i < selectInstances.length; i++) {
        var inst = selectInstances[i];
        if (inst.menu.hidden) continue;
        if (e.key === 'Escape') {
          inst.close();
          inst.btn.focus();
        } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          var opts = Array.prototype.slice.call(inst.menu.querySelectorAll('.gb-select-option'));
          if (!opts.length) return;
          var idx = opts.indexOf(global.document.activeElement);
          var nextIdx = e.key === 'ArrowDown'
            ? (idx + 1) % opts.length
            : (idx <= 0 ? opts.length - 1 : idx - 1);
          opts[nextIdx].focus();
        }
      }
    });
  }

  GBApp.CustomSelect = {
    mount: function (host, cfg) {
      if (!host) return;
      bindGlobalSelectListeners();
      host.innerHTML =
        '<div class="gb-select-wrap">' +
        '<button type="button" class="gb-select-btn" id="' + esc(cfg.id) + '" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-label="' + esc(cfg.ariaLabel) + '">' +
        '<span class="gb-select-value"></span>' +
        '<svg class="gb-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>' +
        '</button>' +
        '<div class="gb-select-menu" role="listbox" hidden></div>' +
        '</div>';

      var wrap = host.querySelector('.gb-select-wrap');
      var btn = host.querySelector('.gb-select-btn');
      var menu = host.querySelector('.gb-select-menu');

      function close() {
        menu.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
      }

      selectInstances.push({ wrap: wrap, btn: btn, menu: menu, close: close });

      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var next = menu.hidden;
        closeOtherSelects(wrap);
        var worldsMenu = global.document.getElementById('worlds-menu');
        var worldsTrigger = global.document.getElementById('worlds-trigger');
        if (worldsMenu && !worldsMenu.hidden) {
          worldsMenu.hidden = true;
          if (worldsTrigger) worldsTrigger.setAttribute('aria-expanded', 'false');
        }
        menu.hidden = !next;
        btn.setAttribute('aria-expanded', next ? 'true' : 'false');
      });

      menu.addEventListener('click', function (e) {
        var opt = e.target.closest('[data-value]');
        if (!opt) return;
        close();
        cfg.onChange(opt.getAttribute('data-value'));
      });
    },

    render: function (host, options, currentValue) {
      var valSpan = host.querySelector('.gb-select-value');
      var menu = host.querySelector('.gb-select-menu');
      if (!valSpan || !menu) return;

      var activeOpt = options.find(function (o) { return o.value === currentValue; }) || options[0];
      valSpan.textContent = activeOpt ? activeOpt.label : '';

      menu.innerHTML = options.map(function (o) {
        var sel = o.value === currentValue;
        return (
          '<button type="button" class="gb-select-option' + (sel ? ' is-selected' : '') + '" role="option" aria-selected="' + (sel ? 'true' : 'false') + '" data-value="' + esc(o.value) + '">' +
          '<span>' + esc(o.label) + '</span>' +
          (sel ? '<span style="font-size:0.72rem;color:var(--accent-gold-bright);">✓</span>' : '') +
          '</button>'
        );
      }).join('');
    },
  };

  function safeReadStorage() {
    try {
      var raw = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function safeWriteStorage(payload) {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      }
    } catch (e) {
      // Ignore storage errors under restricted file:// contexts
    }
  }

  function clamp(num, min, max) {
    return Math.max(min, Math.min(max, num));
  }

  function scrollTopSmooth() {
    if (typeof global.scrollTo === 'function') {
      try {
        global.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (e) {
        global.scrollTo(0, 0);
      }
    }
  }

  GBApp.getGameData = function (game) {
    var g = game || state.activeGame;
    return (global.GUILTBOUND_DATA && global.GUILTBOUND_DATA[g]) || {};
  };

  GBApp.getAppData = function (game) {
    var g = game || state.activeGame;
    return (global.APP_DATA && global.APP_DATA[g]) || {};
  };

  GBApp.getAllCatalogItems = function (game) {
    var d = GBApp.getGameData(game);
    if ((game || state.activeGame) === 'b1') {
      return [].concat(d.bosses || [], d.rosaryBeads || [], d.prayers || [], d.hearts || [], d.relics || []);
    }
    return [].concat(d.bosses || [], d.weapons || [], d.figures || [], d.rosaryBeads || [], d.prayers || []);
  };

  GBApp.findItemById = function (game, id) {
    var all = GBApp.getAllCatalogItems(game);
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === id) return all[i];
    }
    return null;
  };

  var saved = safeReadStorage() || {};
  var b1Saved = saved.b1 || {};
  var b2Saved = saved.b2 || {};

  function normalizeSlots(arr) {
    var out = [null, null, null, null, null, null, null, null];
    if (Array.isArray(arr)) {
      for (var i = 0; i < 8; i++) out[i] = arr[i] || null;
    }
    return out;
  }

  var state = {
    activeGame: saved.activeGame === 'b2' ? 'b2' : 'b1',
    activeMode: 'archive',
    toast: null,
    b1: {
      archive: {
        query: '',
        category: 'all',
        area: 'all',
        dlc: 'all',
        showAll: false,
        selectedId: 'ten-piedad',
        pendingFocus: false,
      },
      bosses: {
        bossId: b1Saved.bossId || 'ten-piedad',
        stage: b1Saved.stage === 'early' || b1Saved.stage === 'mid' || b1Saved.stage === 'late' ? b1Saved.stage : 'mid',
        searchQuery: '',
      },
      evaluator: {
        knotCount: typeof b1Saved.knotCount === 'number' ? clamp(Math.round(b1Saved.knotCount), 2, 8) : 5,
        heartId: b1Saved.heartId || 'heart-of-the-virtuous-pain',
        beadIds: Array.isArray(b1Saved.beadIds) ? b1Saved.beadIds.slice(0, 8) : ['knot-of-hair', 'silver-grape', 'pelican-effigy', 'drop-of-coagulated-ink', 'embers-of-a-broken-star'],
        prayerId: b1Saved.prayerId || 'debla-of-the-lights',
        beadSearch: '',
        filterTag: 'all',
        matchupTab: 'strong',
        statusNote: null,
      },
      map: {
        layers: { boss: true, bead: true, prayer: true, gear: true, shrine: true },
        activeRegionId: 'albero',
        activePinId: 'ten-piedad',
        zoom: 1,
        pendingCenter: false,
      },
    },
    b2: {
      archive: {
        query: '',
        category: 'all',
        area: 'all',
        dlc: 'all',
        showAll: false,
        selectedId: 'orospina',
        pendingFocus: false,
      },
      bosses: {
        bossId: b2Saved.bossId || 'orospina',
        stage: b2Saved.stage === 'early' || b2Saved.stage === 'mid' || b2Saved.stage === 'late' ? b2Saved.stage : 'mid',
        searchQuery: '',
      },
      evaluator: {
        weaponId: b2Saved.weaponId || 'ruego-al-alba',
        beadIds: Array.isArray(b2Saved.beadIds) ? b2Saved.beadIds.slice(0, 5) : ['scratched-lead-sphere', 'bead-of-whimsical-essence', 'senior-embroiderers-thimble', 'broken-bell'],
        quickVerseId: b2Saved.quickVerseId || 'seguiriya-to-the-memory-of-your-eyes',
        chantId: b2Saved.chantId || 'jabera-to-the-poison-of-jealousy',
        figureIds: Array.isArray(b2Saved.figureIds)
          ? normalizeSlots(b2Saved.figureIds)
          : ['the-punished-one', 'the-guide', 'the-ecstatic-novice', 'nacimiento', 'the-alchemist', 'the-partisan', null, null],
        activeFigureSlot: 0,
        beadSearch: '',
        figureSearch: '',
        matchupTab: 'strong',
        statusNote: null,
      },
      map: {
        layers: { boss: true, bead: true, prayer: true, gear: true, shrine: true },
        activeRegionId: 'city',
        activePinId: 'orospina',
        zoom: 1,
        pendingCenter: false,
      },
    },
  };

  var listeners = [];
  var toastTimer = null;

  function persist() {
    safeWriteStorage({
      activeGame: state.activeGame,
      b1: {
        bossId: state.b1.bosses.bossId,
        stage: state.b1.bosses.stage,
        knotCount: state.b1.evaluator.knotCount,
        heartId: state.b1.evaluator.heartId,
        beadIds: state.b1.evaluator.beadIds,
        prayerId: state.b1.evaluator.prayerId,
      },
      b2: {
        bossId: state.b2.bosses.bossId,
        stage: state.b2.bosses.stage,
        weaponId: state.b2.evaluator.weaponId,
        beadIds: state.b2.evaluator.beadIds,
        quickVerseId: state.b2.evaluator.quickVerseId,
        chantId: state.b2.evaluator.chantId,
        figureIds: state.b2.evaluator.figureIds,
      },
    });
  }

  function notify() {
    for (var i = 0; i < listeners.length; i++) {
      listeners[i](state);
    }
  }

  function showToast(message, isCrimson) {
    state.toast = { message: message, isCrimson: Boolean(isCrimson) };
    if (toastTimer) global.clearTimeout(toastTimer);
    toastTimer = global.setTimeout(function () {
      state.toast = null;
      notify();
    }, 3500);
    notify();
  }

  function syncMapToEntity(game, entityId, openLayer) {
    var gs = state[game];
    var pins = (GBApp.getAppData(game).mapPins) || [];
    for (var i = 0; i < pins.length; i++) {
      if (pins[i].id === entityId) {
        if (openLayer) {
          gs.map.layers[pins[i].kind] = true;
        }
        gs.map.activePinId = pins[i].id;
        gs.map.activeRegionId = pins[i].regionId;
        return pins[i];
      }
    }
    return null;
  }

  GBApp.State = {
    get: function () { return state; },
    getGameState: function () { return state[state.activeGame]; },
    subscribe: function (fn) { listeners.push(fn); },
    showToast: showToast,

    setGame: function (game) {
      if (game !== 'b1' && game !== 'b2') return;
      if (state.activeGame === game) return;
      state.activeGame = game;
      persist();
      notify();
    },

    setMode: function (mode, opts) {
      if (mode !== 'archive' && mode !== 'bosses' && mode !== 'evaluator' && mode !== 'map') return;
      state.activeMode = mode;
      if (!opts || opts.scroll !== false) scrollTopSmooth();
      notify();
    },

    /* Archive */
    setArchiveFilter: function (patch) {
      var arc = state[state.activeGame].archive;
      if (typeof patch.query === 'string') arc.query = patch.query;
      if (typeof patch.category === 'string') arc.category = patch.category;
      if (typeof patch.area === 'string') arc.area = patch.area;
      if (typeof patch.dlc === 'string') arc.dlc = patch.dlc;
      if (typeof patch.showAll === 'boolean') arc.showAll = patch.showAll;
      if ('selectedId' in patch) arc.selectedId = patch.selectedId;
      notify();
    },

    selectArchiveItem: function (itemId) {
      var arc = state[state.activeGame].archive;
      arc.selectedId = itemId;
      arc.pendingFocus = true;
      notify();
    },

    clearArchivePendingFocus: function () {
      state[state.activeGame].archive.pendingFocus = false;
    },

    /* Boss Advisor */
    setBoss: function (bossId) {
      var g = state.activeGame;
      state[g].bosses.bossId = bossId;
      syncMapToEntity(g, bossId, false);
      persist();
      notify();
    },

    setBossSearch: function (q) {
      state[state.activeGame].bosses.searchQuery = q;
      notify();
    },

    setBossStage: function (stage) {
      if (stage !== 'early' && stage !== 'mid' && stage !== 'late') return;
      state[state.activeGame].bosses.stage = stage;
      persist();
      notify();
    },

    /* Evaluator B1 */
    setB1KnotCount: function (nextCount) {
      var ev = state.b1.evaluator;
      var c = clamp(Math.round(Number(nextCount) || 2), 2, 8);
      ev.knotCount = c;
      if (ev.beadIds.length > c) {
        ev.beadIds = ev.beadIds.slice(0, c);
        ev.statusNote = 'Rosary knot cap reduced to ' + c + '; excess beads trimmed.';
      } else {
        ev.statusNote = null;
      }
      persist();
      notify();
    },

    setB1Heart: function (heartId) {
      state.b1.evaluator.heartId = heartId;
      state.b1.evaluator.statusNote = null;
      persist();
      notify();
    },

    setB1Prayer: function (prayerId) {
      state.b1.evaluator.prayerId = prayerId;
      state.b1.evaluator.statusNote = null;
      persist();
      notify();
    },

    toggleB1Bead: function (beadId) {
      var ev = state.b1.evaluator;
      var idx = ev.beadIds.indexOf(beadId);
      if (idx !== -1) {
        ev.beadIds = ev.beadIds.filter(function (id) { return id !== beadId; });
        ev.statusNote = null;
        persist();
        notify();
        return;
      }
      if (ev.beadIds.length >= ev.knotCount) {
        showToast('All ' + ev.knotCount + ' Rosary Knots are filled — unequip a bead or increase knots.', true);
        return;
      }
      ev.beadIds = ev.beadIds.concat([beadId]);
      ev.statusNote = null;
      persist();
      notify();
    },

    /* Evaluator B2 */
    setB2Weapon: function (weaponId) {
      state.b2.evaluator.weaponId = weaponId;
      state.b2.evaluator.statusNote = null;
      persist();
      notify();
    },

    setB2QuickVerse: function (id) {
      state.b2.evaluator.quickVerseId = id;
      state.b2.evaluator.statusNote = null;
      persist();
      notify();
    },

    setB2Chant: function (id) {
      state.b2.evaluator.chantId = id;
      state.b2.evaluator.statusNote = null;
      persist();
      notify();
    },

    toggleB2Bead: function (beadId) {
      var ev = state.b2.evaluator;
      var idx = ev.beadIds.indexOf(beadId);
      if (idx !== -1) {
        ev.beadIds = ev.beadIds.filter(function (id) { return id !== beadId; });
        ev.statusNote = null;
        persist();
        notify();
        return;
      }
      if (ev.beadIds.length >= 5) {
        showToast('All 5 Rosary slots are occupied — remove a bead first.', true);
        return;
      }
      ev.beadIds = ev.beadIds.concat([beadId]);
      ev.statusNote = null;
      persist();
      notify();
    },

    setB2ActiveFigureSlot: function (slotIdx) {
      state.b2.evaluator.activeFigureSlot = clamp(slotIdx, 0, 7);
      notify();
    },

    assignB2FigureSlot: function (slotIdx, figureId) {
      var ev = state.b2.evaluator;
      var idx = clamp(slotIdx, 0, 7);
      var slots = ev.figureIds.slice();
      if (figureId) {
        // Unique figure rule: clear if slotted elsewhere
        for (var i = 0; i < slots.length; i++) {
          if (slots[i] === figureId) slots[i] = null;
        }
      }
      slots[idx] = figureId || null;
      ev.figureIds = slots;
      if (figureId) {
        // Advance active slot to next empty slot if available
        for (var j = 1; j <= 8; j++) {
          var cand = (idx + j) % 8;
          if (!slots[cand]) { ev.activeFigureSlot = cand; break; }
        }
      }
      ev.statusNote = null;
      persist();
      notify();
    },

    clearEvaluator: function () {
      var g = state.activeGame;
      if (g === 'b1') {
        state.b1.evaluator.beadIds = [];
        state.b1.evaluator.heartId = null;
        state.b1.evaluator.prayerId = null;
        state.b1.evaluator.statusNote = null;
      } else {
        state.b2.evaluator.beadIds = [];
        state.b2.evaluator.quickVerseId = null;
        state.b2.evaluator.chantId = null;
        state.b2.evaluator.figureIds = [null, null, null, null, null, null, null, null];
        state.b2.evaluator.statusNote = null;
      }
      persist();
      notify();
    },

    setEvaluatorFilter: function (patch) {
      var ev = state[state.activeGame].evaluator;
      if (typeof patch.beadSearch === 'string') ev.beadSearch = patch.beadSearch;
      if (typeof patch.figureSearch === 'string') ev.figureSearch = patch.figureSearch;
      if (typeof patch.filterTag === 'string') ev.filterTag = patch.filterTag;
      if (typeof patch.matchupTab === 'string') ev.matchupTab = patch.matchupTab;
      notify();
    },

    /* Cross-view navigation */
    planPenance: function (bossId) {
      var g = state.activeGame;
      state[g].bosses.bossId = bossId;
      state[g].bosses.searchQuery = '';
      state.activeMode = 'bosses';
      syncMapToEntity(g, bossId, false);
      scrollTopSmooth();
      persist();
      notify();
    },

    equipInEvaluator: function (itemId) {
      var g = state.activeGame;
      var item = GBApp.findItemById(g, itemId);
      if (!item) return;
      var ev = state[g].evaluator;

      if (g === 'b1') {
        if (item.category === 'heart') {
          ev.heartId = item.id;
          showToast('Slotted ' + item.name + ' into Mea Culpa.', false);
        } else if (item.category === 'prayer') {
          ev.prayerId = item.id;
          showToast('Attuned Prayer: ' + item.name + '.', false);
        } else if (item.category === 'bead') {
          if (ev.beadIds.indexOf(item.id) === -1) {
            if (ev.beadIds.length >= ev.knotCount) {
              if (ev.knotCount < 8) {
                ev.knotCount += 1;
                ev.beadIds = ev.beadIds.concat([item.id]);
                ev.statusNote = 'Rosary Knots expanded by +1 to fit ' + item.name + '.';
                showToast('Expanded Rosary to ' + ev.knotCount + ' knots & equipped ' + item.name + '.', false);
              } else {
                showToast('All 8 Rosary Knots are full — swap a bead in Evaluator.', true);
              }
            } else {
              ev.beadIds = ev.beadIds.concat([item.id]);
              showToast('Equipped ' + item.name + ' on Rosary.', false);
            }
          } else {
            showToast(item.name + ' is already equipped.', false);
          }
        }
      } else {
        if (item.category === 'weapon') {
          ev.weaponId = item.id;
          showToast('Equipped weapon: ' + item.name + '.', false);
        } else if (item.category === 'prayer') {
          if (item.subType && item.subType.indexOf('Quick Verse') !== -1) {
            ev.quickVerseId = item.id;
            showToast('Equipped Quick Verse: ' + item.name + '.', false);
          } else {
            ev.chantId = item.id;
            showToast('Equipped Chant: ' + item.name + '.', false);
          }
        } else if (item.category === 'bead') {
          if (ev.beadIds.indexOf(item.id) === -1) {
            if (ev.beadIds.length >= 5) {
              showToast('All 5 B2 Rosary slots are full — swap a bead in Evaluator.', true);
            } else {
              ev.beadIds = ev.beadIds.concat([item.id]);
              showToast('Equipped ' + item.name + '.', false);
            }
          } else {
            showToast(item.name + ' is already equipped.', false);
          }
        } else if (item.category === 'figure') {
          var alreadyIdx = ev.figureIds.indexOf(item.id);
          if (alreadyIdx !== -1) {
            showToast(item.name + ' is already placed in Altarpiece slot #' + (alreadyIdx + 1) + '.', false);
          } else {
            var emptyIdx = ev.figureIds.indexOf(null);
            var targetIdx = emptyIdx !== -1 ? emptyIdx : ev.activeFigureSlot;
            ev.figureIds[targetIdx] = item.id;
            showToast('Placed ' + item.name + ' into Altarpiece Slot ' + (targetIdx + 1) + '.', false);
          }
        }
      }

      state.activeMode = 'evaluator';
      persist();
      scrollTopSmooth();
      notify();
    },

    loadBuildInEvaluator: function (loadout, bossName, stageLabel, stageObj) {
      var g = state.activeGame;
      var ev = state[g].evaluator;
      if (g === 'b1') {
        var prevKnots = ev.knotCount;
        var targetKnots = clamp((stageObj && stageObj.knotBudget) || 5, 2, 8);
        ev.knotCount = targetKnots;
        ev.heartId = loadout.heartId || ev.heartId;
        ev.prayerId = loadout.prayerId || ev.prayerId;
        ev.beadIds = (loadout.beadIds || []).slice(0, targetKnots);
        ev.statusNote =
          'Loaded ' + stageLabel + ' loadout for ' + bossName +
          (prevKnots !== targetKnots
            ? ' (Rosary Knots adjusted from ' + prevKnots + ' to ' + targetKnots + ').'
            : ' (' + targetKnots + ' Rosary Knots).');
      } else {
        ev.weaponId = loadout.weaponId || 'ruego-al-alba';
        ev.beadIds = (loadout.beadIds || []).slice(0, 5);
        ev.quickVerseId = loadout.quickVerseId || null;
        ev.chantId = loadout.chantId || null;
        ev.figureIds = normalizeSlots(loadout.figureIds);
        ev.statusNote = 'Loaded ' + stageLabel + ' loadout for ' + bossName + ' into Build Evaluator.';
      }
      state.activeMode = 'evaluator';
      persist();
      scrollTopSmooth();
      showToast('Loadout equipped for ' + bossName + '.', false);
      notify();
    },

    locateOnMap: function (entityId) {
      var g = state.activeGame;
      var pin = syncMapToEntity(g, entityId, true);
      state.activeMode = 'map';
      state[g].map.pendingCenter = true;
      scrollTopSmooth();
      if (!pin) {
        showToast('Pin coordinates unavailable for this specific entry — showing regional chart.', false);
      }
      notify();
    },

    viewLore: function (entityId, category) {
      var g = state.activeGame;
      var arc = state[g].archive;
      arc.category = category || 'all';
      arc.area = 'all';
      arc.dlc = 'all';
      arc.query = '';
      arc.showAll = true;
      arc.selectedId = entityId;
      arc.pendingFocus = true;
      state.activeMode = 'archive';
      notify();
    },

    /* Map */
    toggleMapLayer: function (kind) {
      var layers = state[state.activeGame].map.layers;
      if (!(kind in layers)) return;
      layers[kind] = !layers[kind];
      notify();
    },

    selectMapPin: function (pinId, center) {
      var g = state.activeGame;
      if (!pinId) {
        state[g].map.activePinId = null;
        notify();
        return;
      }
      syncMapToEntity(g, pinId, true);
      if (center) state[g].map.pendingCenter = true;
      notify();
    },

    selectMapRegion: function (regionId) {
      state[state.activeGame].map.activeRegionId = regionId;
      notify();
    },

    setMapZoom: function (nextZoom) {
      var clamped = Math.round(clamp(nextZoom, 1, 2.4) * 10) / 10;
      state[state.activeGame].map.zoom = clamped;
      notify();
    },

    clearMapPendingCenter: function () {
      state[state.activeGame].map.pendingCenter = false;
    },
  };
})(window);

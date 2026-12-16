/* Boss Advisor (The Confessor) View (window.GBApp.Views.Bosses) */
(function (global) {
  'use strict';

  var GBApp = (global.GBApp = global.GBApp || {});
  GBApp.Views = GBApp.Views || {};

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function gearChipHtml(item, labelPrefix) {
    if (!item) return '';
    var imgTag = item.image
      ? '<img src="' + esc(item.image) + '" alt="" class="pixel-art" onerror="this.style.display=\'none\'">'
      : '';
    return (
      '<span class="gear-chip">' +
      imgTag +
      (labelPrefix ? '<span style="font-size:0.64rem;text-transform:uppercase;color:var(--accent-gold);">' + esc(labelPrefix) + ':</span> ' : '') +
      '<span>' + esc(item.name) + '</span>' +
      '</span>'
    );
  }

  GBApp.Views.Bosses = {
    mount: function (root) {
      root.innerHTML =
        '<section style="display:flex;flex-direction:column;gap:18px;">' +
        '<div class="gb-surface">' +
        '<h1 id="bosses-heading" class="control-title">The Confessor — Boss Advisor</h1>' +
        '<p id="bosses-sub" class="control-sub">Select any Cvstodia boss and progression stage for elemental weaknesses, parry vs. dodge notes, bile flask windows, and a 1-click Build Evaluator loadout.</p>' +
        '</div>' +
        '<div class="split-bosses">' +
        '<aside class="boss-picker-panel" aria-label="Boss selector">' +
        '<div class="search-box">' +
        '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
        '<input id="bosses-search" class="search-input" type="search" placeholder="Filter bosses or areas..." aria-label="Search bosses">' +
        '</div>' +
        '<div id="bosses-list" class="boss-list" role="listbox" aria-label="Boss roster"></div>' +
        '</aside>' +
        '<section id="bosses-sheet" class="confessor-sheet" aria-live="polite"></section>' +
        '</div>' +
        '</section>';

      var searchEl = root.querySelector('#bosses-search');
      var listEl = root.querySelector('#bosses-list');
      var sheetEl = root.querySelector('#bosses-sheet');

      searchEl.addEventListener('input', function (e) {
        GBApp.State.setBossSearch(e.target.value);
      });

      listEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-boss-id]');
        if (btn) GBApp.State.setBoss(btn.getAttribute('data-boss-id'));
      });

      sheetEl.addEventListener('click', function (e) {
        var stageBtn = e.target.closest('[data-stage]');
        if (stageBtn) {
          GBApp.State.setBossStage(stageBtn.getAttribute('data-stage'));
          return;
        }
        var actBtn = e.target.closest('[data-action]');
        if (!actBtn) return;
        var action = actBtn.getAttribute('data-action');
        if (action === 'locate-boss') {
          GBApp.State.locateOnMap(actBtn.getAttribute('data-id'));
        } else if (action === 'view-lore') {
          GBApp.State.viewLore(actBtn.getAttribute('data-id'), 'boss');
        } else if (action === 'load-evaluator') {
          var st = GBApp.State.get();
          var g = st.activeGame;
          var bosses = (GBApp.getGameData(g).bosses) || [];
          var boss = bosses.find(function (b) { return b.id === st[g].bosses.bossId; }) || bosses[0];
          var stageKey = st[g].bosses.stage;
          var stageObj = (GBApp.getAppData(g).stages || {})[stageKey];
          var strategy = GBApp.TacticsEngine.resolveStrategy(g, boss, stageKey);
          GBApp.State.loadBuildInEvaluator(strategy.loadout, boss.name, stageObj.label, stageObj);
        }
      });
    },

    render: function (root, state) {
      var g = state.activeGame;
      var bs = state[g].bosses;
      var data = GBApp.getGameData(g);
      var app = GBApp.getAppData(g);
      var bosses = data.bosses || [];
      var guides = app.bossGuides || {};
      var stages = app.stages || {};

      root.querySelector('#bosses-heading').textContent = g === 'b1'
        ? 'The Confessor — Blasphemous I Boss Advisor'
        : 'The Confessor — Blasphemous II Boss Advisor';

      var searchEl = root.querySelector('#bosses-search');
      if (global.document.activeElement !== searchEl && searchEl.value !== bs.searchQuery) {
        searchEl.value = bs.searchQuery;
      }

      var q = bs.searchQuery.trim().toLowerCase();
      var filtered = bosses.filter(function (b) {
        if (!q) return true;
        return b.name.toLowerCase().indexOf(q) !== -1 || b.areaName.toLowerCase().indexOf(q) !== -1 || (b.dlc && b.dlc.toLowerCase().indexOf(q) !== -1);
      });

      var listEl = root.querySelector('#bosses-list');
      if (filtered.length === 0) {
        listEl.innerHTML = '<p style="color:var(--text-dim);font-size:0.84rem;padding:12px;">No matching bosses.</p>';
      } else {
        listEl.innerHTML = filtered.map(function (b) {
          var active = b.id === bs.bossId ? ' is-active' : '';
          var hasGuide = Boolean(guides[b.id]);
          return (
            '<button type="button" class="boss-option' + active + '" data-boss-id="' + esc(b.id) + '" role="option" aria-selected="' + (b.id === bs.bossId ? 'true' : 'false') + '">' +
            '<span style="min-width:0;flex:1;"><span class="boss-option-name">' + esc(b.name) + '</span>' +
            '<span class="boss-option-area">' + esc(b.areaName) + (b.dlc ? ' · ' + esc(b.dlc) : '') + '</span></span>' +
            '<span class="badge ' + (hasGuide ? 'badge-gold' : '') + '">' + (hasGuide ? 'Guide' : 'Tag AI') + '</span>' +
            '</button>'
          );
        }).join('');
      }

      var boss = bosses.find(function (b) { return b.id === bs.bossId; }) || bosses[0];
      if (!boss) return;

      var strategy = GBApp.TacticsEngine.resolveStrategy(g, boss, bs.stage);
      var stageInfo = stages[bs.stage] || stages.mid;
      var diffCls = strategy.difficulty === 'Extreme' || strategy.difficulty === 'High'
        ? 'badge-crimson'
        : strategy.difficulty === 'Moderate'
          ? 'badge-gold'
          : '';

      var stageBtns = ['early', 'mid', 'late'].map(function (sk) {
        var st = stages[sk];
        return '<button type="button" class="stage-btn' + (bs.stage === sk ? ' is-active' : '') + '" data-stage="' + sk + '">' + esc(st.label) + '</button>';
      }).join('');

      var dealtHtml = (boss.elementsDealt || []).map(function (el) {
        return '<span class="badge badge-crimson">' + esc(el) + '</span>';
      }).join('');
      var weakHtml = (boss.weaknesses || []).map(function (w) {
        return '<span class="badge badge-strong">' + esc(w) + '</span>';
      }).join('');
      var resHtml = (boss.resistances || []).map(function (r) {
        return '<span class="badge badge-moderate">' + esc(r) + '</span>';
      }).join('');

      var loadoutHtml = '';
      var lo = strategy.loadout || {};
      if (g === 'b1') {
        var heart = GBApp.findItemById('b1', lo.heartId);
        var prayer = GBApp.findItemById('b1', lo.prayerId);
        loadoutHtml += gearChipHtml(heart, 'Heart');
        loadoutHtml += gearChipHtml(prayer, 'Prayer');
        (lo.beadIds || []).forEach(function (bid) {
          loadoutHtml += gearChipHtml(GBApp.findItemById('b1', bid));
        });
      } else {
        var weapon = GBApp.findItemById('b2', lo.weaponId);
        var qv = GBApp.findItemById('b2', lo.quickVerseId);
        var ch = GBApp.findItemById('b2', lo.chantId);
        loadoutHtml += gearChipHtml(weapon, 'Weapon');
        loadoutHtml += gearChipHtml(qv, 'Verse');
        loadoutHtml += gearChipHtml(ch, 'Chant');
        (lo.beadIds || []).forEach(function (bid) {
          loadoutHtml += gearChipHtml(GBApp.findItemById('b2', bid));
        });
        (lo.figureIds || []).filter(Boolean).forEach(function (fid) {
          loadoutHtml += gearChipHtml(GBApp.findItemById('b2', fid), 'Fig');
        });
      }

      var attacksHtml = (strategy.keyAttacks || []).map(function (atk) {
        return (
          '<li class="attack-item">' +
          '<span class="attack-name">' + esc(atk.name) + '</span>' +
          '<span class="attack-counter">' + esc(atk.counter) + '</span>' +
          '</li>'
        );
      }).join('');

      root.querySelector('#bosses-sheet').innerHTML =
        '<div class="confessor-hero">' +
        '<div class="confessor-boss-ident">' +
        GBApp.renderArt(boss, 'md') +
        '<div style="min-width:0;">' +
        '<h2 style="font-size:1.34rem;">' + esc(boss.name) + '</h2>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:6px;font-size:0.8rem;color:var(--text-muted);">' +
        '<span class="font-mono-num" style="color:var(--text-wax);">HP ' + esc(boss.hp) + '</span>' +
        '<span>·</span>' +
        '<span>' + esc(boss.subArea || boss.areaName) + '</span>' +
        '<span class="badge ' + diffCls + '">' + esc(strategy.difficulty) + ' Threat</span>' +
        (boss.dlc ? '<span class="badge badge-gold">' + esc(boss.dlc) + '</span>' : '') +
        '</div>' +
        '<div class="element-row">' +
        '<div class="element-group"><span style="font-size:0.7rem;color:var(--text-dim);text-transform:uppercase;">Deals:</span> ' + dealtHtml + '</div>' +
        '<div class="element-group"><span style="font-size:0.7rem;color:var(--text-dim);text-transform:uppercase;">Weak:</span> ' + weakHtml + '</div>' +
        (resHtml ? '<div class="element-group"><span style="font-size:0.7rem;color:var(--text-dim);text-transform:uppercase;">Resists:</span> ' + resHtml + '</div>' : '') +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '<button type="button" class="btn btn-ghost" data-action="locate-boss" data-id="' + esc(boss.id) + '">Locate on Map</button>' +
        '<button type="button" class="btn btn-ghost" data-action="view-lore" data-id="' + esc(boss.id) + '">View Lore</button>' +
        '</div>' +
        '</div>' +
        '<div class="stage-toggle" role="group" aria-label="Playthrough stage">' + stageBtns + '</div>' +
        '<div class="stage-gear-line font-mono-num">' + esc(stageInfo.gearSummary) + '</div>' +
        '<div class="tactic-section">' +
        '<div class="tactic-label">Combat Tempo</div>' +
        '<p class="tactic-text">' + esc(strategy.tempo) + '</p>' +
        '</div>' +
        '<div class="tactic-section">' +
        '<div class="tactic-label">Parry vs. Dodge</div>' +
        '<p class="tactic-text">' + esc(strategy.parryVsDodge) + '</p>' +
        '</div>' +
        '<div class="tactic-section">' +
        '<div class="tactic-label">Safe Bile Flask Windows</div>' +
        '<p class="tactic-text">' + esc(strategy.healingWindows) + '</p>' +
        '</div>' +
        '<div class="tactic-section">' +
        '<div class="tactic-label">Key Attacks &amp; Counters</div>' +
        '<ul class="attack-list">' + attacksHtml + '</ul>' +
        '</div>' +
        '<div class="tactic-section">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
        '<div class="tactic-label" style="margin-bottom:0;">Recommended Stage Loadout</div>' +
        '<button type="button" class="btn btn-primary" data-action="load-evaluator">Load in Evaluator</button>' +
        '</div>' +
        '<div class="loadout-row">' + loadoutHtml + '</div>' +
        (strategy.stageNote ? '<p style="font-size:0.83rem;color:var(--text-muted);">' + esc(strategy.stageNote) + '</p>' : '') +
        '</div>';
    },
  };
})(window);

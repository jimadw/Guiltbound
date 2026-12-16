/* Dual-Game Build Evaluator & Matchup Breakdown View (window.GBApp.Views.Evaluator) */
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

  function renderStatBar(label, value, hint) {
    var cls = value >= 72 ? 'is-strong' : value >= 48 ? 'is-moderate' : 'is-weak';
    return (
      '<div>' +
      '<div class="stat-bar-head">' +
      '<span style="font-weight:600;color:var(--text-wax);">' + esc(label) + '</span>' +
      '<span class="font-mono-num" style="font-weight:700;color:var(--accent-gold-bright);">' + value + ' / 100</span>' +
      '</div>' +
      '<div class="stat-bar-track"><div class="stat-bar-fill ' + cls + '" style="width:' + value + '%;"></div></div>' +
      '<div style="font-size:0.7rem;color:var(--text-dim);margin-top:2px;">' + esc(hint) + '</div>' +
      '</div>'
    );
  }

  function renderReportHtml(game, report, matchupTab) {
    var resHtml = '';
    if (game === 'b2') {
      var resItems = report.detectedResonances || [];
      resHtml =
        '<div class="rater-section">' +
        '<div class="tactic-label">Altarpiece Resonances (' + resItems.filter(function (r) { return r.active; }).length + ' Active)</div>' +
        (resItems.length
          ? '<ul class="synergy-list">' +
            resItems.map(function (r) {
              if (r.active) {
                return '<li class="synergy-item"><strong style="color:var(--accent-gold-bright);">' + esc(r.name) + ':</strong> ' + esc(r.bonus) + '</li>';
              }
              return '<li class="warning-item"><strong>' + esc(r.name) + ' (Inactive):</strong> ' + esc(r.mismatchReason) + '</li>';
            }).join('') +
            '</ul>'
          : '<p style="font-size:0.8rem;color:var(--text-dim);">Place compatible Figures side-by-side inside any of the 4 Altarpiece pairs to ignite gold Resonances.</p>') +
        '</div>';
    }

    var synItems = report.activeSynergies || [];
    var synHtml = synItems.length
      ? '<div class="rater-section"><div class="tactic-label">Build Synergies</div><ul class="synergy-list">' +
        synItems.map(function (s) { return '<li class="synergy-item"><strong>' + esc(s.name) + ':</strong> ' + esc(s.bonus) + '</li>'; }).join('') +
        '</ul></div>'
      : '';

    var warnItems = report.warnings || [];
    var warnHtml =
      '<div class="rater-section">' +
      '<div class="tactic-label" style="' + (warnItems.length ? 'color:var(--status-weak-text);' : '') + '">Anti-Synergies &amp; Weak Links</div>' +
      (warnItems.length
        ? '<ul class="diag-list">' +
          warnItems.map(function (w) { return '<li class="warning-item"><strong>' + esc(w.name) + ':</strong> ' + esc(w.bonus) + '</li>'; }).join('') +
          '</ul>'
        : '<p style="font-size:0.81rem;color:var(--status-strong-text);">No structural anti-synergies detected in this loadout.</p>') +
      '</div>';

    var sugHtml =
      '<div class="rater-section">' +
      '<div class="tactic-label">Upgrade Suggestions</div>' +
      '<ul class="diag-list">' +
      (report.suggestions || []).map(function (s) {
        return '<li style="font-size:0.81rem;color:var(--text-muted);">• ' + esc(s) + '</li>';
      }).join('') +
      '</ul>' +
      '</div>';

    var elemHtml =
      '<div class="rater-section">' +
      '<div class="tactic-label">Elemental Profile</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">' +
      (report.elementalMatchups || []).map(function (em) {
        var bCls = em.tier === 'strong' ? 'badge-strong' : em.tier === 'moderate' ? 'badge-moderate' : 'badge-weak';
        return '<span class="badge ' + bCls + '" title="' + esc(em.note) + '">' + esc(em.element) + ': ' + esc(em.tier) + '</span>';
      }).join('') +
      '</div>' +
      '</div>';

    var bm = report.bossMatchups || { strong: [], moderate: [], weak: [] };
    var activeBosses = bm[matchupTab] || bm.strong;
    var tabHtml =
      '<div class="matchup-tabs" role="tablist" aria-label="Boss matchup tiers">' +
      '<button type="button" class="matchup-tab-btn' + (matchupTab === 'strong' ? ' is-active-strong' : '') + '" data-matchup-tab="strong">Strong <span class="font-mono-num">(' + bm.strong.length + ')</span></button>' +
      '<button type="button" class="matchup-tab-btn' + (matchupTab === 'moderate' ? ' is-active-moderate' : '') + '" data-matchup-tab="moderate">Moderate <span class="font-mono-num">(' + bm.moderate.length + ')</span></button>' +
      '<button type="button" class="matchup-tab-btn' + (matchupTab === 'weak' ? ' is-active-weak' : '') + '" data-matchup-tab="weak">Weak <span class="font-mono-num">(' + bm.weak.length + ')</span></button>' +
      '</div>';

    var bossListHtml = activeBosses.length
      ? '<div class="matchup-list">' +
        activeBosses.map(function (b) {
          return (
            '<div class="matchup-row">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
            '<div style="display:flex;align-items:center;gap:9px;min-width:0;">' +
            GBApp.renderArt({ name: b.name, image: b.image, category: 'boss' }, 'sm') +
            '<div style="min-width:0;">' +
            '<div style="font-family:var(--font-display);font-size:0.82rem;font-weight:600;color:var(--text-wax);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(b.name) + '</div>' +
            '<div style="font-size:0.72rem;color:var(--text-muted);margin-top:2px;">' + esc(b.reason) + '</div>' +
            '</div>' +
            '</div>' +
            '<button type="button" class="btn btn-ghost" data-plan-boss="' + esc(b.id) + '" style="min-height:28px;padding:3px 9px;font-size:0.7rem;flex-shrink:0;">Tactics</button>' +
            '</div>' +
            '</div>'
          );
        }).join('') +
        '</div>'
      : '<p style="font-size:0.8rem;color:var(--text-dim);margin-top:8px;">No bosses fall in the ' + esc(matchupTab) + ' tier for this loadout.</p>';

    return (
      '<div class="grade-hero">' +
      '<div>' +
      '<div style="font-size:0.66rem;text-transform:uppercase;letter-spacing:0.13em;color:var(--text-dim);">Build Archetype</div>' +
      '<h2 style="font-size:1.14rem;margin-top:2px;">' + esc(report.archetype) + '</h2>' +
      '<div class="font-mono-num" style="font-size:0.86rem;color:var(--accent-gold-bright);margin-top:3px;">Score: ' + report.score + ' / 100</div>' +
      '</div>' +
      '<div class="grade-badge grade-' + esc(report.grade) + ' num-tabular">' +
      '<span style="font-size:1.85rem;font-weight:700;line-height:1;">' + esc(report.grade) + '</span>' +
      '<span style="font-size:0.56rem;text-transform:uppercase;letter-spacing:0.14em;margin-top:2px;">Grade</span>' +
      '</div>' +
      '</div>' +
      '<div class="stat-bars">' +
      renderStatBar('Offense', report.coreStats.offense, 'Weapon / Prayer burst & offensive multipliers') +
      renderStatBar('Defense / Resistances', report.coreStats.defense, 'Physical & elemental damage mitigation') +
      renderStatBar('Fervour Economy', report.coreStats.fervour, 'Fervour generation, cost efficiency & sustain') +
      renderStatBar('Versatility / Sustain', report.coreStats.versatility, 'Bile Flask safety, parries, mobility & time control') +
      '</div>' +
      elemHtml +
      '<div class="rater-section">' +
      '<div class="tactic-label">Boss Matchup Breakdown</div>' +
      tabHtml +
      bossListHtml +
      '</div>' +
      resHtml +
      synHtml +
      warnHtml +
      sugHtml
    );
  }

  GBApp.Views.Evaluator = {
    mount: function (root) {
      root.innerHTML =
        '<section style="display:flex;flex-direction:column;gap:18px;">' +
        '<div class="gb-surface" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">' +
        '<div>' +
        '<h1 id="eval-heading" class="control-title">Build Evaluator &amp; Matchup Analyzer</h1>' +
        '<p id="eval-sub" class="control-sub"></p>' +
        '</div>' +
        '<button type="button" id="eval-clear" class="btn btn-ghost">Clear Loadout</button>' +
        '</div>' +
        '<div class="split-evaluator">' +
        '<section id="eval-left" class="eval-panel" aria-label="Loadout configuration"></section>' +
        '<aside id="eval-report" class="report-panel" aria-live="polite" aria-label="Live build evaluation report"></aside>' +
        '</div>' +
        '</section>';

      var leftEl = root.querySelector('#eval-left');
      var reportEl = root.querySelector('#eval-report');

      root.querySelector('#eval-clear').addEventListener('click', function () {
        GBApp.State.clearEvaluator();
      });

      leftEl.addEventListener('click', function (e) {
        var btn = e.target.closest('button');
        if (!btn) return;
        if (btn.id === 'b1-knot-dec') {
          GBApp.State.setB1KnotCount(GBApp.State.get().b1.evaluator.knotCount - 1);
          return;
        }
        if (btn.id === 'b1-knot-inc') {
          GBApp.State.setB1KnotCount(GBApp.State.get().b1.evaluator.knotCount + 1);
          return;
        }
        if (btn.hasAttribute('data-b1-bead')) {
          GBApp.State.toggleB1Bead(btn.getAttribute('data-b1-bead'));
          return;
        }
        if (btn.hasAttribute('data-b2-weapon')) {
          GBApp.State.setB2Weapon(btn.getAttribute('data-b2-weapon'));
          return;
        }
        if (btn.hasAttribute('data-b2-bead')) {
          GBApp.State.toggleB2Bead(btn.getAttribute('data-b2-bead'));
          return;
        }
        if (btn.hasAttribute('data-clear-slot')) {
          e.stopPropagation();
          GBApp.State.assignB2FigureSlot(Number(btn.getAttribute('data-clear-slot')), null);
          return;
        }
        if (btn.hasAttribute('data-altar-slot')) {
          GBApp.State.setB2ActiveFigureSlot(Number(btn.getAttribute('data-altar-slot')));
          return;
        }
        if (btn.hasAttribute('data-b2-figure')) {
          var ev = GBApp.State.get().b2.evaluator;
          var figId = btn.getAttribute('data-b2-figure');
          var existingIdx = ev.figureIds.indexOf(figId);
          if (existingIdx !== -1) {
            GBApp.State.assignB2FigureSlot(existingIdx, null);
          } else {
            GBApp.State.assignB2FigureSlot(ev.activeFigureSlot, figId);
          }
        }
      });

      leftEl.addEventListener('input', function (e) {
        if (e.target.id === 'b1-bead-search' || e.target.id === 'b2-bead-search') {
          GBApp.State.setEvaluatorFilter({ beadSearch: e.target.value });
        } else if (e.target.id === 'b2-figure-search') {
          GBApp.State.setEvaluatorFilter({ figureSearch: e.target.value });
        }
      });

      leftEl.addEventListener('change', function (e) {
        if (e.target.id === 'b1-knot-input') {
          GBApp.State.setB1KnotCount(e.target.value);
        }
      });

      reportEl.addEventListener('click', function (e) {
        var tabBtn = e.target.closest('[data-matchup-tab]');
        if (tabBtn) {
          GBApp.State.setEvaluatorFilter({ matchupTab: tabBtn.getAttribute('data-matchup-tab') });
          return;
        }
        var planBtn = e.target.closest('[data-plan-boss]');
        if (planBtn) {
          GBApp.State.planPenance(planBtn.getAttribute('data-plan-boss'));
        }
      });
    },

    render: function (root, state) {
      var g = state.activeGame;
      var ev = state[g].evaluator;
      var data = GBApp.getGameData(g);
      var report = GBApp.EvaluatorEngine.evaluate(g, ev);

      root.querySelector('#eval-heading').textContent = g === 'b1'
        ? 'Build Evaluator — Blasphemous I'
        : 'Build Evaluator — Blasphemous II';
      root.querySelector('#eval-sub').textContent = g === 'b1'
        ? 'Combine Mea Culpa Heart, Rosary Knots (2–8), and Prayer for live grading, anti-synergy checks, and Elemental / Boss Matchups.'
        : 'Combine Weapon, 5 Rosary Beads, Quick Verse, Chant, and 8-slot Altarpiece of Favours with live gold Resonance detection & Boss Matchups.';

      var leftEl = root.querySelector('#eval-left');

      // Preserve active search focus/cursor cleanly
      var activeId = global.document.activeElement && global.document.activeElement.id;
      var savedSearchVal = activeId ? global.document.activeElement.value : '';

      if (g === 'b1') {
        var hearts = data.hearts || [];
        var prayers = data.prayers || [];
        var beads = data.rosaryBeads || [];
        var selHeart = hearts.find(function (h) { return h.id === ev.heartId; });
        var selPrayer = prayers.find(function (p) { return p.id === ev.prayerId; });
        var beadMap = {};
        beads.forEach(function (b) { beadMap[b.id] = b; });

        var socketsHtml = '';
        for (var k = 0; k < ev.knotCount; k++) {
          socketsHtml += '<span class="knot-socket' + (k < ev.beadIds.length ? ' is-filled' : '') + '"></span>';
        }

        var stripHtml = ev.beadIds.length
          ? ev.beadIds.map(function (bid) {
              var b = beadMap[bid];
              if (!b) return '';
              return (
                '<button type="button" class="equipped-pill" data-b1-bead="' + esc(b.id) + '" title="Click to unequip">' +
                '<img src="' + esc(b.image) + '" alt="">' +
                '<span>' + esc(b.name) + '</span>' +
                '<span aria-hidden="true" style="opacity:0.7;">×</span>' +
                '</button>'
              );
            }).join('')
          : '<span style="font-size:0.8rem;color:var(--text-dim);">No Rosary Beads slotted. Pick beads below.</span>';

        var bq = (ev.beadSearch || '').trim().toLowerCase();
        var filteredBeads = beads.filter(function (b) {
          if (!bq) return true;
          return b.name.toLowerCase().indexOf(bq) !== -1 || b.effect.toLowerCase().indexOf(bq) !== -1 || b.subType.toLowerCase().indexOf(bq) !== -1;
        });

        var eqSet = {};
        ev.beadIds.forEach(function (id) { eqSet[id] = true; });
        var full = ev.beadIds.length >= ev.knotCount;

        leftEl.innerHTML =
          (ev.statusNote ? '<div class="eval-note-banner">' + esc(ev.statusNote) + '</div>' : '') +
          '<div class="eval-block">' +
          '<div class="knot-header">' +
          '<div>' +
          '<span style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-dim);display:block;">Rosary Knots</span>' +
          '<strong class="font-mono-num" style="font-size:1.05rem;color:var(--accent-gold-bright);">' + ev.beadIds.length + ' / ' + ev.knotCount + ' Equipped</strong>' +
          '</div>' +
          '<div class="knot-controls">' +
          '<button type="button" id="b1-knot-dec" class="knot-step-btn" ' + (ev.knotCount <= 2 ? 'disabled' : '') + ' aria-label="Decrease Rosary knots">−</button>' +
          '<input id="b1-knot-input" class="knot-input" type="number" min="2" max="8" value="' + ev.knotCount + '" aria-label="Rosary knot capacity">' +
          '<button type="button" id="b1-knot-inc" class="knot-step-btn" ' + (ev.knotCount >= 8 ? 'disabled' : '') + ' aria-label="Increase Rosary knots">+</button>' +
          '</div>' +
          '</div>' +
          '<div class="knot-sockets">' + socketsHtml + '</div>' +
          '</div>' +
          '<div class="eval-block">' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">' +
          '<div>' +
          '<div class="section-micro-label">Mea Culpa Heart</div>' +
          '<div id="b1-heart-select"></div>' +
          (selHeart
            ? '<div style="margin-top:6px;font-size:0.75rem;color:var(--text-muted);">' + esc(selHeart.effect) +
              ' <span style="color:#fca5a5;">(' + esc(selHeart.tradeOff) + ')</span></div>'
            : '') +
          '</div>' +
          '<div>' +
          '<div class="section-micro-label">Attuned Prayer</div>' +
          '<div id="b1-prayer-select"></div>' +
          (selPrayer
            ? '<div style="margin-top:6px;font-size:0.75rem;color:var(--text-muted);">' + esc(selPrayer.effect) + '</div>'
            : '') +
          '</div>' +
          '</div>' +
          '</div>' +
          '<div class="eval-block">' +
          '<div class="section-micro-label">Equipped Rosary Beads</div>' +
          '<div class="equipped-strip">' + stripHtml + '</div>' +
          '<div class="search-box" style="margin-bottom:10px;">' +
          '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
          '<input id="b1-bead-search" class="search-input" type="search" value="' + esc(ev.beadSearch || '') + '" placeholder="Filter B1 Rosary Beads (e.g., Fire, Fervour, Pelican)..." aria-label="Filter B1 Rosary Beads">' +
          '</div>' +
          '<div class="gear-grid">' +
          filteredBeads.map(function (b) {
            var isEq = Boolean(eqSet[b.id]);
            return (
              '<button type="button" class="gear-tile' + (isEq ? ' is-equipped' : '') + (!isEq && full ? ' is-blocked' : '') + '" data-b1-bead="' + esc(b.id) + '" title="' + esc(b.effect) + '">' +
              '<div class="gear-tile-art"><img src="' + esc(b.image) + '" alt="' + esc(b.name) + '" class="pixel-art" onerror="this.style.display=\'none\'"></div>' +
              '<div class="gear-tile-name">' + esc(b.name) + '</div>' +
              '<div class="gear-tile-sub">' + esc(b.subType) + '</div>' +
              '</button>'
            );
          }).join('') +
          '</div>' +
          '</div>';

        GBApp.CustomSelect.mount(leftEl.querySelector('#b1-heart-select'), {
          id: 'b1-heart-btn',
          ariaLabel: 'Select Mea Culpa Heart',
          onChange: function (val) { GBApp.State.setB1Heart(val === 'none' ? null : val); },
        });
        GBApp.CustomSelect.render(
          leftEl.querySelector('#b1-heart-select'),
          [{ value: 'none', label: 'No Heart Slotted' }].concat(hearts.map(function (h) { return { value: h.id, label: h.name }; })),
          ev.heartId || 'none'
        );

        GBApp.CustomSelect.mount(leftEl.querySelector('#b1-prayer-select'), {
          id: 'b1-prayer-btn',
          ariaLabel: 'Select Prayer',
          onChange: function (val) { GBApp.State.setB1Prayer(val === 'none' ? null : val); },
        });
        GBApp.CustomSelect.render(
          leftEl.querySelector('#b1-prayer-select'),
          [{ value: 'none', label: 'No Prayer Attuned' }].concat(prayers.map(function (p) { return { value: p.id, label: p.name }; })),
          ev.prayerId || 'none'
        );
      } else {
        // Blasphemous II Loadout Sheet
        var weapons = data.weapons || [];
        var beads2 = data.rosaryBeads || [];
        var figures = data.figures || [];
        var prayers2 = data.prayers || [];
        var quickVerses = prayers2.filter(function (p) { return p.subType && p.subType.indexOf('Quick Verse') !== -1; });
        var chants = prayers2.filter(function (p) { return p.subType && p.subType.indexOf('Chant') !== -1; });

        var beadMap2 = {}; beads2.forEach(function (b) { beadMap2[b.id] = b; });
        var figMap = {}; figures.forEach(function (f) { figMap[f.id] = f; });

        var resByPair = {};
        (report.detectedResonances || []).forEach(function (r) { resByPair[r.pairIndex] = r; });

        var pairsHtml = [0, 1, 2, 3].map(function (pIdx) {
          var res = resByPair[pIdx];
          var pairCls = 'altar-pair' + (res ? (res.active ? ' has-resonance' : ' has-mismatch') : '');
          var resTag = res
            ? (res.active
                ? '<span class="badge badge-gold">' + esc(res.name) + '</span>'
                : '<span class="badge badge-moderate">' + esc(res.name) + ' (Mismatch)</span>')
            : '<span style="font-size:0.65rem;color:var(--text-dim);">No Resonance</span>';

          var slotsHtml = [pIdx * 2, pIdx * 2 + 1].map(function (sIdx) {
            var fid = ev.figureIds[sIdx];
            var f = fid ? figMap[fid] : null;
            var isTarget = ev.activeFigureSlot === sIdx;
            if (f) {
              var imgHtml = f.image
                ? '<img src="' + esc(f.image) + '" alt="' + esc(f.name) + '" class="pixel-art" onerror="this.style.display=\'none\'">'
                : '<span style="font-size:0.75rem;color:var(--accent-gold);">★</span>';
              return (
                '<div style="position:relative;">' +
                '<button type="button" class="altar-slot-btn is-filled' + (isTarget ? ' is-target' : '') + '" data-altar-slot="' + sIdx + '" style="width:100%;" title="' + esc(f.effect) + '">' +
                imgHtml +
                '<span style="font-size:0.68rem;font-weight:600;color:var(--text-wax);line-height:1.15;">' + esc(f.name) + '</span>' +
                '</button>' +
                '<button type="button" data-clear-slot="' + sIdx + '" aria-label="Remove ' + esc(f.name) + '" style="position:absolute;top:3px;right:4px;border:none;background:transparent;color:var(--text-dim);font-size:0.78rem;padding:2px 4px;">×</button>' +
                '</div>'
              );
            }
            return (
              '<button type="button" class="altar-slot-btn' + (isTarget ? ' is-target' : '') + '" data-altar-slot="' + sIdx + '">' +
              '<span style="font-size:0.74rem;color:' + (isTarget ? 'var(--accent-gold-bright)' : 'var(--text-dim)') + ';">Slot ' + (sIdx + 1) + '</span>' +
              '<span style="font-size:0.64rem;color:var(--text-dim);">' + (isTarget ? 'Pick Figure ↓' : 'Empty') + '</span>' +
              '</button>'
            );
          }).join('');

          return (
            '<div class="' + pairCls + '">' +
            '<div class="altar-pair-head">' +
            '<span style="font-size:0.66rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-dim);">Pair ' + (pIdx + 1) + '</span>' +
            resTag +
            '</div>' +
            '<div class="altar-pair-slots">' + slotsHtml + '</div>' +
            '</div>'
          );
        }).join('');

        var b2BeadStrip = ev.beadIds.length
          ? ev.beadIds.map(function (bid) {
              var b = beadMap2[bid];
              if (!b) return '';
              return (
                '<button type="button" class="equipped-pill" data-b2-bead="' + esc(b.id) + '" title="Click to unequip">' +
                '<img src="' + esc(b.image) + '" alt="">' +
                '<span>' + esc(b.name) + '</span>' +
                '<span aria-hidden="true" style="opacity:0.7;">×</span>' +
                '</button>'
              );
            }).join('')
          : '<span style="font-size:0.8rem;color:var(--text-dim);">No Rosary Beads equipped (0 / 5).</span>';

        var eqBeads2 = {}; ev.beadIds.forEach(function (id) { eqBeads2[id] = true; });
        var eqFigs = {}; ev.figureIds.forEach(function (id) { if (id) eqFigs[id] = true; });
        var fq = (ev.figureSearch || '').trim().toLowerCase();
        var bq2 = (ev.beadSearch || '').trim().toLowerCase();

        var visFigs = figures.filter(function (f) {
          return !fq || f.name.toLowerCase().indexOf(fq) !== -1 || f.effect.toLowerCase().indexOf(fq) !== -1 || f.subType.toLowerCase().indexOf(fq) !== -1;
        });
        var visBeads2 = beads2.filter(function (b) {
          return !bq2 || b.name.toLowerCase().indexOf(bq2) !== -1 || b.effect.toLowerCase().indexOf(bq2) !== -1 || b.subType.toLowerCase().indexOf(bq2) !== -1;
        });

        leftEl.innerHTML =
          (ev.statusNote ? '<div class="eval-note-banner">' + esc(ev.statusNote) + '</div>' : '') +
          '<div class="eval-block">' +
          '<div class="section-micro-label">Primary Weapon</div>' +
          '<div class="weapon-grid">' +
          weapons.map(function (w) {
            var isAct = w.id === ev.weaponId;
            return (
              '<button type="button" class="weapon-card-btn' + (isAct ? ' is-active' : '') + '" data-b2-weapon="' + esc(w.id) + '">' +
              '<div class="weapon-card-art"><img src="' + esc(w.image) + '" alt="' + esc(w.name) + '"></div>' +
              '<div style="min-width:0;">' +
              '<div style="font-family:var(--font-display);font-size:0.84rem;font-weight:600;color:var(--text-wax);">' + esc(w.name) + '</div>' +
              '<div style="font-size:0.68rem;color:var(--text-muted);margin-top:2px;">' + esc(w.subType) + '</div>' +
              '</div>' +
              '</button>'
            );
          }).join('') +
          '</div>' +
          '</div>' +
          '<div class="eval-block">' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">' +
          '<div><div class="section-micro-label">Quick Verse</div><div id="b2-qv-select"></div></div>' +
          '<div><div class="section-micro-label">Chant</div><div id="b2-chant-select"></div></div>' +
          '</div>' +
          '</div>' +
          '<div class="eval-block">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">' +
          '<div class="section-micro-label" style="margin-bottom:0;">Altarpiece of Favours (8 Slots / 4 Resonance Pairs)</div>' +
          '<span style="font-size:0.72rem;color:var(--accent-gold-bright);">Target Slot: #' + (ev.activeFigureSlot + 1) + '</span>' +
          '</div>' +
          '<div class="altarpiece-pairs">' + pairsHtml + '</div>' +
          '<div class="search-box" style="margin:12px 0 10px;">' +
          '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
          '<input id="b2-figure-search" class="search-input" type="search" value="' + esc(ev.figureSearch || '') + '" placeholder="Filter Altarpiece Figures (e.g., Anointed, Novice, Alchemist, Crisanta)..." aria-label="Filter Altarpiece Figures">' +
          '</div>' +
          '<div class="gear-grid">' +
          visFigs.map(function (f) {
            var isEq = Boolean(eqFigs[f.id]);
            var imgTag = f.image ? '<img src="' + esc(f.image) + '" alt="' + esc(f.name) + '" class="pixel-art" onerror="this.style.display=\'none\'">' : '<span style="color:var(--accent-gold);">★</span>';
            return (
              '<button type="button" class="gear-tile' + (isEq ? ' is-equipped' : '') + '" data-b2-figure="' + esc(f.id) + '" title="' + esc(f.effect) + '">' +
              '<div class="gear-tile-art">' + imgTag + '</div>' +
              '<div class="gear-tile-name">' + esc(f.name) + '</div>' +
              '<div class="gear-tile-sub">' + esc(f.subType) + '</div>' +
              '</button>'
            );
          }).join('') +
          '</div>' +
          '</div>' +
          '<div class="eval-block">' +
          '<div class="section-micro-label">Rosary Beads (' + ev.beadIds.length + ' / 5 Slots)</div>' +
          '<div class="equipped-strip">' + b2BeadStrip + '</div>' +
          '<div class="search-box" style="margin-bottom:10px;">' +
          '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
          '<input id="b2-bead-search" class="search-input" type="search" value="' + esc(ev.beadSearch || '') + '" placeholder="Filter B2 Rosary Beads (e.g., Miasma, Physical, Fervour)..." aria-label="Filter B2 Rosary Beads">' +
          '</div>' +
          '<div class="gear-grid">' +
          visBeads2.map(function (b) {
            var isEq = Boolean(eqBeads2[b.id]);
            var blocked = !isEq && ev.beadIds.length >= 5;
            return (
              '<button type="button" class="gear-tile' + (isEq ? ' is-equipped' : '') + (blocked ? ' is-blocked' : '') + '" data-b2-bead="' + esc(b.id) + '" title="' + esc(b.effect) + '">' +
              '<div class="gear-tile-art"><img src="' + esc(b.image) + '" alt="' + esc(b.name) + '" class="pixel-art" onerror="this.style.display=\'none\'"></div>' +
              '<div class="gear-tile-name">' + esc(b.name) + '</div>' +
              '<div class="gear-tile-sub">' + esc(b.subType) + '</div>' +
              '</button>'
            );
          }).join('') +
          '</div>' +
          '</div>';

        GBApp.CustomSelect.mount(leftEl.querySelector('#b2-qv-select'), {
          id: 'b2-qv-btn',
          ariaLabel: 'Select Quick Verse',
          onChange: function (val) { GBApp.State.setB2QuickVerse(val === 'none' ? null : val); },
        });
        GBApp.CustomSelect.render(
          leftEl.querySelector('#b2-qv-select'),
          [{ value: 'none', label: 'No Quick Verse' }].concat(quickVerses.map(function (p) { return { value: p.id, label: p.name }; })),
          ev.quickVerseId || 'none'
        );

        GBApp.CustomSelect.mount(leftEl.querySelector('#b2-chant-select'), {
          id: 'b2-chant-btn',
          ariaLabel: 'Select Chant',
          onChange: function (val) { GBApp.State.setB2Chant(val === 'none' ? null : val); },
        });
        GBApp.CustomSelect.render(
          leftEl.querySelector('#b2-chant-select'),
          [{ value: 'none', label: 'No Chant' }].concat(chants.map(function (p) { return { value: p.id, label: p.name }; })),
          ev.chantId || 'none'
        );
      }

      if (activeId && (activeId === 'b1-bead-search' || activeId === 'b2-bead-search' || activeId === 'b2-figure-search')) {
        var restored = leftEl.querySelector('#' + activeId);
        if (restored) {
          restored.focus();
          restored.value = savedSearchVal;
          try { restored.setSelectionRange(savedSearchVal.length, savedSearchVal.length); } catch (e) {}
        }
      }

      root.querySelector('#eval-report').innerHTML = renderReportHtml(g, report, ev.matchupTab || 'strong');
    },
  };
})(window);

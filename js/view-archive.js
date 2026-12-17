/* The Penance Archive Master-Detail View (window.GBApp.Views.Archive) */
(function (global) {
  'use strict';

  var GBApp = (global.GBApp = global.GBApp || {});
  GBApp.Views = GBApp.Views || {};

  var FEATURED_IDS = {
    b1: [
      'ten-piedad', 'our-lady-of-the-charred-visage', 'quirce', 'crisanta-of-the-wrapped-agony',
      'laudes-the-first-of-the-amanecidas', 'sierpes', 'isidora-voice-of-the-dead',
      'pelican-effigy', 'drop-of-coagulated-ink', 'silver-grape',
      'debla-of-the-lights', 'tiento-to-your-thorned-hairs',
      'apodictic-heart-of-mea-culpa', 'smoking-heart-of-incense',
    ],
    b2: [
      'orospina', 'benedicta', 'odon', 'eviterno', 'brother-asterion', 'sor-cautiva-del-silencio',
      'ruego-al-alba', 'sarmiento-and-centella', 'veredicto', 'mea-culpa',
      'the-anointed-one', 'the-ecstatic-novice', 'scratched-lead-sphere', 'jabera-to-the-poison-of-jealousy',
    ],
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getFeatured(game, all) {
    var ids = FEATURED_IDS[game] || [];
    var byId = {};
    for (var i = 0; i < all.length; i++) byId[all[i].id] = all[i];
    var out = [];
    for (var j = 0; j < ids.length; j++) {
      if (byId[ids[j]]) out.push(byId[ids[j]]);
    }
    return out;
  }

  function matchesSearch(item, q) {
    if (!q) return true;
    var hay = [
      item.name,
      item.areaName,
      item.subArea || '',
      item.subType || '',
      item.dlc || '',
      item.loreQuote || '',
      item.summary || '',
      item.effect || '',
      item.tradeOff || '',
      (item.elements || []).join(' '),
      (item.elementsDealt || []).join(' '),
      (item.weaknesses || []).join(' '),
    ].join(' ').toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function categoryLabel(item) {
    if (item.category === 'boss') return (item.tier || 'Story') + ' Boss';
    if (item.category === 'bead') return 'Rosary Bead';
    if (item.category === 'prayer') return item.subType || 'Prayer';
    if (item.category === 'heart') return 'Mea Culpa Heart';
    if (item.category === 'relic') return 'Relic';
    if (item.category === 'weapon') return 'Sacred Weapon';
    if (item.category === 'figure') return 'Altarpiece Figure';
    return item.category;
  }

  function renderRowCard(item, selectedId) {
    var isSelected = item.id === selectedId;
    var rightStat = item.category === 'boss'
      ? 'HP ' + item.hp
      : item.dlc
        ? item.dlc
        : (item.subType || '');

    var subLine = item.category === 'boss'
      ? (item.subArea || item.areaName)
      : (item.effect || item.summary || '');

    return (
      '<button type="button" class="archive-row-card' + (isSelected ? ' is-selected' : '') + '" data-select-id="' + esc(item.id) + '">' +
      GBApp.renderArt(item, 'sm') +
      '<div class="archive-row-body">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
      '<span class="archive-row-kicker">' + esc(categoryLabel(item)) + '</span>' +
      (rightStat ? '<span class="font-mono-num" style="font-size:0.64rem;color:var(--text-dim);flex-shrink:0;">' + esc(rightStat) + '</span>' : '') +
      '</div>' +
      '<div class="archive-row-title">' + esc(item.name) + '</div>' +
      '<p class="archive-row-desc">' + esc(subLine) + '</p>' +
      '</div>' +
      '</button>'
    );
  }

  function renderElementTags(item) {
    var chips = [];
    if (item.category === 'boss') {
      (item.elementsDealt || []).forEach(function (e) {
        chips.push('<span class="badge badge-crimson">Deals: ' + esc(e) + '</span>');
      });
      (item.weaknesses || []).forEach(function (w) {
        chips.push('<span class="badge badge-strong">Weak: ' + esc(w) + '</span>');
      });
      (item.resistances || []).forEach(function (r) {
        chips.push('<span class="badge badge-moderate">Resists: ' + esc(r) + '</span>');
      });
    } else if (item.elements && item.elements.length) {
      item.elements.forEach(function (e) {
        chips.push('<span class="badge badge-gold">' + esc(e) + '</span>');
      });
    }
    if (!chips.length) return '';
    return '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">' + chips.join('') + '</div>';
  }

  function renderDetailCard(game, item) {
    if (!item) {
      return (
        '<div class="gb-surface" style="text-align:center;padding:36px 20px;">' +
        '<h3 style="font-size:1rem;">Select an Entry to Inspect</h3>' +
        '<p style="margin-top:6px;font-size:0.8rem;color:var(--text-muted);">Choose any boss, weapon, figure, bead, prayer, or relic from the archive index to inspect its lore, stats, and quick actions.</p>' +
        '</div>'
      );
    }

    var isBoss = item.category === 'boss';
    var badgeCls = item.dlc ? 'badge-gold' : isBoss ? 'badge-crimson' : 'badge-gold';
    var backBtnHtml = '<button type="button" class="btn btn-ghost mobile-only-inline" data-action="back-to-index" style="min-height:28px;padding:3px 9px;font-size:0.72rem;">Close / Index ↓</button>';

    var headerHtml = '';
    if (isBoss) {
      headerHtml =
        '<div style="display:flex;flex-direction:column;gap:12px;">' +
        GBApp.renderArt(item, 'banner') +
        '<div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">' +
        '<span class="badge ' + badgeCls + '">' + esc(categoryLabel(item)) + '</span>' +
        (item.dlc ? '<span class="badge badge-gold">' + esc(item.dlc) + '</span>' : '') +
        '<span style="font-size:0.74rem;color:var(--text-muted);">' + esc(item.subArea || item.areaName) + '</span>' +
        '</div>' +
        backBtnHtml +
        '</div>' +
        '<h2 style="font-size:1.3rem;margin-top:6px;">' + esc(item.name) + '</h2>' +
        '<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:6px;font-size:0.8rem;color:var(--text-muted);">' +
        '<span class="font-mono-num" style="color:var(--accent-gold-bright);">HP ' + esc(item.hp) + '</span>' +
        '<span>' + esc(item.areaName) + '</span>' +
        '</div>' +
        renderElementTags(item) +
        '</div>' +
        '</div>';
    } else {
      headerHtml =
        '<div style="display:flex;align-items:center;gap:14px;">' +
        GBApp.renderArt(item, 'lg') +
        '<div style="min-width:0;flex:1;">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">' +
        '<span class="badge ' + badgeCls + '">' + esc(categoryLabel(item)) + '</span>' +
        (item.dlc ? '<span class="badge badge-gold">' + esc(item.dlc) + '</span>' : '') +
        '</div>' +
        backBtnHtml +
        '</div>' +
        '<h2 style="font-size:1.22rem;margin-top:5px;">' + esc(item.name) + '</h2>' +
        '<div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px;">' +
        esc(item.areaName) +
        (item.fervourCost ? ' · <strong class="font-mono-num" style="color:var(--accent-gold-bright);">' + item.fervourCost + ' Fervour</strong>' : '') +
        '</div>' +
        renderElementTags(item) +
        '</div>' +
        '</div>';
    }

    var primaryAction = '';
    if (isBoss) {
      primaryAction = '<button type="button" class="btn btn-primary" data-action="plan-penance" data-id="' + esc(item.id) + '">Plan Penance</button>';
    } else if (item.category !== 'relic') {
      primaryAction = '<button type="button" class="btn btn-primary" data-action="equip" data-id="' + esc(item.id) + '">Equip in Evaluator</button>';
    } else {
      primaryAction = '<button type="button" class="btn btn-primary" data-action="locate-map" data-id="' + esc(item.id) + '">Locate on Map</button>';
    }

    var secondaryAction = item.category === 'relic'
      ? '<button type="button" class="btn btn-ghost" data-action="open-evaluator">Open Evaluator</button>'
      : '<button type="button" class="btn btn-ghost" data-action="locate-map" data-id="' + esc(item.id) + '">Locate on Map</button>';

    var extraSection = '';
    if (item.tradeOff) {
      extraSection +=
        '<div class="detail-section">' +
        '<div class="section-micro-label" style="color:var(--status-weak-text);">Heart Trade-Off</div>' +
        '<p style="font-size:0.84rem;color:#fca5a5;">' + esc(item.tradeOff) + '</p>' +
        '</div>';
    }
    if (isBoss && item.attacks && item.attacks.length) {
      extraSection +=
        '<div class="detail-section">' +
        '<div class="section-micro-label">Signature Attacks</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
        item.attacks.map(function (a) { return '<span class="badge">' + esc(a) + '</span>'; }).join('') +
        '</div>' +
        '</div>';
    } else if (item.acquisition) {
      extraSection +=
        '<div class="detail-section">' +
        '<div class="section-micro-label">Acquisition</div>' +
        '<p style="font-size:0.84rem;color:var(--text-muted);">' + esc(item.acquisition) + '</p>' +
        '</div>';
    }

    return (
      '<article class="detail-card">' +
      '<div class="detail-showcase">' +
      headerHtml +
      '<div class="detail-actions-grid">' + primaryAction + secondaryAction + '</div>' +
      '</div>' +
      '<div class="detail-sections">' +
      '<div class="detail-section">' +
      '<div class="section-micro-label">Sacred Scripture &amp; Lore</div>' +
      '<blockquote class="lore-quote">“' + esc(item.loreQuote) + '”' +
      '<cite class="lore-cite">— ' + esc(item.loreSource || (game === 'b1' ? 'Cvstodia Chronicle' : 'Nueva Cvstodia')) + '</cite></blockquote>' +
      '</div>' +
      '<div class="detail-section">' +
      '<div class="section-micro-label">Effect &amp; Tactical Summary</div>' +
      '<p style="font-size:0.86rem;color:var(--text-wax);line-height:1.55;">' + esc(item.effect || item.summary) + '</p>' +
      '</div>' +
      extraSection +
      '</div>' +
      '</article>'
    );
  }

  GBApp.Views.Archive = {
    mount: function (root) {
      root.innerHTML =
        '<section style="display:flex;flex-direction:column;gap:18px;">' +
        '<div class="gb-surface">' +
        '<div class="control-header" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:10px;">' +
        '<div>' +
        '<h1 id="archive-heading" class="control-title">The Penance Archive</h1>' +
        '<p id="archive-sub" class="control-sub"></p>' +
        '</div>' +
        '<div id="archive-result-count" class="font-mono-num" style="font-size:0.78rem;color:var(--text-dim);"></div>' +
        '</div>' +
        '<div class="control-bar">' +
        '<div class="search-box">' +
        '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
        '<input id="archive-search" class="search-input" type="search" placeholder="Search bosses, gear, prayers, lore, or elements..." aria-label="Search The Penance Archive">' +
        '</div>' +
        '<div class="filter-select-wrap" id="archive-area-host"></div>' +
        '<div class="filter-select-wrap" id="archive-dlc-host"></div>' +
        '<button type="button" id="archive-reset" class="btn btn-ghost" hidden>Reset</button>' +
        '</div>' +
        '<div class="filter-footer">' +
        '<div id="archive-pills" class="pill-row" role="tablist" aria-label="Archive categories"></div>' +
        '<div id="archive-quick-try" class="quick-try-row"></div>' +
        '</div>' +
        '</div>' +
        '<div class="split-archive">' +
        '<div id="archive-list-col" class="archive-list-col"></div>' +
        '<div id="archive-detail-col" class="archive-detail-sticky"></div>' +
        '</div>' +
        '</section>';

      GBApp.CustomSelect.mount(root.querySelector('#archive-area-host'), {
        id: 'archive-area-btn',
        ariaLabel: 'Filter by area',
        onChange: function (val) { GBApp.State.setArchiveFilter({ area: val }); },
      });

      GBApp.CustomSelect.mount(root.querySelector('#archive-dlc-host'), {
        id: 'archive-dlc-btn',
        ariaLabel: 'Filter by DLC expansion',
        onChange: function (val) { GBApp.State.setArchiveFilter({ dlc: val }); },
      });

      var searchEl = root.querySelector('#archive-search');
      var resetEl = root.querySelector('#archive-reset');
      var pillsEl = root.querySelector('#archive-pills');
      var quickEl = root.querySelector('#archive-quick-try');
      var listCol = root.querySelector('#archive-list-col');
      var detailCol = root.querySelector('#archive-detail-col');

      searchEl.addEventListener('input', function (e) {
        GBApp.State.setArchiveFilter({ query: e.target.value });
      });

      resetEl.addEventListener('click', function () {
        GBApp.State.setArchiveFilter({ query: '', area: 'all', dlc: 'all', category: 'all', showAll: false });
      });

      pillsEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-cat]');
        if (!btn) return;
        GBApp.State.setArchiveFilter({ category: btn.getAttribute('data-cat') });
      });

      quickEl.addEventListener('click', function (e) {
        var chip = e.target.closest('[data-quick]');
        if (!chip) return;
        GBApp.State.setArchiveFilter({ query: chip.getAttribute('data-quick'), category: 'all', area: 'all', dlc: 'all' });
      });

      listCol.addEventListener('click', function (e) {
        var browseBtn = e.target.closest('[data-action="browse-all"]');
        if (browseBtn) {
          GBApp.State.setArchiveFilter({ showAll: true });
          return;
        }
        var card = e.target.closest('[data-select-id]');
        if (!card) return;
        GBApp.State.selectArchiveItem(card.getAttribute('data-select-id'));
      });

      detailCol.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-action]');
        if (!btn) return;
        var action = btn.getAttribute('data-action');
        var id = btn.getAttribute('data-id');
        if (action === 'plan-penance') GBApp.State.planPenance(id);
        else if (action === 'equip') GBApp.State.equipInEvaluator(id);
        else if (action === 'locate-map') GBApp.State.locateOnMap(id);
        else if (action === 'open-evaluator') GBApp.State.setMode('evaluator');
        else if (action === 'back-to-index') {
          if (listCol && typeof listCol.scrollIntoView === 'function') {
            listCol.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    },

    render: function (root, state) {
      var g = state.activeGame;
      var arc = state[g].archive;
      var data = GBApp.getGameData(g);
      var all = GBApp.getAllCatalogItems(g);

      root.querySelector('#archive-heading').textContent = g === 'b1'
        ? 'The Penance Archive — Blasphemous I'
        : 'The Penance Archive — Blasphemous II';
      root.querySelector('#archive-sub').textContent = g === 'b1'
        ? 'Explore featured penitence entries or browse all Blasphemous I bosses, rosary beads, prayers, Mea Culpa hearts, and relics (+ Stir of Dawn & Wounds of Eventide).'
        : 'Explore featured entries or browse all Blasphemous II bosses, sacred weapons, Altarpiece figures, rosary beads, Quick Verses, and Chants (+ Mea Culpa DLC).';

      var areaOptions = [{ value: 'all', label: 'All Regions' }].concat(
        (data.areas || []).map(function (a) { return { value: a.id, label: a.name }; })
      );
      var dlcOptions = g === 'b1'
        ? [
            { value: 'all', label: 'All Editions' },
            { value: 'base', label: 'Base Game' },
            { value: 'Stir of Dawn', label: 'Stir of Dawn DLC' },
            { value: 'Wounds of Eventide', label: 'Wounds of Eventide DLC' },
          ]
        : [
            { value: 'all', label: 'All Editions' },
            { value: 'base', label: 'Base Game' },
            { value: 'Mea Culpa DLC', label: 'Mea Culpa DLC' },
          ];

      GBApp.CustomSelect.render(root.querySelector('#archive-area-host'), areaOptions, arc.area);
      GBApp.CustomSelect.render(root.querySelector('#archive-dlc-host'), dlcOptions, arc.dlc);

      var searchEl = root.querySelector('#archive-search');
      if (global.document.activeElement !== searchEl && searchEl.value !== arc.query) {
        searchEl.value = arc.query;
      }

      var quickTerms = g === 'b1'
        ? ['Isidora', 'Debla', 'Pelican Effigy', 'Apodictic', 'Crisanta', 'Sierpes']
        : ['Brother Asterión', 'Veredicto', 'Mea Culpa', 'Miasma', 'Eviterno', 'The Anointed One'];
      root.querySelector('#archive-quick-try').innerHTML =
        '<span>Quick try:</span>' +
        quickTerms.map(function (t) {
          return '<button type="button" class="quick-chip" data-quick="' + esc(t) + '">' + esc(t) + '</button>';
        }).join('');

      var q = arc.query.trim().toLowerCase();
      var isDefaultBrowse = !q && arc.area === 'all' && arc.dlc === 'all' && arc.category === 'all' && !arc.showAll;
      root.querySelector('#archive-reset').hidden = isDefaultBrowse;

      var baseFiltered = all.filter(function (item) {
        if (arc.area !== 'all' && item.areaId !== arc.area) return false;
        if (arc.dlc === 'base' && item.dlc) return false;
        if (arc.dlc !== 'all' && arc.dlc !== 'base' && item.dlc !== arc.dlc) return false;
        return matchesSearch(item, q);
      });

      var counts = { all: baseFiltered.length };
      for (var i = 0; i < baseFiltered.length; i++) {
        var c = baseFiltered[i].category;
        counts[c] = (counts[c] || 0) + 1;
      }

      var cats = g === 'b1'
        ? [
            { id: 'all', label: 'All' },
            { id: 'boss', label: 'Bosses' },
            { id: 'bead', label: 'Rosary Beads' },
            { id: 'prayer', label: 'Prayers' },
            { id: 'heart', label: 'Mea Culpa Hearts' },
            { id: 'relic', label: 'Relics' },
          ]
        : [
            { id: 'all', label: 'All' },
            { id: 'boss', label: 'Bosses' },
            { id: 'weapon', label: 'Weapons' },
            { id: 'figure', label: 'Altarpiece Figures' },
            { id: 'bead', label: 'Rosary Beads' },
            { id: 'prayer', label: 'Prayers' },
          ];

      root.querySelector('#archive-pills').innerHTML = cats.map(function (cat) {
        var active = arc.category === cat.id ? ' is-active' : '';
        return (
          '<button type="button" class="filter-pill' + active + '" data-cat="' + cat.id + '">' +
          esc(cat.label) + ' <span class="pill-count">' + (counts[cat.id] || 0) + '</span></button>'
        );
      }).join('');

      var visible = isDefaultBrowse
        ? getFeatured(g, all)
        : baseFiltered.filter(function (item) {
            return arc.category === 'all' || item.category === arc.category;
          });

      root.querySelector('#archive-result-count').textContent = isDefaultBrowse
        ? 'Featured ' + visible.length + ' of ' + all.length + ' entries'
        : visible.length + ' entries';

      var selectedItem = all.find(function (item) { return item.id === arc.selectedId; }) || visible[0] || null;
      if (!isDefaultBrowse && visible.length > 0 && !visible.some(function (it) { return it.id === (selectedItem && selectedItem.id); })) {
        selectedItem = visible[0];
      }

      var listCol = root.querySelector('#archive-list-col');
      if (visible.length === 0) {
        listCol.innerHTML =
          '<div class="gb-surface" style="text-align:center;padding:36px 20px;">' +
          '<h3 style="font-size:1rem;">No Matching Entries Found</h3>' +
          '<p style="margin-top:6px;font-size:0.82rem;color:var(--text-muted);">Try a shorter keyword or reset your filters.</p>' +
          '</div>';
      } else {
        var browseMoreHtml = isDefaultBrowse
          ? '<div style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding-top:12px;border-top:1px solid var(--border-hairline);">' +
            '<span style="font-size:0.78rem;color:var(--text-muted);">Showing featured ' + (g === 'b1' ? 'Blasphemous I' : 'Blasphemous II') + ' highlights. Search, filter, or expand the full codex.</span>' +
            '<button type="button" class="btn btn-primary" data-action="browse-all">Browse All ' + all.length + ' Entries</button>' +
            '</div>'
          : '';

        listCol.innerHTML =
          '<div class="archive-list-grid">' +
          visible.map(function (item) { return renderRowCard(item, selectedItem && selectedItem.id); }).join('') +
          '</div>' +
          browseMoreHtml;
      }

      var detailCol = root.querySelector('#archive-detail-col');
      detailCol.innerHTML = renderDetailCard(g, selectedItem);

      if (arc.pendingFocus) {
        GBApp.State.clearArchivePendingFocus();
        if (global.innerWidth < 1024 && !(global.innerHeight <= 500 && global.innerWidth > global.innerHeight)) {
          global.setTimeout(function () {
            if (detailCol && typeof detailCol.scrollIntoView === 'function') {
              detailCol.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 40);
        } else if (typeof global.scrollTo === 'function') {
          try { global.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { global.scrollTo(0, 0); }
        }
      }
    },
  };
})(window);

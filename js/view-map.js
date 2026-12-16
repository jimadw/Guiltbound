/* Interactive Map of Cvstodia View (window.GBApp.Views.Map) */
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

  GBApp.Views.Map = {
    mount: function (root) {
      root.innerHTML =
        '<section style="display:flex;flex-direction:column;gap:18px;">' +
        '<div class="gb-surface">' +
        '<h1 id="map-heading" class="control-title">Cartography of Cvstodia</h1>' +
        '<p id="map-sub" class="control-sub">Percentage-positioned Boss, Bead, Prayer, Heart/Weapon/Figure, and Shrine markers overlaid on local high-resolution maps. Zoom or pan smoothly on mobile.</p>' +
        '</div>' +
        '<div class="split-map">' +
        '<div class="map-card" id="map-card">' +
        '<div class="map-card-header">' +
        '<div style="min-width:0;">' +
        '<h2 id="map-plate-title" style="font-size:1rem;">Map of Cvstodia</h2>' +
        '<p style="font-size:0.74rem;color:var(--text-muted);margin-top:2px;">Pinch/swipe on touch or use zoom controls to inspect dense regions.</p>' +
        '</div>' +
        '<div id="map-legend" class="map-legend"></div>' +
        '</div>' +
        '<div class="map-toolbar">' +
        '<span style="font-size:0.74rem;color:var(--text-dim);">Drag or swipe inside map to pan</span>' +
        '<div class="map-zoom-controls" aria-label="Map zoom controls">' +
        '<button type="button" class="map-zoom-btn" id="map-zoom-out" aria-label="Zoom out">−</button>' +
        '<span class="map-zoom-readout" id="map-zoom-readout">1.0×</span>' +
        '<button type="button" class="map-zoom-btn" id="map-zoom-in" aria-label="Zoom in">+</button>' +
        '<button type="button" class="map-zoom-btn" id="map-zoom-reset">Reset</button>' +
        '</div>' +
        '</div>' +
        '<div class="map-scroll-frame" id="map-scroll-frame">' +
        '<div class="map-viewport" id="map-viewport">' +
        '<img class="map-img" id="map-img" src="./assets/map-b1.png" alt="Map of Cvstodia" draggable="false">' +
        '<div id="map-dlc-inset" class="map-dlc-inset" hidden>' +
        '<div class="map-dlc-inset-title">Mea Culpa DLC Sanctuaries</div>' +
        '<div class="map-dlc-inset-sub">Icebound Mausoleum · Santa Vigilia</div>' +
        '</div>' +
        '<div id="map-pins-host"></div>' +
        '</div>' +
        '</div>' +
        '<div id="map-detail-footer" class="map-detail-footer" hidden></div>' +
        '</div>' +
        '<aside class="map-sidebar" id="map-sidebar" aria-label="Map layers and region index">' +
        '<div class="tactic-label">Pin Layers</div>' +
        '<div id="map-layers-host" class="layer-toggles"></div>' +
        '<div class="rater-section" style="border-bottom:none;padding-bottom:0;">' +
        '<div class="tactic-label">Region Directory</div>' +
        '<div id="map-region-select-host" style="margin-bottom:10px;"></div>' +
        '<div id="map-region-pins" class="boss-list" style="max-height:310px;margin-top:0;"></div>' +
        '</div>' +
        '</aside>' +
        '</div>' +
        '</section>';

      GBApp.CustomSelect.mount(root.querySelector('#map-region-select-host'), {
        id: 'map-region-btn',
        ariaLabel: 'Select Cvstodia region',
        onChange: function (val) { GBApp.State.selectMapRegion(val); },
      });

      var cardEl = root.querySelector('#map-card');
      var layersHost = root.querySelector('#map-layers-host');
      var regionPinsHost = root.querySelector('#map-region-pins');

      root.querySelector('#map-zoom-in').addEventListener('click', function () {
        var g = GBApp.State.get().activeGame;
        GBApp.State.setMapZoom(GBApp.State.get()[g].map.zoom + 0.3);
      });
      root.querySelector('#map-zoom-out').addEventListener('click', function () {
        var g = GBApp.State.get().activeGame;
        GBApp.State.setMapZoom(GBApp.State.get()[g].map.zoom - 0.3);
      });
      root.querySelector('#map-zoom-reset').addEventListener('click', function () {
        GBApp.State.setMapZoom(1);
      });

      cardEl.addEventListener('click', function (e) {
        var pinBtn = e.target.closest('[data-pin-id]');
        if (pinBtn) {
          GBApp.State.selectMapPin(pinBtn.getAttribute('data-pin-id'), false);
          return;
        }
        var actBtn = e.target.closest('[data-action]');
        if (!actBtn) return;
        var action = actBtn.getAttribute('data-action');
        var id = actBtn.getAttribute('data-id');
        var cat = actBtn.getAttribute('data-cat');
        if (action === 'close-tip') GBApp.State.selectMapPin(null);
        else if (action === 'plan-penance') GBApp.State.planPenance(id);
        else if (action === 'equip') GBApp.State.equipInEvaluator(id);
        else if (action === 'view-lore') GBApp.State.viewLore(id, cat);
      });

      layersHost.addEventListener('click', function (e) {
        var layerBtn = e.target.closest('[data-layer]');
        if (layerBtn) GBApp.State.toggleMapLayer(layerBtn.getAttribute('data-layer'));
      });

      regionPinsHost.addEventListener('click', function (e) {
        var itemBtn = e.target.closest('[data-select-pin]');
        if (itemBtn) GBApp.State.selectMapPin(itemBtn.getAttribute('data-select-pin'), true);
      });
    },

    render: function (root, state) {
      var g = state.activeGame;
      var ms = state[g].map;
      var data = GBApp.getGameData(g);
      var app = GBApp.getAppData(g);
      var regions = app.mapRegions || [];
      var allPins = app.mapPins || [];
      var meta = data.meta || {};

      root.querySelector('#map-heading').textContent = g === 'b1'
        ? 'Cartography of Cvstodia — Blasphemous I'
        : 'Cartography of Nueva Cvstodia — Blasphemous II';
      root.querySelector('#map-plate-title').textContent = g === 'b1'
        ? 'Cvstodia (+ Stir of Dawn & Wounds of Eventide)'
        : 'Nueva Cvstodia (+ Mea Culpa DLC Inset)';

      var gearLabel = g === 'b1' ? 'Hearts' : 'Weapons / Figures';
      root.querySelector('#map-legend').innerHTML =
        '<span style="display:inline-flex;align-items:center;"><span class="legend-dot legend-boss"></span>Boss</span>' +
        '<span style="display:inline-flex;align-items:center;"><span class="legend-dot legend-bead"></span>Bead</span>' +
        '<span style="display:inline-flex;align-items:center;"><span class="legend-dot legend-prayer"></span>Prayer</span>' +
        '<span style="display:inline-flex;align-items:center;"><span class="legend-dot legend-gear"></span>' + esc(gearLabel) + '</span>' +
        '<span style="display:inline-flex;align-items:center;"><span class="legend-dot legend-shrine"></span>Shrine / Relic</span>';

      var viewportEl = root.querySelector('#map-viewport');
      viewportEl.style.setProperty('--map-zoom', String(ms.zoom));
      viewportEl.style.setProperty('--map-aspect', meta.mapAspect || '2800 / 1034');

      var imgEl = root.querySelector('#map-img');
      if (imgEl.getAttribute('src') !== meta.mapImage) {
        imgEl.setAttribute('src', meta.mapImage);
        imgEl.setAttribute('alt', g === 'b1' ? 'Map of Cvstodia (Blasphemous I)' : 'Map of Nueva Cvstodia (Blasphemous II)');
      }

      var insetEl = root.querySelector('#map-dlc-inset');
      insetEl.hidden = g !== 'b2';

      root.querySelector('#map-zoom-readout').textContent = ms.zoom.toFixed(1) + '×';
      root.querySelector('#map-zoom-out').disabled = ms.zoom <= 1;
      root.querySelector('#map-zoom-in').disabled = ms.zoom >= 2.4;

      var visiblePins = allPins.filter(function (p) { return Boolean(ms.layers[p.kind]); });
      root.querySelector('#map-pins-host').innerHTML = visiblePins.map(function (p) {
        var isSel = p.id === ms.activePinId;
        var labelCls = 'map-pin-label' +
          (p.y < 14 ? ' is-top-edge' : '') +
          (p.x < 18 ? ' is-left-edge' : p.x > 82 ? ' is-right-edge' : '');

        return (
          '<div class="map-pin-wrap' + (isSel ? ' is-selected' : '') + '" style="left:' + p.x + '%;top:' + p.y + '%;">' +
          (isSel ? '<span class="pin-pulse" aria-hidden="true"></span>' : '') +
          '<button type="button" class="map-pin-btn kind-' + esc(p.kind) + '" data-pin-id="' + esc(p.id) + '" aria-label="' + esc(p.name) + '"></button>' +
          '<span class="' + labelCls + '">' + esc(p.name) + '</span>' +
          '</div>'
        );
      }).join('');

      var activePin = visiblePins.find(function (p) { return p.id === ms.activePinId; });

      if (ms.pendingCenter && activePin) {
        GBApp.State.clearMapPendingCenter();
        var frame = root.querySelector('#map-scroll-frame');
        global.setTimeout(function () {
          if (!frame || !viewportEl) return;
          var targetX = (activePin.x / 100) * viewportEl.offsetWidth - frame.clientWidth / 2;
          var targetY = (activePin.y / 100) * viewportEl.offsetHeight - frame.clientHeight / 2;
          if (typeof frame.scrollTo === 'function') {
            frame.scrollTo({ left: Math.max(0, targetX), top: Math.max(0, targetY), behavior: 'smooth' });
          } else {
            frame.scrollLeft = Math.max(0, targetX);
            frame.scrollTop = Math.max(0, targetY);
          }
        }, 40);
      }

      var footerEl = root.querySelector('#map-detail-footer');
      if (!activePin) {
        footerEl.hidden = true;
        footerEl.innerHTML = '';
      } else {
        var catalogEntry = GBApp.findItemById(g, activePin.id);
        var regionObj = regions.find(function (r) { return r.id === activePin.regionId; });
        var artObj = catalogEntry || {
          name: activePin.name,
          category: activePin.kind === 'shrine' ? 'relic' : 'bead',
          image: g === 'b1' ? './assets/b1/prie-dieu.png' : './assets/b2/prie-dieu.png',
        };
        var subText = (catalogEntry && (catalogEntry.subArea || catalogEntry.areaName)) || activePin.subArea || (regionObj && regionObj.name) || '';
        var detailText = (catalogEntry && (catalogEntry.effect || catalogEntry.summary)) || activePin.summary || '';

        var actionsHtml = '';
        if (catalogEntry) {
          if (catalogEntry.category === 'boss') {
            actionsHtml += '<button type="button" class="btn btn-primary" data-action="plan-penance" data-id="' + esc(catalogEntry.id) + '">Plan Penance</button>';
          } else if (catalogEntry.category !== 'relic') {
            actionsHtml += '<button type="button" class="btn btn-primary" data-action="equip" data-id="' + esc(catalogEntry.id) + '">Equip</button>';
          }
          actionsHtml += '<button type="button" class="btn btn-ghost" data-action="view-lore" data-id="' + esc(catalogEntry.id) + '" data-cat="' + esc(catalogEntry.category) + '">View Lore</button>';
        }
        actionsHtml += '<button type="button" class="btn btn-ghost" data-action="close-tip" aria-label="Dismiss pin" style="padding:7px 10px;">×</button>';

        footerEl.innerHTML =
          '<div class="map-detail-row">' +
          '<div style="display:flex;align-items:center;gap:12px;min-width:0;flex:1 1 240px;">' +
          GBApp.renderArt(artObj, 'sm') +
          '<div style="min-width:0;">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">' +
          '<h3 style="font-size:1.02rem;">' + esc(activePin.name) + '</h3>' +
          '<span class="badge badge-gold">' + esc(activePin.kind) + '</span>' +
          '</div>' +
          '<div style="font-size:0.78rem;color:var(--accent-gold);margin-top:2px;">' + esc(subText) + ' <span class="font-mono-num" style="color:var(--text-dim);">(' + activePin.x + '%, ' + activePin.y + '%)</span></div>' +
          (detailText ? '<p style="font-size:0.76rem;color:var(--text-muted);margin-top:3px;line-height:1.4;">' + esc(detailText) + '</p>' : '') +
          '</div>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">' + actionsHtml + '</div>' +
          '</div>';
        footerEl.hidden = false;
      }

      // Sidebar layers & regions
      var counts = { boss: 0, bead: 0, prayer: 0, gear: 0, shrine: 0 };
      for (var i = 0; i < allPins.length; i++) counts[allPins[i].kind] = (counts[allPins[i].kind] || 0) + 1;

      var layerSpecs = [
        { id: 'boss', label: 'Bosses', dot: 'legend-boss' },
        { id: 'bead', label: 'Rosary Beads', dot: 'legend-bead' },
        { id: 'prayer', label: 'Prayers', dot: 'legend-prayer' },
        { id: 'gear', label: gearLabel, dot: 'legend-gear' },
        { id: 'shrine', label: 'Shrines & Relics', dot: 'legend-shrine' },
      ];

      root.querySelector('#map-layers-host').innerHTML = layerSpecs.map(function (ls) {
        return (
          '<button type="button" class="layer-toggle-btn' + (ms.layers[ls.id] ? ' is-on' : '') + '" data-layer="' + ls.id + '">' +
          '<span style="display:inline-flex;align-items:center;"><span class="legend-dot ' + ls.dot + '"></span>' + esc(ls.label) + '</span>' +
          '<span class="font-mono-num">' + (counts[ls.id] || 0) + '</span></button>'
        );
      }).join('');

      var activeRegion = regions.find(function (r) { return r.id === ms.activeRegionId; }) || regions[0];
      GBApp.CustomSelect.render(
        root.querySelector('#map-region-select-host'),
        regions.map(function (r) { return { value: r.id, label: r.name }; }),
        activeRegion ? activeRegion.id : ''
      );

      var regionPins = visiblePins.filter(function (p) { return activeRegion && p.regionId === activeRegion.id; });
      root.querySelector('#map-region-pins').innerHTML = regionPins.length
        ? regionPins.map(function (p) {
            var isSel = p.id === ms.activePinId;
            return (
              '<button type="button" class="boss-option' + (isSel ? ' is-active' : '') + '" data-select-pin="' + esc(p.id) + '">' +
              '<span style="min-width:0;flex:1;"><span class="boss-option-name">' + esc(p.name) + '</span>' +
              '<span class="boss-option-area">' + esc(p.kind) + '</span></span>' +
              '<span class="legend-dot legend-' + esc(p.kind) + '" style="margin-right:0;"></span>' +
              '</button>'
            );
          }).join('')
        : '<p style="font-size:0.8rem;color:var(--text-dim);padding:8px 0;">No pins visible in this region.</p>';
    },
  };
})(window);

/* Dual-Game Build Evaluator, Resonance Detector & Matchup Engine (window.GBApp.EvaluatorEngine) */
(function (global) {
  'use strict';

  var GBApp = (global.GBApp = global.GBApp || {});

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function gradeFromScore(score) {
    if (score >= 88) return 'S';
    if (score >= 75) return 'A';
    if (score >= 60) return 'B';
    if (score >= 42) return 'C';
    return 'D';
  }

  function evaluateElementalMatchups(elementsList, atkEls, defEls, prayerHit) {
    return elementsList.map(function (el) {
      var off = atkEls[el] || 0;
      var def = defEls[el] || 0;
      var score = off * 1.2 + def * 1.35 + (prayerHit[el] ? 1 : 0);
      var tier = score >= 3.2 ? 'strong' : score >= 1.5 ? 'moderate' : 'weak';
      var note = '';
      if (el === 'Physical') {
        note = def >= 2
          ? 'Strong Physical mitigation paired with dependable melee output.'
          : off >= 2
            ? 'Solid melee pressure, though Physical defense wards are light.'
            : 'Vulnerable to sustained heavy Physical hits.';
      } else {
        if (off > 0 && def > 0) {
          note = 'Exploits ' + el + ' damage while carrying ' + el + ' ward defense.';
        } else if (def >= 2) {
          note = 'Well protected against ' + el + ' attacks.';
        } else if (off >= 2) {
          note = 'High ' + el + ' offensive output; watch incoming ' + el + ' hits.';
        } else if (def === 1 || off === 1) {
          note = 'Partial ' + el + ' coverage; manageable with clean positioning.';
        } else {
          note = 'Zero dedicated ' + el + ' mitigation or burst.';
        }
      }
      return { element: el, tier: tier, note: note, score: score };
    });
  }

  function scoreBossMatchups(game, profile) {
    var bosses = (GBApp.getGameData(game).bosses) || [];
    var strong = [];
    var moderate = [];
    var weak = [];

    for (var i = 0; i < bosses.length; i++) {
      var boss = bosses[i];
      var s = 0;
      var pos = [];
      var neg = [];

      // 1. Weakness Exploitation
      var hitWeak = (boss.weaknesses || []).filter(function (w) {
        return (profile.atkEls[w] || 0) > 0;
      });
      if (hitWeak.length > 0) {
        s += Math.min(2.6, hitWeak.length * 1.3);
        pos.push('Hits ' + hitWeak.join(' & ') + ' weakness');
      }

      // 2. Resistance Penalty (especially if build lacks alternate damage)
      var hitRes = (boss.resistances || []).filter(function (r) {
        return (profile.atkEls[r] || 0) >= 2;
      });
      if (hitRes.length > 0) {
        var hasAlt = (boss.weaknesses || []).some(function (w) { return (profile.atkEls[w] || 0) > 0; });
        s -= hasAlt ? 1.0 : 2.3;
        neg.push('Boss resists primary ' + hitRes.join(' & '));
      }

      // 3. Elemental Defense Coverage against Boss Damage Dealt
      var dealtNonPhys = (boss.elementsDealt || []).filter(function (e) { return e !== 'Physical'; });
      var wardedCount = dealtNonPhys.filter(function (e) { return (profile.defEls[e] || 0) > 0; }).length;
      if (dealtNonPhys.length > 0) {
        if (wardedCount === dealtNonPhys.length) {
          s += 1.6;
          pos.push('Wards ' + dealtNonPhys.join(' & '));
        } else if (wardedCount === 0 && (boss.hp >= 1400 || boss.tier === 'DLC' || boss.tier === 'Final')) {
          s -= 1.4;
          neg.push('Lacks ' + dealtNonPhys.join('/') + ' defense');
        }
      }

      // 4. Combat Archetype / Tempo Checks
      var tags = boss.tags || [];
      if (tags.indexOf('parry-duel') !== -1) {
        if (profile.parryPower >= 2) {
          s += 1.7;
          pos.push('Strong parry & riposte toolkit');
        } else if (profile.noParryPenalty) {
          s -= 1.5;
          neg.push('Heavy slow swings / no parry against rapid duelist');
        }
      }
      if (tags.indexOf('aerial') !== -1 || tags.indexOf('gimmick-weakspot') !== -1) {
        if (profile.aerialReach >= 2) {
          s += 1.5;
          pos.push('High aerial reach / vertical Prayer burst');
        } else if (profile.aerialReach === 0) {
          s -= 1.3;
          neg.push('Short melee reach vs. floating hitbox');
        }
      }
      if (tags.indexOf('bullet-hell') !== -1) {
        if (profile.invincibilityOrTimeStop) {
          s += 1.6;
          pos.push('Tiento / Time-stop cuts bullet-hell overlap');
        } else if (profile.fragilePenalty) {
          s -= 1.8;
          neg.push('Glass-cannon defense punished by dense projectiles');
        }
      }
      if (tags.indexOf('endurance') !== -1) {
        if (profile.sustainScore >= 65 && profile.offenseScore >= 60) {
          s += 1.1;
          pos.push('Balanced sustain & DPS for long fight');
        } else if (profile.noFlaskPenalty) {
          s -= 2.8;
          neg.push('No Bile Flasks in a high-HP endurance battle');
        }
      }

      if (profile.emptyLoadout) s = -2;

      var tier = s >= 1.5 ? 'strong' : s <= -1.0 ? 'weak' : 'moderate';
      var reason = tier === 'strong'
        ? (pos.slice(0, 2).join(' · ') || 'Favorable matchup alignment.')
        : tier === 'weak'
          ? (neg.slice(0, 2).join(' · ') || 'Missing key wards or tempo answer.')
          : ([pos[0], neg[0]].filter(Boolean).join(' · ') || 'Balanced encounter; execution decides.');

      var entry = {
        id: boss.id,
        name: boss.name,
        areaName: boss.areaName,
        hp: boss.hp,
        dlc: boss.dlc,
        image: boss.image,
        tier: tier,
        score: Number(s.toFixed(1)),
        reason: reason,
        elementsDealt: boss.elementsDealt,
        weaknesses: boss.weaknesses,
      };

      if (tier === 'strong') strong.push(entry);
      else if (tier === 'weak') weak.push(entry);
      else moderate.push(entry);
    }

    strong.sort(function (a, b) { return b.score - a.score; });
    moderate.sort(function (a, b) { return b.score - a.score; });
    weak.sort(function (a, b) { return a.score - b.score; });

    return { strong: strong, moderate: moderate, weak: weak };
  }

  /* ---------------- BLASPHEMOUS I EVALUATOR ---------------- */
  function evaluateB1(evState) {
    var data = GBApp.getGameData('b1');
    var app = GBApp.getAppData('b1');
    var heart = (data.hearts || []).find(function (h) { return h.id === evState.heartId; }) || null;
    var prayer = (data.prayers || []).find(function (p) { return p.id === evState.prayerId; }) || null;
    var beadMap = {};
    (data.rosaryBeads || []).forEach(function (b) { beadMap[b.id] = b; });

    var beads = (evState.beadIds || []).slice(0, evState.knotCount).map(function (id) { return beadMap[id]; }).filter(Boolean);
    var equippedBeadSet = {};
    beads.forEach(function (b) { equippedBeadSet[b.id] = true; });

    var atkEls = { Physical: 2, Fire: 0, Lightning: 0, Toxic: 0, Mystical: 0 };
    var defEls = { Physical: 1, Fire: 0, Lightning: 0, Toxic: 0, Mystical: 0 };
    var prayerHit = {};

    var offense = 30;
    var defense = 28;
    var fervour = 24;
    var versatility = 26;

    var farmingCount = 0;
    var powerSum = 0;

    // Heart effects
    var noFlaskPenalty = false;
    var fragilePenalty = false;
    var parryPower = 1;

    if (heart) {
      powerSum += heart.powerTier || 3;
      if (heart.id === 'apodictic-heart-of-mea-culpa') {
        offense += 26; defense += 8; parryPower += 2; versatility += 14;
        atkEls.Mystical += 1; atkEls.Physical += 1;
      } else if (heart.id === 'smoking-heart-of-incense') {
        offense += 22; fervour -= 8; versatility += 10;
        atkEls.Mystical += 1;
      } else if (heart.id === 'heart-of-oils') {
        offense += 24; defense -= 22; fragilePenalty = true;
        atkEls.Physical += 1;
      } else if (heart.id === 'heart-of-the-virtuous-pain') {
        defense += 14; parryPower += 2; versatility += 10;
      } else if (heart.id === 'heart-of-cerulean-incense') {
        fervour += 28; versatility += 8;
      } else if (heart.id === 'heart-of-the-single-tone') {
        defense += 10; versatility += 16;
        defEls.Fire -= 1; defEls.Lightning -= 1; defEls.Mystical -= 1;
      } else if (heart.id === 'heart-of-the-unnamed-minstrel') {
        offense += 12; parryPower += 1; defense -= 6;
      } else if (heart.id === 'heart-of-the-holy-purge') {
        noFlaskPenalty = true; defense -= 18; versatility -= 15; farmingCount++;
      } else if (heart.id === 'molten-heart-of-boiling-blood') {
        defense -= 8; versatility += 6;
      } else if (heart.id === 'brilliant-heart-of-dawn') {
        versatility += 16; defense -= 22; fragilePenalty = true;
      } else if (heart.id === 'heart-of-saltpeter-blood') {
        offense += 12; defense -= 8;
      }
    }

    // Prayer effects
    var invincibility = false;
    var aerialReach = 1;
    if (prayer) {
      powerSum += prayer.powerTier || 3;
      (prayer.elements || []).forEach(function (el) {
        atkEls[el] = (atkEls[el] || 0) + 2;
        prayerHit[el] = true;
      });
      if (prayer.statTags.indexOf('farming') !== -1) {
        farmingCount++;
      } else {
        if (prayer.statTags.indexOf('offense') !== -1) offense += 18;
        if (prayer.statTags.indexOf('burst') !== -1) { offense += 6; aerialReach += 2; }
        if (prayer.statTags.indexOf('defense') !== -1) defense += 18;
        if (prayer.statTags.indexOf('sustain') !== -1) versatility += 16;
        if (prayer.id === 'tiento-to-your-thorned-hairs' || prayer.id === 'zarabanda-of-the-safe-haven') {
          invincibility = true;
          versatility += 14;
        }
      }
    }

    // Beads
    for (var i = 0; i < beads.length; i++) {
      var b = beads[i];
      powerSum += b.powerTier || 3;
      if (b.statTags.indexOf('farming') !== -1) {
        farmingCount++;
        continue;
      }
      if (b.id === 'weight-of-true-guilt' && (!heart || heart.id !== 'apodictic-heart-of-mea-culpa')) {
        farmingCount++;
        continue;
      }
      if (b.statTags.indexOf('offense') !== -1) offense += b.powerTier >= 5 ? 12 : 8;
      if (b.statTags.indexOf('defense') !== -1) defense += b.powerTier >= 5 ? 14 : 9;
      if (b.statTags.indexOf('fervour') !== -1) fervour += b.powerTier >= 5 ? 18 : 12;
      if (b.statTags.indexOf('sustain') !== -1) versatility += 12;
      if (b.statTags.indexOf('versatility') !== -1) versatility += 10;

      (b.elements || []).forEach(function (el) {
        if (b.subType && (b.subType.indexOf('Ward') !== -1 || b.subType.indexOf('Defense') !== -1)) {
          defEls[el] = (defEls[el] || 0) + (b.powerTier >= 5 ? 2 : 1);
        } else {
          atkEls[el] = (atkEls[el] || 0) + 1;
        }
      });
      if (b.id === 'silver-grape' || b.id === 'ember-of-the-holy-cremation' || b.id === 'dove-skull') {
        defEls.Physical += b.powerTier >= 5 ? 2 : 1;
      }
      if (b.id === 'pelican-effigy') {
        versatility += 16;
        defense += 8;
      }
    }

    // Cross-gear Synergies & Anti-Synergies
    var eqObj = { heartId: heart ? heart.id : null, prayerId: prayer ? prayer.id : null, beads: equippedBeadSet };
    var itemsObj = { heart: heart, prayer: prayer, beads: beads };
    var activeSynergies = [];
    var warnings = [];

    (app.synergies || []).forEach(function (syn) {
      if (syn.condition(eqObj, itemsObj)) {
        if (syn.type === 'warning') {
          warnings.push(syn);
        } else {
          activeSynergies.push(syn);
          offense += 7;
          versatility += 6;
        }
      }
    });

    if (equippedBeadSet['drop-of-coagulated-ink'] && prayer && prayer.statTags.indexOf('offense') === -1) {
      warnings.push({
        id: 'b1-warn-ink-no-nuke',
        name: 'Wasted Prayer Amplifier: Drop of Coagulated Ink',
        bonus: 'Drop of Coagulated Ink doubles Prayer damage, but your current Prayer deals no direct damage.',
      });
    }

    if (farmingCount > 0) {
      warnings.push({
        id: 'b1-warn-farming',
        name: 'Utility / Farming Slots in Combat Build (' + farmingCount + ')',
        bonus: 'Pure Tears/Utility items (Scaly Coin, Bead of Gold Thread, Calcified Eye, Mirabrás, Zambra) contribute zero boss combat power.',
      });
    }

    offense = clamp(Math.round(offense), 8, 99);
    defense = clamp(Math.round(defense), 8, 99);
    fervour = clamp(Math.round(fervour), 8, 99);
    versatility = clamp(Math.round(versatility), 8, 99);

    var emptyLoadout = !heart && !prayer && beads.length === 0;
    var fillRatio = ((heart ? 1 : 0) + (prayer ? 1 : 0) + beads.length) / (evState.knotCount + 2);
    var avgTier = beads.length + (heart ? 1 : 0) + (prayer ? 1 : 0) > 0
      ? powerSum / (beads.length + (heart ? 1 : 0) + (prayer ? 1 : 0))
      : 0;

    var rawScore = 18 + Math.round(fillRatio * 24) + Math.round((offense + defense + fervour + versatility) / 4 * 0.44) + Math.min(12, activeSynergies.length * 6) + Math.round(avgTier * 2);
    rawScore -= warnings.length * 10;
    rawScore -= farmingCount * 6;
    if (!heart) rawScore -= 8;
    if (!prayer) rawScore -= 8;
    if (beads.length < evState.knotCount) rawScore -= (evState.knotCount - beads.length) * 4;

    var score = emptyLoadout ? 0 : clamp(Math.round(rawScore), 12, 99);
    var grade = emptyLoadout ? 'D' : gradeFromScore(score);

    var archetype = 'Unattuned Penitent';
    if (!emptyLoadout) {
      if (farmingCount >= 2 && offense < 50) archetype = 'Cvstodia Pilgrim / Collector';
      else if (heart && heart.id === 'smoking-heart-of-incense' || (equippedBeadSet['drop-of-coagulated-ink'] && fervour >= 55)) archetype = 'Prayer Cataclysm';
      else if (parryPower >= 3) archetype = 'Righteous Riposte Duelist';
      else if (heart && heart.id === 'heart-of-oils') archetype = 'Anointed Glass Cannon';
      else if (defense >= 70 && versatility >= 60) archetype = 'Immovable Penitence';
      else if (offense >= 68) archetype = 'Mea Culpa Executioner';
      else archetype = 'Balanced Penitent';
    }

    var suggestions = [];
    if (!heart) suggestions.push('Slot a Mea Culpa Heart (Heart of the Virtuous Pain for parries, Smoking Heart for Prayers, or Apodictic Heart endgame).');
    if (!prayer) suggestions.push('Attune a combat Prayer (Debla of the Lights for burst or Tiento for invincibility).');
    if (beads.length < evState.knotCount) suggestions.push((evState.knotCount - beads.length) + ' empty Rosary Knot(s) left—fill with Pelican Effigy, Silver Grape, or Knot of Hair.');
    if (fervour < 45 && prayer && prayer.fervourCost >= 35) suggestions.push('Low Fervour generation for a costly Prayer—add Embers of a Broken Star or Fire Enclosed in Enamel.');
    if (defense < 45) suggestions.push('Low survivability—add Silver Grape, Pelican Effigy, or boss-matched elemental wards.');
    if (suggestions.length === 0) suggestions.push('Cohesive Cvstodia loadout—swap elemental ward beads (Fire/Lightning/Toxic/Mystical) to match your next boss.');

    var elementalMatchups = evaluateElementalMatchups(['Physical', 'Fire', 'Lightning', 'Toxic', 'Mystical'], atkEls, defEls, prayerHit);
    var bossMatchups = scoreBossMatchups('b1', {
      atkEls: atkEls,
      defEls: defEls,
      parryPower: parryPower,
      noParryPenalty: false,
      aerialReach: aerialReach,
      invincibilityOrTimeStop: invincibility,
      fragilePenalty: fragilePenalty,
      noFlaskPenalty: noFlaskPenalty,
      sustainScore: versatility,
      offenseScore: offense,
      emptyLoadout: emptyLoadout,
    });

    return {
      game: 'b1',
      score: score,
      grade: grade,
      archetype: archetype,
      coreStats: { offense: offense, defense: defense, fervour: fervour, versatility: versatility },
      detectedResonances: [],
      activeSynergies: activeSynergies,
      warnings: warnings,
      suggestions: suggestions,
      elementalMatchups: elementalMatchups,
      bossMatchups: bossMatchups,
    };
  }

  /* ---------------- BLASPHEMOUS II EVALUATOR ---------------- */
  function evaluateB2(evState) {
    var data = GBApp.getGameData('b2');
    var app = GBApp.getAppData('b2');

    var weapon = (data.weapons || []).find(function (w) { return w.id === evState.weaponId; }) || (data.weapons && data.weapons[0]) || null;
    var beadMap = {}; (data.rosaryBeads || []).forEach(function (b) { beadMap[b.id] = b; });
    var figMap = {}; (data.figures || []).forEach(function (f) { figMap[f.id] = f; });
    var prayerMap = {}; (data.prayers || []).forEach(function (p) { prayerMap[p.id] = p; });

    var beads = (evState.beadIds || []).slice(0, 5).map(function (id) { return beadMap[id]; }).filter(Boolean);
    var quickVerse = evState.quickVerseId ? prayerMap[evState.quickVerseId] : null;
    var chant = evState.chantId ? prayerMap[evState.chantId] : null;
    var slots = evState.figureIds || [null, null, null, null, null, null, null, null];
    var figures = slots.map(function (id) { return id ? figMap[id] : null; });

    var atkEls = { Physical: 2, Fire: 0, Lightning: 0, Miasma: 0, Mystical: 0 };
    var defEls = { Physical: 1, Fire: 0, Lightning: 0, Miasma: 0, Mystical: 0 };
    var prayerHit = {};

    var offense = 26;
    var defense = 26;
    var fervour = 24;
    var versatility = 24;

    var parryPower = 1;
    var noParryPenalty = false;
    var aerialReach = 1;
    var invincibilityOrTimeStop = false;
    var farmingCount = 0;
    var powerSum = 0;

    // 1. Weapon contribution
    if (weapon) {
      powerSum += 5;
      offense += 20;
      (weapon.elements || []).forEach(function (el) { atkEls[el] = (atkEls[el] || 0) + 2; });
      if (weapon.id === 'veredicto') {
        noParryPenalty = true;
        parryPower = 0;
        aerialReach += 2;
        fervour -= 4;
      } else if (weapon.id === 'sarmiento-and-centella') {
        parryPower += 1;
        versatility += 12;
      } else if (weapon.id === 'ruego-al-alba') {
        parryPower += 2;
        versatility += 14;
      } else if (weapon.id === 'mea-culpa') {
        parryPower += 2;
        aerialReach += 1;
        versatility += 14;
      }
    }

    // 2. Quick Verse + Chant
    [quickVerse, chant].forEach(function (pr) {
      if (!pr) return;
      powerSum += pr.powerTier || 3;
      (pr.elements || []).forEach(function (el) {
        atkEls[el] = (atkEls[el] || 0) + 2;
        prayerHit[el] = true;
      });
      if (pr.statTags.indexOf('farming') !== -1) {
        farmingCount++;
      } else {
        if (pr.statTags.indexOf('offense') !== -1) offense += pr.subType === 'Chant' ? 14 : 10;
        if (pr.statTags.indexOf('burst') !== -1) aerialReach += 1;
        if (pr.statTags.indexOf('defense') !== -1) defense += 14;
        if (pr.statTags.indexOf('versatility') !== -1 || pr.statTags.indexOf('sustain') !== -1) versatility += 12;
        if (pr.id === 'seguiriya-to-the-memory-of-your-eyes' || pr.id === 'tiento-to-your-thorned-hairs') {
          invincibilityOrTimeStop = true;
          versatility += 10;
        }
      }
    });

    // 3. Rosary Beads
    beads.forEach(function (b) {
      powerSum += b.powerTier || 3;
      if (b.statTags.indexOf('farming') !== -1) {
        farmingCount++;
        return;
      }
      if (b.statTags.indexOf('defense') !== -1) defense += b.powerTier >= 5 ? 12 : 8;
      if (b.statTags.indexOf('offense') !== -1) offense += 9;
      if (b.statTags.indexOf('fervour') !== -1) fervour += b.powerTier >= 5 ? 16 : 11;
      if (b.statTags.indexOf('sustain') !== -1 || b.statTags.indexOf('versatility') !== -1) versatility += 9;

      (b.elements || []).forEach(function (el) {
        if (b.subType && (b.subType.indexOf('Ward') !== -1 || b.subType.indexOf('Defense') !== -1)) {
          defEls[el] = (defEls[el] || 0) + (b.powerTier >= 5 ? 2 : 1);
        } else {
          atkEls[el] = (atkEls[el] || 0) + 1;
        }
      });
      if (b.id === 'scratched-lead-sphere' || b.id === 'votive-offering-claimed-by-rust' || b.id === 'votive-offering-of-a-hopeful-mother') {
        defEls.Physical += b.powerTier >= 5 ? 2 : 1;
      }
    });

    // 4. Altarpiece Figures (individual stats)
    var filledFigures = 0;
    var parryFigureWarning = [];
    figures.forEach(function (fig) {
      if (!fig) return;
      filledFigures++;
      powerSum += fig.powerTier || 3;
      if (fig.statTags.indexOf('offense') !== -1) offense += 5;
      if (fig.statTags.indexOf('defense') !== -1) defense += 5;
      if (fig.statTags.indexOf('fervour') !== -1) fervour += 6;
      if (fig.statTags.indexOf('sustain') !== -1 || fig.statTags.indexOf('versatility') !== -1) versatility += 5;
      (fig.elements || []).forEach(function (el) { atkEls[el] = (atkEls[el] || 0) + 1; });

      if (weapon && weapon.id === 'veredicto' && fig.statTags.indexOf('parry') !== -1 && fig.id !== 'crisanta') {
        parryFigureWarning.push(fig.name);
      }
    });

    // 5. Altarpiece Resonance Pair Detection (4 pairs: [0,1], [2,3], [4,5], [6,7])
    var resonances = app.altarpieceResonances || [];
    var detectedResonances = [];
    var warnings = [];
    var activeSynergies = [];

    for (var pIdx = 0; pIdx < 4; pIdx++) {
      var a = figures[pIdx * 2];
      var b = figures[pIdx * 2 + 1];
      if (!a || !b) continue;

      var matched = null;
      for (var r = 0; r < resonances.length; r++) {
        var res = resonances[r];
        if ((res.figures[0] === a.id && res.figures[1] === b.id) || (res.figures[0] === b.id && res.figures[1] === a.id)) {
          matched = res;
          break;
        }
      }

      if (matched) {
        var isWeaponMatch = matched.weaponAffinity === 'any' || (weapon && matched.weaponAffinity === weapon.id);
        var isParryMismatch = matched.requiresParry && weapon && weapon.id === 'veredicto';
        var active = isWeaponMatch && !isParryMismatch;

        detectedResonances.push({
          pairIndex: pIdx,
          name: matched.name,
          bonus: matched.bonus,
          active: active,
          mismatchReason: !isWeaponMatch
            ? 'Requires ' + matched.weaponAffinity.replace(/-/g, ' ')
            : isParryMismatch
              ? 'Veredicto cannot parry to trigger ' + matched.name
              : null,
          kind: 'named',
        });

        if (active) {
          offense += 6;
          versatility += 6;
          if (matched.id === 'res-burning-faith' || matched.id === 'res-liquid-faith') fervour += 14;
          if (matched.id === 'res-alchemical-time' || matched.id === 'res-slaughter') invincibilityOrTimeStop = true;
          (matched.elements || []).forEach(function (el) { atkEls[el] = (atkEls[el] || 0) + 2; });
        } else {
          warnings.push({
            id: 'b2-warn-res-' + pIdx,
            name: 'Inactive Resonance (' + matched.name + ')',
            bonus: 'Pair #' + (pIdx + 1) + ' (' + a.name + ' + ' + b.name + ') forms ' + matched.name + ', which does not trigger with ' + (weapon ? weapon.name : 'your current weapon') + '.',
          });
        }
      } else if (a.wind && b.wind && a.wind === b.wind && a.wind !== 'universal') {
        // Simple Wind Favour
        var windInfo = {
          gregal: { name: "Gregal's Favour", weaponAffinity: 'veredicto', bonus: 'Boosts Veredicto weapon strength.' },
          lebeche: { name: "Lebeche's Favour", weaponAffinity: 'sarmiento-and-centella', bonus: 'Boosts Sarmiento & Centella strength.' },
          jaloque: { name: "Jaloque's Favour", weaponAffinity: 'ruego-al-alba', bonus: 'Boosts Ruego Al Alba weapon strength.' },
          cierzo: { name: "Cierzo's Favour", weaponAffinity: 'any', bonus: 'Increases all elemental damage dealt.' },
        }[a.wind];

        if (windInfo) {
          var windOk = windInfo.weaponAffinity === 'any' || (weapon && windInfo.weaponAffinity === weapon.id);
          detectedResonances.push({
            pairIndex: pIdx,
            name: windInfo.name,
            bonus: windInfo.bonus,
            active: windOk,
            mismatchReason: windOk ? null : 'Requires ' + windInfo.weaponAffinity.replace(/-/g, ' '),
            kind: 'simple',
          });
          if (windOk) offense += 4;
          else {
            warnings.push({
              id: 'b2-warn-wind-' + pIdx,
              name: 'Weapon Mismatch (' + windInfo.name + ')',
              bonus: 'Pair #' + (pIdx + 1) + ' grants ' + windInfo.name + ' for a different weapon than ' + (weapon ? weapon.name : '') + '.',
            });
          }
        }
      }
    }

    // 6. Additional Anti-Synergy & DLC Checks
    if (parryFigureWarning.length > 0) {
      warnings.push({
        id: 'b2-warn-veredicto-parry',
        name: 'Veredicto + Parry Figure Mismatch',
        bonus: 'Veredicto cannot Block or Parry—slotted parry figure(s) (' + parryFigureWarning.join(', ') + ') lose their parry value.',
      });
    }

    if (weapon && weapon.id === 'mea-culpa') {
      var hasLiberated = slots.indexOf('the-liberated') !== -1;
      if (hasLiberated) {
        activeSynergies.push({
          id: 'b2-syn-mc-liberated',
          name: 'Reforged Sword of Guilt',
          bonus: 'The Liberated directly boosts Mea Culpa damage without needing an Altarpiece Resonance pair.',
        });
        offense += 8;
      }
      var wastedWeaponRes = detectedResonances.some(function (r) { return !r.active; });
      if (wastedWeaponRes) {
        warnings.push({
          id: 'b2-warn-mc-res',
          name: 'Mea Culpa Has No Weapon Resonances',
          bonus: 'Mea Culpa cannot trigger Veredicto/Sarmiento/Ruego Resonances—pair universal Resonances (Alchemical Time, Liquid Faith, Storm Steps) + The Liberated instead.',
        });
      }
    }

    if (farmingCount > 0) {
      warnings.push({
        id: 'b2-warn-farming',
        name: 'Farming / Utility Slots Equipped (' + farmingCount + ')',
        bonus: 'Farming/Exploration items (Obolus of Próximo, Lips of the Golden Mask, Compass, Mirabrás, Zambra) provide zero boss DPS or defense.',
      });
    }

    if (!quickVerse || !chant) {
      warnings.push({
        id: 'b2-warn-prayer-slot',
        name: 'Incomplete Prayer Attunement',
        bonus: 'Blasphemous II equips both 1 Quick Verse and 1 Chant simultaneously—fill the missing Prayer slot.',
      });
    }

    offense = clamp(Math.round(offense), 8, 99);
    defense = clamp(Math.round(defense), 8, 99);
    fervour = clamp(Math.round(fervour), 8, 99);
    versatility = clamp(Math.round(versatility), 8, 99);

    var activeResCount = detectedResonances.filter(function (r) { return r.active; }).length;
    var emptyLoadout = beads.length === 0 && !quickVerse && !chant && filledFigures === 0;
    var totalSlotsFilled = (weapon ? 1 : 0) + (quickVerse ? 1 : 0) + (chant ? 1 : 0) + beads.length + filledFigures;
    var fillRatio = totalSlotsFilled / 16;

    var rawScore = 16 + Math.round(fillRatio * 24) + Math.round((offense + defense + fervour + versatility) / 4 * 0.42) + Math.min(16, activeResCount * 5) + activeSynergies.length * 4;
    rawScore -= warnings.length * 8;
    rawScore -= farmingCount * 5;
    if (beads.length < 5) rawScore -= (5 - beads.length) * 2;
    if (filledFigures < 8) rawScore -= (8 - filledFigures) * 2;

    var score = emptyLoadout ? 0 : clamp(Math.round(rawScore), 12, 99);
    var grade = emptyLoadout ? 'D' : gradeFromScore(score);

    var archetype = 'Unattuned Penitent';
    if (!emptyLoadout && weapon) {
      if (weapon.id === 'veredicto') {
        archetype = atkEls.Miasma >= 3 ? 'Venomous Censer Bearers' : activeResCount >= 2 ? 'Inferno Censer Juggernaut' : 'Heavy Veredicto Bruiser';
      } else if (weapon.id === 'sarmiento-and-centella') {
        archetype = atkEls.Lightning >= 3 ? 'Stormrage Rapierist' : 'Verdadera Destreza Duelist';
      } else if (weapon.id === 'mea-culpa') {
        archetype = 'Thorny Sword of Guilt';
      } else {
        archetype = parryPower >= 3 ? 'Blood Pact Parry Master' : 'Balanced Blade Pilgrim';
      }
    }

    var suggestions = [];
    if (beads.length < 5) suggestions.push((5 - beads.length) + ' empty Rosary slot(s)—add Scratched Lead Sphere, Whimsical Essence, or boss-matched wards.');
    if (filledFigures < 8) suggestions.push((8 - filledFigures) + ' empty Altarpiece Figure slot(s)—place compatible pairs next to each other for gold Resonances.');
    if (weapon && weapon.id === 'veredicto' && !detectedResonances.some(function (r) { return r.name === 'Burning Faith' && r.active; }) && fervour < 55) {
      suggestions.push('Pair The Thurifer + The Selfless Father (Burning Faith) to keep Veredicto ignited with zero Fervour drain.');
    }
    if (!invincibilityOrTimeStop) {
      suggestions.push('Consider Ecstatic Novice + Nacimiento (Alchemical Time) or Seguiriya to guarantee safe Bile Flask heals against endgame bosses.');
    }
    if (suggestions.length === 0) {
      suggestions.push('Strong Nueva Cvstodia build—tune Rosary elemental wards before entering Brother Asterión (Miasma weak) or Eviterno.');
    }

    var elementalMatchups = evaluateElementalMatchups(['Physical', 'Fire', 'Lightning', 'Miasma', 'Mystical'], atkEls, defEls, prayerHit);
    var bossMatchups = scoreBossMatchups('b2', {
      atkEls: atkEls,
      defEls: defEls,
      parryPower: parryPower,
      noParryPenalty: noParryPenalty,
      aerialReach: aerialReach,
      invincibilityOrTimeStop: invincibilityOrTimeStop,
      fragilePenalty: false,
      noFlaskPenalty: false,
      sustainScore: versatility,
      offenseScore: offense,
      emptyLoadout: emptyLoadout,
    });

    return {
      game: 'b2',
      score: score,
      grade: grade,
      archetype: archetype,
      coreStats: { offense: offense, defense: defense, fervour: fervour, versatility: versatility },
      detectedResonances: detectedResonances,
      activeSynergies: activeSynergies,
      warnings: warnings,
      suggestions: suggestions,
      elementalMatchups: elementalMatchups,
      bossMatchups: bossMatchups,
    };
  }

  GBApp.EvaluatorEngine = {
    evaluate: function (game, evState) {
      return game === 'b1' ? evaluateB1(evState) : evaluateB2(evState);
    },
  };
})(window);

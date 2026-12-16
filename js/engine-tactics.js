/* Hybrid Boss Advisor Engine for Blasphemous I & II (window.GBApp.TacticsEngine) */
(function (global) {
  'use strict';

  var GBApp = (global.GBApp = global.GBApp || {});

  function buildB1FallbackLoadout(boss, stageKey) {
    var app = GBApp.getAppData('b1');
    var data = GBApp.getGameData('b1');
    var tagRules = app.tagTactics || {};
    var budget = (app.stages && app.stages[stageKey] && app.stages[stageKey].knotBudget) || 5;

    var pool = [];
    var tags = boss.tags || ['ground-control'];
    for (var i = 0; i < tags.length; i++) {
      var rule = tagRules[tags[i]];
      if (rule && rule.preferredBeads) {
        for (var j = 0; j < rule.preferredBeads.length; j++) pool.push(rule.preferredBeads[j]);
      }
    }
    // Add elemental defensive wards based on boss dealt elements
    var dealt = boss.elementsDealt || [];
    if (dealt.indexOf('Fire') !== -1) pool.unshift('quirces-scorched-bead', 'piece-of-a-golden-mask', 'painted-wood-bead');
    if (dealt.indexOf('Lightning') !== -1) pool.unshift('perpetvas-protection', 'amber-eye');
    if (dealt.indexOf('Toxic') !== -1) pool.unshift('moss-preserved-in-glass', 'wicker-knot');
    if (dealt.indexOf('Mystical') !== -1) pool.unshift('consecrated-amethyst', 'muted-bell');

    if (stageKey === 'early') {
      pool.push('dove-skull', 'pelican-effigy', 'painted-wood-bead', 'crown-of-gnawed-iron');
    } else if (stageKey === 'mid') {
      pool.push('knot-of-hair', 'silver-grape', 'pelican-effigy', 'drop-of-coagulated-ink', 'embers-of-a-broken-star');
    } else {
      pool.push('knot-of-hair', 'silver-grape', 'pelican-effigy', 'drop-of-coagulated-ink', 'embers-of-a-broken-star', 'fire-enclosed-in-enamel', 'seashell-of-the-inverted-spiral', 'reliquary-of-the-suffering-heart');
    }

    var earlyBlocked = {
      'reliquary-of-the-fervent-heart': true,
      'reliquary-of-the-sorrowful-heart': true,
      'reliquary-of-the-suffering-heart': true,
      'seashell-of-the-inverted-spiral': true,
      'quirces-scorched-bead': true,
      'embers-of-a-broken-star': true,
    };

    var valid = {};
    (data.rosaryBeads || []).forEach(function (b) { valid[b.id] = true; });

    var chosen = [];
    var seen = {};
    for (var k = 0; k < pool.length && chosen.length < budget; k++) {
      var id = pool[k];
      if (!valid[id] || seen[id]) continue;
      if (stageKey === 'early' && earlyBlocked[id]) continue;
      seen[id] = true;
      chosen.push(id);
    }

    var heartId = stageKey === 'early'
      ? 'heart-of-the-virtuous-pain'
      : stageKey === 'mid'
        ? 'smoking-heart-of-incense'
        : 'apodictic-heart-of-mea-culpa';

    var prayerId = stageKey === 'early'
      ? 'verdiales-of-the-forsaken-hamlet'
      : (boss.weaknesses || []).indexOf('Lightning') !== -1
        ? 'tirana-of-the-celestial-bastion'
        : 'debla-of-the-lights';

    return { heartId: heartId, beadIds: chosen, prayerId: prayerId };
  }

  function buildB2FallbackLoadout(boss, stageKey) {
    var app = GBApp.getAppData('b2');
    var tagRules = app.tagTactics || {};
    var stageObj = (app.stages && app.stages[stageKey]) || { beadBudget: 4, figureBudget: 6 };
    var tags = boss.tags || ['ground-control'];
    var primaryRule = tagRules[tags[0]] || tagRules['ground-control'];

    var weaponId = (primaryRule && primaryRule.preferredWeapon) || 'ruego-al-alba';
    if (stageKey === 'late' && boss.dlc === 'Mea Culpa DLC') weaponId = 'mea-culpa';

    var pool = [];
    var dealt = boss.elementsDealt || [];
    if (dealt.indexOf('Fire') !== -1) pool.push('chisel-engraved-wounds', 'scorched-lily');
    if (dealt.indexOf('Lightning') !== -1) pool.push('sphere-kissed-by-the-storm', 'vitrified-lightning-bolt');
    if (dealt.indexOf('Miasma') !== -1) pool.push('deformed-rat-skull', 'embossed-rat-skull');
    if (dealt.indexOf('Mystical') !== -1) pool.push('concentrated-sphere-of-guilt', 'imperfect-sphere-of-guilt');
    pool.push('scratched-lead-sphere', 'bead-of-whimsical-essence', 'senior-embroiderers-thimble', 'broken-bell', 'votive-offering-claimed-by-rust');

    var beads = [];
    var seen = {};
    for (var i = 0; i < pool.length && beads.length < stageObj.beadBudget; i++) {
      if (!seen[pool[i]]) {
        seen[pool[i]] = true;
        beads.push(pool[i]);
      }
    }

    var figureIds = [null, null, null, null, null, null, null, null];
    if (weaponId === 'veredicto') {
      figureIds[0] = 'the-anointed-one';
      figureIds[1] = (boss.weaknesses || []).indexOf('Miasma') !== -1 ? 'the-alchemist' : 'the-purified-one';
      figureIds[2] = 'the-thurifer';
      figureIds[3] = 'the-selfless-father';
    } else if (weaponId === 'sarmiento-and-centella') {
      figureIds[0] = 'the-veteran-one';
      figureIds[1] = 'the-tempest';
      figureIds[2] = 'the-ecstatic-novice';
      figureIds[3] = 'nacimiento';
    } else if (weaponId === 'mea-culpa') {
      figureIds[0] = 'the-liberated';
      figureIds[1] = 'crisanta';
      figureIds[2] = 'the-ecstatic-novice';
      figureIds[3] = 'nacimiento';
    } else {
      figureIds[0] = 'the-punished-one';
      figureIds[1] = 'the-guide';
      figureIds[2] = 'the-ecstatic-novice';
      figureIds[3] = 'nacimiento';
    }
    if (stageObj.figureBudget >= 6) {
      figureIds[4] = 'the-scribe';
      figureIds[5] = 'crisanta';
    }
    if (stageObj.figureBudget >= 8) {
      figureIds[6] = 'the-alchemist';
      figureIds[7] = 'the-pillager';
    }

    var weak = boss.weaknesses || [];
    var chantId = weak.indexOf('Miasma') !== -1
      ? 'jabera-to-the-poison-of-jealousy'
      : weak.indexOf('Lightning') !== -1
        ? 'taranto-to-my-sister'
        : 'debla-of-the-lights';
    var quickVerseId = stageKey === 'early'
      ? 'bleeding-miracle'
      : 'seguiriya-to-the-memory-of-your-eyes';

    return { weaponId: weaponId, beadIds: beads, quickVerseId: quickVerseId, chantId: chantId, figureIds: figureIds };
  }

  function resolveGeneratedStrategy(game, boss, stageKey) {
    var app = GBApp.getAppData(game);
    var tagRules = app.tagTactics || {};
    var tags = (boss.tags && boss.tags.length) ? boss.tags : ['ground-control'];
    var primary = tagRules[tags[0]] || tagRules['ground-control'] || {};
    var secondary = tags[1] ? tagRules[tags[1]] : null;

    var difficulty = 'Moderate';
    if (game === 'b1') {
      difficulty = boss.hp >= 1700 ? 'Extreme' : boss.hp >= 1100 ? 'High' : boss.hp <= 400 ? 'Low' : 'Moderate';
    } else {
      difficulty = boss.hp >= 3300 ? 'Extreme' : boss.hp >= 2300 ? 'High' : boss.hp <= 600 ? 'Low' : 'Moderate';
    }

    var attacks = [];
    var rawAttacks = boss.attacks || [];
    for (var i = 0; i < Math.min(3, rawAttacks.length); i++) {
      var rule = tagRules[tags[i % tags.length]] || primary;
      attacks.push({
        name: rawAttacks[i],
        counter: rule.counter || 'Read the telegraph before committing to a full combo.',
      });
    }

    var loadout = game === 'b1'
      ? buildB1FallbackLoadout(boss, stageKey)
      : buildB2FallbackLoadout(boss, stageKey);

    var stageNotes = {
      early: 'Early Game (' + boss.areaName + '): Focus on reading telegraphs cleanly, equipping matching elemental wards, and healing strictly during clear recovery frames.',
      mid: 'Mid Game: Combine defensive wards with burst Prayers/Verses exploiting ' + ((boss.weaknesses && boss.weaknesses.join(' / ')) || 'Physical') + ' openings.',
      late: 'Late / DLC: Full endgame synergies and time-freeze / invincibility tools shorten the fight drastically.',
    };

    return {
      source: 'generated',
      difficulty: difficulty,
      tempo: [primary.tempoTip, secondary && secondary.tempoTip].filter(Boolean).join(' '),
      parryVsDodge: primary.parryTip || 'Balance slide-dodges and parries based on horizontal vs. overhead telegraphs.',
      healingWindows: [primary.healTip, secondary && secondary.healTip !== primary.healTip ? secondary.healTip : ''].filter(Boolean).join(' '),
      keyAttacks: attacks,
      loadout: loadout,
      stageNote: stageNotes[stageKey] || '',
    };
  }

  GBApp.TacticsEngine = {
    resolveStrategy: function (game, boss, stageKey) {
      if (!boss) return null;
      var app = GBApp.getAppData(game);
      var curated = app.bossGuides && app.bossGuides[boss.id];
      if (curated) {
        return {
          source: 'curated',
          difficulty: curated.difficulty,
          tempo: curated.tempo,
          parryVsDodge: curated.parryVsDodge,
          healingWindows: curated.healingWindows,
          keyAttacks: curated.keyAttacks || [],
          loadout: (curated.stageLoadouts && curated.stageLoadouts[stageKey]) || {},
          stageNote: (curated.stageNotes && curated.stageNotes[stageKey]) || '',
        };
      }
      return resolveGeneratedStrategy(game, boss, stageKey);
    },
  };
})(window);

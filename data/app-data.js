/* Curated Boss Guides, Tag Rules, B2 Altarpiece Resonances, Synergies, Maps & Companion Worlds */
(function (global) {
  'use strict';

  var OTHER_WORLDS = [
    {
      id: 'gracebound',
      title: 'Gracebound',
      subtitle: 'Elden Ring',
      url: 'https://jimadw.github.io/Gracebound/',
      live: true,
      badge: 'Live',
    },
    {
      id: 'shellbound',
      title: 'Shellbound',
      subtitle: 'Hollow Knight',
      url: 'https://jimadw.github.io/Shellbound/',
      live: true,
      badge: 'Live',
    },
    {
      id: 'soulbound',
      title: 'Soulbound',
      subtitle: 'Dark Souls Trilogy',
      url: 'https://jimadw.github.io/Soulbound/',
      live: true,
      badge: 'Live',
    },
  ];

  /* ---------------- BLASPHEMOUS I ---------------- */
  var B1_STAGES = {
    early: {
      id: 'early',
      label: 'Early Game',
      knotBudget: 3,
      gearSummary: '3 Rosary Knots · Mea Culpa Tier I–II · Basic Prayers & Flasks',
    },
    mid: {
      id: 'mid',
      label: 'Mid Game',
      knotBudget: 5,
      gearSummary: '5 Rosary Knots · Mea Culpa Tier IV–V · Core Beads & Debla/Lorquiana',
    },
    late: {
      id: 'late',
      label: 'Late / DLC',
      knotBudget: 8,
      gearSummary: '8 Rosary Knots · Max Mea Culpa · Endgame Prayers & Eventide / Dawn Relics',
    },
  };

  var B1_BOSS_GUIDES = {
    'ten-piedad': {
      difficulty: 'Low',
      tempo: 'Slow, rhythmic ground slams and sweeping branches. Stay close to his shins and slide-dodge cleanly behind him whenever he winds up.',
      parryVsDodge: 'Dodge-focused. Slide-dodge through his rushing tackle and overhead slam—avoid blocking his giant arm sweep; jump over floor brambles.',
      healingWindows: 'Safe to sip a Bile Flask immediately after sliding behind his slam, or at the far opposite edge as roots erupt.',
      keyAttacks: [
        { name: 'Rooted Fist Slam', counter: 'Slide directly through his body toward his back and unload a 4-hit combo.' },
        { name: 'Thorn Bramble Wave', counter: 'Jump cleanly over the traveling floor roots or punish with an aerial slash.' },
        { name: 'Charging Tackle', counter: 'Slide through his lower torso as he lowers his shoulder.' },
      ],
      stageLoadouts: {
        early: { heartId: 'heart-of-the-virtuous-pain', beadIds: ['dove-skull', 'moss-preserved-in-glass', 'painted-wood-bead'], prayerId: 'verdiales-of-the-forsaken-hamlet' },
        mid: { heartId: 'heart-of-oils', beadIds: ['knot-of-hair', 'silver-grape', 'moss-preserved-in-glass', 'pelican-effigy', 'embers-of-a-broken-star'], prayerId: 'debla-of-the-lights' },
        late: { heartId: 'apodictic-heart-of-mea-culpa', beadIds: ['knot-of-hair', 'drop-of-coagulated-ink', 'pelican-effigy', 'silver-grape', 'moss-preserved-in-glass', 'embers-of-a-broken-star', 'fire-enclosed-in-enamel', 'reliquary-of-the-suffering-heart'], prayerId: 'debla-of-the-lights' },
      },
      stageNotes: {
        early: 'Dove Skull + Moss Preserved in Glass soften his physical hits and bramble damage cleanly within 3 knots.',
        mid: 'Knot of Hair and Silver Grape offset Heart of Oils while shredding his 650 HP.',
        late: 'Debla of the Lights paired with Drop of Coagulated Ink erases Ten Piedad in seconds.',
      },
    },
    'our-lady-of-the-charred-visage': {
      difficulty: 'Moderate',
      tempo: 'Aerial bullet-hell duel. Watch her two floating hands closely—each gesture telegraphs beam sweeps or orb sprays.',
      parryVsDodge: 'Jump & Deflect. Bat her large glowing orange orbs straight back into her face with Mea Culpa swings for huge free damage.',
      healingWindows: 'Heal right after her sweeping laser beam passes across the floor or while standing beneath a raised hand gap.',
      keyAttacks: [
        { name: 'Orange Deflectable Orbs', counter: 'Slash upward or sideways as the slow orange spheres drift down to reflect them into her.' },
        { name: 'Twin Solar Laser Beams', counter: 'Stay centered or slide under the sweeping beams while watching the ground glow.' },
        { name: 'Blue Bullet Halo', counter: 'Use Pelican Effigy or weave carefully between the spiral lanes.' },
      ],
      stageLoadouts: {
        early: { heartId: 'heart-of-the-single-tone', beadIds: ['painted-wood-bead', 'piece-of-a-golden-mask', 'dove-skull'], prayerId: 'verdiales-of-the-forsaken-hamlet' },
        mid: { heartId: 'heart-of-cerulean-incense', beadIds: ['piece-of-a-golden-mask', 'quirces-scorched-bead', 'pelican-effigy', 'drop-of-coagulated-ink', 'big-bead-of-red-wax'], prayerId: 'debla-of-the-lights' },
        late: { heartId: 'smoking-heart-of-incense', beadIds: ['quirces-scorched-bead', 'piece-of-a-golden-mask', 'drop-of-coagulated-ink', 'fire-enclosed-in-enamel', 'pelican-effigy', 'seashell-of-the-inverted-spiral', 'embers-of-a-broken-star', 'big-bead-of-blue-wax'], prayerId: 'tirana-of-the-celestial-bastion' },
      },
      stageNotes: {
        early: 'WARNING: Heart of the Single Tone breaks orbs but boosts elemental damage taken—pair with Fire beads!',
        mid: 'Fire wards cut her orb damage dramatically while Pelican Effigy secures safe flasks.',
        late: 'Tirana + Drop of Coagulated Ink melts her suspended hitbox.',
      },
    },
    'tres-angustias': {
      difficulty: 'Moderate',
      tempo: 'Vertical platform climbing race against rising inferno flames. Keep climbing upward steadily and strike whenever two or more sisters overlap.',
      parryVsDodge: 'Platform Jump & Dodge. Avoid getting knocked off platforms; prioritize footing over greedy combos.',
      healingWindows: 'Drink only on wide stone ledges right after dodging the synchronized spear volley.',
      keyAttacks: [
        { name: 'Tri-Sister Alignment Beam', counter: 'Watch the glowing vertical warning line—move immediately onto an adjacent ledge.' },
        { name: 'Converging Spear Volley', counter: 'Jump-dash across to the opposite platform before the spears lock position.' },
        { name: 'Merged Giant Form', counter: 'Cast Debla of the Lights directly underneath when all three sisters merge into one column.' },
      ],
      stageLoadouts: {
        early: { heartId: 'heart-of-the-virtuous-pain', beadIds: ['painted-wood-bead', 'piece-of-a-golden-mask', 'little-toe-made-of-limestone'], prayerId: 'verdiales-of-the-forsaken-hamlet' },
        mid: { heartId: 'smoking-heart-of-incense', beadIds: ['piece-of-a-golden-mask', 'drop-of-coagulated-ink', 'pelican-effigy', 'fourth-toe-made-of-limestone', 'big-bead-of-red-wax'], prayerId: 'debla-of-the-lights' },
        late: { heartId: 'smoking-heart-of-incense', beadIds: ['quirces-scorched-bead', 'drop-of-coagulated-ink', 'fire-enclosed-in-enamel', 'pelican-effigy', 'big-toe-made-of-limestone', 'embers-of-a-broken-star', 'seashell-of-the-inverted-spiral', 'the-young-masons-wheel'], prayerId: 'debla-of-the-lights' },
      },
      stageNotes: {
        early: 'Mobility toes and Fire resistance make climbing against the flame wall forgiving.',
        mid: 'A single Ink-boosted Debla hits all three sister hitboxes simultaneously for triple value!',
        late: 'Debla + Fire resistance turns Tres Angustias into one of the fastest kills in Cvstodia.',
      },
    },
    'esdras-of-the-anointed-legion': {
      difficulty: 'Moderate',
      tempo: 'Aggressive mid-game bridge duel. He alternates wide spinning charges with heavy overhead shockwaves and Phase 2 Perpetva lightning.',
      parryVsDodge: 'Mixed Parry & Jump. His regular mace swings can be parried, but always jump over his spinning dash and ground lightning.',
      healingWindows: 'Heal immediately after jumping clear of his spinning charge while he recovers at the bridge edge.',
      keyAttacks: [
        { name: 'Spinning Flail Rush', counter: 'Jump and pogo-slash overhead until he reaches the opposite end of the bridge.' },
        { name: 'Perpetva Lightning Pillars', counter: 'Watch the bright vertical floor markers in Phase 2 and step clear before impact.' },
        { name: 'Overhead Mace Slam', counter: 'Slide through his stance as he raises the flail high.' },
      ],
      stageLoadouts: {
        early: { heartId: 'heart-of-the-virtuous-pain', beadIds: ['perpetvas-protection', 'dove-skull', 'pelican-effigy'], prayerId: 'saeta-dolorosa' },
        mid: { heartId: 'heart-of-the-virtuous-pain', beadIds: ['perpetvas-protection', 'silver-grape', 'pelican-effigy', 'knot-of-hair', 'embers-of-a-broken-star'], prayerId: 'taranto-to-my-sister' },
        late: { heartId: 'apodictic-heart-of-mea-culpa', beadIds: ['perpetvas-protection', 'amber-eye', 'silver-grape', 'knot-of-hair', 'pelican-effigy', 'drop-of-coagulated-ink', 'embers-of-a-broken-star', 'reliquary-of-the-suffering-heart'], prayerId: 'debla-of-the-lights' },
      },
      stageNotes: {
        early: 'Wait to reach 4–5 knots and grab Perpetva’s Protection before tackling the bridge (or visit Perpetva’s Tomb for Ending C peace!).',
        mid: 'Perpetva’s Protection cuts his Phase 2 lightning danger in half.',
        late: 'Outscale him cleanly with Apodictic Heart and Lightning + Physical defense.',
      },
    },
    'melquiades': {
      difficulty: 'Moderate',
      tempo: 'Two-layer fight: break the golden bearer hands first to drop his body down to floor level, then burst his mummified frame.',
      parryVsDodge: 'Dodge & Air Slash. There are no parryable melee strikes here—focus on dodging floor beams and jumping to hit his raised throne.',
      healingWindows: 'Heal freely during the brief pause just after his golden bearers lift him back up.',
      keyAttacks: [
        { name: 'Golden Procession Lift', counter: 'Attack the golden hands supporting the throne to force Melquíades to drop for a long punish.' },
        { name: 'Holy Column Beams', counter: 'Observe ground shimmer cues and slide out of beam lanes.' },
        { name: 'Falling Staff Crush', counter: 'Step two paces away as the giant fist draws inward.' },
      ],
      stageLoadouts: {
        early: { heartId: 'heart-of-cerulean-incense', beadIds: ['muted-bell', 'dove-skull', 'pelican-effigy'], prayerId: 'verdiales-of-the-forsaken-hamlet' },
        mid: { heartId: 'smoking-heart-of-incense', beadIds: ['consecrated-amethyst', 'drop-of-coagulated-ink', 'knot-of-hair', 'pelican-effigy', 'embers-of-a-broken-star'], prayerId: 'debla-of-the-lights' },
        late: { heartId: 'smoking-heart-of-incense', beadIds: ['consecrated-amethyst', 'muted-bell', 'drop-of-coagulated-ink', 'fire-enclosed-in-enamel', 'knot-of-hair', 'pelican-effigy', 'embers-of-a-broken-star', 'reliquary-of-the-fervent-heart'], prayerId: 'debla-of-the-lights' },
      },
      stageNotes: {
        early: 'Upward slashes hit the golden hands reliably.',
        mid: 'Save Fervour while chipping the hands, then cast Debla the instant he kneels on the floor.',
        late: 'Consecrated Amethyst nullifies his Mystical floor beams completely.',
      },
    },
    'exposito': {
      difficulty: 'Moderate',
      tempo: 'Multi-part arena fight against a giant wicker serpent cradling a crying child. Hit only the glowing head or neck segments.',
      parryVsDodge: 'Dodge & Upward Slash. Avoid touching the serpent’s grabbing mouth or tail coils.',
      healingWindows: 'Safe to drink a Bile Flask whenever the serpent retreats off-screen to coil around the background.',
      keyAttacks: [
        { name: 'Serpent Neck Slither', counter: 'Jump-slash the exposed illuminated head segments while staying clear of the grab jaw.' },
        { name: 'Fire-Ring Coil', counter: 'Stand in the safe middle lane as fire orbs sweep horizontally.' },
        { name: 'Toxic Acid Drops', counter: 'Equip Moss Preserved in Glass or step between drops.' },
      ],
      stageLoadouts: {
        early: { heartId: 'heart-of-oils', beadIds: ['moss-preserved-in-glass', 'dove-skull', 'pelican-effigy'], prayerId: 'verdiales-of-the-forsaken-hamlet' },
        mid: { heartId: 'smoking-heart-of-incense', beadIds: ['drop-of-coagulated-ink', 'moss-preserved-in-glass', 'silver-grape', 'pelican-effigy', 'embers-of-a-broken-star'], prayerId: 'debla-of-the-lights' },
        late: { heartId: 'apodictic-heart-of-mea-culpa', beadIds: ['drop-of-coagulated-ink', 'knot-of-hair', 'moss-preserved-in-glass', 'silver-grape', 'pelican-effigy', 'embers-of-a-broken-star', 'fire-enclosed-in-enamel', 'seashell-of-the-inverted-spiral'], prayerId: 'tirana-of-the-celestial-bastion' },
      },
      stageNotes: {
        early: 'Aim upward combos at the wicker head whenever it swoops low.',
        mid: 'Debla & Tirana slice through multiple serpent segments at once.',
        late: 'Heavy burst kills Expósito before the Phase 2 grab cycle ramps up.',
      },
    },
    'quirce': {
      difficulty: 'High',
      tempo: 'Fast-paced fiery spear duel inside a tight pyre chamber. Quirce teleports, lunges across the room, and rains ceiling flames.',
      parryVsDodge: 'Parry-Favored! Every horizontal flaming spear thrust can be cleanly parried for a devastating Righteous Riposte.',
      healingWindows: 'Drink a Bile Flask right after he jumps up off-screen, before stepping clear of the flame geyser landing.',
      keyAttacks: [
        { name: 'Horizontal Spear Lunge', counter: 'Press Parry right as his blade flashes forward—follow up with Righteous Riposte!' },
        { name: 'Ceiling Flame Drop', counter: 'Dash away from the floor spark marker and strike him cleanly on landing.' },
        { name: 'Flame Wall Pillars', counter: 'Equip Quirce’s/Golden Mask Fire beads or use Tiento to walk through flames.' },
      ],
      stageLoadouts: {
        early: { heartId: 'heart-of-the-virtuous-pain', beadIds: ['piece-of-a-golden-mask', 'painted-wood-bead', 'pelican-effigy'], prayerId: 'tiento-to-your-thorned-hairs' },
        mid: { heartId: 'heart-of-the-virtuous-pain', beadIds: ['piece-of-a-golden-mask', 'silver-grape', 'pelican-effigy', 'knot-of-hair', 'embers-of-a-broken-star'], prayerId: 'tiento-to-your-thorned-hairs' },
        late: { heartId: 'apodictic-heart-of-mea-culpa', beadIds: ['quirces-scorched-bead', 'piece-of-a-golden-mask', 'silver-grape', 'knot-of-hair', 'pelican-effigy', 'embers-of-a-broken-star', 'crown-of-gnawed-iron', 'big-bead-of-red-wax'], prayerId: 'seguiriya-to-your-eyes-like-stars' },
      },
      stageNotes: {
        early: 'Heart of the Virtuous Pain makes parrying his spear thrusts effortless.',
        mid: 'Piece of a Golden Mask + Silver Grape soak stray fire geysers while you practice his parry rhythm.',
        late: 'Apodictic Heart + Següiriya shreds Quirce in two ripostes.',
      },
    },
    'crisanta-of-the-wrapped-agony': {
      difficulty: 'Extreme',
      tempo: 'Blistering sword duel demanding strict parry cadence. With Apodictic Heart equipped, Phase 2 raises her speed dramatically for True Ending C.',
      parryVsDodge: 'Parry Mandatory! Nearly every lunging and plunging cut is parryable—dodging blindly gets clipped by her wide slash follow-ups.',
      healingWindows: 'Only heal with Pelican Effigy right after dodging her hovering golden dive or between Phase 1 and Phase 2.',
      keyAttacks: [
        { name: 'Cross-Screen Dash Thrust', counter: 'Stand grounded and tap Parry as she teleports level with you; punish with Riposte.' },
        { name: 'Diagonal Plunge Cut', counter: 'Parry her diagonal descent or slide cleanly underneath and back-slash.' },
        { name: 'Phase 2 Golden Shockwave', counter: 'Activate Tiento to your Thorned Hairs or jump-dash wide when she charges golden blades.' },
      ],
      stageLoadouts: {
        early: { heartId: 'heart-of-the-virtuous-pain', beadIds: ['dove-skull', 'ember-of-the-holy-cremation', 'pelican-effigy'], prayerId: 'tiento-to-your-thorned-hairs' },
        mid: { heartId: 'heart-of-the-virtuous-pain', beadIds: ['silver-grape', 'ember-of-the-holy-cremation', 'pelican-effigy', 'consecrated-amethyst', 'embers-of-a-broken-star'], prayerId: 'tiento-to-your-thorned-hairs' },
        late: { heartId: 'apodictic-heart-of-mea-culpa', beadIds: ['silver-grape', 'ember-of-the-holy-cremation', 'consecrated-amethyst', 'pelican-effigy', 'knot-of-hair', 'embers-of-a-broken-star', 'big-bead-of-red-wax', 'reliquary-of-the-sorrowful-heart'], prayerId: 'tiento-to-your-thorned-hairs' },
      },
      stageNotes: {
        early: 'Do not challenge Archcathedral Rooftops under-geared—collect Silver Grape and Pelican Effigy first.',
        mid: 'Heart of the Virtuous Pain grants generous parry timing for Phase 1.',
        late: 'Apodictic Heart of Mea Culpa is REQUIRED for Ending C and extends parry windows—pair with Tiento for Phase 2.',
      },
    },
    'his-holiness-escribar': {
      difficulty: 'High',
      tempo: 'Two-phase final boss: Phase 1 weaves Fire, Lightning, Toxic, and Mystical barrages; Phase 2 (Last Son) demands platform climbs to hit his exposed face.',
      parryVsDodge: 'Dodge & Elemental Mitigation. Nothing is parried—bring Seashell of the Inverted Spiral and jump-slash his floating mask.',
      healingWindows: 'Safe to drink during his Phase 1 teleport pauses or on lower platforms between Phase 2 ash sword pillars.',
      keyAttacks: [
        { name: 'Four-Elemental Barrage', counter: 'Equip Seashell of the Inverted Spiral; slide past fireballs and step between lightning cues.' },
        { name: 'Last Son Face Mask Reveal', counter: 'Climb blood-sand platforms the instant his chest opens and unleash Debla of the Lights.' },
        { name: 'Vertical Ash Swords', counter: 'Walk steadily between gaps without panicking—don’t waste dashes into adjacent blades.' },
      ],
      stageLoadouts: {
        early: { heartId: 'smoking-heart-of-incense', beadIds: ['seashell-of-the-inverted-spiral', 'pelican-effigy', 'drop-of-coagulated-ink'], prayerId: 'debla-of-the-lights' },
        mid: { heartId: 'smoking-heart-of-incense', beadIds: ['seashell-of-the-inverted-spiral', 'drop-of-coagulated-ink', 'consecrated-amethyst', 'pelican-effigy', 'embers-of-a-broken-star'], prayerId: 'debla-of-the-lights' },
        late: { heartId: 'apodictic-heart-of-mea-culpa', beadIds: ['seashell-of-the-inverted-spiral', 'drop-of-coagulated-ink', 'fire-enclosed-in-enamel', 'consecrated-amethyst', 'quirces-scorched-bead', 'pelican-effigy', 'embers-of-a-broken-star', 'knot-of-hair'], prayerId: 'debla-of-the-lights' },
      },
      stageNotes: {
        early: 'Seashell of the Inverted Spiral covers all four elemental spells in Phase 1.',
        mid: 'Ink-boosted Debla breaks the Last Son’s face phase swiftly.',
        late: 'Endgame setup trivializes Phase 1 barrages while shredding the Last Son mask.',
      },
    },
    'laudes-the-first-of-the-amanecidas': {
      difficulty: 'Extreme',
      tempo: 'NG+ Stir of Dawn climax cycling rapidly across all four Amanecida weapon styles with crystal shields between phases.',
      parryVsDodge: 'Mixed Parry & Tiento. Parry her Golden Axe/Chilled Steel dashes and pop Tiento during chaotic Bow/Lance overlaps.',
      healingWindows: 'Use Pelican Effigy right after shattering her crystal cocoon before her next weapon stance emerges.',
      keyAttacks: [
        { name: 'Bow Arrow Rain', counter: 'Sprint horizontally with Young Mason’s Wheel or cast Tiento when spears overlap.' },
        { name: 'Halberd Sweep & Lance Dive', counter: 'Jump-pogo over low sweeps and slide under diagonal lance plunges.' },
        { name: 'Crystal Armor Window', counter: 'Unleash Tirana or Debla the instant her crystal shield cracks.' },
      ],
      stageLoadouts: {
        early: { heartId: 'heart-of-the-virtuous-pain', beadIds: ['seashell-of-the-inverted-spiral', 'silver-grape', 'pelican-effigy'], prayerId: 'tiento-to-your-thorned-hairs' },
        mid: { heartId: 'smoking-heart-of-incense', beadIds: ['seashell-of-the-inverted-spiral', 'silver-grape', 'pelican-effigy', 'drop-of-coagulated-ink', 'embers-of-a-broken-star'], prayerId: 'tiento-to-your-thorned-hairs' },
        late: { heartId: 'apodictic-heart-of-mea-culpa', beadIds: ['seashell-of-the-inverted-spiral', 'silver-grape', 'pelican-effigy', 'drop-of-coagulated-ink', 'fire-enclosed-in-enamel', 'knot-of-hair', 'embers-of-a-broken-star', 'reliquary-of-the-fervent-heart'], prayerId: 'tiento-to-your-thorned-hairs' },
      },
      stageNotes: {
        early: 'Stir of Dawn is NG+ exclusive—stack full defensive beads first.',
        mid: 'Tiento + Seashell handles her four-elemental arsenal cleanly.',
        late: 'Reliquary of the Fervent Heart fuels continuous Tiento uptime.',
      },
    },
    'sierpes': {
      difficulty: 'High',
      tempo: 'Long endurance battle (~3,400 HP) on a stormy galley deck. Lightning orbs, sweeping jaws, and tail slams demand patience.',
      parryVsDodge: 'Dodge & Aerial Pogo. None of Sierpes’s bites can be parried reliably—dash clear of jaw telegraphs and punish her resting eye.',
      healingWindows: 'Drink safely with Pelican Effigy while standing mid-deck between Lightning orb arcs.',
      keyAttacks: [
        { name: 'Deck Bite Lunge', counter: 'Watch which side her neck rears back on, dash to center, then combo her eye when she lands.' },
        { name: 'Storm Lightning Orbs', counter: 'Stack Perpetva’s Protection + Amber Eye and weave cleanly between slow orbs.' },
        { name: 'Submerged Tail Sweep', counter: 'Jump over the sliding tail tip along the floorboards.' },
      ],
      stageLoadouts: {
        early: { heartId: 'heart-of-oils', beadIds: ['perpetvas-protection', 'amber-eye', 'pelican-effigy'], prayerId: 'tirana-of-the-celestial-bastion' },
        mid: { heartId: 'smoking-heart-of-incense', beadIds: ['perpetvas-protection', 'amber-eye', 'drop-of-coagulated-ink', 'pelican-effigy', 'embers-of-a-broken-star'], prayerId: 'debla-of-the-lights' },
        late: { heartId: 'apodictic-heart-of-mea-culpa', beadIds: ['perpetvas-protection', 'amber-eye', 'silver-grape', 'knot-of-hair', 'drop-of-coagulated-ink', 'pelican-effigy', 'embers-of-a-broken-star', 'big-bead-of-red-wax'], prayerId: 'debla-of-the-lights' },
      },
      stageNotes: {
        early: 'Perpetva’s Protection + Amber Eye drop Sierpes’s storm orb damage sharply.',
        mid: 'Cast Debla directly onto her resting eye after every bite.',
        late: 'Sustain + Lightning mitigation wins this 3,400 HP marathon cleanly.',
      },
    },
    'isidora-voice-of-the-dead': {
      difficulty: 'Extreme',
      tempo: 'Relentless scythe rushes paired with spiraling fireballs from the central brazier—Phase 2 adds zero breathing room.',
      parryVsDodge: 'Parry + Fire Ward Mandatory! Parry her scythe dashes to build Fervour and halt pressure while Fire beads cut stray embers.',
      healingWindows: 'ONLY safe to heal when casting Tiento to your Thorned Hairs or with Pelican Effigy during a lull between scythe sweeps.',
      keyAttacks: [
        { name: 'Scythe Dash Rush', counter: 'Stand steady and Parry her rush—every parry halts her momentum and opens a 3-hit window.' },
        { name: 'Center Brazier Fire Spiral', counter: 'Equip Quirce’s Scorched Bead + Golden Mask; pop Tiento or Zarabanda to ignore overlapping embers.' },
        { name: 'Phase 2 Phantom Scythes', counter: 'Listen for her singing crescendo and parry the dash timing without panicking.' },
      ],
      stageLoadouts: {
        early: { heartId: 'heart-of-the-virtuous-pain', beadIds: ['quirces-scorched-bead', 'piece-of-a-golden-mask', 'pelican-effigy'], prayerId: 'tiento-to-your-thorned-hairs' },
        mid: { heartId: 'heart-of-the-virtuous-pain', beadIds: ['quirces-scorched-bead', 'piece-of-a-golden-mask', 'silver-grape', 'pelican-effigy', 'embers-of-a-broken-star'], prayerId: 'tiento-to-your-thorned-hairs' },
        late: { heartId: 'apodictic-heart-of-mea-culpa', beadIds: ['quirces-scorched-bead', 'piece-of-a-golden-mask', 'silver-grape', 'pelican-effigy', 'knot-of-hair', 'embers-of-a-broken-star', 'crown-of-gnawed-iron', 'big-bead-of-red-wax'], prayerId: 'tiento-to-your-thorned-hairs' },
      },
      stageNotes: {
        early: 'Isidora is an endgame DLC duel—wait until you hold Quirce’s Scorched Bead and Pelican Effigy.',
        mid: 'Double Fire wards + Heart of the Virtuous Pain turn her spiral bullet-hell manageable.',
        late: 'Embers of a Broken Star + Apodictic Heart keep Tiento active across her entire Phase 2 chorus.',
      },
    },
  };

  var B1_TAG_TACTICS = {
    'parry-duel': {
      tempoTip: 'Read horizontal weapon telegraphs to trigger clean Parries and Righteous Ripostes.',
      parryTip: 'Parry-favored: tap Parry as the enemy slides level with you; jump over overhead slams.',
      healTip: 'Use Pelican Effigy immediately after a successful dodge or Riposte knockback.',
      preferredBeads: ['silver-grape', 'pelican-effigy', 'embers-of-a-broken-star', 'knot-of-hair'],
      counter: 'Time Parry right before contact on horizontal rushes to reset boss momentum.',
    },
    aerial: {
      tempoTip: 'Keep mobile horizontally and chain upward slashes beneath hovering hitboxes.',
      parryTip: 'Dodge & Air-Slash focused: use upward Mea Culpa combos and vertical Prayers.',
      healTip: 'Drink Bile Flasks at the far corner between descending swoops.',
      preferredBeads: ['drop-of-coagulated-ink', 'pelican-effigy', 'scale-of-burnished-alabaster', 'fire-enclosed-in-enamel'],
      counter: 'Punish hover recovery with upward attacks or Debla of the Lights.',
    },
    'bullet-hell': {
      tempoTip: 'Prioritize dodging overlapping projectile lanes over forcing greedy combos.',
      parryTip: 'Use Tiento or Zarabanda to cut through dense projectile curtains safely.',
      healTip: 'Pelican Effigy prevents stray orbs from interrupting your Bile Flask.',
      preferredBeads: ['seashell-of-the-inverted-spiral', 'pelican-effigy', 'drop-of-coagulated-ink'],
      counter: 'Weave gently between slow patterns and pop Tiento when screens fill.',
    },
    'heavy-punish': {
      tempoTip: 'Wait for heavy slam wind-ups, slide cleanly through the hitbox, and punish the back.',
      parryTip: 'Slide-dodge behind heavy strikes rather than risking guard break.',
      healTip: 'Safe flask window opens immediately behind any committed slam.',
      preferredBeads: ['knot-of-hair', 'silver-grape', 'dove-skull', 'embers-of-a-broken-star'],
      counter: 'Slide underneath wind-ups and unload full melee combo into recovery.',
    },
    'elemental-lightning': {
      tempoTip: 'Watch ground spark cues and stack Lightning wards before engaging.',
      parryTip: 'Dodge floor lightning lanes; save Fervour for defensive Prayers.',
      healTip: 'Drink between storm pillar volleys while standing on clear stone.',
      preferredBeads: ['perpetvas-protection', 'amber-eye', 'pelican-effigy'],
      counter: 'Step laterally out of floor lightning markers rather than dashing blindly.',
    },
    'elemental-fire': {
      tempoTip: 'Respect lingering flame hazards and equip Fire resistance beads.',
      parryTip: 'Slide clear of ground flames and parry physical rushes.',
      healTip: 'Use Pelican Effigy away from burning floor zones.',
      preferredBeads: ['quirces-scorched-bead', 'piece-of-a-golden-mask', 'painted-wood-bead'],
      counter: 'Bait flame spawns to one side of the room, then fight in clean space.',
    },
    'elemental-toxic': {
      tempoTip: 'Avoid lingering Toxic clouds and punish cleanly from safe footing.',
      parryTip: 'Dodge poison zones; equip Toxic wards if hazards cover the floor.',
      healTip: 'Step clear of green clouds before using Bile Flasks.',
      preferredBeads: ['moss-preserved-in-glass', 'wicker-knot', 'pelican-effigy'],
      counter: 'Keep arena edges clean by luring Toxic spawns away from center.',
    },
    'ground-control': {
      tempoTip: 'Maintain center arena control so you never get cornered during charges.',
      parryTip: 'Mix slide-dodges with jump pogos to cross wide bosses safely.',
      healTip: 'Heal after baiting a full-screen charge to the far wall.',
      preferredBeads: ['dove-skull', 'silver-grape', 'pelican-effigy', 'knot-of-hair'],
      counter: 'Jump over ground shockwaves and punish landing lag.',
    },
  };

  var B1_SYNERGIES = [
    {
      id: 'b1-syn-prayer-nuke',
      type: 'synergy',
      name: 'Incense & Ink Cataclysm',
      condition: function (eq) { return eq.heartId === 'smoking-heart-of-incense' && eq.beads['drop-of-coagulated-ink']; },
      bonus: 'Smoking Heart of Incense + Drop of Coagulated Ink stacks massive Prayer amplification—Debla and Tirana shred bosses.',
    },
    {
      id: 'b1-syn-empty-flask',
      type: 'synergy',
      name: 'Empty Vessel Resolve',
      condition: function (eq) { return eq.beads['token-of-appreciation'] && (eq.beads['light-of-the-lady-of-the-lamp'] || eq.heartId === 'heart-of-the-holy-purge'); },
      bonus: 'Token of Appreciation (+15% sword damage) activates alongside empty-flask defense (Lady of the Lamp) or permanently under Heart of the Holy Purge.',
    },
    {
      id: 'b1-syn-flask-burst',
      type: 'synergy',
      name: 'Sanctified Flask Counter',
      condition: function (eq) { return eq.beads['pelican-effigy'] && (eq.beads['cloistered-ruby'] || eq.beads['cloistered-sapphire']); },
      bonus: 'Pelican Effigy lets you drink safely in boss range while triggering Cloistered Ruby/Sapphire offensive retaliation.',
    },
    {
      id: 'b1-warn-smoking-no-nuke',
      type: 'warning',
      name: 'Anti-Synergy: Smoking Heart without Offensive Prayer',
      condition: function (eq, items) {
        if (eq.heartId !== 'smoking-heart-of-incense') return false;
        var p = items.prayer;
        return !p || (p.statTags.indexOf('offense') === -1 && p.id !== 'tiento-to-your-thorned-hairs');
      },
      bonus: 'Smoking Heart of Incense raises Fervour costs significantly—pair it with an offensive Prayer (Debla, Tirana, Lorquiana) or Tiento instead of utility.',
    },
    {
      id: 'b1-warn-purge-flasks',
      type: 'warning',
      name: 'Anti-Synergy: Heart of the Holy Purge + Flask Beads',
      condition: function (eq) {
        return eq.heartId === 'heart-of-the-holy-purge' && (eq.beads['pelican-effigy'] || eq.beads['cloistered-ruby'] || eq.beads['cloistered-sapphire'] || eq.beads['reliquary-of-the-sorrowful-heart']);
      },
      bonus: 'Heart of the Holy Purge completely disables Bile Flasks—flask-triggered beads (Pelican Effigy, Cloistered Ruby/Sapphire, Sorrowful Heart) have zero effect!',
    },
    {
      id: 'b1-warn-oils-glass',
      type: 'warning',
      name: 'Fragile Glass Cannon: Heart of Oils with Zero Defense',
      condition: function (eq) {
        return eq.heartId === 'heart-of-oils' && !eq.beads['silver-grape'] && !eq.beads['ember-of-the-holy-cremation'] && !eq.beads['pelican-effigy'];
      },
      bonus: 'Heart of Oils halves all defenses—equip Silver Grape or Pelican Effigy unless running hitless.',
    },
    {
      id: 'b1-warn-guilt-dead',
      type: 'warning',
      name: 'Dead Combat Slot: Weight of True Guilt',
      condition: function (eq) {
        return Boolean(eq.beads['weight-of-true-guilt']) && eq.heartId !== 'apodictic-heart-of-mea-culpa';
      },
      bonus: 'Weight of True Guilt grants no combat stat boosts on its own—swap it out after clearing Confessor Statues.',
    },
  ];

  var B1_MAP_REGIONS = [
    { id: 'brotherhood', name: 'Brotherhood of the Silent Sorrow' },
    { id: 'albero', name: 'Albero' },
    { id: 'convent', name: 'Convent of Our Lady of the Charred Visage' },
    { id: 'graveyard', name: 'Graveyard of the Peaks' },
    { id: 'olive-trees', name: 'Where Olive Trees Wither' },
    { id: 'wasteland', name: 'Wasteland of the Buried Churches' },
    { id: 'endless-dusk', name: 'Mountains of the Endless Dusk' },
    { id: 'jondo', name: 'Jondo' },
    { id: 'grievance', name: 'Grievance Ascends' },
    { id: 'echoes-of-salt', name: 'Echoes of Salt' },
    { id: 'desecrated-cistern', name: 'Desecrated Cistern' },
    { id: 'mercy-dreams', name: 'Mercy Dreams' },
    { id: 'bridge', name: 'Bridge of the Three Calvaries' },
    { id: 'hall-of-dawning', name: 'Hall of the Dawning' },
    { id: 'patio', name: 'Patio of the Silent Steps' },
    { id: 'wall-prohibitions', name: 'Wall of the Holy Prohibitions' },
    { id: 'rooftops', name: 'Archcathedral Rooftops' },
    { id: 'mother-of-mothers', name: 'Mother of Mothers' },
    { id: 'library', name: 'Library of the Negated Words' },
    { id: 'sleeping-canvases', name: 'The Sleeping Canvases' },
    { id: 'mourning-and-havoc', name: 'Mourning and Havoc' },
    { id: 'deambulatory', name: 'Deambulatory of His Holiness' },
  ];

  var B1_MAP_PINS = [
    // Bosses
    { id: 'warden-of-the-silent-sorrow', name: 'Warden of the Silent Sorrow', kind: 'boss', regionId: 'brotherhood', x: 11.2, y: 52.0 },
    { id: 'our-lady-of-the-charred-visage', name: 'Our Lady of the Charred Visage', kind: 'boss', regionId: 'convent', x: 28.5, y: 14.5 },
    { id: 'perpetva', name: 'Perpetva', kind: 'boss', regionId: 'endless-dusk', x: 23.0, y: 56.5 },
    { id: 'tres-angustias', name: 'Tres Angustias', kind: 'boss', regionId: 'grievance', x: 23.5, y: 88.8 },
    { id: 'ten-piedad', name: 'Ten Piedad', kind: 'boss', regionId: 'mercy-dreams', x: 56.0, y: 65.5 },
    { id: 'esdras-of-the-anointed-legion', name: 'Esdras, of the Anointed Legion', kind: 'boss', regionId: 'bridge', x: 53.5, y: 49.0 },
    { id: 'laudes-the-first-of-the-amanecidas', name: 'Laudes, the First of the Amanecidas', kind: 'boss', regionId: 'hall-of-dawning', x: 58.6, y: 43.5 },
    { id: 'quirce', name: 'Quirce, Returned By The Flames', kind: 'boss', regionId: 'wall-prohibitions', x: 61.5, y: 36.2 },
    { id: 'melquiades', name: 'Melquíades, The Exhumed Archbishop', kind: 'boss', regionId: 'mother-of-mothers', x: 78.5, y: 43.2 },
    { id: 'exposito', name: 'Expósito, Scion of Abjuration', kind: 'boss', regionId: 'sleeping-canvases', x: 74.5, y: 65.5 },
    { id: 'crisanta-of-the-wrapped-agony', name: 'Crisanta of the Wrapped Agony', kind: 'boss', regionId: 'rooftops', x: 80.0, y: 21.5 },
    { id: 'his-holiness-escribar', name: 'His Holiness Escribar', kind: 'boss', regionId: 'deambulatory', x: 92.2, y: 16.0 },
    { id: 'sierpes', name: 'Sierpes', kind: 'boss', regionId: 'mourning-and-havoc', x: 81.5, y: 75.5 },
    { id: 'isidora-voice-of-the-dead', name: 'Isidora, Voice of the Dead', kind: 'boss', regionId: 'albero', x: 30.8, y: 52.8 },
    { id: 'amanecida-of-the-bejeweled-arrow', name: 'Amanecida of the Bejeweled Arrow', kind: 'boss', regionId: 'olive-trees', x: 42.2, y: 41.5 },
    { id: 'amanecida-of-the-golden-blades', name: 'Amanecida of the Golden Blades', kind: 'boss', regionId: 'patio', x: 65.0, y: 46.5 },
    { id: 'amanecida-of-the-chilled-steel', name: 'Amanecida of the Chiselled Steel', kind: 'boss', regionId: 'rooftops', x: 76.0, y: 31.0 },
    { id: 'amanecida-of-the-molten-thorn', name: 'Amanecida of the Molten Thorn', kind: 'boss', regionId: 'grievance', x: 24.0, y: 80.5 },
    // Key Beads
    { id: 'pelican-effigy', name: 'Pelican Effigy', kind: 'bead', regionId: 'jondo', x: 20.5, y: 65.5 },
    { id: 'silver-grape', name: 'Silver Grape', kind: 'bead', regionId: 'desecrated-cistern', x: 42.0, y: 63.5 },
    { id: 'drop-of-coagulated-ink', name: 'Drop of Coagulated Ink', kind: 'bead', regionId: 'library', x: 69.5, y: 55.5 },
    { id: 'knot-of-hair', name: 'Knot of Hair', kind: 'bead', regionId: 'endless-dusk', x: 20.5, y: 58.2 },
    { id: 'fire-enclosed-in-enamel', name: 'Fire Enclosed in Enamel', kind: 'bead', regionId: 'olive-trees', x: 44.5, y: 41.2 },
    { id: 'embers-of-a-broken-star', name: 'Embers of a Broken Star', kind: 'bead', regionId: 'rooftops', x: 78.2, y: 26.5 },
    { id: 'quirces-scorched-bead', name: "Quirce's Scorched Bead", kind: 'bead', regionId: 'wall-prohibitions', x: 64.5, y: 34.0 },
    { id: 'perpetvas-protection', name: "Perpetva's Protection", kind: 'bead', regionId: 'endless-dusk', x: 24.5, y: 57.5 },
    { id: 'consecrated-amethyst', name: 'Consecrated Amethyst', kind: 'bead', regionId: 'mother-of-mothers', x: 83.8, y: 44.5 },
    { id: 'seashell-of-the-inverted-spiral', name: 'Seashell of the Inverted Spiral', kind: 'bead', regionId: 'library', x: 73.5, y: 53.5 },
    { id: 'token-of-appreciation', name: 'Token of Appreciation', kind: 'bead', regionId: 'albero', x: 30.2, y: 49.0 },
    { id: 'light-of-the-lady-of-the-lamp', name: 'Light of the Lady of the Lamp', kind: 'bead', regionId: 'echoes-of-salt', x: 31.2, y: 67.5 },
    { id: 'the-young-masons-wheel', name: "The Young Mason's Wheel", kind: 'bead', regionId: 'albero', x: 31.8, y: 50.2 },
    // Key Prayers
    { id: 'debla-of-the-lights', name: 'Debla of the Lights', kind: 'prayer', regionId: 'library', x: 66.8, y: 54.0 },
    { id: 'tiento-to-your-thorned-hairs', name: 'Tiento to your Thorned Hairs', kind: 'prayer', regionId: 'olive-trees', x: 39.8, y: 42.0 },
    { id: 'tirana-of-the-celestial-bastion', name: 'Tirana of the Celestial Bastion', kind: 'prayer', regionId: 'mourning-and-havoc', x: 68.5, y: 75.5 },
    { id: 'taranto-to-my-sister', name: 'Taranto to My Sister', kind: 'prayer', regionId: 'bridge', x: 51.2, y: 49.0 },
    { id: 'lorquiana', name: 'Lorquiana', kind: 'prayer', regionId: 'library', x: 71.5, y: 58.2 },
    { id: 'saeta-dolorosa', name: 'Saeta Dolorosa', kind: 'prayer', regionId: 'graveyard', x: 35.8, y: 31.0 },
    { id: 'verdiales-of-the-forsaken-hamlet', name: 'Verdiales of the Forsaken Hamlet', kind: 'prayer', regionId: 'olive-trees', x: 43.2, y: 44.5 },
    { id: 'zarabanda-of-the-safe-haven', name: 'Zarabanda of the Safe Haven', kind: 'prayer', regionId: 'brotherhood', x: 8.5, y: 50.8 },
    // Hearts (gear layer)
    { id: 'heart-of-the-virtuous-pain', name: 'Heart of the Virtuous Pain', kind: 'gear', regionId: 'mercy-dreams', x: 54.5, y: 56.5 },
    { id: 'smoking-heart-of-incense', name: 'Smoking Heart of Incense', kind: 'gear', regionId: 'desecrated-cistern', x: 37.5, y: 60.5 },
    { id: 'heart-of-oils', name: 'Heart of Oils', kind: 'gear', regionId: 'convent', x: 26.5, y: 17.5 },
    { id: 'heart-of-cerulean-incense', name: 'Heart of Cerulean Incense', kind: 'gear', regionId: 'olive-trees', x: 41.2, y: 43.5 },
    { id: 'apodictic-heart-of-mea-culpa', name: 'Apodictic Heart of Mea Culpa', kind: 'gear', regionId: 'echoes-of-salt', x: 42.5, y: 74.0 },
    { id: 'brilliant-heart-of-dawn', name: 'Brilliant Heart of Dawn', kind: 'gear', regionId: 'bridge', x: 58.2, y: 45.5 },
    // Shrines & Relics (shrine layer)
    { id: 'blood-perpetuated-in-sand', name: 'Blood Perpetuated in Sand', kind: 'shrine', regionId: 'brotherhood', x: 9.2, y: 53.2 },
    { id: 'three-gnarled-tongues', name: 'Three Gnarled Tongues', kind: 'shrine', regionId: 'grievance', x: 23.0, y: 84.5 },
    { id: 'linen-of-golden-thread', name: 'Linen of Golden Thread', kind: 'shrine', regionId: 'sleeping-canvases', x: 75.5, y: 62.5 },
    { id: 'silvered-lung-of-dolphos', name: 'Silvered Lung of Dolphos', kind: 'shrine', regionId: 'grievance', x: 24.5, y: 77.5 },
    { id: 'nail-uprooted-from-dirt', name: 'Nail Uprooted from Dirt', kind: 'shrine', regionId: 'endless-dusk', x: 23.5, y: 56.5 },
    { id: 'shrine-albero', name: 'Albero Prie Dieu', kind: 'shrine', regionId: 'albero', x: 29.8, y: 50.8, subArea: 'Albero Sanctuary', summary: 'Central hub Prie Dieu beside Albero Church and Tirso’s herb ward.' },
    { id: 'shrine-mother', name: 'Mother of Mothers Prie Dieu', kind: 'shrine', regionId: 'mother-of-mothers', x: 86.2, y: 41.2, subArea: 'Great Nave Prie Dieu', summary: 'Primary eastern fast-travel shrine inside Mother of Mothers.' },
  ];

  /* ---------------- BLASPHEMOUS II ---------------- */
  var B2_STAGES = {
    early: {
      id: 'early',
      label: 'Early Game',
      beadBudget: 3,
      figureBudget: 4,
      gearSummary: '3 Rosary Slots · 4 Altarpiece Figures · Starting Weapon & First Quick Verse',
    },
    mid: {
      id: 'mid',
      label: 'Mid Game',
      beadBudget: 4,
      figureBudget: 6,
      gearSummary: '4 Rosary Slots · 6 Altarpiece Figures (3 Pairs) · Quick Verse + Chant',
    },
    late: {
      id: 'late',
      label: 'Late / DLC',
      beadBudget: 5,
      figureBudget: 8,
      gearSummary: '5 Rosary Slots · 8 Altarpiece Figures (4 Resonance Pairs) · Full Weapon Upgrades & Mea Culpa DLC',
    },
  };

  var B2_RESONANCES = [
    { id: 'res-deflagration', name: 'Deflagration', figures: ['the-anointed-one', 'the-purified-one'], weaponAffinity: 'veredicto', elements: ['Fire'], requiresParry: false, bonus: 'Empowers Veredicto swings with explosive Fire bursts.' },
    { id: 'res-venomous-resin', name: 'Venomous Resin', figures: ['the-anointed-one', 'the-alchemist'], weaponAffinity: 'veredicto', elements: ['Miasma'], requiresParry: false, bonus: 'Replaces Veredicto embers with lingering Miasma clouds.' },
    { id: 'res-purging-bronze', name: 'Purging Bronze', figures: ['the-anointed-one', 'the-confessor'], weaponAffinity: 'veredicto', elements: ['Mystical', 'Fire'], requiresParry: false, bonus: 'Infuses Veredicto with dark Guilt-scaling flames.' },
    { id: 'res-burning-faith', name: 'Burning Faith', figures: ['the-thurifer', 'the-selfless-father'], weaponAffinity: 'veredicto', elements: ['Fire'], requiresParry: false, bonus: 'Reduces Veredicto’s ignited Fervour drain to zero.' },
    { id: 'res-stormrage', name: 'Stormrage', figures: ['the-veteran-one', 'the-tempest'], weaponAffinity: 'sarmiento-and-centella', elements: ['Lightning'], requiresParry: false, bonus: 'Sarmiento & Centella hits unleash chain Lightning bolts.' },
    { id: 'res-spellblade', name: 'Spellblade', figures: ['the-veteran-one', 'the-guide'], weaponAffinity: 'sarmiento-and-centella', elements: ['Mystical'], requiresParry: false, bonus: 'Verdadera Destreza charges Mystical currents and Sacred Lunge echoes.' },
    { id: 'res-purging-silver', name: 'Purging Silver', figures: ['the-veteran-one', 'the-confessor'], weaponAffinity: 'sarmiento-and-centella', elements: ['Lightning'], requiresParry: false, bonus: 'Amplifies Sarmiento & Centella Lightning bolts with Guilt.' },
    { id: 'res-second-wind', name: 'Second Wind', figures: ['the-pilgrim', 'nacimiento'], weaponAffinity: 'sarmiento-and-centella', elements: [], requiresParry: false, bonus: 'Drinking a Bile Flask refills all Verdadera Destreza markers.' },
    { id: 'res-rosary-of-torment', name: 'Rosary of Torment', figures: ['the-punished-one', 'the-guide'], weaponAffinity: 'ruego-al-alba', elements: ['Mystical'], requiresParry: false, bonus: 'Ruego Al Alba Reaper Rosary emits a Mystical cutting wave.' },
    { id: 'res-galvanic-plead', name: 'Galvanic Plead', figures: ['the-punished-one', 'the-tempest'], weaponAffinity: 'ruego-al-alba', elements: ['Lightning'], requiresParry: false, bonus: 'Blood Pact imbues Ruego Al Alba with Lightning arcs.' },
    { id: 'res-purging-steel', name: 'Purging Steel', figures: ['the-punished-one', 'the-confessor'], weaponAffinity: 'ruego-al-alba', elements: ['Mystical'], requiresParry: false, bonus: 'Boosts Blood Pact Mystical damage based on Guilt.' },
    { id: 'res-endless-wrath', name: 'Endless Wrath', figures: ['the-partisan', 'the-demented-one'], weaponAffinity: 'ruego-al-alba', elements: [], requiresParry: false, bonus: 'Slaying enemies refreshes Blood Pact duration.' },
    { id: 'res-contagion', name: 'Contagion', figures: ['the-alchemist', 'the-partisan'], weaponAffinity: 'any', elements: ['Miasma'], requiresParry: true, bonus: 'Blocking/Parrying triggers a Miasma whirlpool around you.' },
    { id: 'res-thorned-retort', name: 'Thorned Retort', figures: ['the-alchemist', 'trifon'], weaponAffinity: 'any', elements: ['Miasma'], requiresParry: false, bonus: 'Taking a hit erupts a thorny Miasma barrier.' },
    { id: 'res-briar-and-thorn', name: 'Briar and Thorn', figures: ['the-alchemist', 'the-pillager'], weaponAffinity: 'any', elements: ['Miasma'], requiresParry: false, bonus: 'Dodging invokes piercing thorny blades.' },
    { id: 'res-storm-steps', name: 'Storm Steps', figures: ['the-tempest', 'the-pillager'], weaponAffinity: 'any', elements: ['Lightning'], requiresParry: false, bonus: 'Dodging releases Lightning strikes on nearby foes.' },
    { id: 'res-liquid-faith', name: 'Liquid Faith', figures: ['the-scribe', 'nacimiento'], weaponAffinity: 'any', elements: [], requiresParry: false, bonus: 'Drinking a Bile Flask restores substantial Fervour.' },
    { id: 'res-alchemical-time', name: 'Alchemical Time', figures: ['the-ecstatic-novice', 'nacimiento'], weaponAffinity: 'any', elements: [], requiresParry: false, bonus: 'Drinking a Bile Flask briefly freezes time across the arena.' },
    { id: 'res-slaughter', name: 'Slaughter', figures: ['the-ecstatic-novice', 'viridiana'], weaponAffinity: 'any', elements: [], requiresParry: false, bonus: 'Executions temporarily halt the passage of time.' },
    { id: 'res-orison-apocrypha', name: 'Orison Apocrypha', figures: ['the-woman-of-the-stolen-face', 'the-flagellant'], weaponAffinity: 'any', elements: ['Mystical'], requiresParry: false, bonus: 'Transforms certain Prayers into heightened occult versions.' },
    { id: 'res-path-of-believer', name: 'The Path of the Believer', figures: ['castula', 'trifon'], weaponAffinity: 'any', elements: [], requiresParry: false, bonus: 'Survive one fatal hit at 0 Guilt, restoring full HP and Flasks.' },
  ];

  var B2_BOSS_GUIDES = {
    'radames': {
      difficulty: 'Moderate',
      tempo: 'Heavy censer sweeps and sand-pillar charges. Slide through his charging leap and punish his slow recovery frames.',
      parryVsDodge: 'Dodge-focused (especially with Veredicto), or parry his stationary mace swing with Ruego/Sarmiento.',
      healingWindows: 'Drink right after dodging through his corner-to-corner charge.',
      keyAttacks: [
        { name: 'Censer Overhead Smash', counter: 'Dash behind him as he lifts the bell and chain heavy combos.' },
        { name: 'Rushing Charge', counter: 'Dash straight through him as he lowers his shoulder.' },
        { name: 'Phase 2 Flame Wave', counter: 'Jump cleanly over the expanding fire shockwave.' },
      ],
      stageLoadouts: {
        early: { weaponId: 'veredicto', beadIds: ['votive-offering-of-a-hopeful-mother', 'votive-offering-claimed-by-rust', 'ill-fated-cord'], quickVerseId: 'bleeding-miracle', chantId: 'peteneras-to-the-burial-of-the-lights', figureIds: ['the-anointed-one', 'the-purified-one', 'the-thurifer', 'the-selfless-father', null, null, null, null] },
        mid: { weaponId: 'veredicto', beadIds: ['scratched-lead-sphere', 'scorched-lily', 'votive-offering-claimed-by-rust', 'senior-embroiderers-thimble'], quickVerseId: 'galera-of-the-living-briar', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-anointed-one', 'the-alchemist', 'the-thurifer', 'the-selfless-father', 'the-ecstatic-novice', 'nacimiento', null, null] },
        late: { weaponId: 'sarmiento-and-centella', beadIds: ['scratched-lead-sphere', 'chisel-engraved-wounds', 'senior-embroiderers-thimble', 'bead-of-whimsical-essence', 'broken-bell'], quickVerseId: 'martinete-of-forge-and-thunder', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-veteran-one', 'the-tempest', 'the-ecstatic-novice', 'nacimiento', 'the-scribe', 'crisanta', 'the-pilgrim', 'the-guide'] },
      },
      stageNotes: {
        early: 'Deflagration gives Veredicto massive staggered damage even early on.',
        mid: 'Venomous Resin + Jabera exploit Radamés’s Miasma weakness.',
        late: 'Sarmiento Stormrage melts him effortlessly.',
      },
    },
    'orospina': {
      difficulty: 'Moderate',
      tempo: 'Brisk, rhythmic fencing duel. Orospina teleports across the loom and cues rapid needle lunges.',
      parryVsDodge: 'Parry Heavily Favored! Ruego Al Alba, Sarmiento & Centella, and Mea Culpa parry her needle thrusts cleanly into ripostes.',
      healingWindows: 'Safe to sip when she rises to fire ceiling pin waves if you stand between lanes.',
      keyAttacks: [
        { name: 'Flash Needle Lunge', counter: 'Press Block/Parry the moment her rapier sparkles horizontally.' },
        { name: 'Cross-Loom Thread Cut', counter: 'Jump-dash above the glowing golden thread lines before they snap.' },
        { name: 'Ceiling Pin Drop', counter: 'Weave sideways along the floor and punish her landing recovery.' },
      ],
      stageLoadouts: {
        early: { weaponId: 'ruego-al-alba', beadIds: ['votive-offering-of-a-hopeful-mother', 'vitrified-lightning-bolt', 'ill-fated-cord'], quickVerseId: 'bleeding-miracle', chantId: 'peteneras-to-the-burial-of-the-lights', figureIds: ['the-punished-one', 'the-guide', 'the-partisan', 'the-demented-one', null, null, null, null] },
        mid: { weaponId: 'ruego-al-alba', beadIds: ['scratched-lead-sphere', 'vitrified-lightning-bolt', 'embossed-rat-skull', 'senior-embroiderers-thimble'], quickVerseId: 'galera-of-the-living-briar', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-punished-one', 'the-guide', 'the-alchemist', 'the-partisan', 'the-ecstatic-novice', 'nacimiento', null, null] },
        late: { weaponId: 'ruego-al-alba', beadIds: ['scratched-lead-sphere', 'sphere-kissed-by-the-storm', 'senior-embroiderers-thimble', 'imprint-of-scalopendra', 'broken-bell'], quickVerseId: 'zejel-of-the-cruelest-thorn', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-alchemist', 'the-partisan', 'the-punished-one', 'the-guide', 'the-ecstatic-novice', 'nacimiento', 'crisanta', 'the-maiden'] },
      },
      stageNotes: {
        early: 'Ruego Al Alba parries shut down her combo chains cleanly.',
        mid: 'Contagion (Alchemist + Partisan) erupts Miasma pools every time you parry Orospina!',
        late: 'Full parry + Miasma setup overwhelms her 1,900 HP.',
      },
    },
    'lesmes-and-infanta': {
      difficulty: 'High',
      tempo: 'Endurance three-phase duo: Lesmes fiery melee, Infanta flying beams, then simultaneous overlap in Phase 3.',
      parryVsDodge: 'Dodge & Burst. Focus Infanta immediately when both appear in Phase 3 to eliminate airborne crossfire.',
      healingWindows: 'Use Alchemical Time (Novice + Nacimiento) or heal right after Infanta finishes an orb ring.',
      keyAttacks: [
        { name: 'Lesmes Rolling Flame Wheel', counter: 'Double-jump cleanly over his flaming roll across the floor.' },
        { name: 'Infanta Dual Laser Sweep', counter: 'Equip Chisel-Engraved Wounds / Concentrated Sphere of Guilt and drop Debla underneath.' },
        { name: 'Phase 3 Pincer Rush', counter: 'Save Fervour for Phase 3 to burst Infanta down swiftly.' },
      ],
      stageLoadouts: {
        early: { weaponId: 'veredicto', beadIds: ['scorched-lily', 'votive-offering-claimed-by-rust', 'imperfect-sphere-of-guilt'], quickVerseId: 'bleeding-miracle', chantId: 'debla-of-the-lights', figureIds: ['the-anointed-one', 'the-alchemist', 'the-ecstatic-novice', 'nacimiento', null, null, null, null] },
        mid: { weaponId: 'sarmiento-and-centella', beadIds: ['chisel-engraved-wounds', 'scorched-lily', 'scratched-lead-sphere', 'senior-embroiderers-thimble'], quickVerseId: 'martinete-of-forge-and-thunder', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-veteran-one', 'the-tempest', 'the-ecstatic-novice', 'nacimiento', 'the-scribe', 'the-alchemist', null, null] },
        late: { weaponId: 'sarmiento-and-centella', beadIds: ['chisel-engraved-wounds', 'bead-of-whimsical-essence', 'scratched-lead-sphere', 'senior-embroiderers-thimble', 'broken-bell'], quickVerseId: 'martinete-of-forge-and-thunder', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-veteran-one', 'the-tempest', 'the-ecstatic-novice', 'nacimiento', 'the-scribe', 'crisanta', 'the-alchemist', 'the-pillager'] },
      },
      stageNotes: {
        early: 'Venomous Resin turns Veredicto into Miasma burst, bypassing Lesmes’s Fire resistance.',
        mid: 'Alchemical Time makes healing safe even when both bosses attack.',
        late: 'Lightning + Miasma hits both Phase 3 weaknesses.',
      },
    },
    'afilaor': {
      difficulty: 'High',
      tempo: 'Fast spark-slinging arena battle with spiked chains and sweeping dashes.',
      parryVsDodge: 'Parry & Jump-Dash. Many of his dashes can be parried cleanly, while spiked ceiling pulls require lateral dashes.',
      healingWindows: 'Heal immediately after he leaps to pull the background chain, once you confirm the spike lane.',
      keyAttacks: [
        { name: 'Whetstone Spark Dash', counter: 'Parry with Ruego/Sarmiento/Mea Culpa or jump-pogo overhead.' },
        { name: 'Ceiling Chain Spikes', counter: 'Watch background silhouettes to step into clear safe gaps.' },
        { name: 'Whirlwind Spin', counter: 'Step out of range and throw Bleeding Miracle or Martinete.' },
      ],
      stageLoadouts: {
        early: { weaponId: 'ruego-al-alba', beadIds: ['scorched-lily', 'votive-offering-claimed-by-rust', 'vitrified-lightning-bolt'], quickVerseId: 'martinete-of-forge-and-thunder', chantId: 'taranto-to-my-sister', figureIds: ['the-punished-one', 'the-tempest', 'the-ecstatic-novice', 'nacimiento', null, null, null, null] },
        mid: { weaponId: 'sarmiento-and-centella', beadIds: ['chisel-engraved-wounds', 'scratched-lead-sphere', 'senior-embroiderers-thimble', 'broken-bell'], quickVerseId: 'martinete-of-forge-and-thunder', chantId: 'taranto-to-my-sister', figureIds: ['the-veteran-one', 'the-tempest', 'the-ecstatic-novice', 'nacimiento', 'the-scribe', 'crisanta', null, null] },
        late: { weaponId: 'sarmiento-and-centella', beadIds: ['chisel-engraved-wounds', 'scratched-lead-sphere', 'senior-embroiderers-thimble', 'imprint-of-scalopendra', 'broken-bell'], quickVerseId: 'martinete-of-forge-and-thunder', chantId: 'debla-of-the-lights', figureIds: ['the-veteran-one', 'the-tempest', 'the-ecstatic-novice', 'nacimiento', 'the-scribe', 'crisanta', 'the-pilgrim', 'the-guide'] },
      },
      stageNotes: {
        early: 'Galvanic Plead gives Ruego Lightning output.',
        mid: 'Stormrage arcs Lightning cleanly even while dodging sparks.',
        late: 'Alchemical Time ensures safe flasks throughout his spin frenzy.',
      },
    },
    'benedicta': {
      difficulty: 'High',
      tempo: 'Aerial bullet-hell duel on a descending belfry lift. Benedicta hovers continuously above melee height.',
      parryVsDodge: 'Aerial Reach & Burst! Veredicto’s upward swing and Debla of the Lights dominate her floating hitbox.',
      healingWindows: 'Drink with Alchemical Time or while she prepares her horizontal halo formation.',
      keyAttacks: [
        { name: 'Halo Laser Curtain', counter: 'Equidistant spacing between halos—equip Concentrated Sphere of Guilt for Mystical ward.' },
        { name: 'Wing Dive Slash', counter: 'Dash underneath her diagonal plunge and retaliate with upward Veredicto swings.' },
        { name: 'Bell Drop Hazard', counter: 'Keep moving toward the center of the elevator platform.' },
      ],
      stageLoadouts: {
        early: { weaponId: 'veredicto', beadIds: ['imperfect-sphere-of-guilt', 'votive-offering-claimed-by-rust', 'pewter-tears'], quickVerseId: 'rosa-of-the-three-stars', chantId: 'debla-of-the-lights', figureIds: ['the-anointed-one', 'the-purified-one', 'the-thurifer', 'the-selfless-father', null, null, null, null] },
        mid: { weaponId: 'veredicto', beadIds: ['concentrated-sphere-of-guilt', 'scratched-lead-sphere', 'senior-embroiderers-thimble', 'bead-of-whimsical-essence'], quickVerseId: 'martinete-of-forge-and-thunder', chantId: 'debla-of-the-lights', figureIds: ['the-anointed-one', 'the-purified-one', 'the-thurifer', 'the-selfless-father', 'the-ecstatic-novice', 'nacimiento', null, null] },
        late: { weaponId: 'veredicto', beadIds: ['concentrated-sphere-of-guilt', 'bead-of-whimsical-essence', 'scratched-lead-sphere', 'senior-embroiderers-thimble', 'broken-bell'], quickVerseId: 'rosa-of-the-three-stars', chantId: 'peteneras-to-the-burial-of-the-lights', figureIds: ['the-anointed-one', 'the-purified-one', 'the-thurifer', 'the-selfless-father', 'the-ecstatic-novice', 'nacimiento', 'the-scribe', 'the-flagellant'] },
      },
      stageNotes: {
        early: 'Veredicto reaches her floating form effortlessly from the elevator floor.',
        mid: 'Concentrated Sphere of Guilt neutralizes her Mystical halo damage.',
        late: 'Burning Faith + Peteneras obliterates Benedicta before Phase 3.',
      },
    },
    'odon': {
      difficulty: 'High',
      tempo: 'Tidal spear swings accompanied by summoned Confraternity knights and sweeping Mystic waves.',
      parryVsDodge: 'Crowd Control & Parry. Clear summoned adds swiftly with Chants or Veredicto sweeps so they don’t trap your dodge.',
      healingWindows: 'Drink right after clearing a wave of summoned guards while Odón walks slowly.',
      keyAttacks: [
        { name: 'Confraternity Summon', counter: 'Sweep a Chant (Taranto / Debla) or ignited Veredicto swing across both adds immediately.' },
        { name: 'Rising Salt Wave', counter: 'Double-jump over the towering blue tidal wave across the nave.' },
        { name: 'Trident Rush', counter: 'Parry his horizontal lunge with Ruego/Mea Culpa or dash behind him.' },
      ],
      stageLoadouts: {
        early: { weaponId: 'veredicto', beadIds: ['imperfect-sphere-of-guilt', 'votive-offering-claimed-by-rust', 'salt-covered-spear-point'], quickVerseId: 'martinete-of-forge-and-thunder', chantId: 'taranto-to-my-sister', figureIds: ['the-anointed-one', 'the-purified-one', 'the-thurifer', 'the-selfless-father', null, null, null, null] },
        mid: { weaponId: 'veredicto', beadIds: ['concentrated-sphere-of-guilt', 'scratched-lead-sphere', 'senior-embroiderers-thimble', 'salt-covered-spear-point'], quickVerseId: 'martinete-of-forge-and-thunder', chantId: 'taranto-to-my-sister', figureIds: ['the-anointed-one', 'the-purified-one', 'the-thurifer', 'the-selfless-father', 'the-ecstatic-novice', 'nacimiento', null, null] },
        late: { weaponId: 'sarmiento-and-centella', beadIds: ['concentrated-sphere-of-guilt', 'scratched-lead-sphere', 'senior-embroiderers-thimble', 'bead-of-whimsical-essence', 'broken-bell'], quickVerseId: 'martinete-of-forge-and-thunder', chantId: 'debla-of-the-lights', figureIds: ['the-veteran-one', 'the-tempest', 'the-ecstatic-novice', 'nacimiento', 'the-scribe', 'crisanta', 'the-pilgrim', 'the-selfless-father'] },
      },
      stageNotes: {
        early: 'Deflagration + Veredicto clears summoned soldiers while chunking Odón.',
        mid: 'Concentrated Sphere of Guilt mitigates his massive tidal Mystic waves.',
        late: 'Stormrage chains Lightning across Odón and every summoned knight.',
      },
    },
    'sinodo': {
      difficulty: 'High',
      tempo: 'Multi-mask vertical column shifting between Fire, Mystical beams, and Lightning barrages.',
      parryVsDodge: 'Positioning & Burst. Stay on mid-air platforms matching the active mask height and cast Debla / Jabera.',
      healingWindows: 'Heal during mask rotation pauses using Alchemical Time.',
      keyAttacks: [
        { name: 'Triple Face Rotation', counter: 'Target whichever face opens its jaw—avoid standing directly beneath falling embers.' },
        { name: 'Choral Laser Sweep', counter: 'Use Mercy of the Wind double-jump or Tiento during tight overlaps.' },
        { name: 'Lightning Crown', counter: 'Equip Bead of Whimsical Essence for unified all-element protection.' },
      ],
      stageLoadouts: {
        early: { weaponId: 'veredicto', beadIds: ['bead-of-whimsical-essence', 'scratched-lead-sphere', 'scorched-lily'], quickVerseId: 'bleeding-miracle', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-anointed-one', 'the-alchemist', 'the-ecstatic-novice', 'nacimiento', null, null, null, null] },
        mid: { weaponId: 'veredicto', beadIds: ['bead-of-whimsical-essence', 'chisel-engraved-wounds', 'concentrated-sphere-of-guilt', 'senior-embroiderers-thimble'], quickVerseId: 'galera-of-the-living-briar', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-anointed-one', 'the-alchemist', 'the-thurifer', 'the-selfless-father', 'the-ecstatic-novice', 'nacimiento', null, null] },
        late: { weaponId: 'mea-culpa', beadIds: ['bead-of-whimsical-essence', 'concentrated-sphere-of-guilt', 'chisel-engraved-wounds', 'senior-embroiderers-thimble', 'broken-bell'], quickVerseId: 'prayer-of-the-penitent-one', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-liberated', 'crisanta', 'the-ecstatic-novice', 'nacimiento', 'the-scribe', 'the-flagellant', 'the-woman-of-the-stolen-face', 'the-alchemist'] },
      },
      stageNotes: {
        early: 'Bead of Whimsical Essence covers Sínodo’s mixed elemental attacks cleanly.',
        mid: 'Venomous Resin + Jabera melt his Miasma-weak mask faces.',
        late: 'Mea Culpa + The Liberated + Jabera shreds Sínodo quickly.',
      },
    },
    'svsona': {
      difficulty: 'High',
      tempo: 'Aerial mirrored duel combining Lightning lattice bolts with Mystical reflection orbs.',
      parryVsDodge: 'Dodge & Anti-Air. Watch both real Svsona and her floor reflection to read orb paths.',
      healingWindows: 'Heal whenever she vanishes between reflection phases.',
      keyAttacks: [
        { name: 'Lightning Lattice', counter: 'Stand between vertical floor marks with Sphere Kissed by the Storm equipped.' },
        { name: 'Mirrored Orbs', counter: 'Double-jump over low reflections and cast Seguiriya to slow chaotic overlaps.' },
        { name: 'Swooping Claw Rush', counter: 'Dash beneath her swoop and punish upward.' },
      ],
      stageLoadouts: {
        early: { weaponId: 'veredicto', beadIds: ['vitrified-lightning-bolt', 'imperfect-sphere-of-guilt', 'pewter-tears'], quickVerseId: 'galera-of-the-living-briar', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-anointed-one', 'the-alchemist', 'the-ecstatic-novice', 'nacimiento', null, null, null, null] },
        mid: { weaponId: 'ruego-al-alba', beadIds: ['sphere-kissed-by-the-storm', 'concentrated-sphere-of-guilt', 'embossed-rat-skull', 'senior-embroiderers-thimble'], quickVerseId: 'seguiriya-to-the-memory-of-your-eyes', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-punished-one', 'the-guide', 'the-ecstatic-novice', 'nacimiento', 'the-alchemist', 'the-scribe', null, null] },
        late: { weaponId: 'mea-culpa', beadIds: ['sphere-kissed-by-the-storm', 'concentrated-sphere-of-guilt', 'bead-of-whimsical-essence', 'senior-embroiderers-thimble', 'scratched-lead-sphere'], quickVerseId: 'seguiriya-to-the-memory-of-your-eyes', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-liberated', 'crisanta', 'the-ecstatic-novice', 'nacimiento', 'the-scribe', 'the-alchemist', 'the-flagellant', 'the-woman-of-the-stolen-face'] },
      },
      stageNotes: {
        early: 'Miasma bypasses her Lightning resistance cleanly.',
        mid: 'Seguiriya + Alchemical Time tame her aerial orb patterns.',
        late: 'Double wards neutralize her Lightning + Mystical output.',
      },
    },
    'eviterno': {
      difficulty: 'Extreme',
      tempo: 'Phase 1 is a slow warmup; Phase 2 unleashes relentless, razor-fast cross-screen sword combos and summoned Penitent echoes.',
      parryVsDodge: 'Jump-Dash & Time-Stop! Do NOT rely blindly on ground parries—leap over his ground slashes, slide behind slams, and keep Alchemical Time / Seguiriya ready.',
      healingWindows: 'ONLY heal with Alchemical Time (Novice + Nacimiento) or right after casting Seguiriya time-freeze!',
      keyAttacks: [
        { name: 'Red Glint Cross-Screen Cut', counter: 'Double-jump cleanly as his blade glows crimson, then plunge-strike his recovery.' },
        { name: 'Past Penitent Wave', counter: 'Use Tiento to your Thorned Hairs or follow safe jump timing across the echoing phantoms.' },
        { name: 'Spinning Aerial Slam', counter: 'Dash directly underneath his landing arc and hit 2–3 fast strikes without greed.' },
      ],
      stageLoadouts: {
        early: { weaponId: 'ruego-al-alba', beadIds: ['scratched-lead-sphere', 'votive-offering-claimed-by-rust', 'broken-bell'], quickVerseId: 'seguiriya-to-the-memory-of-your-eyes', chantId: 'tiento-to-your-thorned-hairs', figureIds: ['the-ecstatic-novice', 'nacimiento', 'the-punished-one', 'the-guide', null, null, null, null] },
        mid: { weaponId: 'ruego-al-alba', beadIds: ['scratched-lead-sphere', 'bead-of-whimsical-essence', 'senior-embroiderers-thimble', 'broken-bell'], quickVerseId: 'seguiriya-to-the-memory-of-your-eyes', chantId: 'tiento-to-your-thorned-hairs', figureIds: ['the-ecstatic-novice', 'nacimiento', 'the-punished-one', 'the-guide', 'the-scribe', 'crisanta', null, null] },
        late: { weaponId: 'ruego-al-alba', beadIds: ['scratched-lead-sphere', 'bead-of-whimsical-essence', 'senior-embroiderers-thimble', 'imprint-of-scalopendra', 'broken-bell'], quickVerseId: 'seguiriya-to-the-memory-of-your-eyes', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-ecstatic-novice', 'nacimiento', 'the-scribe', 'crisanta', 'the-punished-one', 'the-guide', 'the-alchemist', 'the-pillager'] },
      },
      stageNotes: {
        early: 'Alchemical Time (Ecstatic Novice + Nacimiento) is practically mandatory for Phase 2 safety.',
        mid: 'Seguiriya + Tiento give double defensive panic buttons during his phantom phase.',
        late: 'Scratched Lead Sphere + Whimsical Essence + Liquid Faith sustain you through Eviterno’s full Phase 2 rush.',
      },
    },
    'incarnate-devotion': {
      difficulty: 'High',
      tempo: 'Grand final confrontation high in Crimson Rains. Equip Prayer of the Penitent One (with Mea Culpa quest completed) to trigger Ending C.',
      parryVsDodge: 'Aerial Mobility & Burst. Keep moving under ribbon sweeps and fire upward prayers into the core.',
      healingWindows: 'Heal whenever the core closes and resets between radiant ribbon volleys.',
      keyAttacks: [
        { name: 'Radiant Ribbon Sweep', counter: 'Double-jump or air-dash cleanly over low sweeping beams.' },
        { name: 'Cherub Rain', counter: 'Keep moving continuously across the floor with Briar and Thorn / Pillager.' },
        { name: 'Exposed Crimson Heart', counter: 'Cast Prayer of the Penitent One or Debla directly underneath the lowered core.' },
      ],
      stageLoadouts: {
        early: { weaponId: 'veredicto', beadIds: ['imperfect-sphere-of-guilt', 'scratched-lead-sphere', 'scorched-lily'], quickVerseId: 'bleeding-miracle', chantId: 'debla-of-the-lights', figureIds: ['the-anointed-one', 'the-purified-one', 'the-ecstatic-novice', 'nacimiento', null, null, null, null] },
        mid: { weaponId: 'sarmiento-and-centella', beadIds: ['concentrated-sphere-of-guilt', 'chisel-engraved-wounds', 'scratched-lead-sphere', 'senior-embroiderers-thimble'], quickVerseId: 'martinete-of-forge-and-thunder', chantId: 'debla-of-the-lights', figureIds: ['the-veteran-one', 'the-tempest', 'the-ecstatic-novice', 'nacimiento', 'the-scribe', 'crisanta', null, null] },
        late: { weaponId: 'mea-culpa', beadIds: ['concentrated-sphere-of-guilt', 'bead-of-whimsical-essence', 'scratched-lead-sphere', 'senior-embroiderers-thimble', 'broken-bell'], quickVerseId: 'prayer-of-the-penitent-one', chantId: 'debla-of-the-lights', figureIds: ['the-liberated', 'crisanta', 'the-ecstatic-novice', 'nacimiento', 'the-scribe', 'the-flagellant', 'the-woman-of-the-stolen-face', 'the-maiden'] },
      },
      stageNotes: {
        early: 'Stock Mystical and Fire wards before entering the final altar.',
        mid: 'Stormrage + Debla melt the lowered Heart phase cleanly.',
        late: 'Equipped Prayer of the Penitent One + Mea Culpa unlocks Ending C!',
      },
    },
    'sor-cautiva-del-silencio': {
      difficulty: 'High',
      tempo: 'Mea Culpa DLC encounter in Santa Vigilia. Floating hands shield the arena and only build Fervour—strike the central locket to deal real HP damage.',
      parryVsDodge: 'Positioning & DoT Placement. Place lingering Miasma Chants right on her locket while dodging hand sweeps.',
      healingWindows: 'Drink with Alchemical Time or while her hands retract between bell rings.',
      keyAttacks: [
        { name: 'Floating Spectral Hands', counter: 'Chip hands briefly only when low on Fervour, then pivot back to the central locket.' },
        { name: 'Bell Shockwave Rings', counter: 'Jump cleanly or pop Seguiriya time-freeze when overlapping rings converge.' },
        { name: 'Exposed Locket Core', counter: 'Drop Jabera to the Poison of Jealousy directly onto the locket for massive continuous DoT.' },
      ],
      stageLoadouts: {
        early: { weaponId: 'veredicto', beadIds: ['imperfect-sphere-of-guilt', 'scratched-lead-sphere', 'pewter-tears'], quickVerseId: 'galera-of-the-living-briar', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-anointed-one', 'the-alchemist', 'the-ecstatic-novice', 'nacimiento', null, null, null, null] },
        mid: { weaponId: 'veredicto', beadIds: ['concentrated-sphere-of-guilt', 'scratched-lead-sphere', 'senior-embroiderers-thimble', 'broken-bell'], quickVerseId: 'seguiriya-to-the-memory-of-your-eyes', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-anointed-one', 'the-alchemist', 'the-ecstatic-novice', 'nacimiento', 'the-scribe', 'the-choirmaster', null, null] },
        late: { weaponId: 'mea-culpa', beadIds: ['concentrated-sphere-of-guilt', 'scratched-lead-sphere', 'bead-of-whimsical-essence', 'senior-embroiderers-thimble', 'broken-bell'], quickVerseId: 'seguiriya-to-the-memory-of-your-eyes', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-liberated', 'crisanta', 'the-ecstatic-novice', 'nacimiento', 'the-alchemist', 'the-pillager', 'the-scribe', 'the-choirmaster'] },
      },
      stageNotes: {
        early: 'Hands give Fervour to keep Jabera running on her locket.',
        mid: 'Concentrated Sphere of Guilt handles her Mystical bell shocks cleanly.',
        late: 'Miasma Jabera + Seguiriya locks down Sor Cautiva reliably.',
      },
    },
    'brother-asterion': {
      difficulty: 'Extreme',
      tempo: 'Hyper-aggressive Mea Culpa DLC rival fought twice. He strongly resists Fire, Lightning, and Mystical—exploit his -25% Miasma weakness!',
      parryVsDodge: 'Miasma & Evasion! Do not try to brute-force with raw Fire/Lightning; stack Jabera + Venomous Resin / Alchemist and parry or dash through his crescent rushes.',
      healingWindows: 'Strictly use Alchemical Time (Novice + Nacimiento) or Seguiriya time-freeze—Asterión punishes raw ground flasks instantly.',
      keyAttacks: [
        { name: 'Spinning Crescent Blade', counter: 'Air-dash cleanly overhead or parry the initial swing timing.' },
        { name: 'Ground Shock Slam', counter: 'Jump clear of the floor wave and drop Jabera onto his landing spot.' },
        { name: 'Relentless Dash Combo', counter: 'Trigger Contagion (Alchemist + Partisan) on parry or Briar and Thorn on dodge to stack Miasma.' },
      ],
      stageLoadouts: {
        early: { weaponId: 'veredicto', beadIds: ['scratched-lead-sphere', 'imperfect-sphere-of-guilt', 'broken-bell'], quickVerseId: 'galera-of-the-living-briar', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-anointed-one', 'the-alchemist', 'the-ecstatic-novice', 'nacimiento', null, null, null, null] },
        mid: { weaponId: 'ruego-al-alba', beadIds: ['scratched-lead-sphere', 'concentrated-sphere-of-guilt', 'senior-embroiderers-thimble', 'broken-bell'], quickVerseId: 'seguiriya-to-the-memory-of-your-eyes', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-alchemist', 'the-partisan', 'the-ecstatic-novice', 'nacimiento', 'the-scribe', 'the-punished-one', null, null] },
        late: { weaponId: 'ruego-al-alba', beadIds: ['scratched-lead-sphere', 'bead-of-whimsical-essence', 'concentrated-sphere-of-guilt', 'senior-embroiderers-thimble', 'broken-bell'], quickVerseId: 'seguiriya-to-the-memory-of-your-eyes', chantId: 'jabera-to-the-poison-of-jealousy', figureIds: ['the-alchemist', 'the-partisan', 'the-ecstatic-novice', 'nacimiento', 'the-scribe', 'the-flagellant', 'crisanta', 'the-pillager'] },
      },
      stageNotes: {
        early: 'Venomous Resin converts Veredicto from Fire (resisted) into Miasma (weakness)!',
        mid: 'Contagion + Jabera punish Asterión’s aggression with relentless Miasma ticks.',
        late: 'Alchemical Time + Seguiriya + Miasma Chants demolish Encounter B.',
      },
    },
  };

  var B2_TAG_TACTICS = {
    'heavy-punish': {
      tempoTip: 'Bait heavy slams, dash behind recovery frames, and punish safely.',
      parryTip: 'Dodge through wide sweeps or parry stationary swings with Ruego / Sarmiento / Mea Culpa.',
      healTip: 'Drink right after dodging through a long wind-up slam.',
      preferredWeapon: 'veredicto',
      preferredBeads: ['scratched-lead-sphere', 'votive-offering-claimed-by-rust', 'senior-embroiderers-thimble'],
      counter: 'Dash through heavy vertical wind-ups to flank recovery.',
    },
    'parry-duel': {
      tempoTip: 'Match their fast rhythm—parries break boss momentum cleanly.',
      parryTip: 'Use Ruego Al Alba, Sarmiento & Centella, or Mea Culpa for crisp directional parries.',
      healTip: 'Use Alchemical Time (Novice + Nacimiento) to guarantee safe Bile Flasks.',
      preferredWeapon: 'ruego-al-alba',
      preferredBeads: ['scratched-lead-sphere', 'senior-embroiderers-thimble', 'broken-bell'],
      counter: 'Hold ground on horizontal flash cues and tap Parry into riposte.',
    },
    'ground-control': {
      tempoTip: 'Preserve center spacing and punish corner charges cleanly.',
      parryTip: 'Double-jump over sweeping floor waves rather than burning dashes early.',
      healTip: 'Heal at the far wall once the boss commits to an opposite-side attack.',
      preferredWeapon: 'ruego-al-alba',
      preferredBeads: ['scratched-lead-sphere', 'bead-of-whimsical-essence', 'broken-bell'],
      counter: 'Jump-pogo sweeping floor attacks to maintain pressure.',
    },
  };

  var B2_MAP_REGIONS = [
    { id: 'repose', name: 'Repose of the Silent One' },
    { id: 'ravine', name: 'Ravine of the High Stones' },
    { id: 'city', name: 'City of the Blessed Name' },
    { id: 'aqueduct', name: 'Aqueduct of the Costales' },
    { id: 'sacred-entombments', name: 'Sacred Entombments' },
    { id: 'grilles-and-ruin', name: 'Grilles and Ruin' },
    { id: 'palace', name: 'Palace of the Embroideries' },
    { id: 'choir-of-thorns', name: 'Choir of Thorns' },
    { id: 'crown-of-towers', name: 'Crown of Towers' },
    { id: 'basilica', name: 'Basilica of Absent Faces' },
    { id: 'profundo-lamento', name: 'Profundo Lamento' },
    { id: 'mother-of-mothers', name: 'Mother of Mothers' },
    { id: 'beneath-sacred', name: 'Beneath Her Sacred Grounds' },
    { id: 'streets-of-wakes', name: 'Streets of Wakes' },
    { id: 'sea-of-ink', name: 'Sea of Ink' },
    { id: 'sunken-cathedral', name: 'Sunken Cathedral' },
    { id: 'labyrinth-of-tides', name: 'Labyrinth of Tides' },
    { id: 'severed-tower', name: 'The Severed Tower' },
    { id: 'elevated-temples', name: 'Elevated Temples' },
    { id: 'two-moons', name: 'Two Moons' },
    { id: 'crimson-rains', name: 'Crimson Rains' },
    { id: 'icebound-mausoleum', name: 'Icebound Mausoleum (Mea Culpa DLC)' },
    { id: 'santa-vigilia', name: 'Santa Vigilia (Mea Culpa DLC)' },
  ];

  var B2_MAP_PINS = [
    // Base Bosses (calibrated from cropped 2800x1576 Nueva Cvstodia chart)
    { id: 'faceless-one', name: 'Faceless One, Chisel of Oblivion', kind: 'boss', regionId: 'repose', x: 21.6, y: 55.3 },
    { id: 'radames', name: 'Great Preceptor Radamés', kind: 'boss', regionId: 'sacred-entombments', x: 23.6, y: 48.1 },
    { id: 'orospina', name: 'Orospina, Lady Embroiderer', kind: 'boss', regionId: 'palace', x: 78.2, y: 54.8 },
    { id: 'lesmes-and-infanta', name: 'Lesmes & Infanta', kind: 'boss', regionId: 'crown-of-towers', x: 86.2, y: 40.5 },
    { id: 'afilaor', name: 'Afilaor, Sentinel of the Emery', kind: 'boss', regionId: 'beneath-sacred', x: 46.2, y: 74.0 },
    { id: 'benedicta', name: 'Benedicta of the Endless Orison', kind: 'boss', regionId: 'basilica', x: 88.6, y: 27.5 },
    { id: 'odon', name: 'Odón of the Confraternity of Salt', kind: 'boss', regionId: 'sunken-cathedral', x: 21.0, y: 61.5 },
    { id: 'sinodo', name: 'Sínodo, Hymn of the Thousand Voices', kind: 'boss', regionId: 'severed-tower', x: 9.8, y: 51.5 },
    { id: 'svsona', name: 'Svsona, Fermosa Fembra', kind: 'boss', regionId: 'two-moons', x: 60.5, y: 34.5 },
    { id: 'eviterno', name: 'Eviterno, First of the Penitents', kind: 'boss', regionId: 'crimson-rains', x: 45.4, y: 23.0 },
    { id: 'incarnate-devotion', name: 'Incarnate Devotion', kind: 'boss', regionId: 'crimson-rains', x: 45.4, y: 14.5 },
    // Mea Culpa DLC Bosses & Items (docked cleanly inside the top-right Mea Culpa DLC Sanctuaries inset tray)
    { id: 'sor-cautiva-del-silencio', name: 'Sor Cautiva del Silencio (Santa Vigilia)', kind: 'boss', regionId: 'santa-vigilia', x: 86.2, y: 15.4 },
    { id: 'brother-asterion', name: 'Brother Asterión (Icebound Mausoleum)', kind: 'boss', regionId: 'icebound-mausoleum', x: 90.0, y: 15.4 },
    { id: 'phantom-weapon-statues', name: 'Phantom Weapon Statues (Mea Culpa DLC)', kind: 'boss', regionId: 'icebound-mausoleum', x: 93.8, y: 15.4 },
    // Weapons (gear layer)
    { id: 'veredicto', name: 'Veredicto', kind: 'gear', regionId: 'sacred-entombments', x: 13.8, y: 43.0 },
    { id: 'sarmiento-and-centella', name: 'Sarmiento & Centella', kind: 'gear', regionId: 'palace', x: 84.7, y: 57.5 },
    { id: 'ruego-al-alba', name: 'Ruego Al Alba', kind: 'gear', regionId: 'crown-of-towers', x: 95.0, y: 45.0 },
    { id: 'mea-culpa', name: 'Mea Culpa (DLC Quest)', kind: 'gear', regionId: 'santa-vigilia', x: 78.6, y: 15.4 },
    // Key Figures (gear layer)
    { id: 'the-anointed-one', name: 'The Anointed One', kind: 'gear', regionId: 'aqueduct', x: 32.0, y: 44.5 },
    { id: 'the-purified-one', name: 'The Purified One', kind: 'gear', regionId: 'aqueduct', x: 28.2, y: 46.1 },
    { id: 'the-thurifer', name: 'The Thurifer', kind: 'gear', regionId: 'sacred-entombments', x: 15.7, y: 47.0 },
    { id: 'the-alchemist', name: 'The Alchemist', kind: 'gear', regionId: 'profundo-lamento', x: 49.5, y: 57.5 },
    { id: 'nacimiento', name: 'Nacimiento', kind: 'gear', regionId: 'ravine', x: 35.4, y: 54.3 },
    { id: 'the-ecstatic-novice', name: 'The Ecstatic Novice', kind: 'gear', regionId: 'city', x: 44.2, y: 52.0 },
    { id: 'the-scribe', name: 'The Scribe', kind: 'gear', regionId: 'palace', x: 73.0, y: 53.0 },
    { id: 'the-veteran-one', name: 'The Veteran One', kind: 'gear', regionId: 'choir-of-thorns', x: 70.5, y: 48.0 },
    { id: 'the-tempest', name: 'The Tempest', kind: 'gear', regionId: 'severed-tower', x: 10.2, y: 48.0 },
    { id: 'the-punished-one', name: 'The Punished One', kind: 'gear', regionId: 'mother-of-mothers', x: 46.5, y: 68.0 },
    { id: 'crisanta', name: 'Crisanta (Figure)', kind: 'gear', regionId: 'elevated-temples', x: 47.8, y: 36.2 },
    // Key Beads
    { id: 'scratched-lead-sphere', name: 'Scratched Lead Sphere', kind: 'bead', regionId: 'profundo-lamento', x: 49.1, y: 62.6 },
    { id: 'votive-offering-claimed-by-rust', name: 'Votive Offering Claimed by Rust', kind: 'bead', regionId: 'sacred-entombments', x: 13.6, y: 48.3 },
    { id: 'votive-offering-of-a-hopeful-mother', name: 'Votive Offering of a Hopeful Mother', kind: 'bead', regionId: 'aqueduct', x: 31.1, y: 41.6 },
    { id: 'broken-bell', name: 'Broken Bell', kind: 'bead', regionId: 'sacred-entombments', x: 21.2, y: 45.1 },
    { id: 'embossed-rat-skull', name: 'Embossed Rat Skull', kind: 'bead', regionId: 'grilles-and-ruin', x: 53.9, y: 54.3 },
    { id: 'senior-embroiderers-thimble', name: "Senior Embroiderer's Thimble", kind: 'bead', regionId: 'palace', x: 71.4, y: 54.2 },
    { id: 'price-of-blood', name: 'Price of Blood', kind: 'bead', regionId: 'palace', x: 74.5, y: 56.5 },
    { id: 'bead-of-whimsical-essence', name: 'Bead of Whimsical Essence', kind: 'bead', regionId: 'city', x: 46.5, y: 53.5 },
    { id: 'sphere-kissed-by-the-storm', name: 'Sphere Kissed by the Storm', kind: 'bead', regionId: 'two-moons', x: 58.2, y: 37.0 },
    { id: 'chisel-engraved-wounds', name: 'Chisel-Engraved Wounds', kind: 'bead', regionId: 'basilica', x: 87.2, y: 31.5 },
    { id: 'concentrated-sphere-of-guilt', name: 'Concentrated Sphere of Guilt', kind: 'bead', regionId: 'crimson-rains', x: 44.0, y: 25.5 },
    { id: 'deformed-rat-skull', name: 'Deformed Rat Skull', kind: 'bead', regionId: 'labyrinth-of-tides', x: 11.2, y: 67.8 },
    // Key Prayers
    { id: 'bleeding-miracle', name: 'Bleeding Miracle', kind: 'prayer', regionId: 'grilles-and-ruin', x: 60.8, y: 54.3 },
    { id: 'peteneras-to-the-burial-of-the-lights', name: 'Peteneras to the Burial of the Lights', kind: 'prayer', regionId: 'ravine', x: 31.5, y: 54.4 },
    { id: 'taranto-to-my-sister', name: 'Taranto to My Sister', kind: 'prayer', regionId: 'city', x: 48.3, y: 54.4 },
    { id: 'mirabras-of-the-return-to-port', name: 'Mirabrás of the Return to Port', kind: 'prayer', regionId: 'city', x: 39.4, y: 55.5 },
    { id: 'rosa-of-the-three-stars', name: 'Rosa of the Three Stars', kind: 'prayer', regionId: 'sacred-entombments', x: 24.3, y: 46.1 },
    { id: 'jabera-to-the-poison-of-jealousy', name: 'Jabera to the Poison of Jealousy', kind: 'prayer', regionId: 'streets-of-wakes', x: 59.5, y: 59.5 },
    { id: 'debla-of-the-lights', name: 'Debla of the Lights', kind: 'prayer', regionId: 'crown-of-towers', x: 83.2, y: 41.2 },
    { id: 'tiento-to-your-thorned-hairs', name: 'Tiento to your Thorned Hairs', kind: 'prayer', regionId: 'two-moons', x: 63.0, y: 36.8 },
    { id: 'seguiriya-to-the-memory-of-your-eyes', name: 'Seguiriya to the Memory of your Eyes', kind: 'prayer', regionId: 'elevated-temples', x: 44.5, y: 38.0 },
    { id: 'prayer-of-the-penitent-one', name: 'Prayer of the Penitent One (DLC)', kind: 'prayer', regionId: 'icebound-mausoleum', x: 82.4, y: 15.4 },
    // Prie Dieus & DLC Transition Shrines
    { id: 'shrine-city', name: 'Prie Dieu — City of the Blessed Name', kind: 'shrine', regionId: 'city', x: 42.6, y: 53.3, subArea: 'Central Sanctuary Hub', summary: 'Primary Prie Dieu hub next to Sculptor Montañés, Confessor, and Regina.' },
    { id: 'shrine-repose', name: 'Prie Dieu — Repose of the Silent One', kind: 'shrine', regionId: 'repose', x: 19.4, y: 55.1, subArea: 'Starting Tomb Shrine', summary: 'Opening sanctuary shrine of Nueva Cvstodia.' },
    { id: 'shrine-sacred-entombments', name: 'Prie Dieu — Sacred Entombments', kind: 'shrine', regionId: 'sacred-entombments', x: 18.3, y: 40.9, subArea: 'Upper Tombs Shrine', summary: 'Fast-travel Prie Dieu near Veredicto and Radamés.' },
    { id: 'shrine-choir', name: 'Prie Dieu — Choir of Thorns', kind: 'shrine', regionId: 'choir-of-thorns', x: 74.0, y: 45.5, subArea: 'Eastern Choir Shrine', summary: 'Eastern hub connecting Crown of Towers and Palace of the Embroideries.' },
    { id: 'shrine-profundo', name: 'Prie Dieu — Profundo Lamento', kind: 'shrine', regionId: 'profundo-lamento', x: 51.7, y: 59.5, subArea: 'Subterranean Hub', summary: 'Subterranean hub above Mother of Mothers and Streets of Wakes.' },
    { id: 'shrine-dlc-santa-vigilia', name: 'Entrance — Santa Vigilia (Mea Culpa DLC)', kind: 'shrine', regionId: 'santa-vigilia', x: 23.5, y: 41.2, subArea: 'Upper Sacred Entombments Gate', summary: 'Pilgrimage path leading into Santa Vigilia (Mea Culpa DLC).' },
    { id: 'shrine-dlc-icebound', name: 'Entrance — Icebound Mausoleum (Mea Culpa DLC)', kind: 'shrine', regionId: 'icebound-mausoleum', x: 63.5, y: 57.5, subArea: 'Streets of Wakes Gate', summary: 'Frozen descent leading into Icebound Mausoleum (Mea Culpa DLC).' },
  ];

  global.APP_DATA = {
    otherWorlds: OTHER_WORLDS,
    b1: {
      stages: B1_STAGES,
      bossGuides: B1_BOSS_GUIDES,
      tagTactics: B1_TAG_TACTICS,
      synergies: B1_SYNERGIES,
      mapRegions: B1_MAP_REGIONS,
      mapPins: B1_MAP_PINS,
    },
    b2: {
      stages: B2_STAGES,
      bossGuides: B2_BOSS_GUIDES,
      tagTactics: B2_TAG_TACTICS,
      altarpieceResonances: B2_RESONANCES,
      mapRegions: B2_MAP_REGIONS,
      mapPins: B2_MAP_PINS,
    },
  };
})(window);

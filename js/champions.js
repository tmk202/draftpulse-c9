// Curated Pro-Meta League of Legends Champion Pool & Opponent Scouting Profiles
// Structured to mirror GRID Esports series telemetry schemas (optional live feed adapter ready).

export const ROLES = ["TOP", "JGL", "MID", "BOT", "SUP"];

export const CHAMPIONS = [
  // TOP
  { id: "ksante", name: "K'Sante", roles: ["TOP"], damage: "AD", tier: "S", engage: 8, scaling: 8, tempo: 6, obj: 8, sidelane: 8, counters: ["renekton", "aatrox"], counteredBy: ["gwen", "rumble"] },
  { id: "rumble", name: "Rumble", roles: ["TOP", "MID"], damage: "AP", tier: "S", engage: 8, scaling: 7, tempo: 9, obj: 10, sidelane: 6, counters: ["ksante", "ornn"], counteredBy: ["ambessa", "jax"] },
  { id: "ambessa", name: "Ambessa", roles: ["TOP", "JGL"], damage: "AD", tier: "S", engage: 9, scaling: 8, tempo: 7, obj: 7, sidelane: 9, counters: ["rumble", "gnar"], counteredBy: ["renekton", "poppy"] },
  { id: "renekton", name: "Renekton", roles: ["TOP"], damage: "AD", tier: "A", engage: 7, scaling: 5, tempo: 9, obj: 8, sidelane: 7, counters: ["ambessa", "jax"], counteredBy: ["ksante", "gnar"] },
  { id: "gnar", name: "Gnar", roles: ["TOP"], damage: "AD", tier: "A", engage: 9, scaling: 7, tempo: 7, obj: 8, sidelane: 8, counters: ["renekton", "ornn"], counteredBy: ["ambessa", "irelia"] },
  { id: "gwen", name: "Gwen", roles: ["TOP", "JGL"], damage: "AP", tier: "A", engage: 5, scaling: 10, tempo: 5, obj: 7, sidelane: 10, counters: ["ksante", "ornn"], counteredBy: ["jax", "jayce"] },
  { id: "jax", name: "Jax", roles: ["TOP"], damage: "AD", tier: "A", engage: 7, scaling: 9, tempo: 6, obj: 7, sidelane: 10, counters: ["gwen", "rumble"], counteredBy: ["renekton", "poppy"] },
  { id: "ornn", name: "Ornn", roles: ["TOP"], damage: "MIX", tier: "A", engage: 10, scaling: 9, tempo: 5, obj: 8, sidelane: 5, counters: ["jayce"], counteredBy: ["gwen", "rumble"] },
  { id: "jayce", name: "Jayce", roles: ["TOP", "MID"], damage: "AD", tier: "A", engage: 4, scaling: 6, tempo: 9, obj: 8, sidelane: 9, counters: ["gwen", "aatrox"], counteredBy: ["ornn", "malphite"] },
  { id: "aatrox", name: "Aatrox", roles: ["TOP"], damage: "AD", tier: "B", engage: 7, scaling: 7, tempo: 7, obj: 8, sidelane: 8, counters: ["gnar"], counteredBy: ["ksante", "jayce"] },

  // JGL
  { id: "vi", name: "Vi", roles: ["JGL"], damage: "AD", tier: "S", engage: 10, scaling: 6, tempo: 9, obj: 8, sidelane: 5, counters: ["zyra", "nidalee"], counteredBy: ["poppy", "maokai"] },
  { id: "sejuani", name: "Sejuani", roles: ["JGL", "TOP"], damage: "AP", tier: "S", engage: 10, scaling: 7, tempo: 7, obj: 8, sidelane: 4, counters: ["wukong", "xin_zhao"], counteredBy: ["trundle", "lillia"] },
  { id: "viego", name: "Viego", roles: ["JGL"], damage: "AD", tier: "S", engage: 7, scaling: 8, tempo: 8, obj: 9, sidelane: 6, counters: ["maokai", "sejuani"], counteredBy: ["poppy", "vi"] },
  { id: "maokai", name: "Maokai", roles: ["JGL", "SUP"], damage: "AP", tier: "S", engage: 9, scaling: 8, tempo: 7, obj: 10, sidelane: 4, counters: ["vi", "nidalee"], counteredBy: ["viego", "zyra"] },
  { id: "wukong", name: "Wukong", roles: ["JGL", "TOP"], damage: "AD", tier: "A", engage: 9, scaling: 7, tempo: 8, obj: 9, sidelane: 7, counters: ["nidalee", "zyra"], counteredBy: ["sejuani", "poppy"] },
  { id: "xin_zhao", name: "Xin Zhao", roles: ["JGL"], damage: "AD", tier: "A", engage: 8, scaling: 5, tempo: 10, obj: 9, sidelane: 6, counters: ["viego", "zyra"], counteredBy: ["sejuani", "poppy"] },
  { id: "zyra", name: "Zyra", roles: ["JGL", "SUP"], damage: "AP", tier: "A", engage: 6, scaling: 7, tempo: 9, obj: 10, sidelane: 4, counters: ["maokai", "sejuani"], counteredBy: ["vi", "wukong"] },
  { id: "nidalee", name: "Nidalee", roles: ["JGL"], damage: "AP", tier: "A", engage: 4, scaling: 5, tempo: 10, obj: 8, sidelane: 7, counters: ["sejuani"], counteredBy: ["vi", "maokai"] },
  { id: "poppy", name: "Poppy", roles: ["JGL", "SUP", "TOP"], damage: "AD", tier: "S", engage: 8, scaling: 7, tempo: 8, obj: 9, sidelane: 6, counters: ["vi", "ambessa", "viego", "wukong"], counteredBy: ["zyra", "lillia"] },
  { id: "lillia", name: "Lillia", roles: ["JGL"], damage: "AP", tier: "B", engage: 7, scaling: 9, tempo: 7, obj: 8, sidelane: 6, counters: ["sejuani", "poppy"], counteredBy: ["vi", "xin_zhao"] },

  // MID
  { id: "azir", name: "Azir", roles: ["MID"], damage: "AP", tier: "S", engage: 8, scaling: 10, tempo: 6, obj: 9, sidelane: 8, counters: ["orianna", "taliyah"], counteredBy: ["syndra", "yone"] },
  { id: "orianna", name: "Orianna", roles: ["MID"], damage: "AP", tier: "S", engage: 8, scaling: 9, tempo: 7, obj: 9, sidelane: 6, counters: ["ahri", "sylas"], counteredBy: ["azir", "syndra"] },
  { id: "taliyah", name: "Taliyah", roles: ["MID", "JGL"], damage: "AP", tier: "S", engage: 7, scaling: 8, tempo: 9, obj: 9, sidelane: 8, counters: ["sylas", "yone", "ahri"], counteredBy: ["azir", "syndra"] },
  { id: "yone", name: "Yone", roles: ["MID", "TOP"], damage: "MIX", tier: "S", engage: 9, scaling: 9, tempo: 7, obj: 8, sidelane: 10, counters: ["azir", "aurora"], counteredBy: ["taliyah", "ahri"] },
  { id: "aurora", name: "Aurora", roles: ["MID", "TOP"], damage: "AP", tier: "S", engage: 8, scaling: 8, tempo: 8, obj: 9, sidelane: 8, counters: ["orianna", "syndra"], counteredBy: ["yone", "taliyah"] },
  { id: "ahri", name: "Ahri", roles: ["MID"], damage: "AP", tier: "A", engage: 8, scaling: 7, tempo: 9, obj: 8, sidelane: 8, counters: ["yone", "syndra"], counteredBy: ["orianna", "taliyah"] },
  { id: "syndra", name: "Syndra", roles: ["MID"], damage: "AP", tier: "A", engage: 6, scaling: 9, tempo: 8, obj: 8, sidelane: 6, counters: ["azir", "orianna", "taliyah"], counteredBy: ["ahri", "aurora"] },
  { id: "sylas", name: "Sylas", roles: ["MID", "TOP"], damage: "AP", tier: "A", engage: 8, scaling: 8, tempo: 8, obj: 8, sidelane: 8, counters: ["orianna", "ahri"], counteredBy: ["taliyah", "aurora"] },
  { id: "corki", name: "Corki", roles: ["MID", "BOT"], damage: "AD", tier: "A", engage: 4, scaling: 8, tempo: 9, obj: 8, sidelane: 7, counters: ["azir"], counteredBy: ["syndra", "ahri"] },
  { id: "tristana", name: "Tristana", roles: ["MID", "BOT"], damage: "AD", tier: "B", engage: 6, scaling: 9, tempo: 8, obj: 9, sidelane: 9, counters: ["orianna"], counteredBy: ["taliyah", "ahri"] },

  // BOT
  { id: "varus", name: "Varus", roles: ["BOT"], damage: "MIX", tier: "S", engage: 8, scaling: 7, tempo: 10, obj: 9, sidelane: 5, counters: ["kaisa", "ezreal"], counteredBy: ["kalista", "jhin"] },
  { id: "kalista", name: "Kalista", roles: ["BOT"], damage: "AD", tier: "S", engage: 8, scaling: 5, tempo: 10, obj: 10, sidelane: 5, counters: ["varus", "jhin"], counteredBy: ["ashe", "caitlyn"] },
  { id: "kaisa", name: "Kai'Sa", roles: ["BOT"], damage: "MIX", tier: "S", engage: 7, scaling: 10, tempo: 6, obj: 8, sidelane: 7, counters: ["ezreal", "jhin"], counteredBy: ["varus", "caitlyn"] },
  { id: "ashe", name: "Ashe", roles: ["BOT", "SUP"], damage: "AD", tier: "S", engage: 10, scaling: 7, tempo: 9, obj: 9, sidelane: 4, counters: ["kalista", "ezreal"], counteredBy: ["kaisa", "xayah"] },
  { id: "ezreal", name: "Ezreal", roles: ["BOT"], damage: "AD", tier: "A", engage: 4, scaling: 8, tempo: 8, obj: 8, sidelane: 6, counters: ["caitlyn"], counteredBy: ["kaisa", "varus"] },
  { id: "jhin", name: "Jhin", roles: ["BOT"], damage: "AD", tier: "A", engage: 8, scaling: 7, tempo: 8, obj: 8, sidelane: 4, counters: ["varus", "caitlyn"], counteredBy: ["kalista", "kaisa"] },
  { id: "xayah", name: "Xayah", roles: ["BOT"], damage: "AD", tier: "A", engage: 5, scaling: 9, tempo: 7, obj: 8, sidelane: 6, counters: ["kaisa", "ashe"], counteredBy: ["varus", "caitlyn"] },
  { id: "caitlyn", name: "Caitlyn", roles: ["BOT"], damage: "AD", tier: "A", engage: 5, scaling: 8, tempo: 9, obj: 9, sidelane: 6, counters: ["kaisa", "kalista"], counteredBy: ["ezreal", "jhin"] },
  { id: "ziggs", name: "Ziggs", roles: ["BOT", "MID"], damage: "AP", tier: "A", engage: 4, scaling: 7, tempo: 9, obj: 10, sidelane: 7, counters: ["jhin"], counteredBy: ["kalista", "kaisa"] },
  { id: "jinx", name: "Jinx", roles: ["BOT"], damage: "AD", tier: "B", engage: 5, scaling: 10, tempo: 5, obj: 9, sidelane: 5, counters: ["ezreal"], counteredBy: ["kalista", "varus"] },

  // SUP
  { id: "rell", name: "Rell", roles: ["SUP"], damage: "AP", tier: "S", engage: 10, scaling: 7, tempo: 8, obj: 9, sidelane: 3, counters: ["nautilus", "leona"], counteredBy: ["renata", "poppy"] },
  { id: "nautilus", name: "Nautilus", roles: ["SUP"], damage: "AP", tier: "S", engage: 10, scaling: 6, tempo: 9, obj: 8, sidelane: 3, counters: ["renata", "lulu"], counteredBy: ["rell", "braum"] },
  { id: "rakan", name: "Rakan", roles: ["SUP"], damage: "AP", tier: "S", engage: 10, scaling: 8, tempo: 8, obj: 8, sidelane: 4, counters: ["leona", "renata"], counteredBy: ["poppy", "alistar"] },
  { id: "renata", name: "Renata Glasc", roles: ["SUP"], damage: "AP", tier: "S", engage: 7, scaling: 9, tempo: 7, obj: 9, sidelane: 3, counters: ["rell", "leona", "alistar"], counteredBy: ["nautilus", "rakan"] },
  { id: "alistar", name: "Alistar", roles: ["SUP"], damage: "AP", tier: "A", engage: 10, scaling: 7, tempo: 8, obj: 8, sidelane: 3, counters: ["rakan", "nautilus"], counteredBy: ["renata", "braum"] },
  { id: "leona", name: "Leona", roles: ["SUP"], damage: "AP", tier: "A", engage: 10, scaling: 6, tempo: 9, obj: 8, sidelane: 3, counters: ["lulu", "zyra"], counteredBy: ["rell", "renata"] },
  { id: "braum", name: "Braum", roles: ["SUP"], damage: "AP", tier: "A", engage: 7, scaling: 8, tempo: 7, obj: 8, sidelane: 3, counters: ["nautilus", "alistar"], counteredBy: ["renata", "lulu"] },
  { id: "lulu", name: "Lulu", roles: ["SUP"], damage: "AP", tier: "A", engage: 4, scaling: 9, tempo: 8, obj: 7, sidelane: 3, counters: ["braum"], counteredBy: ["nautilus", "leona"] },
  { id: "bard", name: "Bard", roles: ["SUP"], damage: "AP", tier: "A", engage: 8, scaling: 8, tempo: 9, obj: 9, sidelane: 5, counters: ["braum", "renata"], counteredBy: ["nautilus", "leona"] },
  { id: "neeko", name: "Neeko", roles: ["SUP", "MID"], damage: "AP", tier: "A", engage: 9, scaling: 7, tempo: 9, obj: 9, sidelane: 5, counters: ["renata", "lulu"], counteredBy: ["rell", "alistar"] }
];

export const CHAMPION_BY_ID = Object.fromEntries(CHAMPIONS.map(c => [c.id, c]));

export const SCOUTING_PROFILES = {
  flyquest: {
    id: "flyquest",
    name: "FlyQuest",
    region: "LTA North",
    blueWinRate: 64,
    redWinRate: 57,
    gd14: "+980g",
    grubControl: 68,
    drakeControl: 59,
    style: "High-tempo Jungle-Mid skirmish & creative pocket picks",
    priorityPicks: ["vi", "taliyah", "ksante", "varus", "rell", "nautilus"],
    banTargets: ["vi", "kalista", "rumble"],
    macroNotes: [
      "Strongest 6-minute Voidgrub setup in LTA; contest river vision at 4:45.",
      "Frequently flexes Poppy or Aurora on R4/R5 in Fearless Games 2–3.",
      "Win rate drops 14% when denied hard-engage jungle (Vi / Sejuani / Maokai)."
    ]
  },
  team_liquid: {
    id: "team_liquid",
    name: "Team Liquid",
    region: "LTA North",
    blueWinRate: 67,
    redWinRate: 52,
    gd14: "+1,240g",
    grubControl: 61,
    drakeControl: 66,
    style: "Structured lane-swap macro & front-to-back dragon stacking",
    priorityPicks: ["ksante", "sejuani", "azir", "ashe", "rakan", "renata"],
    banTargets: ["azir", "ashe", "ksante"],
    macroNotes: [
      "Highest Blue-side first-pick conversion via Ksante/Azir/Ashe prio.",
      "Punish their Red-side drafts in Game 3+ by pinching S-tier Engage Supports early.",
      "Plays disciplined 2nd/3rd drake setups; force cross-map tempo before 18:00."
    ]
  },
  t1: {
    id: "t1",
    name: "T1",
    region: "LCK",
    blueWinRate: 71,
    redWinRate: 63,
    gd14: "+1,410g",
    grubControl: 72,
    drakeControl: 64,
    style: "Relentless bot-lane prio, Baron snowballs & dual-flex drafts",
    priorityPicks: ["rumble", "viego", "azir", "varus", "kalista", "bard"],
    banTargets: ["azir", "kalista", "rumble", "bard"],
    macroNotes: [
      "Unmatched double-marksman / lane-prio pressure; never concede both Varus and Kalista.",
      "Uses Fearless Game 3–5 to unlock niche comfort picks (Bard, Neeko, Jayce).",
      "Must match 20-minute Atakhan/Baron vision control with reliable engage."
    ]
  },
  geng: {
    id: "geng",
    name: "Gen.G",
    region: "LCK",
    blueWinRate: 74,
    redWinRate: 68,
    gd14: "+1,620g",
    grubControl: 65,
    drakeControl: 71,
    style: "Zero-mistake mid-jungle scaling & suffocating objective control",
    priorityPicks: ["ksante", "maokai", "yone", "orianna", "kaisa", "rell"],
    banTargets: ["yone", "aurora", "maokai"],
    macroNotes: [
      "Dominates mid-wave priority to unlock zero-risk objective setups.",
      "Pinch scaling AP mids (Azir, Orianna, Aurora) early in Bo5 Fearless series.",
      "Needs proactive early-tempo answers (Xin Zhao, Kalista, Renekton) to break scaling clock."
    ]
  }
};

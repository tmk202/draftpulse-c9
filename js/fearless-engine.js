import { CHAMPIONS, CHAMPION_BY_ID, ROLES, SCOUTING_PROFILES } from "./champions.js";

// Official 20-step Pro Draft Sequence (Ban Phase 1 -> Pick Phase 1 -> Ban Phase 2 -> Pick Phase 2)
export const DRAFT_STEPS = [
  { step: 1, side: "BLUE", type: "BAN", label: "BB1" },
  { step: 2, side: "RED", type: "BAN", label: "RB1" },
  { step: 3, side: "BLUE", type: "BAN", label: "BB2" },
  { step: 4, side: "RED", type: "BAN", label: "RB2" },
  { step: 5, side: "BLUE", type: "BAN", label: "BB3" },
  { step: 6, side: "RED", type: "BAN", label: "RB3" },
  { step: 7, side: "BLUE", type: "PICK", label: "B1" },
  { step: 8, side: "RED", type: "PICK", label: "R1" },
  { step: 9, side: "RED", type: "PICK", label: "R2" },
  { step: 10, side: "BLUE", type: "PICK", label: "B2" },
  { step: 11, side: "BLUE", type: "PICK", label: "B3" },
  { step: 12, side: "RED", type: "PICK", label: "R3" },
  { step: 13, side: "RED", type: "BAN", label: "RB4" },
  { step: 14, side: "BLUE", type: "BAN", label: "BB4" },
  { step: 15, side: "RED", type: "BAN", label: "RB5" },
  { step: 16, side: "BLUE", type: "BAN", label: "BB5" },
  { step: 17, side: "RED", type: "PICK", label: "R4" },
  { step: 18, side: "BLUE", type: "PICK", label: "B4" },
  { step: 19, side: "BLUE", type: "PICK", label: "B5" },
  { step: 20, side: "RED", type: "PICK", label: "R5" }
];

export function createSeriesState({
  ourTeam = "Cloud9",
  opponentId = "flyquest",
  ourSide = "BLUE",
  format = "BO5"
} = {}) {
  return {
    ourTeam,
    opponentId,
    ourSide, // "BLUE" or "RED"
    format,  // "BO3" or "BO5"
    currentGame: 1,
    completedGames: [], // [{ game, bluePicks, redPicks, blueBans, redBans, winner, notes }]
    draft: createEmptyDraft(),
    coachNotes: ""
  };
}

export function createEmptyDraft() {
  return {
    stepIndex: 0,
    blueBans: [],
    redBans: [],
    bluePicks: [],
    redPicks: [],
    history: []
  };
}

export function getFearlessLockedSet(series) {
  const locked = new Set();
  for (const g of series.completedGames) {
    for (const id of [...g.bluePicks, ...g.redPicks]) {
      locked.add(id);
    }
  }
  return locked;
}

export function getCurrentGameUsedSet(draft) {
  return new Set([
    ...draft.blueBans,
    ...draft.redBans,
    ...draft.bluePicks,
    ...draft.redPicks
  ]);
}

export function isChampionAvailable(series, champId) {
  if (!CHAMPION_BY_ID[champId]) return false;
  const fearless = getFearlessLockedSet(series);
  if (fearless.has(champId)) return false;
  const used = getCurrentGameUsedSet(series.draft);
  return !used.has(champId);
}

export function applyDraftAction(series, champId) {
  const step = DRAFT_STEPS[series.draft.stepIndex];
  if (!step) {
    throw new Error("Draft is already complete for this game.");
  }
  if (!isChampionAvailable(series, champId)) {
    throw new Error(`Champion ${champId} is unavailable (Fearless-locked or already picked/banned).`);
  }

  const nextDraft = {
    stepIndex: series.draft.stepIndex + 1,
    blueBans: [...series.draft.blueBans],
    redBans: [...series.draft.redBans],
    bluePicks: [...series.draft.bluePicks],
    redPicks: [...series.draft.redPicks],
    history: [...series.draft.history, { ...step, champId }]
  };

  if (step.side === "BLUE" && step.type === "BAN") nextDraft.blueBans.push(champId);
  if (step.side === "RED" && step.type === "BAN") nextDraft.redBans.push(champId);
  if (step.side === "BLUE" && step.type === "PICK") nextDraft.bluePicks.push(champId);
  if (step.side === "RED" && step.type === "PICK") nextDraft.redPicks.push(champId);

  return { ...series, draft: nextDraft };
}

export function undoDraftAction(series) {
  if (series.draft.history.length === 0) return series;
  const history = series.draft.history.slice(0, -1);
  let rebuilt = { ...series, draft: createEmptyDraft() };
  for (const item of history) {
    rebuilt = applyDraftAction(rebuilt, item.champId);
  }
  return rebuilt;
}

export function lockGameAndAdvance(series, winner = "BLUE") {
  const maxGames = series.format === "BO3" ? 3 : 5;
  if (series.draft.bluePicks.length < 5 || series.draft.redPicks.length < 5) {
    throw new Error("Complete all 10 picks before locking the game into Fearless history.");
  }
  const completed = [
    ...series.completedGames,
    {
      game: series.currentGame,
      bluePicks: [...series.draft.bluePicks],
      redPicks: [...series.draft.redPicks],
      blueBans: [...series.draft.blueBans],
      redBans: [...series.draft.redBans],
      winner,
      notes: series.coachNotes || ""
    }
  ];
  return {
    ...series,
    completedGames: completed,
    currentGame: Math.min(series.currentGame + 1, maxGames),
    draft: createEmptyDraft(),
    coachNotes: ""
  };
}

export function inferMissingRoles(pickIds) {
  const filled = new Set();
  const champs = pickIds.map(id => CHAMPION_BY_ID[id]).filter(Boolean);
  // Assign single-role champs first, then flex champs
  const sorted = [...champs].sort((a, b) => a.roles.length - b.roles.length);
  for (const c of sorted) {
    const openRole = c.roles.find(r => !filled.has(r));
    if (openRole) filled.add(openRole);
  }
  return ROLES.filter(r => !filled.has(r));
}

export function evaluateCompProfile(pickIds) {
  const champs = pickIds.map(id => CHAMPION_BY_ID[id]).filter(Boolean);
  if (champs.length === 0) {
    return { engage: 0, scaling: 0, tempo: 0, obj: 0, sidelane: 0, apAdBalance: 0, adCount: 0, apCount: 0, flexCount: 0 };
  }
  const avg = key => Math.round((champs.reduce((s, c) => s + c[key], 0) / champs.length) * 10);
  const adCount = champs.filter(c => c.damage === "AD" || c.damage === "MIX").length;
  const apCount = champs.filter(c => c.damage === "AP" || c.damage === "MIX").length;
  const flexCount = champs.filter(c => c.roles.length > 1).length;
  const balanceRatio = champs.length >= 2
    ? Math.min(100, Math.round((Math.min(adCount, apCount) / Math.max(1, Math.ceil(champs.length / 2))) * 100))
    : 50;
  return {
    engage: avg("engage"),
    scaling: avg("scaling"),
    tempo: avg("tempo"),
    obj: avg("obj"),
    sidelane: avg("sidelane"),
    apAdBalance: balanceRatio,
    adCount,
    apCount,
    flexCount
  };
}

export function computeRolePoolPressure(series) {
  const fearless = getFearlessLockedSet(series);
  const used = getCurrentGameUsedSet(series.draft);
  return ROLES.map(role => {
    const totalS = CHAMPIONS.filter(c => c.roles.includes(role) && c.tier === "S");
    const remainingS = totalS.filter(c => !fearless.has(c.id) && !used.has(c.id));
    const remainingAll = CHAMPIONS.filter(c => c.roles.includes(role) && !fearless.has(c.id) && !used.has(c.id));
    const pressure = remainingS.length <= 1 ? "CRITICAL" : remainingS.length <= 2 ? "HIGH" : "NORMAL";
    return {
      role,
      remainingS: remainingS.length,
      totalS: totalS.length,
      remainingAll: remainingAll.length,
      pressure
    };
  });
}

export function getSmartRecommendations(series, limit = 5) {
  const step = DRAFT_STEPS[series.draft.stepIndex];
  if (!step) return [];

  const opp = SCOUTING_PROFILES[series.opponentId] || SCOUTING_PROFILES.flyquest;
  const isBlueTurn = step.side === "BLUE";
  const allyPicks = isBlueTurn ? series.draft.bluePicks : series.draft.redPicks;
  const enemyPicks = isBlueTurn ? series.draft.redPicks : series.draft.bluePicks;
  const missingAllyRoles = new Set(inferMissingRoles(allyPicks));
  const missingEnemyRoles = new Set(inferMissingRoles(enemyPicks));
  const poolPressure = Object.fromEntries(computeRolePoolPressure(series).map(p => [p.role, p]));

  const allyProfile = evaluateCompProfile(allyPicks);

  const candidates = CHAMPIONS.filter(c => isChampionAvailable(series, c.id));
  const scored = candidates.map(c => {
    let score = c.tier === "S" ? 34 : c.tier === "A" ? 24 : 14;
    const reasons = [];

    if (step.type === "PICK") {
      // Role fit
      const fitsMissing = c.roles.some(r => missingAllyRoles.has(r));
      if (!fitsMissing && allyPicks.length > 0) {
        score -= 40;
      } else if (fitsMissing) {
        score += 18;
      }

      // Flex value in early picks
      if (c.roles.length > 1 && allyPicks.length <= 2) {
        score += 12;
        reasons.push(`Flex (${c.roles.join("/")})`);
      }

      // Counter-matchup bonus against enemy picks
      const counterHits = enemyPicks.filter(eid => c.counters.includes(eid));
      const counteredHits = enemyPicks.filter(eid => c.counteredBy.includes(eid));
      if (counterHits.length > 0) {
        score += counterHits.length * 14;
        reasons.push(`Counters ${counterHits.map(id => CHAMPION_BY_ID[id].name).join(", ")}`);
      }
      if (counteredHits.length > 0) {
        score -= counteredHits.length * 12;
      }

      // Damage balance bonus
      if (allyPicks.length >= 2) {
        if (allyProfile.apCount === 0 && (c.damage === "AP" || c.damage === "MIX")) {
          score += 11;
          reasons.push("Fixes AP damage gap");
        } else if (allyProfile.adCount === 0 && (c.damage === "AD" || c.damage === "MIX")) {
          score += 11;
          reasons.push("Fixes AD damage gap");
        }
      }

      // Engage gap bonus
      if (allyPicks.length >= 2 && allyProfile.engage < 65 && c.engage >= 9) {
        score += 10;
        reasons.push("Adds primary engage");
      }

      // Fearless pool pinch bonus
      const pinchedRole = c.roles.find(r => poolPressure[r]?.pressure === "CRITICAL" && missingAllyRoles.has(r));
      if (pinchedRole) {
        score += 12;
        reasons.push(`Pinched ${pinchedRole} S-tier pool`);
      }

      // Deny opponent priority pick
      if (opp.priorityPicks.includes(c.id)) {
        score += 8;
        reasons.push(`Denies ${opp.name} prio`);
      }
    } else {
      // BAN recommendation
      if (opp.banTargets.includes(c.id)) {
        score += 24;
        reasons.push(`Core ${opp.name} ban target`);
      } else if (opp.priorityPicks.includes(c.id)) {
        score += 16;
        reasons.push(`${opp.name} comfort prio`);
      }
      if (c.roles.some(r => missingEnemyRoles.has(r))) {
        score += 10;
      } else if (enemyPicks.length >= 3) {
        score -= 22;
      }
      const threatensAllies = allyPicks.filter(aid => c.counters.includes(aid));
      if (threatensAllies.length > 0) {
        score += threatensAllies.length * 15;
        reasons.push(`Protects ${threatensAllies.map(id => CHAMPION_BY_ID[id].name).join(", ")}`);
      }
      const pinchedEnemyRole = c.roles.find(r => poolPressure[r]?.pressure !== "NORMAL" && missingEnemyRoles.has(r));
      if (pinchedEnemyRole) {
        score += 11;
        reasons.push(`Pinches ${pinchedEnemyRole} pool`);
      }
    }

    if (reasons.length === 0) {
      reasons.push(`${c.tier}-tier ${c.roles[0]} meta anchor`);
    }

    return {
      champion: c,
      score: Math.round(score),
      reasons: reasons.slice(0, 2)
    };
  });

  return scored.sort((a, b) => b.score - a.score).slice(0, limit);
}

import { CHAMPIONS, CHAMPION_BY_ID, SCOUTING_PROFILES } from "./champions.js";
import {
  DRAFT_STEPS,
  createSeriesState,
  createEmptyDraft,
  getFearlessLockedSet,
  getCurrentGameUsedSet,
  isChampionAvailable,
  applyDraftAction,
  undoDraftAction,
  lockGameAndAdvance,
  inferMissingRoles,
  evaluateCompProfile,
  computeRolePoolPressure,
  getSmartRecommendations
} from "./fearless-engine.js";

let state = createSeriesState();
let activeRole = "ALL";
let searchQuery = "";

const el = id => document.getElementById(id);

function initControls() {
  const oppSel = el("opponent-select");
  for (const prof of Object.values(SCOUTING_PROFILES)) {
    const opt = document.createElement("option");
    opt.value = prof.id;
    opt.textContent = `${prof.name} (${prof.region})`;
    oppSel.appendChild(opt);
  }

  oppSel.addEventListener("change", () => {
    state = { ...state, opponentId: oppSel.value };
    render();
  });

  el("format-select").addEventListener("change", e => {
    state = createSeriesState({
      opponentId: state.opponentId,
      ourSide: state.ourSide,
      format: e.target.value
    });
    render();
  });

  el("side-select").addEventListener("change", e => {
    state = { ...state, ourSide: e.target.value };
    render();
  });

  el("undo-btn").addEventListener("click", () => {
    state = undoDraftAction(state);
    render();
  });

  el("reset-game-btn").addEventListener("click", () => {
    state = { ...state, draft: createEmptyDraft() };
    render();
  });

  el("lock-blue-btn").addEventListener("click", () => {
    state = lockGameAndAdvance(state, "BLUE");
    el("coach-notes").value = "";
    render();
  });

  el("lock-red-btn").addEventListener("click", () => {
    state = lockGameAndAdvance(state, "RED");
    el("coach-notes").value = "";
    render();
  });

  el("coach-notes").addEventListener("input", e => {
    state = { ...state, coachNotes: e.target.value };
  });

  el("champ-search").addEventListener("input", e => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderChampionGrid();
  });

  el("role-tabs").addEventListener("click", e => {
    const btn = e.target.closest("button[data-role]");
    if (!btn) return;
    activeRole = btn.dataset.role;
    document.querySelectorAll("#role-tabs .tab").forEach(b => b.classList.toggle("active", b === btn));
    renderChampionGrid();
  });

  el("demo-fill-btn").addEventListener("click", () => {
    while (state.draft.stepIndex < DRAFT_STEPS.length) {
      const recos = getSmartRecommendations(state, 1);
      if (recos.length === 0) break;
      state = applyDraftAction(state, recos[0].champion.id);
    }
    render();
  });

  el("export-json-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `draftpulse-c9-${state.opponentId}-game${state.currentGame}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });
}

function selectChampion(champId) {
  if (!DRAFT_STEPS[state.draft.stepIndex]) return;
  if (!isChampionAvailable(state, champId)) return;
  state = applyDraftAction(state, champId);
  render();
}

function renderSide(side) {
  const isBlue = side === "BLUE";
  const opp = SCOUTING_PROFILES[state.opponentId];
  const teamName = (state.ourSide === side) ? state.ourTeam : opp.name;
  el(isBlue ? "blue-team-name" : "red-team-name").textContent = `${teamName} (${isBlue ? "Blue" : "Red"})`;

  const bans = isBlue ? state.draft.blueBans : state.draft.redBans;
  const picks = isBlue ? state.draft.bluePicks : state.draft.redPicks;
  const missing = inferMissingRoles(picks);
  el(isBlue ? "blue-missing" : "red-missing").textContent =
    missing.length ? `Needs: ${missing.join(" · ")}` : "All 5 Roles Covered";

  const currentStep = DRAFT_STEPS[state.draft.stepIndex];

  // Bans
  const bansEl = el(isBlue ? "blue-bans" : "red-bans");
  bansEl.innerHTML = "";
  for (let i = 0; i < 5; i++) {
    const div = document.createElement("div");
    const isActive = currentStep && currentStep.side === side && currentStep.type === "BAN" && bans.length === i;
    div.className = `ban-slot${bans[i] ? " filled" : ""}${isActive ? " active-slot" : ""}`;
    div.innerHTML = bans[i]
      ? `<strong>${CHAMPION_BY_ID[bans[i]].name}</strong><span>${isBlue ? "BB" : "RB"}${i + 1}</span>`
      : `<span>${isBlue ? "BB" : "RB"}${i + 1}</span>`;
    bansEl.appendChild(div);
  }

  // Picks
  const picksEl = el(isBlue ? "blue-picks" : "red-picks");
  picksEl.innerHTML = "";
  for (let i = 0; i < 5; i++) {
    const div = document.createElement("div");
    const isActive = currentStep && currentStep.side === side && currentStep.type === "PICK" && picks.length === i;
    const filledCls = picks[i] ? (isBlue ? " filled-blue" : " filled-red") : "";
    div.className = `pick-slot${filledCls}${isActive ? " active-slot" : ""}`;
    if (picks[i]) {
      const c = CHAMPION_BY_ID[picks[i]];
      div.innerHTML = `
        <div>
          <span class="slot-tag">${isBlue ? "B" : "R"}${i + 1}</span>
          <strong> ${c.name}</strong>
        </div>
        <span class="slot-meta">${c.roles.join("/")} · ${c.damage}</span>`;
    } else {
      div.innerHTML = `<span class="slot-tag">${isBlue ? "B" : "R"}${i + 1}</span><span class="slot-meta">Open Pick</span>`;
    }
    picksEl.appendChild(div);
  }

  // Comp metrics
  const m = evaluateCompProfile(picks);
  const metricsEl = el(isBlue ? "blue-metrics" : "red-metrics");
  const rows = [
    ["Engage", m.engage],
    ["Scaling", m.scaling],
    ["Early Tempo", m.tempo],
    ["Objectives", m.obj],
    ["Side-Lane", m.sidelane],
    ["AP/AD Bal", m.apAdBalance]
  ];
  metricsEl.innerHTML = rows.map(([label, val]) => `
    <div class="metric-row">
      <span>${label}</span>
      <div class="bar-bg"><div class="bar-fill" style="width:${val}%"></div></div>
      <span>${val}</span>
    </div>
  `).join("");
}

function renderRecommendations() {
  const step = DRAFT_STEPS[state.draft.stepIndex];
  const ctx = el("reco-context");
  const list = el("reco-list");
  list.innerHTML = "";

  if (!step) {
    ctx.textContent = "Draft Complete — Lock Game";
    list.innerHTML = `<p class="muted">All 20 steps locked. Review comp metrics and click <strong>Lock Game</strong> to advance Fearless lockouts to Game ${state.currentGame + 1}.</p>`;
    return;
  }

  ctx.textContent = `Top 5 for ${step.side} ${step.type} (${step.label})`;
  const recos = getSmartRecommendations(state, 5);
  for (const r of recos) {
    const btn = document.createElement("button");
    btn.className = "reco-item";
    btn.innerHTML = `
      <div class="reco-top">
        <span>${r.champion.name}</span>
        <span class="reco-score">+${r.score}</span>
      </div>
      <div class="reco-reason">${r.champion.roles.join("/")} · ${r.reasons.join(" · ")}</div>`;
    btn.addEventListener("click", () => selectChampion(r.champion.id));
    list.appendChild(btn);
  }
}

function renderChampionGrid() {
  const fearless = getFearlessLockedSet(state);
  const used = getCurrentGameUsedSet(state.draft);
  const pressure = computeRolePoolPressure(state);

  el("pressure-strip").innerHTML = pressure.map(p =>
    `<span class="pressure-pill ${p.pressure}">${p.role}: ${p.remainingS}/${p.totalS} S-Tier left${p.pressure === "CRITICAL" ? " (PINCHED!)" : ""}</span>`
  ).join("");

  const grid = el("champ-grid");
  grid.innerHTML = "";
  const filtered = CHAMPIONS.filter(c => {
    const roleMatch = activeRole === "ALL" || c.roles.includes(activeRole);
    const qMatch = !searchQuery || c.name.toLowerCase().includes(searchQuery) || c.roles.join(" ").toLowerCase().includes(searchQuery);
    return roleMatch && qMatch;
  });

  for (const c of filtered) {
    const isFearless = fearless.has(c.id);
    const isUsed = used.has(c.id);
    const btn = document.createElement("button");
    btn.className = `champ-btn${isFearless ? " fearless-locked" : ""}`;
    btn.disabled = isFearless || isUsed || !DRAFT_STEPS[state.draft.stepIndex];
    const status = isFearless ? "FEARLESS LOCKED" : isUsed ? "IN DRAFT" : `${c.roles.join("/")} · ${c.damage}`;
    btn.innerHTML = `
      <div class="champ-name"><span>${c.name}</span><span class="tier-${c.tier}">${c.tier}</span></div>
      <div class="champ-sub">${status}</div>`;
    btn.addEventListener("click", () => selectChampion(c.id));
    grid.appendChild(btn);
  }
}

function renderScoutingAndGraveyard() {
  const opp = SCOUTING_PROFILES[state.opponentId];
  el("scouting-title").textContent = `Opponent Macro Scouting — ${opp.name}`;
  el("scouting-region").textContent = opp.region;
  el("scouting-kpis").innerHTML = `
    <div class="kpi"><div class="val">${opp.blueWinRate}%</div><div class="lbl">Blue WR</div></div>
    <div class="kpi"><div class="val">${opp.redWinRate}%</div><div class="lbl">Red WR</div></div>
    <div class="kpi"><div class="val">${opp.gd14}</div><div class="lbl">GD@14</div></div>
    <div class="kpi"><div class="val">${opp.grubControl}%</div><div class="lbl">Grub Ctrl</div></div>
    <div class="kpi"><div class="val">${opp.drakeControl}%</div><div class="lbl">Drake Ctrl</div></div>
  `;
  el("scouting-style").textContent = `Macro Identity: ${opp.style}`;
  el("scouting-notes").innerHTML = opp.macroNotes.map(n => `<li>${n}</li>`).join("");

  const fearless = getFearlessLockedSet(state);
  el("locked-count").textContent = `${fearless.size} Locked`;
  const gb = el("graveyard-body");
  if (state.completedGames.length === 0) {
    gb.innerHTML = `<p class="muted">No champions locked yet. Complete Game 1 and click <strong>Lock Game</strong> to carry all 10 picked champions into the Fearless lockout pool for Game 2+.</p>`;
  } else {
    gb.innerHTML = state.completedGames.map(g => `
      <div class="graveyard-game">
        <h4>Game ${g.game} — ${g.winner} Win (10 Champions Permanently Locked)</h4>
        <div class="chip-row">
          ${[...g.bluePicks, ...g.redPicks].map(id => `<span class="chip">${CHAMPION_BY_ID[id].name}</span>`).join("")}
        </div>
      </div>
    `).join("");
  }
}

function render() {
  const maxGames = state.format === "BO3" ? 3 : 5;
  el("game-pill").textContent = `GAME ${state.currentGame} / ${maxGames}`;
  const blueWins = state.completedGames.filter(g => g.winner === "BLUE").length;
  const redWins = state.completedGames.filter(g => g.winner === "RED").length;
  el("series-score").textContent = `Series ${blueWins} - ${redWins}`;

  const step = DRAFT_STEPS[state.draft.stepIndex];
  const stepEl = el("step-pill");
  if (step) {
    stepEl.textContent = `STEP ${step.step}/20 · ${step.side} ${step.type} (${step.label})`;
    stepEl.className = `step-pill ${step.side === "BLUE" ? "blue-turn" : "red-turn"}`;
  } else {
    stepEl.textContent = "DRAFT COMPLETE (20/20)";
    stepEl.className = "step-pill";
  }

  const readyToLock = state.draft.bluePicks.length === 5 && state.draft.redPicks.length === 5;
  el("lock-blue-btn").disabled = !readyToLock;
  el("lock-red-btn").disabled = !readyToLock;

  renderSide("BLUE");
  renderSide("RED");
  renderRecommendations();
  renderChampionGrid();
  renderScoutingAndGraveyard();
}

initControls();
render();

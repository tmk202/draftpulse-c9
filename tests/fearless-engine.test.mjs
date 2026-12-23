import test from "node:test";
import assert from "node:assert/strict";
import {
  DRAFT_STEPS,
  createSeriesState,
  applyDraftAction,
  undoDraftAction,
  lockGameAndAdvance,
  getFearlessLockedSet,
  isChampionAvailable,
  evaluateCompProfile,
  getSmartRecommendations
} from "../js/fearless-engine.js";

test("Full 20-step draft locks 10 champions into Fearless Graveyard for Game 2", () => {
  let s = createSeriesState({ opponentId: "flyquest", format: "BO5" });
  for (let i = 0; i < DRAFT_STEPS.length; i++) {
    const recos = getSmartRecommendations(s, 1);
    assert.ok(recos.length > 0, `Expected recommendation at step ${i + 1}`);
    s = applyDraftAction(s, recos[0].champion.id);
  }
  assert.equal(s.draft.blueBans.length, 5);
  assert.equal(s.draft.redBans.length, 5);
  assert.equal(s.draft.bluePicks.length, 5);
  assert.equal(s.draft.redPicks.length, 5);

  const g1Picks = [...s.draft.bluePicks, ...s.draft.redPicks];
  s = lockGameAndAdvance(s, "BLUE");
  assert.equal(s.currentGame, 2);
  assert.equal(s.completedGames.length, 1);

  const locked = getFearlessLockedSet(s);
  assert.equal(locked.size, 10);
  for (const id of g1Picks) {
    assert.equal(isChampionAvailable(s, id), false);
    assert.throws(() => applyDraftAction(s, id));
  }
});

test("Undo restores exact previous step and makes champion available again", () => {
  let s = createSeriesState();
  s = applyDraftAction(s, "vi");
  assert.equal(s.draft.stepIndex, 1);
  assert.equal(isChampionAvailable(s, "vi"), false);
  s = undoDraftAction(s);
  assert.equal(s.draft.stepIndex, 0);
  assert.equal(isChampionAvailable(s, "vi"), true);
});

test("Comp evaluation computes balanced AP/AD and non-zero macro axes", () => {
  const m = evaluateCompProfile(["ksante", "sejuani", "azir", "varus", "rell"]);
  assert.ok(m.engage >= 85);
  assert.ok(m.obj >= 80);
  assert.ok(m.apAdBalance >= 60);
});

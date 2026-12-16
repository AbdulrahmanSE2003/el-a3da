import assert from "node:assert";

import {
  getVoterCount,
  getRequiredConvincedVoters,
  isSellPointEligible,
  getAudienceRequirementLabel,
} from "@/features/games/ekni3ni/audience";

type VoteResult = { convinced: number; unconvinced: number };

/**
 * Simulates the VotingPhase castVote logic.
 *
 * Models the component's per-voter guard: a click is actionable only if it
 * targets the current voter index and that index has not voted yet.
 * This is what blocks double-clicks on the same voter (the voter is added
 * to the voted set on its first click, so any repeat click for it is
 * ignored).
 *
 * @param voters - list of voter IDs
 * @param clickEvents - array of { voterIndex, convinced } click events in order
 * @returns final vote result, or null if a double-vote was blocked
 */
function simulateVoting(
  voters: string[],
  clickEvents: { voterIndex: number; convinced: boolean }[]
): VoteResult | null {
  let currentIndex = 0;
  let convinced = 0;
  let unconvinced = 0;
  const voted = new Set<number>();

  for (const event of clickEvents) {
    // Ignore clicks for a different voter than the current one
    if (event.voterIndex !== currentIndex) continue;

    // Each voter votes at most once (double-click protection)
    if (voted.has(currentIndex)) continue;

    voted.add(currentIndex);

    if (event.convinced) convinced += 1;
    else unconvinced += 1;

    if (currentIndex + 1 >= voters.length) {
      // Last voter — voting complete
      return { convinced, unconvinced };
    } else {
      currentIndex += 1;
    }
  }

  return null; // voting didn't complete (not all voters voted)
}

console.log("=== Ekni3ni Gameplay Regression Tests ===\n");

// ============ AUDIENCE LOGIC ============

console.log("--- getVoterCount ---");
assert.strictEqual(getVoterCount(0), 0, "0 players → 0 voters");
assert.strictEqual(getVoterCount(1), 0, "1 player → 0 voters");
assert.strictEqual(getVoterCount(2), 1, "2 players → 1 voter");
assert.strictEqual(getVoterCount(5), 4, "5 players → 4 voters");
assert.strictEqual(getVoterCount(10), 9, "10 players → 9 voters");
console.log("  ✅ passed\n");

console.log("--- getRequiredConvincedVoters ---");
assert.strictEqual(getRequiredConvincedVoters(undefined, 5), 4, "undefined → all voters");
assert.strictEqual(getRequiredConvincedVoters("all", 5), 4, "'all' → all voters");
assert.strictEqual(getRequiredConvincedVoters("", 5), 4, "empty string → all voters");
assert.strictEqual(getRequiredConvincedVoters("   ", 5), 4, "whitespace → all voters");
assert.strictEqual(getRequiredConvincedVoters("3", 10), 3, "numeric '3' → 3");
assert.strictEqual(getRequiredConvincedVoters("abc", 5), 4, "non-numeric → all voters");
assert.strictEqual(getRequiredConvincedVoters("100", 5), 100, "large number → returns as-is");
console.log("  ✅ passed\n");

console.log("--- isSellPointEligible ---");
assert.strictEqual(isSellPointEligible(undefined, 2), true, "undefined, 2 players → eligible");
assert.strictEqual(isSellPointEligible("all", 2), true, "'all', 2 players → eligible");
assert.strictEqual(isSellPointEligible("1", 2), true, "'1', 2 players → eligible");
assert.strictEqual(isSellPointEligible("2", 2), false, "'2', 2 players → NOT eligible");
assert.strictEqual(isSellPointEligible("3", 5), true, "'3', 5 players → eligible");
assert.strictEqual(isSellPointEligible("5", 5), false, "'5', 5 players → NOT eligible");
assert.strictEqual(isSellPointEligible("abc", 2), true, "non-numeric, 2 players → eligible");
console.log("  ✅ passed\n");

console.log("--- getAudienceRequirementLabel ---");
assert.strictEqual(getAudienceRequirementLabel(undefined, 2), "كل القاعدين", "undefined → 'كل القاعدين'");
assert.strictEqual(getAudienceRequirementLabel("all", 2), "كل القاعدين", "'all' → 'كل القاعدين'");
assert.strictEqual(getAudienceRequirementLabel("1", 5), "لازم تقنع 1 لاعبين", "'1' → label");
assert.strictEqual(getAudienceRequirementLabel("3", 5), "لازم تقنع 3 لاعبين", "'3' → label");
assert.strictEqual(getAudienceRequirementLabel("100", 5), "كل القاعدين", "large → 'كل القاعدين'");
console.log("  ✅ passed\n");

// ============ VOTING LOGIC ============

console.log("--- Voting: each voter votes exactly once ---");
const voters4 = ["A", "B", "C", "D"];
const clicks4 = [
  { voterIndex: 0, convinced: true },
  { voterIndex: 1, convinced: false },
  { voterIndex: 2, convinced: true },
  { voterIndex: 3, convinced: false },
];
const result4 = simulateVoting(voters4, clicks4);
assert.deepStrictEqual(result4, { convinced: 2, unconvinced: 2 });
console.log("  4 voters mixed → { convinced: 2, unconvinced: 2 } ✅");

console.log("--- Voting: all convinced ---");
const voters3 = ["A", "B", "C"];
assert.deepStrictEqual(
  simulateVoting(voters3, [
    { voterIndex: 0, convinced: true },
    { voterIndex: 1, convinced: true },
    { voterIndex: 2, convinced: true },
  ]),
  { convinced: 3, unconvinced: 0 }
);
console.log("  3 voters all convinced → { convinced: 3, unconvinced: 0 } ✅");

console.log("--- Voting: all unconvinced ---");
assert.deepStrictEqual(
  simulateVoting(voters3, [
    { voterIndex: 0, convinced: false },
    { voterIndex: 1, convinced: false },
    { voterIndex: 2, convinced: false },
  ]),
  { convinced: 0, unconvinced: 3 }
);
console.log("  3 voters all unconvinced → { convinced: 0, unconvinced: 3 } ✅");

console.log("--- Voting: single voter ---");
const voters1 = ["A"];
assert.deepStrictEqual(
  simulateVoting(voters1, [{ voterIndex: 0, convinced: true }]),
  { convinced: 1, unconvinced: 0 }
);
console.log("  1 voter convinced → { convinced: 1, unconvinced: 0 } ✅");

console.log("--- Voting: double-click on same voter blocked ---");
const voters2 = ["A", "B"];
// Two clicks for voter 0 before advancing → second click blocked
const clicks2 = [
  { voterIndex: 0, convinced: true },
  { voterIndex: 0, convinced: false }, // double-click on same voter — blocked
  { voterIndex: 1, convinced: false },
];
const result2 = simulateVoting(voters2, clicks2);
assert.deepStrictEqual(result2, { convinced: 1, unconvinced: 1 });
console.log("  double-click on voter 0 → second click blocked, only first counts ✅");

console.log("--- Voting: clicks for wrong voter ignored ---");
const clicks2b = [
  { voterIndex: 1, convinced: true }, // wrong voter (current is 0) — ignored
  { voterIndex: 0, convinced: true }, // correct voter 0
  { voterIndex: 1, convinced: false }, // correct voter 1 (last)
];
const result2b = simulateVoting(voters2, clicks2b);
assert.deepStrictEqual(result2b, { convinced: 1, unconvinced: 1 });
console.log("  click for wrong voter ignored, only valid clicks count ✅");

console.log("--- Voting: success/failure determination ---");
function determineSuccess(
  convinced: number,
  unconvinced: number,
  category: string | undefined,
  playerCount: number
): boolean {
  const voterCount = getVoterCount(playerCount);
  const required =
    category === undefined || category === "all"
      ? voterCount
      : Number(category) || voterCount;
  return convinced >= required;
}
assert.strictEqual(determineSuccess(1, 0, "all", 2), true, "1/1 convinced, 'all' → success");
assert.strictEqual(determineSuccess(0, 1, "all", 2), false, "0/1 convinced, 'all' → failure");
assert.strictEqual(determineSuccess(3, 1, "3", 5), true, "3/4 convinced, '3' → success");
assert.strictEqual(determineSuccess(2, 2, "3", 5), false, "2/4 convinced, '3' → failure");
assert.strictEqual(determineSuccess(0, 0, "all", 1), true, "0 voters, 'all' → success (0 >= 0)");
console.log("  All success/failure determinations correct ✅");

console.log("--- Voting: totals match voter count ---");
for (let playerCount = 2; playerCount <= 10; playerCount++) {
  const voterCount = getVoterCount(playerCount);
  const clicks: { voterIndex: number; convinced: boolean }[] = [];
  for (let i = 0; i < voterCount; i++) {
    clicks.push({ voterIndex: i, convinced: i % 2 === 0 });
  }
  const result = simulateVoting(Array.from({ length: voterCount }), clicks);
  assert(result !== null, `Voting should complete for ${playerCount} players`);
  assert.strictEqual(
    result!.convinced + result!.unconvinced,
    voterCount,
    `Total votes equals voter count for ${playerCount} players`
  );
}
console.log("  Vote totals match voter count for 2–10 players ✅");

console.log("\n=== All Ekni3ni gameplay regression tests passed ===\n");

const assert = require("assert");
const { createRandom, evolveTeamStrength } = require("../league-simulation");
const { createCompetition, fixtureForTeam, recordResult } = require("../cup-competition");

const teams = Array.from({ length: 16 }, (_, index) => `Takım ${index + 1}`);
const createCup = () => createCompetition({
  id: "league-cup",
  name: "Lig Kupası",
  teams,
  userTeam: teams[0],
  season: 3,
  roundWeeks: [4, 12, 21, 30],
  random: createRandom("cup-draw")
});
const first = createCup();
const second = createCup();
assert.deepStrictEqual(first, second, "Aynı tohumla kupa eşleşmeleri ve kura tekrarlanabilir olmalı");
assert.strictEqual(first.rounds.length, 4, "16 takımlı kupa dört eleme turu içermeli");
assert(first.rounds[0].fixtures.some(fixture => fixture.home === teams[0] || fixture.away === teams[0]),
  "Kariyer oyuncusunun takımı kuraya dahil edilmeli");

let tournament = first;
while (!tournament.completed) {
  const round = tournament.rounds[tournament.currentRound];
  for (let index = 0; index < round.fixtures.length; index++) {
    const fixture = round.fixtures[index];
    if (fixture.winner) continue;
    const tied = tournament.currentRound === 0 && index === 0;
    assert(recordResult(tournament, index, tied ? 1 : 2, tied ? 1 : 0, createRandom(`result-${tournament.currentRound}-${index}`)),
      "Geçerli kupa sonucu kaydedilmeli");
  }
}
assert(tournament.champion, "Final tamamlanınca kupa şampiyonu belirlenmeli");
assert.strictEqual(tournament.rounds[0].fixtures[0].decidedBy, "penalties",
  "Beraberlikte turu geçen takım penaltı kararıyla saklanmalı");
assert.strictEqual(recordResult(tournament, 0, 1, 0, Math.random), false,
  "Tamamlanmış turnuvaya yeniden sonuç yazılmamalı");
assert.strictEqual(fixtureForTeam(tournament, teams[0]), null,
  "Tamamlanmış turnuvada oyuncu fikstürü kalmamalı");

const baseline = 70;
const promotedForm = evolveTeamStrength({
  current: baseline, baseline, rank: 1, teamCount: 20,
  pointsPerGame: 2.2, averagePointsPerGame: 1.3, variation: 0
});
const relegationForm = evolveTeamStrength({
  current: baseline, baseline, rank: 20, teamCount: 20,
  pointsPerGame: 0.6, averagePointsPerGame: 1.3, variation: 0
});
assert(promotedForm > baseline && relegationForm < baseline,
  "İyi ve kötü sezon performansı sonraki sezon takım gücünü farklı yönlerde etkilemeli");
assert(Math.abs(evolveTeamStrength({
  current: baseline + 20, baseline, rank: 1, teamCount: 20,
  pointsPerGame: 3, averagePointsPerGame: 1, variation: 0
}) - baseline) <= 8, "Takım gücü temel seviyesinden sekiz puandan fazla uzaklaşmamalı");

console.log("PASS sezonluk takım gelişimi ve kupa eleme akışı");

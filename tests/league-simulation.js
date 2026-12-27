const assert = require("assert");
const {
  simulateMatch,
  createRandom,
  createRoundRobinFixtures,
  createGoalSchedule,
  playerScoringChance,
  playerConcessionChance
} = require("../league-simulation");

const developingPlayer = {
  skill: 35,
  relevantRating: 40,
  form: 40,
  energy: 70,
  fatigue: 30
};
const establishedPlayer = {
  skill: 90,
  relevantRating: 90,
  form: 85,
  energy: 70,
  fatigue: 30
};
const developingPlayerChance = playerScoringChance(developingPlayer);
const establishedPlayerChance = playerScoringChance(establishedPlayer);
assert(establishedPlayerChance > developingPlayerChance * 1.5,
  "Gol katkısı şansı oyuncu becerisi ve formu yükseldikçe belirgin artmalı");
assert(playerScoringChance({ ...establishedPlayer, assist: true }) >
  playerScoringChance({ ...developingPlayer, assist: true }) * 1.5,
  "Asist şansı oyuncu becerisi ve formu yükseldikçe belirgin artmalı");

const developingPlayerConcessionChance = playerConcessionChance(developingPlayer);
const establishedPlayerConcessionChance = playerConcessionChance(establishedPlayer);
assert(establishedPlayerConcessionChance < developingPlayerConcessionChance,
  "Oyuncu becerisi ve formu yükseldikçe kritik anlarda gol yeme riski azalmalı");
assert(playerScoringChance({
  skill: 100,
  relevantRating: 100,
  form: 100,
  energy: 100,
  fatigue: 0,
  assist: true
}) <= 0.18, "Asist şansı tanımlı üst sınırı aşmamalı");

const samples = 10000;
let totalGoals = 0;
let homeGoals = 0;
let awayGoals = 0;
let strongHomeWins = 0;
let levelHomeWins = 0;
let levelAwayWins = 0;

for (let index = 0; index < samples; index++) {
  const level = simulateMatch("Orta Sıra FK", "Başka FK", {
    homeStrength: 72,
    awayStrength: 72
  });
  totalGoals += level.homeScore + level.awayScore;
  homeGoals += level.homeScore;
  awayGoals += level.awayScore;
  if (level.homeScore > level.awayScore) levelHomeWins++;
  if (level.homeScore < level.awayScore) levelAwayWins++;

  const mismatch = simulateMatch("Güçlü FK", "Mütevazı FK", {
    homeStrength: 90,
    awayStrength: 60
  });
  if (mismatch.homeScore > mismatch.awayScore) strongHomeWins++;
}

const averageGoals = totalGoals / samples;
assert(averageGoals >= 1.4 && averageGoals <= 3.4, `Gol ortalaması gerçekçi aralıkta olmalı: ${averageGoals}`);
assert(homeGoals > awayGoals, "Eşit güçte ev sahibi avantajı gol üretimine yansımalı");
assert(levelHomeWins > levelAwayWins, "Eşit güçte ev sahibi galibiyetleri deplasman galibiyetlerinden fazla olmalı");
assert(strongHomeWins / samples > 0.6, "Güç farkı güçlü takım lehine belirgin sonuç üretmeli");
const firstSeeded = simulateMatch("Galatasaray", "Fenerbahçe", { random: createRandom("season-1-round-1") });
const secondSeeded = simulateMatch("Galatasaray", "Fenerbahçe", { random: createRandom("season-1-round-1") });
assert.deepStrictEqual(firstSeeded, secondSeeded, "Aynı tohum aynı simülasyon sonucunu vermeli");

const leagueTeams = Array.from({ length: 18 }, (_, index) => `Takım ${index + 1}`);
const seededFixture = seed => createRoundRobinFixtures(leagueTeams, createRandom(seed));
const firstSchedule = seededFixture("career-one");
assert.deepStrictEqual(firstSchedule, seededFixture("career-one"), "Aynı kariyer tohumu aynı fikstürü üretmeli");
assert.strictEqual(firstSchedule.length, 34, "18 takımlı lig 34 haftalık fikstür üretmeli");
const firstOpponentByCareer = new Set(Array.from({ length: 20 }, (_, index) =>
  seededFixture(`career-${index}`).find(round =>
    round.some(fixture => fixture.home === "Takım 1" || fixture.away === "Takım 1")
  ).find(fixture => fixture.home === "Takım 1" || fixture.away === "Takım 1")
).map(fixture => fixture.home === "Takım 1" ? fixture.away : fixture.home));
assert(firstOpponentByCareer.size >= 8, "Farklı kariyer tohumları ilk rakipleri çeşitlendirmeli");
for (let roundIndex = 0; roundIndex < 17; roundIndex++) {
  const firstHalf = firstSchedule[roundIndex];
  const returnLeg = firstSchedule[roundIndex + 17];
  assert.strictEqual(firstHalf.length, 9, "Her normal lig haftasında 9 maç olmalı");
  firstHalf.forEach(fixture => {
    assert(returnLeg.some(reverse =>
      reverse.home === fixture.away && reverse.away === fixture.home
    ), "İkinci devrede aynı eşleşme saha değiştirerek oynanmalı");
  });
}

const goalSchedule = createGoalSchedule(3, 2, {
  startMinute: 20,
  endMinute: 65,
  random: createRandom("goal-timeline")
});
assert.strictEqual(goalSchedule.length, 5, "Takımın üretilen tüm golleri maç zaman çizelgesine eklenmeli");
assert.strictEqual(goalSchedule.filter(goal => goal.side === "for").length, 3, "Takım golleri korunmalı");
assert.strictEqual(goalSchedule.filter(goal => goal.side === "against").length, 2, "Rakip golleri korunmalı");
assert(goalSchedule.every(goal => goal.minute >= 20 && goal.minute <= 65), "Gol dakikaları verilen maç aralığında olmalı");
assert(goalSchedule.every((goal, index) => index === 0 || goal.minute >= goalSchedule[index - 1].minute), "Gol olayları dakika sırasına konmalı");

console.log(`PASS ${samples * 2} maçlık gol dağılımı, ev sahibi avantajı ve güç farkı (${averageGoals.toFixed(2)} gol/maç)`);

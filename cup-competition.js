(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.CupCompetition = api;
})(globalThis, function () {
  function shuffled(items, random) {
    const result = [...items];
    for (let index = result.length - 1; index > 0; index--) {
      const swapIndex = Math.floor(random() * (index + 1));
      [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
    }
    return result;
  }

  function roundName(teamCount) {
    return teamCount === 16 ? "Son 16" :
      teamCount === 8 ? "Çeyrek final" :
        teamCount === 4 ? "Yarı final" : "Final";
  }

  function createCompetition({ id, name, teams, userTeam, season, roundWeeks, random }) {
    const participants = [...new Set(teams)].filter(team => typeof team === "string" && team);
    if (!participants.includes(userTeam) || participants.length < 2 ||
        (participants.length & (participants.length - 1)) !== 0 ||
        !Array.isArray(roundWeeks) || roundWeeks.length !== Math.log2(participants.length) ||
        typeof random !== "function") return null;

    const draw = shuffled(participants, random);
    const fixtures = [];
    for (let index = 0; index < draw.length; index += 2) {
      fixtures.push({ home: draw[index], away: draw[index + 1], homeScore: null, awayScore: null, winner: null });
    }
    const rounds = [{ name: roundName(draw.length), week: roundWeeks[0], fixtures }];
    let remainingTeams = draw.length / 2;
    for (let index = 1; index < roundWeeks.length; index++) {
      rounds.push({ name: roundName(remainingTeams), week: roundWeeks[index], fixtures: [] });
      remainingTeams /= 2;
    }
    return {
      id, name, season, userTeam, rounds, currentRound: 0,
      completed: false, champion: null, eliminated: false
    };
  }

  function fixtureForTeam(competition, team) {
    if (!competition || competition.completed) return null;
    const round = competition.rounds[competition.currentRound];
    if (!round) return null;
    return round.fixtures.find(fixture =>
      (fixture.home === team || fixture.away === team) && fixture.winner === null) || null;
  }

  function recordResult(competition, fixtureIndex, homeScore, awayScore, random) {
    if (!competition || competition.completed || typeof random !== "function") return false;
    const round = competition.rounds[competition.currentRound];
    const fixture = round && round.fixtures[fixtureIndex];
    if (!fixture || fixture.winner || !Number.isInteger(homeScore) || homeScore < 0 ||
        !Number.isInteger(awayScore) || awayScore < 0) return false;

    fixture.homeScore = homeScore;
    fixture.awayScore = awayScore;
    if (homeScore === awayScore) {
      fixture.winner = random() < 0.5 ? fixture.home : fixture.away;
      fixture.decidedBy = "penalties";
    } else {
      fixture.winner = homeScore > awayScore ? fixture.home : fixture.away;
    }

    if (round.fixtures.every(item => item.winner)) {
      if (competition.currentRound === competition.rounds.length - 1) {
        competition.completed = true;
        competition.champion = round.fixtures[0].winner;
      } else {
        const winners = shuffled(round.fixtures.map(item => item.winner), random);
        const nextFixtures = [];
        for (let index = 0; index < winners.length; index += 2) {
          nextFixtures.push({ home: winners[index], away: winners[index + 1], homeScore: null, awayScore: null, winner: null });
        }
        competition.currentRound++;
        competition.rounds[competition.currentRound].fixtures = nextFixtures;
        competition.eliminated = !winners.includes(competition.userTeam);
      }
    }
    return true;
  }

  return { createCompetition, fixtureForTeam, recordResult };
});

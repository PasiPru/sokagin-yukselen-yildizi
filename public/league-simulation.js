(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.LeagueSimulation = api;
})(globalThis, function () {
  const CLUB_STRENGTHS = new Map([
    ["galatasaray", 90], ["fenerbahce", 89], ["besiktas", 87], ["trabzonspor", 84],
    ["bayern munich", 95], ["real madrid", 96], ["fc barcelona", 94],
    ["barcelona", 94], ["manchester city", 95], ["liverpool", 93], ["arsenal", 92],
    ["paris saint-germain", 94], ["inter milan", 91], ["inter", 91], ["juventus", 89],
    ["ac milan", 88], ["borussia dortmund", 89], ["bayer leverkusen", 89],
    ["atletico madrid", 88], ["napoli", 87], ["ajax", 84],
    ["mke ankaragucu", 72], ["bursaspor", 74], ["samsunspor", 79],
    ["goztepe", 77], ["basaksehir", 79], ["istanbul basaksehir", 79], ["adana demirspor", 77], ["hatayspor", 73],
    ["manchester united", 87], ["chelsea", 88], ["tottenham hotspur", 86],
    ["aston villa", 86], ["newcastle united", 85], ["brighton & hove albion", 83],
    ["sevilla fc", 83], ["real betis", 83], ["valencia cf", 82], ["athletic bilbao", 85],
    ["as roma", 86], ["atalanta", 86], ["ssc napoli", 87], ["rb leipzig", 86],
    ["paris saint germain", 94], ["psg", 94], ["olympique de marseille", 85], ["as monaco", 84]
  ].map(([name, strength]) => [normalizedName(name), strength]));
  const TIER_BASE_STRENGTH = [56, 61, 66, 72, 78];

  function normalizedName(name) {
    return String(name || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ı/g, "i")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function hashName(name) {
    let hash = 2166136261;
    for (const character of normalizedName(name)) {
      hash ^= character.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function createRandom(seed) {
    let value = typeof seed === "number" && Number.isFinite(seed) ? seed >>> 0 : hashName(seed);
    return function () {
      value = (value + 0x6d2b79f5) >>> 0;
      let sample = value;
      sample = Math.imul(sample ^ (sample >>> 15), sample | 1);
      sample ^= sample + Math.imul(sample ^ (sample >>> 7), sample | 61);
      return ((sample ^ (sample >>> 14)) >>> 0) / 4294967296;
    };
  }

  function teamStrength(name, tier = 2) {
    const normalized = normalizedName(name);
    const knownStrength = CLUB_STRENGTHS.get(normalized);
    if (knownStrength !== undefined) return knownStrength;
    const safeTier = Number.isInteger(tier) ? Math.max(0, Math.min(4, tier)) : 2;
    const variation = (hashName(name) % 11) - 5;
    return TIER_BASE_STRENGTH[safeTier] + variation;
  }

  function evolveTeamStrength({ current, baseline, rank, teamCount, pointsPerGame, averagePointsPerGame, variation = 0 } = {}) {
    const base = Number.isFinite(baseline) ? baseline : 60;
    const rating = Number.isFinite(current) ? current : base;
    const count = Math.max(1, Math.floor(Number(teamCount) || 1));
    const safeRank = Math.max(1, Math.min(count, Math.floor(Number(rank) || count)));
    const position = count > 1 ? ((count - 1) / 2 - (safeRank - 1)) / (count - 1) : 0;
    const form = Math.max(-1, Math.min(1, (Number(pointsPerGame) || 0) - (Number(averagePointsPerGame) || 0)));
    const noise = Math.max(-0.2, Math.min(0.2, Number(variation) || 0));
    const change = position * 0.8 + form * 0.5 + noise + (base - rating) * 0.08;
    return Math.max(Math.max(35, base - 8), Math.min(Math.min(100, base + 8), rating + change));
  }

  function sampleGoals(expectedGoals, random = Math.random) {
    const lambda = Math.max(0.1, Math.min(3.2, Number(expectedGoals) || 0.1));
    const threshold = Math.exp(-lambda);
    let product = 1;
    let goals = 0;
    do {
      const sample = Number(random());
      product *= Math.max(Number.EPSILON, Math.min(1 - Number.EPSILON, Number.isFinite(sample) ? sample : 0.5));
      goals++;
    } while (product > threshold && goals < 100);
    return Math.min(5, goals - 1);
  }

  function expectedGoals(attack, defense, home, form = 0, tacticalBonus = 0) {
    const strengthDifference = (attack - defense) / 20;
    const formBonus = Math.max(-1, Math.min(1, Number(form) || 0)) * 0.14;
    const tactic = Math.max(-0.25, Math.min(0.25, Number(tacticalBonus) || 0));
    const homeBonus = home ? 0.18 : 0;
    return Math.max(0.18, Math.min(2.8, 1.2 + strengthDifference * 0.52 + formBonus + tactic + homeBonus));
  }

  function boundedStat(value) {
    return Number.isFinite(Number(value)) ? Math.max(0, Math.min(100, Number(value))) : 50;
  }

  function matchPressureLevel(match = {}) {
    const atmosphere = boundedStat(match.atmosphere);
    const minute = Number.isFinite(Number(match.minute))
      ? Math.max(0, Math.min(90, Number(match.minute)))
      : 0;
    const scoreFor = Number.isFinite(Number(match.scoreFor)) ? Number(match.scoreFor) : 0;
    const scoreAgainst = Number.isFinite(Number(match.scoreAgainst)) ? Number(match.scoreAgainst) : 0;
    const goalDifference = Math.abs(scoreFor - scoreAgainst);
    const closeMatchFactor = goalDifference <= 1 ? 1 : goalDifference === 2 ? 0.6 : 0.25;
    const urgencyFactor = scoreFor < scoreAgainst ? 1.1 : scoreFor === scoreAgainst ? 1 : 0.75;
    const latePressure = Math.max(0, Math.min(1, (minute - 68) / 22)) * closeMatchFactor * urgencyFactor;
    const competitionPressure = (match.derby ? 0.14 : 0) + (match.competition === "cup" ? 0.16 : 0);
    const crowdPressure = Math.max(0, Math.min(1, (atmosphere - 50) / 45));
    return Math.max(0, Math.min(1, crowdPressure * 0.55 + latePressure * 0.35 + competitionPressure));
  }

  function startingMatchConfidence({
    morale = 65,
    form = 72,
    stress = 50,
    composure = 50,
    coachTrust = 50,
    fanSupport = 50,
    previousConfidence = null,
    random = Math.random
  } = {}) {
    const levels = [65, 70, 75, 80, 85];
    const contextualConfidence = 75 +
      (boundedStat(morale) - 65) * 0.12 +
      (boundedStat(form) - 72) * 0.09 -
      (boundedStat(stress) - 50) * 0.1 +
      (boundedStat(composure) - 50) * 0.07 +
      (boundedStat(coachTrust) - 50) * 0.04 +
      (boundedStat(fanSupport) - 50) * 0.025;
    const sample = Number(random());
    const variation = (Math.max(0, Math.min(1 - Number.EPSILON, Number.isFinite(sample) ? sample : 0.5)) - 0.5) * 10;
    const target = Math.max(65, Math.min(85, contextualConfidence + variation));
    let confidence = levels.reduce((closest, level) =>
      Math.abs(level - target) < Math.abs(closest - target) ? level : closest
    );
    if (confidence === previousConfidence) {
      const index = levels.indexOf(confidence);
      const alternatives = [levels[index - 1], levels[index + 1]].filter(Number.isFinite);
      confidence = alternatives[Math.floor(Math.max(0, Math.min(1 - Number.EPSILON, sample)) * alternatives.length)];
    }
    return confidence;
  }

  function psychologicalScoringMultiplier({
    confidence = 50,
    stress = 50,
    morale = 65,
    composure = 50,
    pressure = 0,
    coachTrust = 50,
    fanSupport = 50,
    mediaAttention = 0,
    personality = ""
  } = {}) {
    const safeConfidence = boundedStat(confidence);
    const safeStress = boundedStat(stress);
    const safeMorale = boundedStat(morale);
    const safeComposure = boundedStat(composure);
    const safePressure = Math.max(0, Math.min(1,
      (Number.isFinite(Number(pressure)) ? Number(pressure) : 0) + boundedStat(mediaAttention) / 100 * 0.12));
    let stressSensitivity = 1.25 - safeComposure / 200;
    if (personality === "Disiplinli") stressSensitivity *= 0.86;
    else if (personality === "Agresif") stressSensitivity *= 1.08;
    else if (personality === "Kibirli" && safeConfidence >= 80) stressSensitivity *= 1.12;
    const adjustment =
      ((safeConfidence - 50) / 50) * 0.018 +
      ((safeMorale - 65) / 65) * 0.01 -
      ((safeStress - 50) / 50) * safePressure * stressSensitivity * 0.02 +
      ((boundedStat(coachTrust) - 50) / 50) * 0.006 +
      ((boundedStat(fanSupport) - 50) / 50) * 0.004;
    return 1 + Math.max(-0.04, Math.min(0.03, adjustment));
  }

  function applyPsychologicalScoringModifier(chance, psychology) {
    const safeChance = Number.isFinite(chance) ? Math.max(0, chance) : 0;
    return Math.max(0.02, Math.min(1, safeChance * psychologicalScoringMultiplier(psychology)));
  }

  function scoringOpportunityMultiplier({
    effect = "",
    scenarioId = "",
    shotQuality,
    opponentDefense = 60,
    opponentStrength = 60,
    teamChemistry = 50,
    position = "",
    assist = false
  } = {}) {
    const scenario = String(scenarioId || "").toLowerCase();
    if (/penalty|goalline/.test(scenario)) return 1;

    let multiplier = 1;
    if (shotQuality !== undefined && shotQuality !== null && Number.isFinite(Number(shotQuality))) {
      multiplier *= 0.82 + boundedStat(shotQuality) / 100 * 0.36;
    } else if (/longshot|long-shot|free-kick/.test(scenario)) {
      multiplier *= scenario.includes("free-kick") ? 0.85 : 0.72;
    } else if (/selfish|rebound|counter|open-goal|box-entry|one-on-one(?!-angle)/.test(scenario)) {
      multiplier *= 1.12;
    }
    if (/angle|tight-angle/.test(scenario)) multiplier *= 0.88;
    if (/volley|header/.test(scenario)) multiplier *= 0.9;
    if (effect === "power" && !/penalty|free-kick|longshot/.test(scenario)) multiplier *= 0.96;

    const defense = boundedStat(
      (Number.isFinite(Number(opponentDefense)) ? Number(opponentDefense) : 60) * 0.65 +
      (Number.isFinite(Number(opponentStrength)) ? Number(opponentStrength) : 60) * 0.35
    );
    multiplier *= Math.max(0.88, Math.min(1.08, 1 + (60 - defense) * 0.0015));
    if (assist) multiplier *= Math.max(0.97, Math.min(1.03, 1 + (boundedStat(teamChemistry) - 50) * 0.0006));
    else if (["Santrafor", "Sağ Kanat", "Sol Kanat", "İkinci Forvet"].includes(position)) multiplier *= 1.03;
    else if (["Sağ Bek", "Sol Bek", "Stoper", "Sağ Kanat Bek", "Sol Kanat Bek"].includes(position)) multiplier *= 0.96;

    return Math.max(0.72, Math.min(1.24, multiplier));
  }

  function matchEnergyDrainPerMinute({ fatigue = 50, resilience = 50, mentality = "" } = {}) {
    const tacticalLoad = mentality === "attack" ? 0.035 : 0;
    const enduranceRelief = (boundedStat(resilience) - 50) * 0.00035;
    return Math.max(0.04, 0.07 + boundedStat(fatigue) / 900 + tacticalLoad - enduranceRelief);
  }

  function matchActionEnergyCost(effect, { fatigue = 50, resilience = 50, passType = "" } = {}) {
    const actionCosts = {
      pass: ["long", "cross", "through", "switch"].includes(passType) ? 0.3 : ["wall", "one-touch"].includes(passType) ? 0.23 : 0.16,
      hold: 0.08,
      finish: 0.3,
      power: 0.38,
      panenka: 0.22,
      dribble: 0.42,
      tackle: 0.45,
      block: 0.3,
      save: 0.3,
      sweep: 0.4
    };
    const baseCost = actionCosts[effect] || 0;
    const exertionMultiplier = Math.max(0.75, Math.min(1.25,
      1 + (boundedStat(fatigue) - 50) * 0.002 - (boundedStat(resilience) - 50) * 0.0015));
    return baseCost * exertionMultiplier;
  }

  function boundedMomentum(value) {
    return Number.isFinite(Number(value)) ? Math.max(-100, Math.min(100, Number(value))) : 0;
  }

  function evolveMatchDynamics({ momentum, confidence, successful, goalsFor = 0, goalsAgainst = 0 } = {}) {
    const scored = Math.max(0, Math.floor(Number(goalsFor) || 0));
    const conceded = Math.max(0, Math.floor(Number(goalsAgainst) || 0));
    return {
      momentum: boundedMomentum(boundedMomentum(momentum) + (successful ? 8 : -7) + scored * 12 - conceded * 14),
      confidence: Math.round(boundedStat(boundedStat(confidence) + (successful ? 2 : -3) + scored * 5 - conceded * 4))
    };
  }

  function matchDecisionModifier({ momentum, confidence, effect } = {}) {
    const safeMomentum = boundedMomentum(momentum);
    const safeConfidence = boundedStat(confidence);
    const riskyEffect = ["dribble", "power", "panenka", "tackle"].includes(effect);
    const overconfidencePenalty = riskyEffect ? Math.max(0, safeConfidence - 85) * 0.002 : 0;
    return Math.max(-0.14, Math.min(0.1,
      safeMomentum * 0.0005 + (safeConfidence - 50) * 0.00035 - overconfidencePenalty));
  }

  function applyMomentumToScoringChance(chance, momentum, maximumChance) {
    const maximum = Number.isFinite(maximumChance) ? Math.max(0, maximumChance) : 1;
    const safeChance = Number.isFinite(chance) ? Math.max(0, chance) : 0;
    return Math.max(0, Math.min(maximum, safeChance * (1 + boundedMomentum(momentum) * 0.0005)));
  }

  function matchActionRatingModifier(match = {}, position = "") {
    const count = key => Math.max(0, Math.min(10, Math.floor(Number(match[key]) || 0)));
    let modifier = 0;
    if (position === "Kaleci") {
      modifier = count("saves") * 0.08 + count("penaltiesSaved") * 0.12 - count("scoreAgainst") * 0.04;
    } else if (["Sağ Bek", "Sol Bek", "Stoper", "Sağ Kanat Bek", "Sol Kanat Bek"].includes(position)) {
      modifier = count("tackles") * 0.055 + count("interceptions") * 0.045 +
        count("blocks") * 0.035 - count("tacklesFailed") * 0.02;
    } else if (["Ön Libero", "Merkez Orta Saha", "Ofansif Orta Saha"].includes(position)) {
      modifier = count("passesCompleted") * 0.01 + count("keyPasses") * 0.06 +
        count("tackles") * 0.03 + count("interceptions") * 0.035 - count("passesFailed") * 0.015;
    } else if (["Sağ Kanat", "Sol Kanat", "Santrafor", "İkinci Forvet"].includes(position)) {
      modifier = count("shotsOnTarget") * 0.05 + count("dribblesCompleted") * 0.04 +
        count("keyPasses") * 0.025 - count("dribblesFailed") * 0.025;
    }
    return Math.max(-0.25, Math.min(0.4, modifier));
  }

  function expectedCriticalMomentCount({
    teamStrength = 60,
    opponentStrength = 60,
    playerAbility = 50,
    energy = 50,
    projectedGoals = 2,
    mentality = "balanced",
    minutesAvailable = 90
  } = {}) {
    const ownStrength = Number.isFinite(Number(teamStrength)) ? Number(teamStrength) : 60;
    const rivalStrength = Number.isFinite(Number(opponentStrength)) ? Number(opponentStrength) : 60;
    const ability = Math.max(0, Math.min(100, Number(playerAbility) || 0));
    const readiness = Math.max(0, Math.min(100, Number(energy) || 0));
    const goals = Math.max(0, Math.min(10, Number(projectedGoals) || 0));
    const minutes = Math.max(0, Math.min(90, Number(minutesAvailable) || 0));
    const teamEdge = Math.max(-1.5, Math.min(1.5, (ownStrength - rivalStrength) / 20));
    const playerEdge = (ability - 50) / 50;
    const tacticalTempo = mentality === "attack" ? 0.4 :
      mentality === "controlled" ? 0.12 :
        mentality === "defend" ? -0.3 : 0;
    const energyTempo = ((readiness - 50) / 50) * 0.3;
    const goalTempo = Math.min(0.8, goals * 0.18);
    const participation = 0.4 + 0.6 * (minutes / 90);
    const expected = (3 + teamEdge * 0.75 + playerEdge * 0.65 + tacticalTempo +
      energyTempo + goalTempo) * participation;
    return Math.max(1, Math.min(7, expected));
  }

  function sampleCriticalMomentCount(options = {}, random = Math.random) {
    const expected = expectedCriticalMomentCount(options);
    const sample = Number(random());
    const variation = (Number.isFinite(sample) ? Math.max(0, Math.min(1, sample)) : 0.5) * 2 - 1;
    return Math.max(1, Math.min(7, Math.round(expected + variation)));
  }

  function simulateEconomyBalance({ seasons = 10, startingMoney = 6000, salary = 4500, rating = 68, random = Math.random } = {}) {
    const seasonCount = Math.max(1, Math.min(20, Math.floor(Number(seasons) || 10)));
    let money = Math.max(0, Number(startingMoney) || 0);
    let currentRating = Math.max(40, Math.min(99, Number(rating) || 68));
    const history = [];
    for (let season = 1; season <= seasonCount; season++) {
      const performance = Number(random());
      const safePerformance = Number.isFinite(performance) ? Math.max(0, Math.min(1, performance)) : 0.5;
      const weeklyIncome = Math.max(0, Number(salary) || 0) * 34;
      const performanceBonus = safePerformance > 0.62 ? 1600 : safePerformance > 0.35 ? 700 : 0;
      const weeklyExpenses = 1200 + (season > 3 ? 350 : 0);
      const investmentIncome = money > 250000 ? 4000 : money > 100000 ? 1800 : 0;
      money = Math.max(0, money + weeklyIncome + performanceBonus + investmentIncome - weeklyExpenses * 34);
      currentRating = Math.max(45, Math.min(99, currentRating + (safePerformance - 0.5) * 1.8));
      history.push({ season, money: Math.round(money), rating: Number(currentRating.toFixed(1)) });
    }
    return { seasons: seasonCount, money: Math.round(money), rating: Number(currentRating.toFixed(1)), history };
  }
  function simulatePenaltyConversions({ attempts = 1000, conversionRate = 0.76, random = Math.random } = {}) {
    const count = Math.max(1, Math.min(10000, Math.floor(Number(attempts) || 1000)));
    const rate = Math.max(0, Math.min(1, Number(conversionRate) || 0));
    let goals = 0;
    for (let attempt = 0; attempt < count; attempt++) {
      const sample = Number(random());
      if (Number.isFinite(sample) && sample < rate) goals++;
    }
    return { attempts: count, goals, rate: goals / count };
  }
  function simulateChampionshipOdds({ seasons = 100, teamStrength = 90, opponentStrength = 80, random = Math.random } = {}) {
    const seasonCount = Math.max(1, Math.min(1000, Math.floor(Number(seasons) || 100)));
    let championships = 0;
    for (let season = 0; season < seasonCount; season++) {
      const strengths = [Number(teamStrength) || 90];
      for (let team = 1; team < 20; team++) {
        const variation = (Number(random()) - 0.5) * 8;
        strengths.push(Math.max(35, Math.min(99, (Number(opponentStrength) || 80) + variation)));
      }
      const points = Array(20).fill(0);
      for (let home = 0; home < 20; home++) {
        for (let away = home + 1; away < 20; away++) {
          const first = simulateMatch(`Team ${home}`, `Team ${away}`, {
            random,
            homeStrength: strengths[home],
            awayStrength: strengths[away]
          });
          if (first.homeScore > first.awayScore) points[home] += 3;
          else if (first.homeScore === first.awayScore) { points[home]++; points[away]++; }
          else points[away] += 3;
          const second = simulateMatch(`Team ${away}`, `Team ${home}`, {
            random,
            homeStrength: strengths[away],
            awayStrength: strengths[home]
          });
          if (second.homeScore > second.awayScore) points[away] += 3;
          else if (second.homeScore === second.awayScore) { points[away]++; points[home]++; }
          else points[home] += 3;
        }
      }
      const teamPoints = points[0];
      if (points.every((value, index) => index === 0 || value < teamPoints)) championships++;
    }
    return {
      seasons: seasonCount,
      championships,
      championshipRate: championships / seasonCount
    };
  }

  function playerScoringChance({
    skill,
    relevantRating,
    form,
    energy,
    fatigue,
    assist = false,
    psychology,
    opportunity
  } = {}) {
    const quality = boundedStat(skill) * 0.65 +
      boundedStat(relevantRating) * 0.2 +
      boundedStat(form) * 0.15;
    const qualityMultiplier = 0.55 + quality / 100 * 0.9;
    const readinessMultiplier = Math.max(0.75, Math.min(1.05,
      0.9 + (boundedStat(energy) - boundedStat(fatigue)) / 1000));
    const baseChance = assist ? 0.09 : 0.11;
    const maximumChance = assist ? 0.18 : 0.2;
    const opportunityMultiplier = scoringOpportunityMultiplier({ ...opportunity, assist });
    const psychologyMultiplier = psychologicalScoringMultiplier(psychology);
    return Math.max(0.02, Math.min(maximumChance,
      baseChance * qualityMultiplier * readinessMultiplier * opportunityMultiplier * psychologyMultiplier));
  }

  function playerConcessionChance({ skill, relevantRating, form, energy, fatigue } = {}) {
    const quality = boundedStat(skill) * 0.55 +
      boundedStat(relevantRating) * 0.3 +
      boundedStat(form) * 0.15;
    const defensiveMultiplier = 1.5 - quality / 100;
    const pressureMultiplier = Math.max(0.75, Math.min(1.4,
      1 + (boundedStat(fatigue) - boundedStat(energy)) / 200));
    return Math.max(0.015, Math.min(0.15, 0.08 * defensiveMultiplier * pressureMultiplier));
  }

  function simulateMatch(homeTeam, awayTeam, options = {}) {
    const random = typeof options.random === "function" ? options.random : Math.random;
    const homeStrength = Number.isFinite(options.homeStrength)
      ? options.homeStrength
      : teamStrength(homeTeam, options.homeTier);
    const awayStrength = Number.isFinite(options.awayStrength)
      ? options.awayStrength
      : teamStrength(awayTeam, options.awayTier);
    return {
      homeScore: sampleGoals(expectedGoals(homeStrength, awayStrength, true, options.homeForm, options.homeTacticalBonus), random),
      awayScore: sampleGoals(expectedGoals(awayStrength, homeStrength, false, options.awayForm, options.awayTacticalBonus), random),
      homeStrength,
      awayStrength
    };
  }

  function createRoundRobinFixtures(teams, random = Math.random) {
    const rotation = [...teams];
    for (let index = rotation.length - 1; index > 0; index--) {
      const sample = Number(random());
      const safeSample = Number.isFinite(sample) ? Math.max(0, Math.min(1 - Number.EPSILON, sample)) : 0.5;
      const swapIndex = Math.floor(safeSample * (index + 1));
      [rotation[index], rotation[swapIndex]] = [rotation[swapIndex], rotation[index]];
    }
    if (rotation.length % 2) rotation.push(null);

    const firstHalf = [];
    for (let round = 0; round < rotation.length - 1; round++) {
      const fixtures = [];
      for (let index = 0; index < rotation.length / 2; index++) {
        const home = rotation[index];
        const away = rotation[rotation.length - 1 - index];
        if (home && away) fixtures.push({ home, away, homeScore: null, awayScore: null });
      }
      firstHalf.push(fixtures);
      const fixed = rotation[0];
      const rest = rotation.slice(1);
      rest.unshift(rest.pop());
      rotation.splice(0, rotation.length, fixed, ...rest);
    }

    return firstHalf.concat(firstHalf.map(round => round.map(fixture => ({
      home: fixture.away,
      away: fixture.home,
      homeScore: null,
      awayScore: null
    }))));
  }

  function createGoalSchedule(goalsFor, goalsAgainst, options = {}) {
    const random = typeof options.random === "function" ? options.random : Math.random;
    const startMinute = Math.max(1, Math.min(90, Math.floor(Number(options.startMinute) || 1)));
    const endMinute = Math.max(startMinute, Math.min(90, Math.floor(Number(options.endMinute) || 90)));
    const minuteRange = endMinute - startMinute + 1;
    const schedule = [];

    for (const [side, count] of [["for", goalsFor], ["against", goalsAgainst]]) {
      const safeCount = Math.max(0, Math.min(12, Math.floor(Number(count) || 0)));
      for (let index = 0; index < safeCount; index++) {
        const sample = Number(random());
        const normalizedSample = Number.isFinite(sample) ? Math.max(0, Math.min(1 - Number.EPSILON, sample)) : 0.5;
        schedule.push({ side, minute: startMinute + Math.floor(normalizedSample * minuteRange) });
      }
    }

    return schedule.sort((a, b) => a.minute - b.minute || a.side.localeCompare(b.side));
  }

  return {
    teamStrength,
    evolveTeamStrength,
    expectedGoals,
    simulateMatch,
    createRandom,
    createRoundRobinFixtures,
    createGoalSchedule,
    playerScoringChance,
    playerConcessionChance,
    matchPressureLevel,
    startingMatchConfidence,
    psychologicalScoringMultiplier,
    applyPsychologicalScoringModifier,
    scoringOpportunityMultiplier,
    matchEnergyDrainPerMinute,
    matchActionEnergyCost,
    matchActionRatingModifier,
    expectedCriticalMomentCount,
    sampleCriticalMomentCount,
    evolveMatchDynamics,
    matchDecisionModifier,
    applyMomentumToScoringChance,
    simulateEconomyBalance,
    simulatePenaltyConversions,
    simulateChampionshipOdds
  };
});

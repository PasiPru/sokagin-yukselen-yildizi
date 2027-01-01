const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");
const checks = [];

function check(name, condition) {
  checks.push({ name, ok: Boolean(condition) });
}

const html = read("index.html");
const js = read("app.js");
const careerData = read("career-data.js");
const matchData = read("match-data.js");
const css = read("style.css");
const sw = read("sw.js");
const server = read("server.js");
const netlify = read("netlify.toml");
const manifest = JSON.parse(read("manifest.webmanifest"));
const packageMetadata = JSON.parse(read("package.json"));
const leagueSimulation = require("../league-simulation");
const cupCompetition = require("../cup-competition");
const investmentSimulation = require("../investment-simulation");
const careerDataModule = require("../career-data");
const matchDataModule = require("../match-data");
const scenarioBeforeMatch = careerDataModule.createScenarioState("wonderkid");
const scenarioAfterStrongMatch = careerDataModule.updateScenarioAfterMatch(
  scenarioBeforeMatch,
  { rating: 8.2, scoreFor: 2, scoreAgainst: 1, goals: 1 },
  "wonderkid"
);
const scenarioAfterPoorMatch = careerDataModule.updateScenarioAfterMatch(
  scenarioBeforeMatch,
  { rating: 5.5, scoreFor: 0, scoreAgainst: 2 },
  "wonderkid"
);
const mismatchedScenario = careerDataModule.normalizeScenarioState(
  { profileId: "broken-captain", path: "early-risk", pressure: 120, scoutInterest: -5 },
  "wonderkid"
);
const playerFixtureFunctions = js.slice(
  js.indexOf("function simulateLeagueScore("),
  js.indexOf("function scheduleTeamGoals(")
);
const simulateFirstFixture = careerSeed => {
  const context = {
    state: {
      careerSeed,
      randomSeed: careerSeed,
      season: 1,
      week: 1,
      proTier: 4,
      mentality: "balanced",
      stats: { form: 70, energy: 92, skill: 66 }
    },
    CLUB_DETAILS_BY_NAME: {
      Galatasaray: { tier: 4 },
      Trabzonspor: { tier: 4 }
    },
    LeagueSimulation: leagueSimulation,
    currentClub: () => "Galatasaray",
    currentRound: () => 1,
    teamBaseName: name => name,
    getTeamStrength: name => name === "Galatasaray" ? 90 : 84
  };
  vm.runInNewContext(`${playerFixtureFunctions}
this.simulateFirstFixture = simulatePlayerFixture;`, context);
  return context.simulateFirstFixture("Trabzonspor", true, {
    home: "Galatasaray",
    away: "Trabzonspor"
  });
};
const firstCareerFixtureResults = Array.from({ length: 20 }, (_, index) =>
  simulateFirstFixture(17001 + index * 7919)
);
const firstMatchScoreVariety = new Set(firstCareerFixtureResults.map(result =>
  `${result.scoreFor}-${result.scoreAgainst}`
)).size;
const sameCareerFixture = simulateFirstFixture(912345);
const repeatedSameCareerFixture = simulateFirstFixture(912345);
const matchRatingFunctions = `${js.slice(js.indexOf("function gameRandom()"), js.indexOf("function shuffleArray("))}
${js.slice(js.indexOf("function calculateMatchRating("), js.indexOf("function finishMatch("))}`;
const calculateCareerMatchRating = (seed, match) => {
  const context = {
    state: {
      randomSeed: seed,
      position: "Santrafor",
      stats: { fatigue: 0, form: 72 },
      equipped: {},
      activePerk: null
    },
    POSITION_ROLES: matchDataModule.POSITION_ROLES,
    LeagueSimulation: leagueSimulation,
    clamp: (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value)),
    getItem: () => null,
    equippedSupportBonus: () => 0
  };
  vm.runInNewContext(`${matchRatingFunctions}
this.calculateRating = calculateMatchRating;`, context);
  return context.calculateRating(match, 90);
};
const baselineRatingMatch = {
  goals: 0,
  assists: 0,
  scoreFor: 1,
  scoreAgainst: 0,
  mentality: "balanced",
  shotsOnTarget: 0,
  dribblesCompleted: 0,
  dribblesFailed: 0
};
const poorPerformanceRating = calculateCareerMatchRating(912345, baselineRatingMatch);
const strongPerformanceRating = calculateCareerMatchRating(912345, {
  ...baselineRatingMatch,
  shotsOnTarget: 3,
  dribblesCompleted: 3,
  keyPasses: 2
});
const firstMatchRatings = Array.from({ length: 20 }, (_, index) =>
  calculateCareerMatchRating(17001 + index * 7919, baselineRatingMatch)
);
const firstMatchRatingVariety = new Set(firstMatchRatings).size;
const strongMatchProfile = {
  teamStrength: 95,
  opponentStrength: 65,
  playerAbility: 90,
  energy: 90,
  projectedGoals: 5,
  mentality: "attack",
  minutesAvailable: 90
};
const weakMatchProfile = {
  teamStrength: 55,
  opponentStrength: 85,
  playerAbility: 40,
  energy: 30,
  projectedGoals: 1,
  mentality: "defend",
  minutesAvailable: 90
};
const balancedMatchProfile = { teamStrength: 60, opponentStrength: 60, playerAbility: 50, energy: 50, projectedGoals: 2 };
const strongExpectedMoments = leagueSimulation.expectedCriticalMomentCount(strongMatchProfile);
const weakExpectedMoments = leagueSimulation.expectedCriticalMomentCount(weakMatchProfile);
const strongerTeamExpectedMoments = leagueSimulation.expectedCriticalMomentCount({ ...balancedMatchProfile, teamStrength: 80 });
const moreSkilledPlayerExpectedMoments = leagueSimulation.expectedCriticalMomentCount({ ...balancedMatchProfile, playerAbility: 80 });
const successfulMatchMoment = leagueSimulation.evolveMatchDynamics({ momentum: 0, confidence: 50, successful: true });
const scoredMatchMoment = leagueSimulation.evolveMatchDynamics({ momentum: 0, confidence: 50, successful: true, goalsFor: 1 });
const concededMatchMoment = leagueSimulation.evolveMatchDynamics({ momentum: 0, confidence: 50, successful: false, goalsAgainst: 1 });
const boundedMatchMoment = leagueSimulation.evolveMatchDynamics({ momentum: 100, confidence: 100, successful: true, goalsFor: 12 });
const economyFive = leagueSimulation.simulateEconomyBalance({ seasons: 5, random: () => 0.7 });
const economyTen = leagueSimulation.simulateEconomyBalance({ seasons: 10, random: () => 0.7 });
const economyTwenty = leagueSimulation.simulateEconomyBalance({ seasons: 20, random: () => 0.7 });
const arsenalRoster = matchDataModule.createTeamRoster("Arsenal", 1);
const arsenalRosterAgain = matchDataModule.createTeamRoster("Arsenal", 1);
const galatasarayRoster = matchDataModule.createTeamRoster("Galatasaray", 1);
const lateTrailingDefenderChoices = matchDataModule.contextualMatchChoices(
  [{ title: "Pas ver", effect: "pass" }, { title: "Topu taşı", effect: "dribble" }],
  { minute: 84, scoreFor: 0, scoreAgainst: 1 },
  "Defans"
);
const lateLeadingKeeperChoices = matchDataModule.contextualMatchChoices(
  [{ title: "Kurtar", effect: "save" }, { title: "Çık", effect: "sweep" }],
  { minute: 86, scoreFor: 1, scoreAgainst: 0 },
  "Kaleci"
);
const passFollowUp = matchDataModule.createMatchFollowUp("pass", true, "Orta saha");
const turnoverFollowUp = matchDataModule.createMatchFollowUp("pass", false, "Kaleci");
const chemistryFollowUp = matchDataModule.createMatchFollowUp("pass", true, "Orta saha", {
  teamChemistry: 82,
  teammateName: "Nzo Costa"
});
const reboundFollowUp = matchDataModule.createMatchFollowUp("power", false, "Hücum", {
  result: "Kaleci şutu kurtardı"
});
const exhaustedChain = matchDataModule.createMatchFollowUp("pass", true, "Orta saha", { chainDepth: 2 });
const totalMatchScenarios = Object.values(matchDataModule.MATCH_SCENARIOS).reduce((total, scenarios) => total + scenarios.length, 0);
const teammateInteractionScenarios = Object.values(matchDataModule.MATCH_SCENARIOS)
  .flat()
  .filter(scenario => scenario.teamInteraction);
const basicInteractionContext = {
  role: "Orta saha",
  playerPassing: 50,
  playerVision: 50,
  playerDribbling: 50,
  playerShooting: 50,
  playerDefense: 50,
  playerPhysical: 50,
  playerRating: 65,
  playerEnergy: 60,
  playerFatigue: 0,
  playerForm: 50,
  teamChemistry: 50,
  teammateBond: 50,
  coachTrust: 50,
  opponentDefense: 60,
  opponentTactic: "balanced",
  teamTactic: "Dengeli",
  minutesAvailable: 90
};
const strongInteractionContext = {
  ...basicInteractionContext,
  playerPassing: 90,
  playerVision: 90,
  playerDribbling: 85,
  playerShooting: 85,
  playerDefense: 85,
  playerPhysical: 85,
  playerRating: 90,
  playerEnergy: 90,
  playerForm: 90,
  teamChemistry: 90,
  teammateBond: 90,
  coachTrust: 90,
  scoreDifference: -1,
  opponentDefense: 80,
  opponentTactic: "high-press",
  teamTactic: "Gegenpressing",
  mentality: "attack"
};
const interactionHistoryContext = {
  ...basicInteractionContext,
  previousDecisions: [
    { effect: "pass", passType: "through", success: true, teammateResponse: "responded" },
    { effect: "pass", passType: "wall", success: true, teammateResponse: "responded" },
    { effect: "pass", success: false, teammateResponse: "ignored" }
  ]
};
const interactionThroughFollowUp = matchDataModule.createMatchFollowUp("pass", true, "Orta saha", {
  teammateInteraction: true,
  passType: "through",
  teammateName: "Costa"
});
const interactionWallFollowUp = matchDataModule.createMatchFollowUp("pass", true, "Orta saha", {
  teammateInteraction: true,
  passType: "wall",
  teammateName: "Costa"
});
const interactionCrossFollowUp = matchDataModule.createMatchFollowUp("pass", true, "Hücum", {
  teammateInteraction: true,
  passType: "cross",
  teammateName: "Costa"
});
const interactionSwitchFollowUp = matchDataModule.createMatchFollowUp("pass", true, "Orta saha", {
  teammateInteraction: true,
  passType: "switch",
  teammateName: "Costa"
});
const interactionLongFollowUp = matchDataModule.createMatchFollowUp("pass", true, "Kaleci", {
  teammateInteraction: true,
  passType: "long",
  teammateName: "Costa"
});
const scheduleFunction = js.slice(js.indexOf("function createCriticalMomentSchedule("), js.indexOf("function createCriticalMomentSecondOffsets("));
const scheduleContext = { gameRandom: () => 0.5, criticalMinuteWeight: () => 1 };
vm.runInNewContext(`${scheduleFunction}\nthis.createSchedule = createCriticalMomentSchedule;`, scheduleContext);
const distributedMatchMoments = scheduleContext.createSchedule(10, 80, "balanced");
const createSeededMomentSchedule = seed => {
  let value = seed >>> 0;
  const context = {
    gameRandom: () => {
      value = (value * 1664525 + 1013904223) >>> 0;
      return value / 0x100000000;
    },
    criticalMinuteWeight: () => 1
  };
  vm.runInNewContext(`${scheduleFunction}\nthis.createSchedule = createCriticalMomentSchedule;`, context);
  return context.createSchedule(10, 80, "balanced");
};
const variedScheduleA = createSeededMomentSchedule(701);
const variedScheduleB = createSeededMomentSchedule(1701);
const variedScheduleGaps = variedScheduleA.slice(1).map((minute, index) => minute - variedScheduleA[index]);
const highlightTierFunctions = js.slice(
  js.indexOf("function matchDecisionTier("),
  js.indexOf("function withMatchDecisionTier(")
);
const tierContext = {
  state: { match: null },
  choiceProbabilityLabel: choice => `Full estimate for ${choice.title}`,
  calculateHighlightSuccessChance: () => 0.64
};
vm.runInNewContext(`${highlightTierFunctions}
this.getDecisionTier = matchDecisionTier;
this.getProbabilitySummary = compactChoiceProbabilityLabel;`, tierContext);
const shortDecisionTier = tierContext.getDecisionTier(
  { id: "routine-pass", minute: 32, choices: [{}, {}] },
  { minute: 32, scoreFor: 0, scoreAgainst: 0 }
);
const mediumDecisionTier = tierContext.getDecisionTier(
  { id: "mate-support", eventType: "teammate", minute: 38, choices: [{}, {}] },
  { minute: 38, scoreFor: 0, scoreAgainst: 0 }
);
const criticalPenaltyTier = tierContext.getDecisionTier(
  { id: "forward-penalty", minute: 30, choices: [{}, {}] },
  { minute: 30, scoreFor: 0, scoreAgainst: 0 }
);
const criticalLateMatchTier = tierContext.getDecisionTier(
  { id: "midfield-lead", minute: 86, choices: [{}, {}] },
  { minute: 86, scoreFor: 1, scoreAgainst: 1 }
);
const compactProbability = tierContext.getProbabilitySummary({ title: "Pas" }, "short");
const fullCriticalProbability = tierContext.getProbabilitySummary({ title: "Penaltı" }, "critical");
const momentTypesFunction = js.slice(js.indexOf("function createMatchMomentTypes("), js.indexOf("function selectInteractionTeammate("));
const momentTypesContext = { randomInt: minimum => minimum };
vm.runInNewContext(`${momentTypesFunction}\nthis.createMomentTypes = createMatchMomentTypes;`, momentTypesContext);
const mixedMomentTypes = momentTypesContext.createMomentTypes(12, 8);
const highlightFunctions = js.slice(js.indexOf("function matchDecisionTier("), js.indexOf("function applyMatchDiscipline("));
const teammateHighlightContext = {
  MATCH_SCENARIOS: matchDataModule.MATCH_SCENARIOS,
  LOW_ENERGY_SCENARIOS: [],
  MatchData: matchDataModule,
  POSITION_ROLES: matchDataModule.POSITION_ROLES,
  MAX_RECENT_HIGHLIGHTS: 100,
  gameRandom: () => 0,
  teamLabel: opponent => opponent,
  state: {
    position: "Santrafor",
    mentality: "balanced",
    player: { name: "Deneme" },
    stats: { form: 60, energy: 70 },
    coachTrust: 60,
    recentHighlightIds: [],
    recentHighlightSourceIds: [],
    match: {
      currentMomentType: "teammate",
      teammateName: "Costa",
      teammatePosition: "Forvet",
      opponent: "Rakip",
      opponentPosition: "Defans",
      scoreFor: 0,
      scoreAgainst: 0,
      teamStrength: 60,
      opponentStrength: 60,
      teamChemistry: 60,
      playerRating: 70,
      playerRole: "Hücum",
      minute: 30,
      decisionHistory: [],
      usedHighlightIds: [],
      usedHighlightSourceIds: []
    }
  }
};
vm.runInNewContext(`${highlightFunctions}\nthis.buildHighlight = buildHighlight;`, teammateHighlightContext);
const teammateHighlight = teammateHighlightContext.buildHighlight(30, 70, "balanced");
const teammateMatchEvents = [teammateHighlight];
for (let index = 1; index < 14; index++) {
  teammateMatchEvents.push(teammateHighlightContext.buildHighlight(30 + index, 70, "balanced"));
}
const teammateMatchEventIds = teammateMatchEvents.map(event => event.id);
const teammateMatchSourceIds = teammateMatchEvents.map(event => event.sourceId || event.id);
const firstMatchEventIds = [...teammateHighlightContext.state.match.usedHighlightIds];
teammateHighlightContext.state.match = {
  currentMomentType: "teammate",
  teammateName: "Costa",
  teammatePosition: "Forvet",
  opponent: "Rakip",
  opponentPosition: "Defans",
  scoreFor: 0,
  scoreAgainst: 0,
  teamStrength: 60,
  opponentStrength: 60,
  teamChemistry: 60,
  playerRating: 70,
  playerRole: "Hücum",
  minute: 30,
  decisionHistory: [],
  usedHighlightIds: [],
  usedHighlightSourceIds: []
};
const nextMatchEventIds = Array.from({ length: 8 }, (_, index) =>
  teammateHighlightContext.buildHighlight(45 + index, 70, "balanced").id
);
const liveNarrativeFunctions = js.slice(
  js.indexOf("function addRareLiveMatchSurprise("),
  js.indexOf("function updateLiveMatchDisplay(")
);
const liveNarrativeContext = {
  state: {
    player: { name: "Deneme" },
    recentLiveCommentaryTexts: [],
    recentLiveSurpriseCategories: []
  },
  gameRandom: () => 0,
  randomInt: minimum => minimum,
  clamp: (value, minimum = 0, maximum = 100) => Math.max(minimum, Math.min(maximum, value)),
  formatMatchClock: () => "20:00",
  teamLabel: name => name,
  currentClub: () => "Takım",
  scheduleAutoSave: () => {}
};
vm.runInNewContext(`${liveNarrativeFunctions}
this.addLiveMatchCommentary = addLiveMatchCommentary;
this.addRareLiveMatchSurprise = addRareLiveMatchSurprise;`, liveNarrativeContext);
const liveCommentaryEvents = [];
const liveSurpriseCategories = [];
for (let matchIndex = 0; matchIndex < 2; matchIndex++) {
  const liveMatch = {
    minute: 20,
    clockSeconds: 20 * 60,
    momentum: 0,
    confidence: 50,
    scoreFor: 0,
    scoreAgainst: 0,
    weather: "Açık",
    nextSurpriseMinute: 0,
    liveCommentaryHistory: [],
    liveSurpriseHistory: [],
    log: []
  };
  for (let eventIndex = 0; eventIndex < 8; eventIndex++) {
    liveNarrativeContext.addLiveMatchCommentary(liveMatch);
    liveCommentaryEvents.push(liveMatch.log[0].text);
  }
  liveNarrativeContext.addRareLiveMatchSurprise(liveMatch);
  liveSurpriseCategories.push(liveMatch.liveSurpriseHistory[0]);
}
const forwardActionModifier = leagueSimulation.matchActionRatingModifier({
  shotsOnTarget: 2,
  dribblesCompleted: 3,
  dribblesFailed: 1
}, "Santrafor");
const midfielderActionModifier = leagueSimulation.matchActionRatingModifier({
  passesCompleted: 12,
  keyPasses: 2,
  passesFailed: 1
}, "Merkez Orta Saha");
const goalkeeperActionModifier = leagueSimulation.matchActionRatingModifier({
  saves: 3,
  penaltiesSaved: 1
}, "Kaleci");
const lowResilienceEnergyDrain = leagueSimulation.matchEnergyDrainPerMinute({
  fatigue: 50, resilience: 20, mentality: "attack"
});
const highResilienceEnergyDrain = leagueSimulation.matchEnergyDrainPerMinute({
  fatigue: 50, resilience: 90, mentality: "attack"
});
const highEffortEnergyCost = leagueSimulation.matchActionEnergyCost("dribble", { fatigue: 80, resilience: 40 });
const lowEffortEnergyCost = leagueSimulation.matchActionEnergyCost("hold", { fatigue: 80, resilience: 40 });
const longPassEnergyCost = leagueSimulation.matchActionEnergyCost("pass", { passType: "long" });
const safePassEnergyCost = leagueSimulation.matchActionEnergyCost("pass", { passType: "safe" });
const criticalScoringFunction = js.slice(js.indexOf("function playerMatchComposure()"), js.indexOf("function criticalConcessionChance("));
const calculatePlayerScoringChance = options => {
  const stats = {
    skill: 65,
    speed: 65,
    mental: 65,
    form: 70,
    energy: 80,
    fatigue: 15,
    morale: 65,
    stress: 50,
    ...options.stats
  };
  const match = {
    highlight: {
      id: options.scenarioId || "forward-selfish",
      minute: options.minute ?? 45,
      choices: [{ effect: options.effect || "finish", shotQuality: options.shotQuality }]
    },
    momentum: options.momentum ?? 0,
    confidence: options.confidence ?? 50,
    atmosphere: options.atmosphere ?? 50,
    derby: options.derby ?? false,
    competition: options.competition || "league",
    scoreFor: options.scoreFor ?? 0,
    scoreAgainst: options.scoreAgainst ?? 0,
    opponentDefense: options.opponentDefense ?? 60,
    opponentStrength: options.opponentStrength ?? 60,
    teamChemistry: options.teamChemistry ?? 50
  };
  const context = {
    state: {
      start: "wonderkid",
      careerScenario: careerDataModule.createScenarioState("wonderkid"),
      stats: { ...stats, fame: options.mediaAttention ?? 0 },
      match,
      coachTrust: options.coachTrust ?? 50,
      fanLove: options.fanSupport ?? 50,
      position: options.position || "Santrafor",
      personality: options.personality || "Mütevazı",
      storyTraits: { composure: options.composure ?? 70 }
    },
    LeagueSimulation: leagueSimulation,
    activeCareerScenarioProfile: () => careerDataModule.getScenarioProfile("wonderkid"),
    activeCareerScenarioPath: () => ({}),
    PLAYER_PENALTY_CONVERSION_RATE: 0.76,
    GOALLINE_SAVE_CHANCE: 0.16,
    clamp: (value, minimum = 0, maximum = 100) => Math.max(minimum, Math.min(maximum, value))
  };
  vm.runInNewContext(`${criticalScoringFunction}
this.calculateChance = criticalScoringChance;`, context);
  return context.calculateChance(options.effect || "finish", match, match.highlight.choices[0]);
};
const neutralShotChance = calculatePlayerScoringChance({});
const confidentShotChance = calculatePlayerScoringChance({
  confidence: 100,
  atmosphere: 95,
  derby: true,
  minute: 88,
  stats: { stress: 10, morale: 100 },
  composure: 90,
  personality: "Disiplinli"
});
const pressuredShotChance = calculatePlayerScoringChance({
  confidence: 0,
  atmosphere: 95,
  derby: true,
  competition: "cup",
  minute: 88,
  scoreAgainst: 1,
  stats: { stress: 100, morale: 35 },
  composure: 35,
  personality: "Agresif"
});
const trustedShotChance = calculatePlayerScoringChance({ coachTrust: 95, fanSupport: 95 });
const unsupportedShotChance = calculatePlayerScoringChance({ coachTrust: 20, fanSupport: 20 });
const highSpotlightShotChance = calculatePlayerScoringChance({
  atmosphere: 95, derby: true, minute: 88, scoreAgainst: 1,
  stats: { stress: 90 }, mediaAttention: 100
});
const lowSpotlightShotChance = calculatePlayerScoringChance({
  atmosphere: 95, derby: true, minute: 88, scoreAgainst: 1,
  stats: { stress: 90 }, mediaAttention: 0
});
const closeShotChance = calculatePlayerScoringChance({ scenarioId: "forward-selfish" });
const distantShotChance = calculatePlayerScoringChance({ scenarioId: "forward-longshot", effect: "power" });
const tougherOpponentShotChance = calculatePlayerScoringChance({ opponentDefense: 90, opponentStrength: 92 });
const strongerPlayerShotChance = calculatePlayerScoringChance({ stats: { skill: 90, speed: 88, energy: 95, fatigue: 5, form: 90 } });
const weakerPlayerShotChance = calculatePlayerScoringChance({ stats: { skill: 25, speed: 30, energy: 35, fatigue: 65, form: 40 } });
const variedShotOutcomes = Array.from({ length: 64 }, (_, index) =>
  leagueSimulation.createRandom(index + 1)() < closeShotChance
);
const emotionalPenaltyChance = calculatePlayerScoringChance({
  scenarioId: "forward-penalty",
  confidence: 100,
  stats: { morale: 100, stress: 10 },
  composure: 85
});
const calmMatchPressure = leagueSimulation.matchPressureLevel({ atmosphere: 50, minute: 30 });
const highMatchPressure = leagueSimulation.matchPressureLevel({
  atmosphere: 95, minute: 88, scoreFor: 0, scoreAgainst: 1, derby: true, competition: "cup"
});
const lowHistoryConfidence = leagueSimulation.startingMatchConfidence({
  morale: 40, form: 45, stress: 85, composure: 35, coachTrust: 25, fanSupport: 30, random: () => 0.5
});
const highHistoryConfidence = leagueSimulation.startingMatchConfidence({
  morale: 85, form: 90, stress: 20, composure: 85, coachTrust: 90, fanSupport: 90, random: () => 0.5
});
const variedStartingConfidence = [0.1, 0.5, 0.9, 0.3, 0.7].reduce((history, sample) => {
  const previousConfidence = history[history.length - 1] ?? null;
  history.push(leagueSimulation.startingMatchConfidence({
    morale: 65, form: 72, stress: 50, composure: 50, coachTrust: 50, fanSupport: 50,
    previousConfidence, random: () => sample
  }));
  return history;
}, []);
const championshipOdds = leagueSimulation.simulateChampionshipOdds({ seasons: 100, teamStrength: 92, opponentStrength: 78, random: () => 0.7 });
let penaltySampleIndex = 0;
const penalty1000 = leagueSimulation.simulatePenaltyConversions({
  attempts: 1000,
  conversionRate: 0.76,
  random: () => (penaltySampleIndex++ % 100) / 100
});
const prestigeProfile = js.slice(js.indexOf("function leaguePrestigeProfile()"), js.indexOf("function careerStarRating()"));
const deleteCareer = js.slice(js.indexOf("function deleteCareerSlotConfirmed"), js.indexOf("function openCareerManager"));
const saveFunction = js.slice(js.indexOf("function save()"), js.indexOf("function load()"));
const actionEnergyFunction = js.slice(js.indexOf("function applyMatchActionEnergyCost("), js.indexOf("function resolveHighlight(index)"));
const resolveHighlightFunction = `${actionEnergyFunction}
${js.slice(js.indexOf("function resolveHighlight(index)"), js.indexOf("function applyLeagueFame"))}`;
const recentFormFunction = js.slice(js.indexOf("function updateRecentForm("), js.indexOf("function finishMatch()"));
const runRecentForm = ratings => {
  const context = {
    state: { stats: { form: 70 }, recentMatchRatings: [] },
    clamp: (value, minimum = 0, maximum = 100) => Math.max(minimum, Math.min(maximum, value))
  };
  vm.runInNewContext(`${recentFormFunction}
this.updateRecentForm = updateRecentForm;`, context);
  ratings.forEach(rating => context.updateRecentForm(rating));
  return context.state;
};
const strongRecentForm = runRecentForm([9, 9, 9, 9, 9, 9, 9]);
const improvingRecentForm = runRecentForm([5, 5, 5, 9]);
const poorRecentForm = runRecentForm([5, 5, 5]);
const singleMatchForm = runRecentForm([10]);
const squadRoleFunction = js.slice(js.indexOf("function currentSquadRole()"), js.indexOf("function teammateBondAverage()"));
const getSquadRole = form => {
  const context = {
    state: {
      pro: true,
      professionalAcademy: false,
      contract: {},
      coachTrust: 88,
      stats: { form, energy: 80, fatigue: 10 }
    },
    teammateBondAverage: () => 55
  };
  vm.runInNewContext(`${squadRoleFunction}
this.getSquadRole = currentSquadRole;`, context);
  return context.getSquadRole();
};
const simulateResolvedPlayerAction = effect => {
  const context = {
    state: {
      position: "Santrafor",
      start: "wonderkid",
      mentality: "balanced",
      activePerk: null,
      captain: false,
      returnFear: false,
      player: { name: "Deneme" },
      stats: {
        skill: 65, morale: 65, fatigue: 0, energy: 80, mental: 70, speed: 70,
        streetRating: 60, form: 70, resilience: 75, stress: 50, chem: 60
      },
      storyTraits: {},
      teammates: [],
      match: {
        highlight: { id: "test-scenario", minute: 30, choices: [{ title: "Test", effect, passType: "safe" }] },
        clockSeconds: 30 * 60,
        scoreFor: 0,
        scoreAgainst: 0,
        teamScoreFor: 0,
        teamScoreAgainst: 0,
        goals: 0,
        assists: 0,
        goalMinutes: [],
        assistMinutes: [],
        momentum: 0,
        confidence: 50,
        teamChemistry: 60,
        riskChoices: 0,
        log: [],
        decisionHistory: [],
        momentIndex: 0,
        moments: [],
        playMode: "interactive",
        pendingChain: null
      }
    },
    POSITION_ROLES: matchDataModule.POSITION_ROLES,
    LeagueSimulation: leagueSimulation,
    MatchData: { createMatchFollowUp: () => null },
    teamLabel: name => name,
    gameRandom: () => 0,
    calculateHighlightSuccessChance: () => 1,
    matchScenarioId: highlight => highlight.id,
    recordOpponentMemory: () => false,
    incrementMatchStat: (match, key) => { match[key] = (Number(match[key]) || 0) + 1; },
    criticalScoringChance: () => 1,
    replaceScheduledTeamGoalWithPlayerGoal: () => false,
    playMatchCue: () => {},
    updateLiveMatchDynamics: () => {},
    matchDecisionTier: () => "short",
    adjustMatchCoachTrust: () => {},
    recordTeammateInteraction: () => "none",
    normalizeMatchStatistics: () => {},
    recordDecision: () => {},
    completeMatchTimeline: () => {},
    clamp: (value, minimum = 0, maximum = 100) => Math.max(minimum, Math.min(maximum, value)),
    formatMatchClock: () => "30:00"
  };
  vm.runInNewContext(`${resolveHighlightFunction}
this.resolveHighlight = resolveHighlight;`, context);
  context.resolveHighlight(0);
  return context.state.match;
};
const resolvedShotWithoutTeamGoal = simulateResolvedPlayerAction("finish");
const resolvedPassWithoutTeamGoal = simulateResolvedPlayerAction("pass");
const replaceScheduledGoalFunction = js.slice(js.indexOf("function replaceScheduledTeamGoalWithPlayerGoal("), js.indexOf("function matchMomentumBand("));
const showNextMatchMomentFunction = js.slice(js.indexOf("function showNextMatchMoment()"), js.indexOf("function configureMatchDecisionMoments("));
const goalReplacementContext = {};
vm.runInNewContext(
  `${replaceScheduledGoalFunction}\nthis.replaceScheduledGoal = replaceScheduledTeamGoalWithPlayerGoal;`,
  goalReplacementContext
);
const goalReplacementMatch = {
  teamScoreFor: 2,
  scoreFor: 0,
  teamGoalEvents: [
    { side: "for", minute: 25 },
    { side: "for", minute: 40 },
    { side: "against", minute: 50 }
  ],
  teamGoalEventIndex: 0
};
const playerGoalReplacedSchedule = goalReplacementContext.replaceScheduledGoal(goalReplacementMatch, 30);
const writeSaveSlots = js.slice(js.indexOf("function writeSaveSlots("), js.indexOf("function preserveBackupOnce("));
const finishMatchFunction = js.slice(js.indexOf("function finishMatch()"), js.indexOf("function generateBulletin("));
const careerRivalUpdateIndex = finishMatchFunction.indexOf("if (state.careerRival)");
const matchOutcomeIndex = finishMatchFunction.indexOf("const won = match.scoreFor > match.scoreAgainst;");
const matchResultIndex = finishMatchFunction.indexOf("state.lastResult = `${match.scoreFor}");

check("Geri bildirim Netlify formu tanımlı", html.includes('name="feedback"') && html.includes('data-netlify="true"'));
check("Geri bildirim Ayarlar'ın alt bağlantısı olarak ayrı pencere açıyor", html.includes('id="open-feedback"') && html.includes('id="feedback-dialog"'));
check("Silme ve sıfırlama için tüm kontrolleri olan oyun içi onay penceresi var", ["confirm-dialog", "confirm-title", "confirm-message", "confirm-accept", "confirm-cancel"].every(id => html.includes(`id="${id}"`)) && js.includes("showConfirmationDialog"));
check("Kariyer silme işlemlerinde tarayıcı confirm kullanılmıyor", !js.includes("window.confirm("));
check("Kariyer silme işleyicisi maç/sakatlık akışı içermiyor", !deleteCareer.includes("simulatePlayerFixture") && !deleteCareer.includes("state.injury"));
check("Kariyer yedeği sürüm ve 10 yuva biçimiyle doğrulanıyor", js.includes("function parseSaveBackup(") && js.includes("backup.format !== SAVE_BACKUP_FORMAT") && js.includes("backup.slots.length !== SAVE_SLOT_COUNT"));
check("Kariyer yedeğini içe aktarmadan önce onay alınıyor ve hata halinde geri alma deneniyor", js.includes('title: "Kariyer yedeğini içe aktar?"') && js.includes("writeSaveSlots(backup.slots)") && js.includes("restoreSaveStorageValue(ACTIVE_SLOT_KEY, previousActiveSlot)"));
check("Otomatik kayıt yalnızca aktif yuvayı ve kayıt revizyonunu yazıyor", saveFunction.includes("localStorage.setItem(slotKey") && saveFunction.includes("localStorage.setItem(SAVE_SLOTS_REVISION_KEY") && !saveFunction.includes("writeSaveSlots(slots)"));
check("Eski toplu kayıt biçimi güvenli biçimde yedeklenip yuva anahtarlarına taşınıyor", writeSaveSlots.includes("localStorage.getItem(SAVE_SLOTS_KEY)") && writeSaveSlots.includes("preserveBackupOnce(SAVE_MIGRATION_BACKUP_KEY") && writeSaveSlots.includes("localStorage.setItem(SAVE_SLOTS_REVISION_KEY"));
check("Sekmeler arası kayıt çakışması revizyon anahtarıyla izleniyor", js.includes('event.key !== SAVE_SLOTS_REVISION_KEY') && js.includes("storedRevision !== lastSavedSlotsRaw"));
check("Kalıcı depolama isteği Ayarlar'da kullanıcı eylemiyle başlatılıyor", html.includes('id="request-persistent-storage"') && js.includes("storage.persist()"));
check("Onay penceresi Escape ile kapanıyor", js.includes('event.key !== "Escape" || !confirmationDialog.open'));
check("Kayıt yüklemede başlangıç arketipi tekilleştiriliyor", js.includes("start: archetype") && js.includes("storyTraits: { ...defaults.storyTraits, ...savedTraits, archetype }"));
check("Başlangıç ekranındaki kadro rolü gerçek ilk 11 kuralıyla uyumlu", js.includes('starterStatus: start === "wonderkid" ? "İlk 11 başlangıcı"') && js.includes("brokenCaptainSmallClub ? \"Dönüş rotasyonu · ilk 11'e yakın\""));
check("Altın Çocuk ve Kırık Kaptan farklı önerilen kulüp rotaları ve tesis seviyeleriyle başlıyor", js.includes('const recommendedTier = start => start === "broken-captain" ? "3" : "4";') && js.includes("const startingClubFacilityLevel =") && js.includes("careerStartRoute: start === \"wonderkid\"") && js.includes("brokenCaptainSmallClub ? 72 : 52") && js.includes("customStartingClubChoice"));
check("Sezon hedefleri mevkiye göre üç pozisyon hedefi ve ödül akışı sunuyor", js.includes("function createSeasonObjectives()") && js.includes('id: "goals"') && js.includes('id: "assists"') && js.includes('id: "top-six"') && js.includes("objective.reward"));
check("Rakip karakteri yaş, mevki, kulüp ve sezon istatistikleriyle oluşuyor", js.includes("function ensureCareerRival()") && js.includes("careerRival") && js.includes("Özel maç: rakibinle karşılaşma") && js.includes("Rivalenle kıyas"));
check("Geri dönen olaylar 4-20 hafta veya sezonlar sonra takip kararlarıyla çalışıyor", js.includes("pendingStoryFollowUps") && js.includes("randomInt(4, 20)") && js.includes("seasons: followUp.seasons") && js.includes("family-followup") && js.includes("press-followup") && js.includes("club-followup"));
check("Önemli kararlar hafızaya alınıp sezon/emeklilik zaman çizelgesinde gösteriliyor", js.includes("function recordDecision") && js.includes("decisionMemory") && js.includes("function renderDecisionTimeline") && js.includes("Seni buraya getiren kararlar"));
check("Önemli olaya kadar ilerleme seçili haftalık planı otomatik uygulayıp önemli olayda duruyor", js.includes("function advanceToImportantEvent") && js.includes("Önemli olaya kadar ilerle") && js.includes("if (state.injury || state.transferOffer || state.storyEvent"));
check("Hızlı ilerleme maçın başladığı anda durup planı otomatik uygular", js.includes("if (!state.matchPlayed)") && js.includes("if (state.selectedPlan) applyPlan(state.selectedPlan)") && js.includes("Maçın başladığı ana geldin"));
check("Gereksiz ilk üç hafta rehberi kaldırıldı ve sezon kartı indirilebilir", !js.includes("İlk üç hafta rehberi") && !js.includes("data-dismiss-guide") && js.includes("function downloadSeasonCard") && js.includes("data-download-season-card"));
check("Handball ve son adam kartları güvenli/riskli seçenekleri farklı gol sonuçlarıyla ayırıyor", js.includes("Serbest vuruştan gol oldu") && js.includes("gol fırsatı kesin önlendi") && js.includes("Serbest vuruş riski"));
check("Oyun açıklamaları A takım başlangıcını ve üç arketipi doğru anlatıyor", html.includes("profesyonel kariyerine üç farklı hikâyeyle") && html.includes("Alt Lig Savaşçısı") && html.includes("61–65") && html.includes("Kırık Kaptan"));
check("Mobil okunabilirlik ana metin 14px ve küçük etiketler 12px olacak şekilde yükseltiliyor", css.includes("font-size: 14px") && css.includes("font-size: 12px"));
check("Penaltı ve çizgi kurtarışları ayrı gol oranıyla hesaplanıyor", js.includes("PLAYER_PENALTY_CONVERSION_RATE") && js.includes("GOALLINE_SAVE_CHANCE") && js.includes('scenarioId === "forward-penalty"') && js.includes('scenarioId === "defender-goalline"'));
check("Transfer kabulü sezon başlangıç ofsetini koruyor ve kilitli maç durumu ilerleme düğmesini açıyor", js.includes("Math.max(Number.isFinite(oldDomesticOffset)") && js.includes("Math.max(Number.isFinite(oldInternationalOffset)") && js.includes("Eski transfer kayıtlarında da devam etmek için"));
check("Simülasyon seçimi başarı × kazanç − risk puanından karar veriyor", js.includes("success * (0.55 + gain) - (1 - success) * risk"));
check("Canlı maçta market ve diğer sayfa işlemleri kilitli", js.includes("Canlı maç sürerken market işlemleri kilitli") && js.includes("Canlı maç sürerken ürün kullanamazsın") && js.includes("Canlı maç sürerken diğer sayfalara geçemezsin"));
check("Krampon satın alınınca otomatik kuşanılıyor ve maç raporu değerleri HTML güvenli yazılıyor", js.includes("if (item.kind === \"boot\") state.equipped.boot = id") && js.includes("<strong>${escapeHtml(item.value)}</strong>"));
check("Avrupa basın toplantısı careerStage international ile açılıyor ve emeklilik sorusu sezonda bir kez gösteriliyor", js.includes('state.careerStage !== "international"') && js.includes("retirementPromptSeason"));
check("Sarı kartlar sezon ve kariyer sayaçlarıyla ayrılıyor", js.includes("yellowCardsCareer") && js.includes("state.yellowCardsCareer ="));
check("Kariyer sarı kart toplamı profil özetinde ayrı gösteriliyor", js.includes("Kariyer sarı kart") && js.includes("${state.yellowCardsCareer}"));
check("Borç ödeme bakiyeden ve 5000 TL limitinden uygun ödemeyi alıyor", js.includes("amount = Math.min(state.debt, state.money, amount, 5000)") && js.includes("Ödeme için yeterli bakiye yok"));
check("Mahalle paylaşımı, destek ve psikolog haftada bir kez sınırlandırılıyor", js.includes("state.postWeek === state.week") && js.includes("state.supportCommunityWeek === state.week") && js.includes("state.psychSessionWeek === state.week"));
check("Rakip kulübü sezon sonunda yeni kulübe taşınıyor", js.includes("rivalClubPool") && js.includes("state.careerRival.club = rivalClubPool"));
check("Geri dönen olaylarda ihtimalli sonuç ve sessiz kalan karar akışı var", js.includes("chance: followUp.chance") && js.includes("const occurs =") && js.includes("Eski kararın sessiz kaldı"));
check("Antrenman kartı gerçek yetenek kazancını ve sonraki puan ilerlemesini gösteriyor", js.includes("function plannedSkillGain") && js.includes("actualSkillGain.toFixed(1)") && js.includes("skill-progress"));
check("Yaşayan hoca ve takım arkadaşı ilişkileri kadro, pas ve olay akışını etkiliyor", js.includes("function ensureLivingCoachAndTeammates") && js.includes("function teammateBondAverage") && js.includes("strongTeammateBond") && js.includes("teammate-bond"));
check("Takım arkadaşlarının isimleri kulübe göre sabit ve farklı kulüplerde değişiyor", matchData.includes("const TEAM_NAME_POOL") && matchData.includes("function createTeamRoster") && js.includes("createTeamRoster(clubName, state.season)") && js.includes("rosterClub !== clubName"));
check("Takım kadrosu aynı kulüpte tekrar üretilince aynı isimleri, farklı kulüpte farklı isimleri verir", JSON.stringify(arsenalRoster) === JSON.stringify(arsenalRosterAgain) && arsenalRoster[0].club === "Arsenal" && galatasarayRoster[0].club === "Galatasaray" && arsenalRoster[0].name !== galatasarayRoster[0].name);
check("Kanat bekleri savunma, ikinci forvet hücum senaryolarını kullanıyor", matchDataModule.POSITION_ROLES["Sağ Kanat Bek"] === "Defans" && matchDataModule.POSITION_ROLES["Sol Kanat Bek"] === "Defans" && matchDataModule.POSITION_ROLES["İkinci Forvet"] === "Hücum");
check("Son dakika seçenekleri gerideyken hücumu, öndeyken skoru korumayı öneriyor", lateTrailingDefenderChoices.some(choice => choice.effect === "pass" && choice.title.includes("Son bölüm")) && lateLeadingKeeperChoices.some(choice => choice.effect === "hold" && choice.title.includes("skoru koru")));
check("Başarılı ve başarısız maç kararları birbirine bağlı takip pozisyonu oluşturuyor", passFollowUp.id === "chain-pass" && passFollowUp.choices.some(choice => choice.effect === "finish") && turnoverFollowUp.id === "chain-turnover" && turnoverFollowUp.choices.some(choice => choice.effect === "save"));
check("Maç olay havuzu her mevki için yüzlerce içerik varyasyonu ve bağlamsal senaryo sunuyor",
  totalMatchScenarios >= 250 &&
  Object.keys(matchDataModule.MATCH_SCENARIOS).every(role => matchDataModule.MATCH_SCENARIOS[role].length >= 70) &&
  matchDataModule.MATCH_SCENARIOS["Hücum"].some(scenario => scenario.sourceId === "forward-box-entry") &&
  matchDataModule.MATCH_SCENARIOS["Defans"].some(scenario => scenario.sourceId === "defender-yellow-counter") &&
  matchDataModule.MATCH_SCENARIOS["Kaleci"].some(scenario => scenario.sourceId === "keeper-final-save"));
check("Takım arkadaşı istekleri tüm mevkilerde ayrı, dinamik ve yüzlerce varyantlı senaryo havuzunda",
  teammateInteractionScenarios.length >= 100 &&
  Object.keys(matchDataModule.MATCH_SCENARIOS).every(role =>
    matchDataModule.MATCH_SCENARIOS[role].some(scenario => scenario.teamInteraction)
  ) &&
  matchDataModule.expectedTeammateInteractionCount(strongInteractionContext) >
    matchDataModule.expectedTeammateInteractionCount(basicInteractionContext) &&
  matchDataModule.expectedTeammateInteractionCount(interactionHistoryContext) >
    matchDataModule.expectedTeammateInteractionCount(basicInteractionContext) &&
  matchDataModule.sampleTeammateInteractionCount({ ...basicInteractionContext, minutesAvailable: 15 }, () => 0.5) >= 3);
check("Takım arkadaşı koşuları ve pas kararları önceki seçimlerle güçlenip farklı zincirler kuruyor",
  interactionThroughFollowUp.id === "chain-teammate-break" &&
  interactionThroughFollowUp.description.includes("Costa") &&
  interactionWallFollowUp.id === "chain-teammate-wall" &&
  interactionCrossFollowUp.id === "chain-teammate-cross" &&
  interactionSwitchFollowUp.id === "chain-teammate-switch" &&
  interactionLongFollowUp.id === "chain-teammate-long-ball" &&
  matchDataModule.MATCH_SCENARIOS["Hücum"].some(scenario =>
    scenario.sourceId === "mate-forward-through-run" && scenario.weight({ decisionHistory: [{ passType: "through", success: true }] }) >
      scenario.weight({ decisionHistory: [] })
  ));
check("Maç anları dağıtılmış zaman aralıklarına yerleşiyor ve etkileşim türleri ayrı saklanıyor",
  distributedMatchMoments.length === 10 &&
  new Set(distributedMatchMoments).size === distributedMatchMoments.length &&
  distributedMatchMoments[0] <= 10 &&
  distributedMatchMoments[distributedMatchMoments.length - 1] >= 82 &&
  mixedMomentTypes.filter(type => type === "teammate").length === 8 &&
  mixedMomentTypes.filter(type => type === "critical").length === 4 &&
  js.includes("match.currentMomentType === \"teammate\"") &&
  js.includes("recordTeammateInteraction(match, choice, success)") &&
  js.includes("passType: choice.passType || null"));
check("Maç olay aralıkları maçtan maça değişiyor ve skor/derbi ağırlığı zamanlamaya katılıyor",
  new Set(variedScheduleGaps).size > 1 &&
  JSON.stringify(variedScheduleA) !== JSON.stringify(variedScheduleB) &&
  js.includes("function criticalMinuteWeight(minute, startingEnergy, mentality, scoreDifference = 0, match = null)") &&
  js.includes("if (minute >= 75 && scoreDifference < 0) weight *= 1.25") &&
  js.includes("match?.competition === \"cup\""));
check("Maç kararları hızlı, normal ve özel seviyelere ayrılıyor; kritik anlarda tam olasılık bilgisi korunuyor",
  shortDecisionTier === "short" &&
  mediumDecisionTier === "medium" &&
  criticalPenaltyTier === "critical" &&
  criticalLateMatchTier === "critical" &&
  compactProbability === "Başarı ≈ %64" &&
  fullCriticalProbability === "Full estimate for Penaltı" &&
  js.includes('data-decision-tier="${decisionTier}"') &&
  js.includes("decisionTier === \"critical\" ? 1.5"));
check("Takım arkadaşı dakikasında yalnızca etkileşim senaryosu seçilip oyuncu adı olaya işleniyor",
  teammateHighlight.eventType === "teammate" &&
  teammateHighlight.teamInteraction === true &&
  teammateHighlight.title.includes("Costa") &&
  teammateHighlight.choices.length >= 3);
check("Maç olayları aynı maçta ve art arda maçlarda yakın zamanda oynanan olay kimliklerini tekrarlamıyor",
  new Set(teammateMatchEventIds).size === teammateMatchEventIds.length &&
  new Set(teammateMatchSourceIds.slice(0, 8)).size === 8 &&
  nextMatchEventIds.every(id => !firstMatchEventIds.includes(id)) &&
  js.includes("rememberMatchScenario(chainedScenario)") &&
  js.includes("recentHighlightSourceIds: Array.isArray(parsed.recentHighlightSourceIds)"));
check("Canlı yorum ve sürpriz geçmişi kayıtlı kariyer boyunca maçlar arasında korunuyor",
  js.includes("recentLiveCommentaryTexts: Array.isArray(parsed.recentLiveCommentaryTexts)") &&
  js.includes("recentLiveSurpriseCategories: Array.isArray(parsed.recentLiveSurpriseCategories)") &&
  js.includes("state.recentLiveCommentaryTexts = [") &&
  js.includes("state.recentLiveSurpriseCategories = ["));
check("Maç olayları uyumlu takım kombinasyonu, seken top ve zincir sınırına göre takip kararı üretiyor",
  chemistryFollowUp.id === "chain-chemistry" &&
  chemistryFollowUp.description.includes("Nzo Costa") &&
  reboundFollowUp.id === "chain-rebound" &&
  exhaustedChain === null &&
  js.includes("match.decisionHistory.push") &&
  js.includes("match.pendingChain"));
check("Yeni kritik an önceki kararın sonuç kartını temizliyor", showNextMatchMomentFunction.indexOf("match.lastDecisionResult = null") >= 0 && showNextMatchMomentFunction.indexOf("match.lastDecisionResult = null") < showNextMatchMomentFunction.indexOf("match.highlight = buildHighlight"));
check("Maç performansı mevkiye uygun aksiyonları ağırlıklandırıyor", forwardActionModifier > 0 && midfielderActionModifier > forwardActionModifier && goalkeeperActionModifier > 0 && leagueSimulation.matchActionRatingModifier({ tackles: 3, blocks: 2 }, "Stoper") > 0);
check("Fiziksel direnç maç süresi ve eforlu kararların enerji tüketimini azaltıyor",
  highResilienceEnergyDrain < lowResilienceEnergyDrain &&
  highEffortEnergyCost > lowEffortEnergyCost &&
  longPassEnergyCost > safePassEnergyCost &&
  js.includes("LeagueSimulation.matchEnergyDrainPerMinute") &&
  js.includes("function applyMatchActionEnergyCost(match, choice)"));
check("Çalım doğrudan gol sayılmıyor, takip pozisyonuna bağlanıyor", !criticalScoringFunction.includes('"dribble"') && js.includes('else if (effect === "dribble")') && js.includes("MatchData.createMatchFollowUp(effect, success, role, {"));
check("Maç aksiyon istatistikleri sonuçta normalize edilip mevkiye göre raporlanıyor", js.includes('"passesAttempted", "passesCompleted", "passesFailed"') && js.includes("match.passesCompleted || 0}/${match.passesAttempted || 0") && js.includes("match.shotsOnTarget || 0") && js.includes("matchActionRatingModifier(match, state.position)"));
check("Maç sonucu kariyer rakibi değerlendirilmeden önce hesaplanıyor ve güncel sonuç kullanılıyor", matchOutcomeIndex >= 0 && matchResultIndex >= 0 && careerRivalUpdateIndex >= 0 && matchOutcomeIndex < careerRivalUpdateIndex && matchResultIndex < careerRivalUpdateIndex);
check("Başarım dolabı ilk gol, 100 maç, derbi hat-trick ve mahalleye dönüşü kaydediyor", careerData.includes("id: \"first-goal\"") && careerData.includes("id: \"hundred-matches\"") && careerData.includes("id: \"derby-hattrick\"") && careerData.includes("id: \"return-to-roots\"") && js.includes("function renderAchievementCabinet"));
check("Üst lig servet hedefleri ve 5/10/20 sezon ekonomi testi mevcut", js.includes("function renderUpperLeagueEconomyGoals") && economyTwenty.money > economyTen.money && economyTen.money > economyFive.money);
check("100 sezonluk şampiyonluk oranı test ediliyor", championshipOdds.seasons === 100 && championshipOdds.championships === 100 && championshipOdds.championshipRate === 1);
check("1000 penaltı örneğinde gol oranı 70-80 aralığında", penalty1000.attempts === 1000 && penalty1000.goals >= 700 && penalty1000.goals <= 800 && penalty1000.rate >= 0.70 && penalty1000.rate <= 0.80);
check("Oyuncu golü skora eklenirken bekleyen takım golünü değiştiriyor", playerGoalReplacedSchedule && goalReplacementMatch.scoreFor === 1 && goalReplacementMatch.teamScoreFor === 1 && goalReplacementMatch.teamGoalEvents.length === 2 && goalReplacementMatch.teamGoalEvents[0].minute === 40 && resolveHighlightFunction.includes("replaceScheduledTeamGoalWithPlayerGoal(match, minute)"));
check("Oyuncu şutu veya gol pası takımın önceden tahmin edilen golü olmasa da gerçek skor fırsatı yaratıyor",
  js.includes("const canScore = match.scoreFor < 6 && match.goals < 6") &&
  js.includes("if (!replaceScheduledTeamGoalWithPlayerGoal(match, minute)) match.scoreFor++;") &&
  js.includes("if (!pendingTeamGoal) {") &&
  js.includes("match.assists++"));
check("Başarılı şut ve pas kararları golsüz takım simülasyonunda skoru ve oyuncu istatistiğini değiştiriyor",
  resolvedShotWithoutTeamGoal.scoreFor === 1 &&
  resolvedShotWithoutTeamGoal.goals === 1 &&
  resolvedShotWithoutTeamGoal.playerEnergy < 80 &&
  resolvedPassWithoutTeamGoal.scoreFor === 1 &&
  resolvedPassWithoutTeamGoal.assists === 1 &&
  resolvedPassWithoutTeamGoal.playerEnergy < 80);
check("Maç anlatımı çeşitleniyor ve derbi/kupa ekranı farklı sınıflar taşıyor", js.includes("özgüvenli bir şekilde oyunu ileri taşıyor") && js.includes("derby-match-hero") && js.includes("cup-match-hero"));
check("Ayarlar beş kişilik oyun testi notlarını yerel olarak kaydediyor", html.includes('id="usability-notes"') && js.includes("sokagin-usability-notes"));
check("CSS tekrarları için gereksiz important kullanımına son verildi", !css.includes("!important"));
check("Genel tasarım sistemi koyu lacivert, tek vurgu rengi, modern panel ve düğmeleri tanımlıyor",
  css.includes("Premium career visual system") &&
  css.includes("--ac: #65d4c6") &&
  css.includes(".nav-item.active") &&
  css.includes(".button-primary") &&
  css.includes(".modal::backdrop"));
check("Ana ekran profesyonel odak, yaklaşan maç, durum ve son olay hiyerarşisine taşındı",
  js.includes("dashboard-focus") &&
  js.includes("dashboard-match-card") &&
  js.includes("dashboard-content-grid") &&
  js.includes("dashboard-feed-column") &&
  css.includes(".dashboard-focus"));
check("Kariyer hafızası anılar, rekorlar, takım morali ve taraftar itibarıyla maç sonuçlarına bağlanıyor",
  js.includes("function ensureCareerMemory()") &&
  js.includes("function recordMatchCareerMoments(match, won)") &&
  js.includes("function applyCareerMatchEffects(match, won)") &&
  js.includes("careerMoments") &&
  js.includes("teamMorale") &&
  js.includes("fanReputation") &&
  js.includes("renderCareerArchive"));
check("Son beş maçın ağırlıklı performansı formu kademeli değiştiriyor ve ilk 11 kararına yansıyor",
  strongRecentForm.recentMatchRatings.length === 5 &&
  strongRecentForm.stats.form > 70 &&
  strongRecentForm.stats.form < 85 &&
  singleMatchForm.stats.form <= 71.5 &&
  improvingRecentForm.recentMatchRatings.at(-1) === 9 &&
  improvingRecentForm.stats.form > poorRecentForm.stats.form &&
  getSquadRole(35) === "bench" &&
  getSquadRole(72) === "starter" &&
  js.includes("recentMatchRatings: Array.isArray(parsed.recentMatchRatings)") &&
  js.includes("updateRecentForm(match.rating)"));
check("Maç performansı menajer, piyasa değeri, gol serisi, rakip rekabeti ve sezon istatistiklerine bağlanıyor",
  js.includes("agentTrust") &&
  js.includes("opponentRivalries") &&
  js.includes("careerLongestGoalStreak") &&
  js.includes("seasonStats.minutes") &&
  js.includes("renderMatchContext"));
check("Kariyer verisi ve maç senaryoları ayrı modüllerde yükleniyor", html.includes('src="career-data.js"') && html.includes('src="match-data.js"') && read("build.js").includes('"career-data.js"') && read("build.js").includes('"match-data.js"') && sw.includes("./career-data.js") && sw.includes("./match-data.js"));
check("Maç atmosferi derbi, kupa ve Avrupa maçları için farklı değerler üretiyor", js.includes("function calculateMatchAtmosphere") && js.includes("if (match.derby) return 90") && js.includes('if (match.competition === "cup") return 95') && js.includes('if (state.careerStage === "international") return 90'));
check("Takım içi iletişim kartı dört seçimle maç akışını durdurup devam ettiriyor", js.includes("function createTeamCommunication") && js.includes("function resolveTeamCommunication") && js.includes("data-team-communication") && js.includes("match.teamCommunication"));
check("Maç ödülleri oyuncu, asist, savunma ve cesaret kategorilerinde belirleniyor", js.includes("function determineMatchAward") && js.includes("Hat-trick Kahramanı") && js.includes("Pozisyon Üreten") && js.includes("Savunmanın Kahramanı") && js.includes("Maçın En Cesur Oyuncusu"));
check("Rakip hafızası tekrar edilen hareketi öğrenip başarı şansını düşürüyor", js.includes("function recordOpponentMemory") && js.includes("function opponentAdaptation") && js.includes("memory.adapted = repeated[0]") && js.includes("successChance -= opponentAdaptation"));
check("Eski takım ilişkisi transferde kaydedilip karşılaşmada tepkisi izleniyor", js.includes("function recordClubChange") && js.includes("function oldClubRelation") && js.includes("Eski takımına karşı maç") && js.includes("oldClubRelation: oldClubRelation(opponent)"));
check("Dünya olayları transfer, teknik direktör değişikliği ve takım gelişimi üretiyor", js.includes("function processWorldEvents") && js.includes("Dünya transfer hareketi") && js.includes("Teknik direktör değişikliği") && js.includes("Rakip takım gelişimi"));
check("Kariyer kırılma noktaları yaş ve performansa göre ihtimalli oluşuyor", js.includes("function evaluateCareerBreakpoints") && js.includes("İlk profesyonel maçın") && js.includes("Büyük kulüpten teklif") && js.includes("Avrupa'da ilk maç") && js.includes("Kaptan yardımcısı"));
check("Ajax ve Sporting CP teklifleri Hollanda ve Portekiz lig verisine bağlı oynanabilir liglerden geliyor", js.includes('"Hollanda":') && js.includes('"Portekiz":') && js.includes("Amsterdam: [\"Ajax\"") && js.includes("Lizbon: [\"Sporting CP\", \"Benfica\"]") && js.includes('for (const country of ["İngiltere", "İspanya", "İtalya", "Almanya", "Fransa", "Hollanda", "Portekiz"])'));
check("Transfer teklifleri tüm arketipler ve kariyer evreleri için performans ve form sinyaline göre üretiliyor", js.includes("domesticEligible") && js.includes("internationalTeams") && js.includes("eligibleTeams") && js.includes("europeanChance") && js.includes("const scoutingAverage = average + formSignal"));
check("Oyuncu adı boş bırakılırsa kariyer Deneme adıyla başlıyor", js.includes('String(form.get("name") || "").trim() || "Deneme"') && html.includes('placeholder="Adını yaz (boş bırakırsan Deneme)"') && !html.includes('name="name" maxlength="24" placeholder="Adını yaz (boş bırakırsan Deneme)" required'));
check("Hafta ilerleme kilidi hata durumunda serbest bırakılıyor", /advanceWeekCore\(\);\s*\}\s*finally\s*\{\s*advanceWeekInProgress = false;\s*\}/.test(js));
check("Manifest başlatma ekranı tanımlı", manifest.start_url === "./" && manifest.display === "standalone");
check("Manifestte ayrı 192, 512 ve maskable simgeler, kimlik ve Türkçe tema var", manifest.id === "./" && manifest.scope === "./" && manifest.lang === "tr" && manifest.theme_color === "#050a18" && manifest.icons.some(icon => icon.sizes === "192x192" && icon.type === "image/png") && manifest.icons.some(icon => icon.sizes === "512x512" && icon.type === "image/png" && icon.purpose === "any") && manifest.icons.some(icon => icon.purpose === "maskable" && icon.src === "assets/app-icon-512-maskable.svg") && fs.existsSync(path.join(root, "assets", "app-icon-512-maskable.svg")));
check("Node.js çalışma zamanı sürümü tanımlı", packageMetadata.engines && packageMetadata.engines.node === ">=18");
check("Kaynak dosyaları LF satır sonuna sabitlenmiş", read(".gitattributes").includes("* text=auto eol=lf"));
check("Build kaynak ve yayın HTML bağlantılarını, zorunlu girdileri doğruluyor", read("build.js").includes("validateHtmlReferences") && read("build.js").includes("Build input is missing: assets/ directory") && read("build.js").includes("public/index.html"));
check("Servis çalışanı kaydı var", js.includes('navigator.serviceWorker.register("./sw.js")'));
check("Servis çalışanı eski kendi önbelleklerini temizliyor", sw.includes('key.startsWith(CACHE_PREFIX)') && sw.includes('key !== CACHE_NAME'));
check("Çevrimdışı fallback yalnızca sayfa gezinmesinde kullanılıyor", sw.includes('request.mode === "navigate"') && sw.includes('caches.match("./index.html")'));
check("Servis çalışanı başarısız HTTP yanıtında da önbelleğe dönüyor", sw.includes('if (!response.ok) return (await caches.match("./index.html")) || response;') && sw.includes("if (!response.ok) return (await caches.match(request)) || response;"));
check("Geri bildirim HTTP hatasında başarı göstermiyor", js.includes("if (!response.ok) throw new Error"));
check("Yerel sunucu yalnızca GET ve HEAD isteklerini kabul ediyor", server.includes('req.method !== "GET" && req.method !== "HEAD"'));
check("Yerel sunucu dotfile ve gizli dizinleri engelliyor", server.includes("segment.startsWith(\".\")"));
check("Yerel sunucu yaygın medya ve yazı tipi uzantılarını sunuyor", [".webp", ".woff2", ".ico", ".mp3"].every(extension => server.includes(`"${extension}"`)));
check("HTTPS yükseltme direktifi yerel HTTP başlığından çıkarıldı", !netlify.includes("upgrade-insecure-requests"));
check("Penaltı dönüşüm oranı için ayrı olasılık kullanılıyor", js.includes("AVERAGE_PENALTY_CONVERSION_RATE = 0.76"));
check("Kariyer yuvası yüklemesi önceki durumu geri alabiliyor", js.includes("const previousState = state;") && js.includes("state = previousState;"));
check("Gol/asist sınırı tek yardımcıda uygulanıyor", js.includes("match.assists = Math.min(match.assists, match.scoreFor - match.goals)") );
check("Sezon bitişi lig ofsetine göre hesaplanıyor", js.includes("state.week >= (state.leagueOffset || 0) + leagueRoundCount"));
check("Krampon fallback rengi tanımlı", js.includes('BOOT_COLORWAYS["Mavi"]'));
check("Lig lookup önbelleği tanımlı", js.includes("CLUBS_BY_COUNTRY_CACHE") && js.includes("CLUBS_IN_DIVISION_CACHE"));
check("Sıfırlama fonksiyonu render ediyor", js.includes("state = freshState();") && js.includes("openDialogExclusively(document.getElementById(\"start-dialog\")"));
check("Ekran görüntüsü düğmesi kaldırıldı", !html.includes("capture-screenshot") && !js.includes("captureGameScreenshot"));
check("Mobil media sorguları mevcut", css.includes("@media (max-width: 767px)") && css.includes("@media (max-width: 360px)"));
check("Eski kayıtlar sürüm yükseltmesiyle senaryo ve yatırım varsayılanlarını alıyor", js.includes("SAVE_SCHEMA_VERSION = 5") && js.includes("SAVE_MIGRATION_BACKUP_KEY") && js.includes("version === 3") && js.includes("version === 4") && js.includes("careerScenario: normalizeScenarioState(parsed.careerScenario, archetype)") && js.includes("investments: InvestmentSimulation.normalizePortfolio(parsed.investments)"));
check("Daha yeni kayıt sürümü sessizce yüklenmiyor", js.includes("version > SAVE_SCHEMA_VERSION") && js.includes("Kayıt dosyan korunuyor."));
check("Genel hata ve reddedilmiş Promise yakalanıyor", js.includes('window.addEventListener("error"') && js.includes('window.addEventListener("unhandledrejection"') && js.includes("function reportRuntimeError"));
check("Güvenli durum geri yüklendikten sonra hata penceresi kaydı yeniden açıyor", js.includes("if (runtimeStateRecovered)") && js.includes("runtimeRecoveryRequired = false;") && /runtimeStateRecovered = false;\s*render\(\);/.test(js));
check("Eklentilerin genel Script error gürültüsü oyun hatası sayılmıyor", js.includes('if (!event.error && /^Script error/i.test(event.message)) return;'));
check("Başlangıç hataları kullanıcıya bildirimle sunuluyor", /function boot\(\)\s*\{\s*try\s*\{\s*initializeApp\(\);\s*\}\s*catch \(error\)\s*\{\s*reportRuntimeError\(error\);/.test(js));
check("Başlangıç ekranından karşılama ekranına dönülebiliyor", html.includes('id="back-to-welcome"') && js.includes('openDialogExclusively(welcome)'));
check("Yeni kariyer ekranı sade başlık ve açılır oyuncu ayarları kullanıyor", html.includes("Oyuncunu ve başlayacağı takımı seç.") && html.includes("<details class=\"start-advanced\">") && !html.includes("name=\"age\"") && !html.includes("class=\"start-dialog-logo\""));
check("Kapatılabilir pencereler dış alana tıklanınca kapanıyor", html.includes("data-backdrop-close") && js.includes('event.target !== dialog'));
check("Escape tuşu kapatılabilir diyaloglarda doğru sırayı izliyor", js.includes('activeElement instanceof HTMLElement') && js.includes('dialog.id === "start-dialog"'));
check("Klavye odağı görünür ve sayfa değişiminde taşınıyor", css.includes(":focus-visible") && js.includes("pageHeading.focus()") && html.includes('id="page-announcer"'));
check("Mobil yüksekliklerde 100vh için 100dvh iyileştirmesi var", /min-height:\s*100vh;\s*min-height:\s*100dvh/.test(css) && /height:\s*100vh;\s*height:\s*100dvh/.test(css));
const fullScreenCss = css.slice(css.lastIndexOf("/* Full-screen game shell"));
check("Tam ekran oyun kabuğu viewport'a sabit, içerik alanı kendi içinde kayıyor", /html,\s*body\s*\{[^}]*width:\s*100%;[^}]*overflow:\s*hidden;/s.test(fullScreenCss) && /\.app-shell\s*\{[^}]*height:\s*100vh;[^}]*height:\s*100dvh;/.test(fullScreenCss) && /#app\s*\{[^}]*min-height:\s*0;[^}]*overflow-x:\s*hidden;[^}]*overflow-y:\s*auto;/.test(fullScreenCss));
check("Karşılama ekranı modal üst sınırlarını geçersiz kılıp viewport'u oransal olarak dolduruyor", /#welcome-dialog\s*\{[^}]*box-sizing:\s*border-box;[^}]*width:\s*100vw;[^}]*max-width:\s*none;[^}]*height:\s*100vh;[^}]*height:\s*100dvh;[^}]*max-height:\s*none;/s.test(fullScreenCss));
check("Telefon alt navigasyonu tam ekran menüsüne dönüşmeden viewport dibinde kalıyor", /@media \(max-width: 760px\), \(max-aspect-ratio: 1\/1\) and \(max-width: 900px\), \(orientation: landscape\) and \(max-width: 900px\) and \(max-height: 500px\)\s*\{[\s\S]*?\.sidebar\s*\{[^}]*position:\s*fixed;[^}]*bottom:\s*0;[^}]*height:\s*calc\(var\(--mobile-nav-height\)/.test(fullScreenCss));
check("Telefon kritik maç seçenekleri iki sütunda rahatça dokunulabiliyor", /\.match-page-live \.match-event \.choice-grid\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/.test(fullScreenCss) && /\.match-page-live \.match-event \.choice-button\s*\{[^}]*min-height:\s*64px/.test(fullScreenCss));
check("Yatay telefonda kompakt maç aksiyonları ve taktik çubuğu etkin", /@media \(orientation: landscape\) and \(max-width: 900px\) and \(max-height: 500px\)[\s\S]*?\.mobile-tactic-bar\s*\{[^}]*display:\s*grid;/.test(fullScreenCss));
check("Başlangıç ve kariyer menülerinin erişilebilir adları farklı, marka öğesi buton", html.includes('aria-label="Ana menü"') && html.includes('aria-label="Başlangıç seçenekleri"') && /<button class="brand" type="button"[^>]*id="game-brand-button"/.test(html));
check("Başlangıçta LigSimulation bağımlılığı kullanıcıya açıkça bildirilerek kontrol ediliyor", js.includes("const missingLeagueMethods = requiredLeagueMethods.filter") && js.includes("Lig simülasyonu yüklenemedi"));
check("Yeni lacivert-camgöbeği tema tokenları içerik ve tipografide kullanılıyor", css.includes("--bg1: #050a18") && css.includes("--bg2: #0b1d3f") && css.includes("--accent: var(--ac)") && css.includes("font-family: var(--tx)") && css.includes("var(--hd)"));
check("Acil kredi eşiği metin ve koşulda aynı", js.includes("EMERGENCY_LOAN_BALANCE_LIMIT") && js.includes("state.money > EMERGENCY_LOAN_BALANCE_LIMIT"));
check("Sayfa açıklaması ve JavaScript uyarısı mevcut", html.includes('name="description"') && html.includes("<noscript>"));
check("Dinamik market adedi sabit etiketten kaldırıldı", !html.includes("250+") && !js.includes("250+"));
check("Apple ve fallback logo simgeleri çevrimdışı önbelleğe alınıyor", html.includes("assets/apple-touch-icon.png") && sw.includes("./assets/apple-touch-icon.png") && sw.includes("./assets/game-logo.png"));
check("Servis çalışanı isteğe bağlı dosyaları ayrı önbelleğe alıp çevrimdışında 2.5 saniyede yedeğe dönüyor", sw.includes("OPTIONAL_APP_SHELL.map") && sw.includes("cache.add(resource).catch") && sw.includes("setTimeout(() => controller.abort(), 2500)"));
check("Yerel CSP Netlify ayarından okunuyor ve izin politikası iki ortamda da var", netlify.includes('for = "/*"') && netlify.includes("connect-src 'self'") && netlify.includes("form-action 'self'") && server.includes("readContentSecurityPolicy()") && server.includes('Permissions-Policy": "camera=(), microphone=(), geolocation=()') && netlify.includes('Permissions-Policy = "camera=(), microphone=(), geolocation=()"'));
check("Türkiye dışı üçüncü kademe kariyer başlangıcında kapalı", js.includes("const canChooseThirdTier = country === \"Türkiye\"") && js.includes("thirdTierOption.hidden = !canChooseThirdTier") && !js.includes("tier === 2 && selectedClubCountry !== \"Türkiye\""));
check("İngiltere lig formatı League One ve League Two sırasıyla eşleşiyor", js.includes('{ tier: 2, name: "EFL League One", teams: 24, rounds: 46, promoted: 3, relegated: 4 }') && js.includes('{ tier: 1, name: "EFL League Two", teams: 24, rounds: 46, promoted: 4, relegated: 2 }'));
check("Profesyonel lig adı ülkeye ait format kaydından yedekleniyor", js.includes("LEAGUE_FORMAT_DATA[state.leagueCountry]?.find(item => item.tier === state.proTier)"));
check("Lig maç simülasyonu takım gücü ve ev sahibi avantajını içeriyor", read("league-simulation.js").includes("homeBonus = home ? 0.18 : 0") && read("league-simulation.js").includes("strengthDifference * 0.52"));
check("Maç simülasyonu Node ve tarayıcı ortamlarında kullanılabilir", read("league-simulation.js").includes("root.LeagueSimulation = api") && typeof leagueSimulation.simulateMatch === "function");
check("Yatırım simülasyonu kayıplı risk getirisi, güvenli kayıt normalizasyonu ve net servet hesabı sunuyor", investmentSimulation.weeklyReturn("low", 0) < 0 && investmentSimulation.weeklyReturn("low", 1) > 0 && investmentSimulation.weeklyReturn("high", 0) < investmentSimulation.weeklyReturn("low", 0) && investmentSimulation.normalizePortfolio({ assets: [{ id: "safe", name: "Daire", kind: "property", risk: "low", currentValue: 2000, purchasePrice: 1000 }, null, { id: "invalid" }] }).assets.length === 1 && investmentSimulation.calculateNetWorth({ cash: 100, investments: 300, homes: 500, vehicles: 200, debt: 400 }).netWorth === 700);
check("Yatırım değer güncellemesi risk aralığında kazanç ve kayıp üretebiliyor", investmentSimulation.updateAssetValue({ currentValue: 1000, risk: "high" }, 0).currentValue < 1000 && investmentSimulation.updateAssetValue({ currentValue: 1000, risk: "high" }, 1).currentValue > 1000);
check("Yatırım özeti gerçekleşen sonucu ve haftalık işletme nakit akışını birleştiriyor", investmentSimulation.summarizePortfolio({ assets: [{ purchasePrice: 1000, currentValue: 1100, weeklyIncome: 100, weeklyMaintenance: 30 }], realizedProfit: -10 }).totalProfit === 90 && investmentSimulation.summarizePortfolio({ assets: [{ purchasePrice: 1000, currentValue: 1000, weeklyIncome: 100, weeklyMaintenance: 30 }], realizedProfit: 0 }).weeklyNetIncome === 70);
check("Yatırım portföyü haftalık nakit akışı, satış süresi, sponsorluk payı ve emeklilik akışına bağlı", js.includes("function processInvestmentWeek(week)") && js.includes("asset.saleWeeksRemaining = Math.max(0, asset.saleWeeksRemaining - 1)") && js.includes("sponsorWeeklyInvestment") && js.includes("function advanceRetiredInvestmentYear") && js.includes("id=\"advance-retired-year\"") && js.includes("${renderInvestmentPortfolio()}${coaching}"));
check("Yatırımlarım ekranı portföy, risk, gelir, hedef ve satış geçmişini gösteriyor", js.includes("function renderInvestmentPortfolio()") && js.includes("Net servet: ${moneyText(wealth.netWorth)}") && js.includes("Yatırım fırsatları") && js.includes("Finansal hedefler") && js.includes("Yatırım geçmişi") && js.includes("data-investment-sale"));
check("Normalize edilmiş kulüp adları doğru bilinen güçlerle eşleşiyor", leagueSimulation.teamStrength("Brighton & Hove Albion") === 83 && leagueSimulation.teamStrength("İstanbul Başakşehir") === 79 && leagueSimulation.teamStrength("Paris Saint-Germain") === 94 && leagueSimulation.teamStrength("Bayern Munich") === 95);
check("Başarılı karar ve goller maç momentumunu koruyup özgüveni küçük adımlarla değiştiriyor", successfulMatchMoment.momentum === 8 && successfulMatchMoment.confidence === 52 && scoredMatchMoment.momentum === 20 && scoredMatchMoment.confidence === 57 && concededMatchMoment.momentum === -21 && concededMatchMoment.confidence === 43 && boundedMatchMoment.momentum === 100 && boundedMatchMoment.confidence === 100);
check("Momentum skor olasılığını etkiliyor, aşırı özgüven riskli kararı törpülüyor", leagueSimulation.applyMomentumToScoringChance(0.1, 100, 0.2) > leagueSimulation.applyMomentumToScoringChance(0.1, -100, 0.2) && leagueSimulation.matchDecisionModifier({ momentum: 0, confidence: 75, effect: "dribble" }) > leagueSimulation.matchDecisionModifier({ momentum: 0, confidence: 50, effect: "dribble" }) && leagueSimulation.matchDecisionModifier({ momentum: 0, confidence: 100, effect: "dribble" }) < leagueSimulation.matchDecisionModifier({ momentum: 0, confidence: 85, effect: "dribble" }));
check("Özgüven, stres, moral ve karakter gol olasılığını yalnızca sınırlı ve baskıya duyarlı biçimde etkiliyor",
  confidentShotChance > neutralShotChance &&
  confidentShotChance <= neutralShotChance * 1.04 &&
  pressuredShotChance > 0.02 &&
  pressuredShotChance < neutralShotChance &&
  emotionalPenaltyChance >= 0.7 &&
  emotionalPenaltyChance < 0.8 &&
  trustedShotChance > unsupportedShotChance &&
  highSpotlightShotChance < lowSpotlightShotChance &&
  highMatchPressure > calmMatchPressure);
check("Pozisyon kalitesi, rakip savunması, oyuncu niteliği ve kondisyon şut olasılığını ayrı ayrı etkiliyor",
  closeShotChance > distantShotChance &&
  closeShotChance > tougherOpponentShotChance &&
  strongerPlayerShotChance > weakerPlayerShotChance &&
  closeShotChance < 0.23);
check("Aynı kalitedeki şut pozisyonu kontrollü rastgelelikle hem gole hem gol dışı sonuca açık",
  new Set(variedShotOutcomes).size === 2 &&
  js.includes("gameRandom() < criticalScoringChance(effect, match, choice)"));
check("Önceki maçların form, moral, stres ve soğukkanlılık etkisi sonraki maç özgüvenine sınırlı taşınıyor",
  lowHistoryConfidence === 65 &&
  highHistoryConfidence === 85);
check("Maç özgüveni her kariyer başlangıcında 65–85 arasındaki tam sayılardan seçiliyor ve arka arkaya tekrarlanmıyor",
  variedStartingConfidence.every(value => [65, 70, 75, 80, 85].includes(value)) &&
  variedStartingConfidence.every((value, index) => index === 0 || value !== variedStartingConfidence[index - 1]) &&
  js.match(/startingMatchConfidence\(/g)?.length === 1 &&
  js.includes("previousConfidence: state.lastMatchStartingConfidence") &&
  js.includes("confidence: startingConfidence") &&
  Number.isInteger(leagueSimulation.evolveMatchDynamics({ confidence: 65.5, successful: true }).confidence));
check("5, 10 ve 20 sezon ekonomi/reyting dengesi ölçülüyor", economyFive.history.length === 5 && economyTen.history.length === 10 && economyTwenty.history.length === 20 && economyTwenty.money > economyTen.money && economyTen.money > economyFive.money && economyTwenty.rating > economyFive.rating);
check("Takım gücü sezon performansına göre sınırlı biçimde evriliyor", typeof leagueSimulation.evolveTeamStrength === "function");
check("Kupa ve yatırım simülasyonları uygulamada, derlemede ve çevrimdışı önbellekte bulunuyor", typeof cupCompetition.createCompetition === "function" && html.includes('src="cup-competition.js"') && read("build.js").includes('"cup-competition.js"') && sw.includes('"./cup-competition.js"') && html.includes('src="investment-simulation.js"') && read("build.js").includes('"investment-simulation.js"') && sw.includes('"./investment-simulation.js"'));
check("Kupa maçları ayrı sonuç kaydı ve ikinci maç akışı kullanıyor", js.includes("function prepareCupWeek()") && js.includes("function recordCupMatch(match)") && js.includes('id="play-cup"') && js.includes('data-page="match">Ek kupa maçına geç'));
check("Sezon arşivi kupaları, ödülleri ve reyting trendini gösteriyor", js.includes("function renderSeasonArchive()") && js.includes("season.trophies") && js.includes("season.awards") && js.includes("season-trend"));
check("Transfer teklifi koşulları kabulde maaş ve prim olarak uygulanıyor", js.includes("function calculateTransferTerms(") && js.includes("state.contract.salary = Math.max(state.contract.salary, Number(offer.weeklySalary)") && js.includes("state.contract.goalBonus = Math.max(state.contract.goalBonus, Number(offer.goalBonus)"));
check("Maç kararı oranı ekranda hesaplanan aynı yardımcıdan geliyor", js.includes("function calculateHighlightSuccessChance(") && js.includes("gameRandom() < calculateHighlightSuccessChance(choice, match)") && js.includes("choiceProbabilityLabel(choice)"));
check("Takım golleri maç dakikalarında yazılıyor, maç sonunda gizlice eklenmiyor", js.includes("applyTeamGoalsThroughMinute(match, minute)") && js.includes("applyTeamGoalsThroughMinute(match, 90)") && !js.includes("match.scoreFor += Math.max(0, Math.floor(Number(match.teamScoreFor) || 0))"));
check("Takım simülasyonu golleri oyuncu dışındaki golcülerle maç günlüğünde gösteriliyor", js.includes('event.side === "for" ? "Takım arkadaşın" : "Rakip oyuncu"') && js.includes("${scorer} gol attı"));
check("Antrenman odağı seçimi kayda alınarak ilgili maç becerilerini geliştiriyor", matchData.includes("const TRAINING_FOCI = [") && js.includes("function renderTrainingFocus()") && js.includes("state.trainingFocus = TRAINING_FOCI.some") && js.includes('focusGain = id === "training" ? 2 : 1') && js.includes("state.stats[focus.stat] = clamp(state.stats[focus.stat] + focusGain)") && js.includes('event.target.closest("[data-training-focus]")'));
check("Maç içi momentum ve özgüven takım gollerine, kararlara ve canlı ekrana bağlı", js.includes("function updateLiveMatchDynamics") && js.includes("updateLiveMatchDynamics(match, event.side === \"for\"") && js.includes("startingMatchConfidence({") && js.includes("matchDecisionModifier({") && js.includes("renderMatchDynamics(match)") && css.includes(".match-dynamics") && js.includes("match.momentum = Number.isFinite(match.momentum)"));
check("Maç modu tam oynama, otomatik simülasyon ve kritik an akışını seçiyor", js.includes('matchPlayMode: "interactive"') && js.includes('["interactive", "simulate", "critical"].includes(parsed.matchPlayMode)') && js.includes("function configureMatchDecisionMoments(match)") && js.includes("function shouldAutoResolveMatchMoment(match)") && js.includes("function bestSimulatedChoiceIndex(match)") && js.includes('data-match-mode="${id}"') && js.includes('event.target.closest("[data-match-mode]")'));
check("Canlı maç saati saniyeyle ilerliyor, hız seçiliyor ve kritik anlarda duruyor", js.includes("function formatMatchClock(totalSeconds)") && js.includes("function tickMatchClock()") && js.includes("setInterval(tickMatchClock, MATCH_CLOCK_TICK_MS)") && js.includes('data-match-speed="${speed}"') && js.includes('event.target.closest("[data-match-speed]")') && js.includes('id="live-match-feed"') && js.includes("match.highlight || match.pendingSubstitution"));
check("Canlı maç akışı çok kategorili, dinamik ve tekrarı azaltılmış olay havuzu kullanıyor",
  js.includes("function addLiveMatchCommentary(match)") &&
  js.includes("TAKIM ARKADAŞI") &&
  js.includes("liveCommentaryHistory") &&
  js.includes("availableTexts"));
check("Canlı anlatım ve sürprizler art arda maçlarda yakın zamanda kullanılan içerikten kaçınıyor",
  new Set(liveCommentaryEvents).size === liveCommentaryEvents.length &&
  new Set(liveSurpriseCategories).size === liveSurpriseCategories.length);
check("Maçlarda nadir sürprizler kategori ve dakika bazında oluşturuluyor",
  js.includes("function addRareLiveMatchSurprise(match)") &&
  js.includes("nextSurpriseMinute") &&
  js.includes("liveSurpriseHistory") &&
  js.includes("MEDYA"));
check("Kritik anlar tam dakika yerine rastgele saniyede durabiliyor", js.includes("function createCriticalMomentSecondOffsets(moments)") && js.includes("randomInt(1, 59)") && js.includes("match.clockSeconds = minute * 60 + second") && js.includes("nextMoment * 60 + nextSecondOffset") && js.includes('const eventTime = `${formatMatchClock(match.clockSeconds)} —`;'));
check("Takım adlarının altında yalnızca şehir gösteriliyor", js.includes("function teamLocationLabel(teamName)") && js.includes("return teamLocation(teamName).city;") && js.includes("teamLocationLabel(currentClub())") && js.includes("teamLocationLabel(opponentName)"));
check("Canlı maçta karar düğmeleri momentum panelinden önce, kritik mod karar sırası ve skor alanı kompakt",
  js.indexOf('class="choice-grid">${highlight.choices.map') < js.indexOf("${dynamicsPanel}</div>${mentalityPanel}") &&
  js.includes("function matchMomentPeriod(match)") &&
  js.includes("match.playMode === \"critical\" && !match.decisionMomentIndices.includes(match.momentIndex)") &&
  css.includes(".match-hero.live-match-hero { min-height: 0;"));
check("Maç senaryolarındaki dakika ve skor ifadeleri gerçek durumla eşleşiyor", matchData.includes('title: "{minute}. dakikada penaltı"') && js.includes('formatMatchScenario({ description: scenario.title }, minute)') && matchData.includes("match.scoreFor === match.scoreAgainst") && matchData.includes("match.minute >= 80 && match.scoreFor > match.scoreAgainst") && matchData.includes("match.yellowCardsThisMatch >= 1") && matchData.includes("Uzun süre işin düşmedi, şimdi {minute}. dakikada rakip akın etti.") && !js.includes("90+4'te son şut") && !js.includes("şimdi 89. dakikada"));
check("Kırmızı kart oyuncuyu çıkarıp takım maçını tam süreye tamamlıyor", js.includes("if (match.sentOff)") && js.includes("completeMatchTimeline();"));
check("Kırmızı karttan sonra kalan süre oyuncu için tüketilmiyor", js.includes("const playedUntilMinute = match.sentOff && Number.isFinite(match.playerMinutes)") && js.includes("const elapsedMinutes = Math.max(0, playedUntilMinute - match.lastEventMinute)") && js.includes("match.playerMinutes"));
check("Maç sonunda rastgele sarı kart eklenmiyor", !js.includes('registerYellowCard(match, randomInt(match.entryMinute || 1, 90), "Disiplin uyarısı")'));
check("Kullanılmayan ürün ikon fonksiyonu kaldırıldı", !js.includes("function productKindIcon(kind)") );
check("Market araması gecikmeli render kullanıyor", js.includes("let shopSearchTimer = null") && js.includes("clearTimeout(shopSearchTimer)") && js.includes("setTimeout(() => render({ saveState: false }), 140)") );
check("Sezon hedefleri üç tipte kuruluyor ve eski kayıtta oluşturuluyor", js.includes("function createSeasonObjectives()") && ["appearances", "average-rating", "top-five"].every(id => js.includes(`id: "${id}"`)) && js.includes("function ensureSeasonObjectives()"));
check("Sezon hedefleri maç ve sezon sonu değerlendirmesine bağlanıyor", js.includes("evaluateSeasonObjectives();") && js.includes("evaluateSeasonObjectives(ownRank, true)") && js.includes("objectivesCompleted: state.seasonObjectives.filter"));
check("Sezon hedefleri gösterge paneli ve lig ekranında görünüyor", js.includes("function renderSeasonObjectives()") && (js.match(/\$\{renderSeasonObjectives\(\)\}/g) || []).length >= 2 && css.includes(".season-objective-list"));
check("Eski kayıtta bilinmeyen sezon istatistikleri kariyer toplamından kopyalanmıyor", js.includes(": { ...defaults.seasonStats }"));
check("Oyun içi rastgelelik kariyer kaydına bağlı ve tekrarlanabilir", js.includes("function gameRandom()") && js.includes("randomSeed") && (js.match(/Math\.random\(/g) || []).length === 2);
check("Yeni lig fikstürü kariyer tohumu ile farklı kura üretir",
  js.includes("state.fixtures = LeagueSimulation.createRoundRobinFixtures(teams, gameRandom)") &&
  JSON.stringify(leagueSimulation.createRoundRobinFixtures(["A", "B", "C", "D"], leagueSimulation.createRandom("kariyer-a"))) !==
    JSON.stringify(leagueSimulation.createRoundRobinFixtures(["A", "B", "C", "D"], leagueSimulation.createRandom("kariyer-b"))));
check(`20 kariyer tohumlu ilk fikstür simülasyonu ${firstMatchScoreVariety} farklı skor çizgisi üretiyor`,
  firstMatchScoreVariety >= 4 &&
  sameCareerFixture.scoreFor === repeatedSameCareerFixture.scoreFor &&
  sameCareerFixture.scoreAgainst === repeatedSameCareerFixture.scoreAgainst &&
  js.includes("careerSeed, randomSeed: careerSeed") &&
  js.includes("state.careerSeed = Number.isInteger(parsed.careerSeed) ? parsed.careerSeed >>> 0 : state.randomSeed") &&
  js.includes("LeagueSimulation.createRandom(`${careerSeed}:${matchSeed}`)"));
check("Aynı maç sonucunda daha iyi hücum aksiyonları reytingi yükseltiyor",
  strongPerformanceRating > poorPerformanceRating);
check(`Aynı performansın farklı kariyer tohumlarında ${firstMatchRatingVariety} farklı reyting üretmesi`,
  firstMatchRatingVariety >= 4);
check("Profesyonel lig prestiji kariyer evresinden önce hesaplanıyor", prestigeProfile.indexOf("if (state.pro)") < prestigeProfile.indexOf('if (state.careerStage === "u19")'));
check("Profesyonel maçlarda lig reytingi güncelleniyor", js.includes("state.stats.streetRating = clamp(state.stats.streetRating +"));
check("Maç sakatlığı sonraki maç haftasını kadro dışı bırakıyor", js.includes("function applyInjury(matchRelated = false)") && js.includes("const injuredWeek = matchRelated ? state.week : state.week - 1;") && js.includes('id="skip-match"'));
check("Maç enerjisi ve yorgunluğu dakika sayısına göre ölçekleniyor", js.includes("const playingFraction = clamp(minutesPlayed / 90, 0, 1)") && js.includes("match.playerMinutes"));
check("Kırmızı kart oyuncunun kritik anlarını sonlandırıyor", js.includes("if (match.sentOff)") && js.includes("match.moments.length"));
check("Sarı kartlar maçta ikinci kartı ve sezonluk beşinci kartı cezalandırıyor", js.includes("match.yellowCardsThisMatch >= 2") && js.includes("state.yellowCards >= 5") && js.includes("state.yellowCards = 0"));
check("Başarısız çalım sonucu çalıma özgü raporlanıyor", js.includes("Çalım denemen başarısız oldu"));
check("Kritik an sayısı takım/oyuncu gücüyle değişiyor ve ekranda toplam sayı gösterilmiyor",
  js.includes("function criticalMomentInputs(match, energy, mentality)") &&
  js.includes("LeagueSimulation.sampleCriticalMomentCount(criticalMomentInputs(match, energy, mentality), gameRandom)") &&
  js.includes("LeagueSimulation.expectedCriticalMomentCount(criticalMomentInputs(match, energy, mentality))") &&
  js.includes("· ${matchMomentPeriod(match)}") && !js.includes("matchMomentProgress"));
check("Kritik olay seçimi dakika, skor, enerji, taktik, reyting, takım gücü ve önceki tercihlere göre uyarlanıyor",
  js.includes("scenario.condition(state.match, state)") &&
  js.includes("scenario.weight(state.match, state)") &&
  js.includes("recentSemanticIds") &&
  js.includes("state.mentality === \"attack\" && attackingEvent") &&
  js.includes("state.match.opponentStrength") &&
  js.includes("state.stats.form"));
check("Kritik an tahmini takım gücü, oyuncu niteliği, taktik ve süreye göre değişiyor",
  strongExpectedMoments > weakExpectedMoments &&
  strongerTeamExpectedMoments > leagueSimulation.expectedCriticalMomentCount(balancedMatchProfile) &&
  moreSkilledPlayerExpectedMoments > leagueSimulation.expectedCriticalMomentCount(balancedMatchProfile) &&
  leagueSimulation.sampleCriticalMomentCount(strongMatchProfile, () => 0) !==
    leagueSimulation.sampleCriticalMomentCount(strongMatchProfile, () => 0.99));
check("Tüketim ürünü aynı haftada ikinci kez kullanılamıyor", js.includes("state.consumableUseWeeks[id] === state.week"));
check("Aksesuar, kıyafet ve bakım bonusu başarı hesabına katılıyor", js.includes("function equippedSupportBonus()") && js.includes("successChance += equippedSupportBonus() * 0.004"));
check("Profesyonel kariyerde mahalle planları ve kurye vardiyası kapanıyor", js.includes('!["work", "street", "study"].includes(plan.id)') && js.includes("state.pro || state.professionalAcademy) { toast(\"Profesyonel kariyerde kurye vardiyası yapamazsın.\")"));
check("Menajer geliri süresiz değil ve sponsorlukta süre/komisyon var", js.includes("commissionRate: 0.1") && js.includes("state.money += state.contract.salary + activeSponsorPay"));
check("Yaş takvimi lig sezonundan bağımsız 52 haftada ilerliyor", js.includes("if (state.ageWeeks >= 52)") && (js.match(/state\.player\.age = Math\.min\(40, state\.player\.age \+ 1\);/g) || []).length === 1);
check("Hikâye olayları yakın geçmişten sonra yeniden kullanılabiliyor", js.includes("state.storyHistory.slice(-12).includes(event.id)") && js.includes("state.storyHistory = state.storyHistory.slice(-12)"));
check("Başlangıç arketipleri farklı motivasyon, başlangıç baskısı ve kariyer yolları taşıyor",
  ["wonderkid", "lower-league-warrior", "broken-captain"].every(id =>
    careerDataModule.CAREER_SCENARIO_PROFILES[id]?.motivation &&
    careerDataModule.CAREER_SCENARIO_PROFILES[id]?.openingEvent &&
    Object.keys(careerDataModule.CAREER_SCENARIO_PROFILES[id]?.paths || {}).length >= 2
  ) &&
  new Set(["wonderkid", "lower-league-warrior", "broken-captain"].map(id =>
    careerDataModule.CAREER_SCENARIO_PROFILES[id].initialPressure
  )).size === 3);
check("Güçlü ve zayıf maçlar kariyer baskısını ve scout ilgisini ters yönde güncelliyor",
  scenarioAfterStrongMatch.pressure < scenarioBeforeMatch.pressure &&
  scenarioAfterStrongMatch.scoutInterest > scenarioBeforeMatch.scoutInterest &&
  scenarioAfterStrongMatch.strongMatches === 1 &&
  scenarioAfterPoorMatch.pressure > scenarioBeforeMatch.pressure &&
  scenarioAfterPoorMatch.scoutInterest < scenarioBeforeMatch.scoutInterest);
check("Kariyer senaryosu kaydı seçilen başlangıç profiline göre doğrulanıp sınırlandırılıyor",
  mismatchedScenario.profileId === "wonderkid" &&
  mismatchedScenario.path === "" &&
  mismatchedScenario.pressure === 100 &&
  mismatchedScenario.scoutInterest === 0);
check("Başlangıç yolları antrenman, maç psikolojisi, sakatlık riski ve transfer ihtimaline bağlanıyor",
  js.includes("scenarioTrainingMultiplier()") &&
  js.includes("activeCareerScenarioProfile().pressureComposure") &&
  js.includes("activeCareerScenarioPath().injuryRiskMultiplier") &&
  js.includes("scenario.scoutInterest * 0.0015") &&
  js.includes("updateScenarioAfterMatch(previous, match, state.start)"));
check("Hikâye olayları profil ve kariyer durumuna göre ağırlıklı seçiliyor, başlangıç olayı erken tetikleniyor",
  js.includes("function storyEventWeight(event)") &&
  js.includes("const totalWeight = eligible.reduce") &&
  ["wonderkid-expectations", "warrior-opportunity", "broken-captain-load"].every(id =>
    Object.values(careerDataModule.CAREER_SCENARIO_PROFILES).some(profile => profile.openingEvent === id)
  ) &&
  js.includes("chance: 1"));
check("Hata sonrası son güvenli durum geri yüklenip otomatik kayıt duruyor", js.includes("state = JSON.parse(lastStableStateSnapshot)") && js.includes("runtimeRecoveryRequired = true"));
check("Geliştirme sunucusunda servis çalışanı devre dışı", js.includes("const isLocalDevelopment") && js.includes("registration.unregister()"));
check("Servis çalışanı güncellemesi kullanıcı onayıyla etkinleşiyor", sw.includes("SKIP_WAITING") && sw.includes("self.skipWaiting()") && html.includes("Şimdi güncelle"));
check("Yerel sunucu host seçeneği ve gzip sunumu var", server.includes('process.env.HOST || "127.0.0.1"') && server.includes("createGzip"));
check("Geri bildirim formu gizlilik ve gerçek yerel hata mesajını gösteriyor", html.includes("Netlify Forms üzerinden geri bildirim amacıyla gönderilir") && js.includes("Yerel sunucu geri bildirim almaz (HTTP 405)"));
const settingsDialogStart = html.indexOf('id="settings-dialog"');
const settingsDialogEnd = html.indexOf("</dialog>", settingsDialogStart);
const disclaimerIndex = html.indexOf("Resmî futbol kulüpleri, ligler veya markalarla bağlantılı değildir.");
check("Yasal açıklama ana ekrandan kaldırılıp Ayarlar'da kapalı ve sakin bir bilgi alanına taşındı",
  settingsDialogStart >= 0 &&
  disclaimerIndex > settingsDialogStart &&
  disclaimerIndex < settingsDialogEnd &&
  html.includes('<details class="settings-legal-note">') &&
  !html.includes('<footer class="footer"><small>'));
check("Otomatik CI kontrolleri ve temiz yayın klasörü yapılandırılmış", fs.existsSync(path.join(root, ".github", "workflows", "check.yml")) && read("build.js").includes("fs.rmSync(path.join(output, entry.name)"));

let failed = false;
for (const item of checks) {
  console.log(`${item.ok ? "PASS" : "FAIL"} ${item.name}`);
  if (!item.ok) failed = true;
}
if (failed) process.exit(1);
require("./league-simulation");
require("./cup-competition");
require("./save-storage");

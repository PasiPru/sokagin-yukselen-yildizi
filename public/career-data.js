(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.CareerData = api;
})(globalThis, function () {
  const CAREER_SCENARIO_PROFILES = {
    wonderkid: {
      motivation: "Beklentiyi kendi hedeflerine dönüştürmek",
      openingEvent: "wonderkid-expectations",
      initialPressure: 58,
      initialScoutInterest: 12,
      starting: {
        stats: { stress: 4, fame: 2 },
        coachTrust: 1,
        fanLove: 2,
        mediaFollowers: 120,
        money: 0,
        teammateBondOffsets: [6, -4, 0]
      },
      trainingMultiplier: 1.025,
      pressureComposure: -2,
      scoutVisibility: 1.05,
      eventWeights: {
        "wonderkid-expectations": 5,
        "wonderkid-pressure": 2,
        "first-contract": 1.2
      },
      paths: {
        "steady-development": {
          label: "Sürece odaklan",
          trainingMultiplier: 0.04,
          pressureComposure: 3,
          scoutVisibility: 0.98
        },
        "public-challenge": {
          label: "Beklentiyi üstlen",
          trainingMultiplier: 0,
          pressureComposure: -2,
          scoutVisibility: 1.04
        }
      }
    },
    "lower-league-warrior": {
      motivation: "Süre alıp istikrarlı performansla basamak çıkmak",
      openingEvent: "warrior-opportunity",
      initialPressure: 43,
      initialScoutInterest: 5,
      starting: {
        stats: { stress: -2, morale: 2, chem: 3 },
        coachTrust: 0,
        fanLove: 1,
        mediaFollowers: 0,
        money: -250,
        teammateBondOffsets: [7, 3, -1]
      },
      trainingMultiplier: 1,
      pressureComposure: 3,
      scoutVisibility: 0.96,
      eventWeights: {
        "warrior-opportunity": 6,
        "warrior-cup-night": 1.6,
        "poor-facilities": 1.25
      },
      paths: {
        "earn-minutes": {
          label: "Dakikaları sahada kazan",
          trainingMultiplier: 0.02,
          pressureComposure: 1,
          scoutVisibility: 1.04
        },
        "study-system": {
          label: "Takım oyununa yatırım yap",
          trainingMultiplier: 0.035,
          pressureComposure: 2,
          scoutVisibility: 0.98
        }
      }
    },
    "broken-captain": {
      motivation: "Sağlığını koruyarak eski seviyene yaklaşmak",
      openingEvent: "broken-captain-load",
      initialPressure: 62,
      initialScoutInterest: 4,
      starting: {
        stats: { stress: 3, morale: -2, energy: -2 },
        coachTrust: -1,
        fanLove: 0,
        mediaFollowers: 20,
        money: -100,
        teammateBondOffsets: [4, -3, 1]
      },
      trainingMultiplier: 0.99,
      pressureComposure: -3,
      scoutVisibility: 0.92,
      eventWeights: {
        "broken-captain-load": 6,
        "broken-captain-doubt": 2.5,
        "injury-fear": 1.5
      },
      paths: {
        "controlled-return": {
          label: "Kontrollü dönüş",
          trainingMultiplier: 0.025,
          pressureComposure: 3,
          scoutVisibility: 0.97,
          injuryRiskMultiplier: 0.92
        },
        "early-risk": {
          label: "Hızlı dönüşü dene",
          trainingMultiplier: 0.015,
          pressureComposure: -2,
          scoutVisibility: 1.04,
          injuryRiskMultiplier: 1.08
        }
      }
    }
  };

  const CAREER_ARCHETYPES = {
    wonderkid: {
      name: "Akademinin Altın Çocuğu",
      story: "10 yaşından beri aynı tesisin kapısından giren, altyapı rekorları ve özel teknik raporla A takıma yükselmiş 17 yaşındaki proje oyuncusu.",
      traits: "Yüksek teknik beklenti · hızlı hücum gelişimi · hatalarda artan medya baskısı"
    },
    "lower-league-warrior": {
      name: "Çamurdan Çıkan İnatçı",
      story: "Sert deplasmanlarda ve zorlu zeminlerde süre alarak TFF 2. Lig'de kendini kanıtlamaya çalışan 17 yaşındaki mücadeleci oyuncu. Maaşı düşük ama rotasyon şansı ve ilk 11 yolu daha kısa.",
      traits: "Düşük maaş · daha fazla forma şansı · savaşçı ruhu · yüksek fiziksel direnç"
    },
    "broken-captain": {
      name: "Kırık Kaptan: Yarım Kalan Hesap",
      story: "16 yaşında kupa yarı finalinin 88. dakikasında ceza sahası girişindeki sert müdahaleyle ön çapraz bağ ve menisküsü yırtılan; 14 aylık tedaviden sonra 17 yaşında son dönüş şansını alan eski altyapı ve genç milli takım kaptanı.",
      traits: "64 OVR · sakatlık öncesi tavan 76 · kilitli 88–92 potansiyel · doktorun yüklenme sınırı"
    }
  };
  const ACHIEVEMENTS = [
    { id: "first-goal", title: "İlk gol", description: "Profesyonel kariyerinde ilk golünü attın.", icon: "⚽" },
    { id: "hundred-matches", title: "100. maç", description: "Kariyerinde 100 resmi maçın tamamladın.", icon: "💯" },
    { id: "derby-hattrick", title: "Derbi hat-trick", description: "Derbi maçında üç gol attın.", icon: "🔥" },
    { id: "return-to-roots", title: "Mahalleye dönüş", description: "Futbolculuk yolculuğunu başladığın yere geri taşıdın.", icon: "🏠" }
  ];
  function getScenarioProfile(id) {
    return CAREER_SCENARIO_PROFILES[id] || CAREER_SCENARIO_PROFILES.wonderkid;
  }
  function createScenarioState(id) {
    const profileId = Object.prototype.hasOwnProperty.call(CAREER_SCENARIO_PROFILES, id)
      ? id
      : "wonderkid";
    const profile = CAREER_SCENARIO_PROFILES[profileId];
    return {
      profileId,
      path: "",
      pressure: profile.initialPressure,
      scoutInterest: profile.initialScoutInterest,
      strongMatches: 0,
      poorMatches: 0,
      milestones: [],
      initialContactsApplied: false
    };
  }
  function normalizeScenarioState(saved, id) {
    const defaults = createScenarioState(id);
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return defaults;
    const profile = getScenarioProfile(defaults.profileId);
    return {
      ...defaults,
      path: Object.prototype.hasOwnProperty.call(profile.paths, saved.path) ? saved.path : "",
      pressure: Number.isFinite(saved.pressure) ? clamp(saved.pressure, 0, 100) : defaults.pressure,
      scoutInterest: Number.isFinite(saved.scoutInterest) ? clamp(saved.scoutInterest, 0, 100) : defaults.scoutInterest,
      strongMatches: Number.isFinite(saved.strongMatches) ? clamp(Math.floor(saved.strongMatches), 0, 20) : 0,
      poorMatches: Number.isFinite(saved.poorMatches) ? clamp(Math.floor(saved.poorMatches), 0, 20) : 0,
      milestones: Array.isArray(saved.milestones)
        ? [...new Set(saved.milestones.filter(item => typeof item === "string"))].slice(-40)
        : [],
      initialContactsApplied: Boolean(saved.initialContactsApplied)
    };
  }
  function updateScenarioAfterMatch(saved, match, id) {
    const scenario = normalizeScenarioState(saved, id || saved?.profileId);
    const profile = getScenarioProfile(scenario.profileId);
    const rating = Number.isFinite(match?.rating) ? clamp(match.rating, 4.5, 10) : 6.5;
    const won = Number(match?.scoreFor) > Number(match?.scoreAgainst);
    const lost = Number(match?.scoreFor) < Number(match?.scoreAgainst);
    const pressureChange = rating >= 8.2
      ? -3
      : rating < 5.8 ? 4 : won ? -1 : lost && match?.derby ? 2 : 0;
    const scoutChange = rating >= 7.5
      ? 1.1 + (Number(match?.goals) > 0 || Number(match?.assists) > 0 ? 0.5 : 0)
      : rating >= 7 ? 0.35 : rating < 5.8 ? -0.65 : 0;
    return {
      ...scenario,
      pressure: clamp(scenario.pressure + pressureChange, 0, 100),
      scoutInterest: clamp(scenario.scoutInterest + scoutChange * profile.scoutVisibility, 0, 100),
      strongMatches: rating >= 7.5 ? clamp(scenario.strongMatches + 1, 0, 20) :
        rating < 6.5 ? 0 : Math.max(0, scenario.strongMatches - 1),
      poorMatches: rating < 5.8 ? clamp(scenario.poorMatches + 1, 0, 20) :
        rating >= 7.2 ? 0 : Math.max(0, scenario.poorMatches - 1)
    };
  }
  function clamp(value, minimum, maximum) {
    return Math.max(minimum, Math.min(maximum, value));
  }
  return {
    CAREER_ARCHETYPES,
    CAREER_SCENARIO_PROFILES,
    ACHIEVEMENTS,
    getScenarioProfile,
    createScenarioState,
    normalizeScenarioState,
    updateScenarioAfterMatch
  };
});

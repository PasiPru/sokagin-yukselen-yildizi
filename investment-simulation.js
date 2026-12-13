(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.InvestmentSimulation = api;
})(globalThis, function () {
  const RISK_PROFILES = Object.freeze({
    low: { min: -0.006, max: 0.009 },
    medium: { min: -0.024, max: 0.032 },
    high: { min: -0.075, max: 0.095 }
  });
  const ASSET_KINDS = new Set(["property", "business", "academy", "fund"]);
  const MAX_ASSETS = 100;
  const MAX_HISTORY = 100;

  function boundedNumber(value, minimum, maximum, fallback = 0) {
    return Number.isFinite(value) ? Math.min(maximum, Math.max(minimum, value)) : fallback;
  }

  function weeklyReturn(risk, sample, marketImpact = 0) {
    const profile = RISK_PROFILES[risk];
    if (!profile || !Number.isFinite(sample) || sample < 0 || sample > 1 ||
        !Number.isFinite(marketImpact)) {
      throw new TypeError("Invalid investment return inputs.");
    }
    return boundedNumber(
      profile.min + sample * (profile.max - profile.min) + marketImpact,
      profile.min * 2,
      profile.max * 2
    );
  }

  function updateAssetValue(asset, sample, marketImpact = 0) {
    if (!asset || typeof asset !== "object" || !Number.isFinite(asset.currentValue) ||
        asset.currentValue < 0) {
      throw new TypeError("Invalid investment asset.");
    }
    const rate = weeklyReturn(asset.risk, sample, marketImpact);
    return {
      currentValue: Math.max(0, Math.round(asset.currentValue * (1 + rate))),
      weeklyReturn: rate
    };
  }

  function normalizeAsset(asset) {
    if (!asset || typeof asset !== "object" || Array.isArray(asset) ||
        typeof asset.id !== "string" || !asset.id ||
        typeof asset.name !== "string" || !asset.name ||
        !ASSET_KINDS.has(asset.kind) || !RISK_PROFILES[asset.risk]) return null;
    const purchasePrice = boundedNumber(asset.purchasePrice, 0, 1_000_000_000);
    const currentValue = boundedNumber(asset.currentValue, 0, 1_000_000_000);
    return {
      id: asset.id.slice(0, 120),
      optionId: typeof asset.optionId === "string" ? asset.optionId.slice(0, 80) : "",
      kind: asset.kind,
      name: asset.name.slice(0, 120),
      risk: asset.risk,
      purchasePrice,
      currentValue,
      weeklyIncome: boundedNumber(asset.weeklyIncome, 0, 10_000_000),
      weeklyMaintenance: boundedNumber(asset.weeklyMaintenance, 0, 10_000_000),
      sharePercent: boundedNumber(asset.sharePercent, 0, 100),
      acquiredWeek: Math.floor(boundedNumber(asset.acquiredWeek, 0, 1_000_000)),
      saleDelayWeeks: Math.floor(boundedNumber(asset.saleDelayWeeks, 0, 52)),
      saleWeeksRemaining: Number.isInteger(asset.saleWeeksRemaining)
        ? Math.floor(boundedNumber(asset.saleWeeksRemaining, 0, 52))
        : null,
      saleFeeRate: boundedNumber(asset.saleFeeRate, 0, 0.5),
      lastReturn: boundedNumber(asset.lastReturn, -1, 1)
    };
  }

  function normalizeHistory(item) {
    if (!item || typeof item !== "object" || Array.isArray(item) ||
        typeof item.title !== "string" || typeof item.text !== "string") return null;
    return {
      week: Math.floor(boundedNumber(item.week, 0, 1_000_000)),
      type: typeof item.type === "string" ? item.type.slice(0, 32) : "update",
      kind: typeof item.kind === "string" ? item.kind.slice(0, 24) : "",
      title: item.title.slice(0, 120),
      text: item.text.slice(0, 320),
      amount: boundedNumber(item.amount, -1_000_000_000, 1_000_000_000)
    };
  }

  function normalizePortfolio(portfolio) {
    const source = portfolio && typeof portfolio === "object" && !Array.isArray(portfolio)
      ? portfolio
      : {};
    return {
      assets: Array.isArray(source.assets)
        ? source.assets.map(normalizeAsset).filter(Boolean).slice(-MAX_ASSETS)
        : [],
      history: Array.isArray(source.history)
        ? source.history.map(normalizeHistory).filter(Boolean).slice(0, MAX_HISTORY)
        : [],
      realizedProfit: boundedNumber(source.realizedProfit, -1_000_000_000, 1_000_000_000),
      sponsorAllocationPercent: [0, 25, 50, 75].includes(source.sponsorAllocationPercent)
        ? source.sponsorAllocationPercent
        : 0,
      milestones: Array.isArray(source.milestones)
        ? [...new Set(source.milestones.filter(id => typeof id === "string").map(id => id.slice(0, 48)))].slice(0, 32)
        : [],
      postCareerYears: Math.floor(boundedNumber(source.postCareerYears, 0, 1_000_000)),
      lastMarketNewsWeek: Math.floor(boundedNumber(source.lastMarketNewsWeek, 0, 1_000_000))
    };
  }

  function summarizePortfolio(portfolio) {
    const assets = portfolio && Array.isArray(portfolio.assets) ? portfolio.assets : [];
    const currentValue = assets.reduce((total, asset) => total + Math.max(0, Number(asset.currentValue) || 0), 0);
    const purchasePrice = assets.reduce((total, asset) => total + Math.max(0, Number(asset.purchasePrice) || 0), 0);
    const weeklyIncome = assets.reduce((total, asset) => {
      const basis = Math.max(1, Number(asset.purchasePrice) || 0);
      return total + Math.max(0, Number(asset.weeklyIncome) || 0) *
        Math.max(0, Number(asset.currentValue) || 0) / basis;
    }, 0);
    const weeklyMaintenance = assets.reduce((total, asset) =>
      total + Math.max(0, Number(asset.weeklyMaintenance) || 0), 0);
    const realizedProfit = Number.isFinite(portfolio && portfolio.realizedProfit)
      ? portfolio.realizedProfit
      : 0;
    return {
      currentValue: Math.round(currentValue),
      purchasePrice: Math.round(purchasePrice),
      unrealizedProfit: Math.round(currentValue - purchasePrice),
      realizedProfit: Math.round(realizedProfit),
      totalProfit: Math.round(currentValue - purchasePrice + realizedProfit),
      weeklyIncome: Math.round(weeklyIncome),
      weeklyMaintenance: Math.round(weeklyMaintenance),
      weeklyNetIncome: Math.round(weeklyIncome - weeklyMaintenance)
    };
  }

  function calculateNetWorth({ cash = 0, investments = 0, homes = 0, vehicles = 0, otherAssets = 0, debt = 0 } = {}) {
    const values = [cash, investments, homes, vehicles, otherAssets, debt];
    if (!values.every(Number.isFinite)) throw new TypeError("Invalid net-worth inputs.");
    const totalAssets = cash + investments + homes + vehicles + otherAssets;
    return {
      totalAssets: Math.round(totalAssets),
      totalDebt: Math.round(Math.max(0, debt)),
      netWorth: Math.round(totalAssets - Math.max(0, debt))
    };
  }

  return {
    RISK_PROFILES,
    weeklyReturn,
    updateAssetValue,
    normalizePortfolio,
    summarizePortfolio,
    calculateNetWorth
  };
});

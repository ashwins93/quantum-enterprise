export const BUSINESS_DATA = [
  {
    id: "timeDilation",
    name: "Time Dilation Unit",
    baseIncome: 0.1,
    baseInterval: 1000,
    baseCost: 10,
    costMultiplier: 1.07,
    managerCost: 100,
  },
  {
    id: "spaceWeaving",
    name: "Space-Time Fabric Weaving",
    baseIncome: 0.6,
    baseInterval: 3000,
    baseCost: 60,
    costMultiplier: 1.15,
    managerCost: 1500,
  },
  {
    id: "gravitonMining",
    name: "Graviton Mining Rig",
    baseIncome: 5,
    baseInterval: 10000,
    baseCost: 500,
    costMultiplier: 1.14,
    managerCost: 20000,
  },
  {
    id: "multiverseMgmt",
    name: "Multiverse Management Office",
    baseIncome: 25,
    baseInterval: 30000,
    baseCost: 5000,
    costMultiplier: 1.13,
    managerCost: 100000,
  },
  {
    id: "realityAnchor",
    name: "Reality Anchor",
    baseIncome: 100,
    baseInterval: 60000,
    baseCost: 50000,
    costMultiplier: 1.12,
    managerCost: 1000000,
  },
];

export const BUSINESS_MILESTONES = {
  timeDilation: [
    {
      level: 10,
      effect: "speed",
      multiplier: 2.0,
      description: "Time Dilation speed x2",
    },
    {
      level: 25,
      effect: "income",
      multiplier: 3.0,
      description: "Time Dilation income x3",
    },
    {
      level: 50,
      effect: "speed",
      multiplier: 2.0,
      description: "Time Dilation speed x2",
    },
    {
      level: 75,
      effect: "income",
      multiplier: 3.0,
      description: "Time Dilation income x3",
    },
    {
      level: 100,
      effect: "speed",
      multiplier: 5.0,
      description: "Time Dilation speed x5 (PERMANENT)",
    },
  ],
  spaceWeaving: [
    {
      level: 10,
      effect: "speed",
      multiplier: 2.0,
      description: "Space Weaving speed x2",
    },
    {
      level: 25,
      effect: "income",
      multiplier: 3.0,
      description: "Space Weaving income x3",
    },
    {
      level: 50,
      effect: "speed",
      multiplier: 2.0,
      description: "Space Weaving speed x2",
    },
    {
      level: 75,
      effect: "income",
      multiplier: 3.0,
      description: "Space Weaving income x3",
    },
    {
      level: 100,
      effect: "speed",
      multiplier: 5.0,
      description: "Space Weaving speed x5 (PERMANENT)",
    },
  ],
  gravitonMining: [
    {
      level: 10,
      effect: "speed",
      multiplier: 2.0,
      description: "Graviton Mining speed x2",
    },
    {
      level: 25,
      effect: "income",
      multiplier: 3.0,
      description: "Graviton Mining income x3",
    },
    {
      level: 50,
      effect: "speed",
      multiplier: 2.0,
      description: "Graviton Mining speed x2",
    },
    {
      level: 75,
      effect: "income",
      multiplier: 3.0,
      description: "Graviton Mining income x3",
    },
    {
      level: 100,
      effect: "income",
      multiplier: 5.0,
      description: "Graviton Mining income x5 (PERMANENT)",
    },
  ],
  multiverseMgmt: [
    {
      level: 10,
      effect: "speed",
      multiplier: 2.0,
      description: "Multiverse Mgmt speed x2",
    },
    {
      level: 25,
      effect: "income",
      multiplier: 3.0,
      description: "Multiverse Mgmt income x3",
    },
    {
      level: 50,
      effect: "speed",
      multiplier: 2.0,
      description: "Multiverse Mgmt speed x2",
    },
    {
      level: 75,
      effect: "income",
      multiplier: 3.0,
      description: "Multiverse Mgmt income x3",
    },
    {
      level: 100,
      effect: "income",
      multiplier: 5.0,
      description: "Multiverse Mgmt income x5 (PERMANENT)",
    },
  ],
  realityAnchor: [
    {
      level: 10,
      effect: "speed",
      multiplier: 2.0,
      description: "Reality Anchor speed x2",
    },
    {
      level: 25,
      effect: "income",
      multiplier: 3.0,
      description: "Reality Anchor income x3",
    },
    {
      level: 50,
      effect: "speed",
      multiplier: 2.0,
      description: "Reality Anchor speed x2",
    },
    {
      level: 75,
      effect: "income",
      multiplier: 3.0,
      description: "Reality Anchor income x3",
    },
    {
      level: 100,
      effect: "income",
      multiplier: 5.0,
      description: "Reality Anchor income x5 (PERMANENT)",
    },
  ],
};

export const UPGRADE_DATA = [
  // Global (like your original)
  {
    id: "globalSpeed1",
    name: "Quantum Acceleration",
    description: "Doubles the speed of ALL businesses.",
    cost: 10000,
    type: "global",
    effect: "speed",
    value: 2.0,
    purchased: false,
  },
  {
    id: "globalIncome1",
    name: "Universal Tax Treaty",
    description: "Triples the income of ALL businesses.",
    cost: 50000,
    type: "global",
    effect: "income",
    value: 3.0,
    purchased: false,
  },

  // Business-Specific
  {
    id: "td_inc_1",
    name: "Focused Dilation",
    description: "Triples the income of 'Time Dilation Units'.",
    cost: 1000,
    type: "business",
    targetId: "timeDilation", // Targets this specific business ID
    effect: "income",
    value: 3.0,
    purchased: false,
  },
  {
    id: "sw_speed_1",
    name: "Faster Looms",
    description: "Doubles the speed of 'Space-Time Fabric Weaving'.",
    cost: 5000,
    type: "business",
    targetId: "spaceWeaving",
    effect: "speed",
    value: 2.0,
    purchased: false,
  },
  {
    id: "gm_inc_1",
    name: "Deeper Rigs",
    description: "Triples the income of 'Graviton Mining Rigs'.",
    cost: 25000,
    type: "business",
    targetId: "gravitonMining",
    effect: "income",
    value: 3.0,
    purchased: false,
  },

  // Unlock
  {
    id: "unlockPrestige",
    name: "Discover Temporal Rift",
    description:
      "Allows you to reset your progress for a powerful new currency.",
    cost: 1e18, // 1 Quintillion (make it very expensive)
    type: "unlock",
    targetId: "prestige",
    purchased: false,
  },
];

export const PRESTIGE_UPGRADES = [
  {
    id: "permSpeed1",
    name: "Timeline Acceleration",
    description: "All businesses are 100% faster (x2).",
    cost: 10, // Costs 10 Temporal Essence
  },
  {
    id: "permManagerCost",
    name: "Executive Training",
    description: "All Manager costs are reduced by 50%.",
    cost: 25,
  },
  {
    id: "permStartMoney",
    name: "Initial Investment",
    description: "Start each new run with 1000 money.",
    cost: 5,
  },
  {
    id: "permCostScaling",
    name: "Cosmic Efficiency",
    description:
      "All business cost multipliers are reduced by 0.01 (e.g. 1.07 -> 1.06).",
    cost: 100, // Very expensive and powerful!
  },
  {
    id: "permPrestigeGain",
    name: "Temporal Echo",
    description: "Gain 10% more Temporal Essence on all future resets.",
    cost: 50,
  },
  {
    id: "permMilestoneBoost",
    name: "Accelerated Learning",
    description: "All level-based milestone bonuses are 2x as effective.",
    cost: 75,
  },
];

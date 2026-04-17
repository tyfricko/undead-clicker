// Game Constants

export const GAME_CONFIG = {
  COMBO_DECAY_TIME: 2000,
  COMBO_WINDOW_TIME: 1000,
  SAVE_INTERVAL: 10000,
  PASSIVE_INCOME_INTERVAL: 1000,
  COMBO_UPDATE_INTERVAL: 250,
};

export const COMBO_THRESHOLDS = [
  { count: 20, multiplier: 3.0, color: '#dc2626' },
  { count: 10, multiplier: 2.0, color: '#f97316' },
  { count: 5, multiplier: 1.5, color: '#facc15' },
];

export const DEFAULT_UPGRADES = [
  { id: 1, name: 'Sharpened Fangs', cost: 10, powerIncrease: 1, purchased: false },
  { id: 2, name: 'Undead Strength', cost: 50, powerIncrease: 5, purchased: false },
  { id: 3, name: 'Vampiric Might', cost: 100, powerIncrease: 10, purchased: false },
  { id: 4, name: 'Blood Frenzy', cost: 1000, powerIncrease: 0, unlocksCombo: true, purchased: false }
];

export const DEFAULT_MINIONS = [
  { id: 1, name: 'Zombie Minion', cost: 25, income: 0.1, owned: 0 },
  { id: 2, name: 'Skeleton Worker', cost: 100, income: 0.5, owned: 0 },
  { id: 3, name: 'Vampire Thrall', cost: 500, income: 2, owned: 0 }
];

export const ESSENCE_UPGRADES = [
  { id: 1, name: 'Soul Infusion', desc: '+10% click power', cost: 5, purchased: false },
  { id: 2, name: 'Ritual Overflow', desc: '+10% passive income', cost: 8, purchased: false },
  { id: 3, name: 'Vampiric Preservation', desc: 'Keep 10% blood on reset (future)', cost: 12, purchased: false }
];

export const BOSS_CONFIG = {
  BASE_HP: 1000,
  BASE_TIME: 30,
  BLOOD_REWARD_BASE: 500,
  BLOOD_REWARD_VARIANCE: 500,
  ESSENCE_REWARD_BASE: 1,
  ESSENCE_REWARD_VARIANCE: 3,
};

export const STORAGE_KEY = 'undeadClickerSave';

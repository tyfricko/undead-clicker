import { DEFAULT_UPGRADES, DEFAULT_MINIONS, ESSENCE_UPGRADES } from '../utils/constants.js';
import { deepClone } from '../utils/helpers.js';

/**
 * GameState class - Manages all game state with encapsulation
 */
export class GameState {
  constructor() {
    this.reset();
  }

  reset() {
    this.blood = 0;
    this.essence = 0;
    this.clickPower = 1;
    this.passiveIncome = 0;
    this.upgrades = deepClone(DEFAULT_UPGRADES);
    this.minions = deepClone(DEFAULT_MINIONS);
    this.comboCount = 0;
    this.lastClickTime = 0;
    this.comboMultiplier = 1;
    this.comboActive = false;
    this.comboUnlocked = false;
    this.essenceUpgrades = deepClone(ESSENCE_UPGRADES);
  }

  // Getters
  getBlood() { return this.blood; }
  getEssence() { return this.essence; }
  getClickPower() { return this.clickPower; }
  getPassiveIncome() { return this.passiveIncome; }
  getUpgrades() { return this.upgrades; }
  getMinions() { return this.minions; }
  getEssenceUpgrades() { return this.essenceUpgrades; }
  
  getComboState() {
    return {
      count: this.comboCount,
      multiplier: this.comboMultiplier,
      active: this.comboActive,
      unlocked: this.comboUnlocked,
      lastClickTime: this.lastClickTime
    };
  }

  // Setters and state modifiers
  addBlood(amount) { this.blood += amount; }
  addEssence(amount) { this.essence += amount; }
  setClickPower(value) { this.clickPower = value; }
  multiplyClickPower(factor) { this.clickPower *= factor; }
  addPassiveIncome(amount) { this.passiveIncome += amount; }
  multiplyPassiveIncome(factor) { this.passiveIncome *= factor; }

  updateCombo(count, multiplier, active, lastClickTime) {
    this.comboCount = count;
    this.comboMultiplier = multiplier;
    this.comboActive = active;
    this.lastClickTime = lastClickTime;
  }

  unlockCombo() { this.comboUnlocked = true; }

  // Serialization for save/load
  toJSON() {
    return {
      blood: this.blood,
      essence: this.essence,
      clickPower: this.clickPower,
      passiveIncome: this.passiveIncome,
      upgrades: this.upgrades,
      minions: this.minions,
      comboCount: this.comboCount,
      comboMultiplier: this.comboMultiplier,
      comboActive: this.comboActive,
      comboUnlocked: this.comboUnlocked,
      essenceUpgrades: this.essenceUpgrades
    };
  }

  fromJSON(data) {
    if (data.blood !== undefined) this.blood = data.blood;
    if (data.essence !== undefined) this.essence = data.essence;
    if (data.clickPower !== undefined) this.clickPower = data.clickPower;
    if (data.passiveIncome !== undefined) this.passiveIncome = data.passiveIncome;
    if (data.upgrades) this.upgrades = data.upgrades;
    if (data.minions) this.minions = data.minions;
    if (data.comboCount !== undefined) this.comboCount = data.comboCount;
    if (data.comboMultiplier !== undefined) this.comboMultiplier = data.comboMultiplier;
    if (data.comboActive !== undefined) this.comboActive = data.comboActive;
    if (data.comboUnlocked !== undefined) this.comboUnlocked = data.comboUnlocked;
    if (data.essenceUpgrades) this.essenceUpgrades = data.essenceUpgrades;
  }
}

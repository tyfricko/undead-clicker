import { ESSENCE_UPGRADES } from '../utils/constants.js';
import { deepClone } from '../utils/helpers.js';

/**
 * EssenceSystem - Manages Dark Essence and essence upgrades
 */
export class EssenceSystem {
  constructor(gameState) {
    this.gameState = gameState;
  }

  /**
   * Buy an essence upgrade by ID
   * @param {number} id - Upgrade ID
   * @returns {boolean} Whether purchase was successful
   */
  buyUpgrade(id) {
    const upgrades = this.gameState.getEssenceUpgrades();
    const upgrade = upgrades.find(u => u.id === id);

    if (!upgrade || upgrade.purchased || this.gameState.getEssence() < upgrade.cost) {
      return false;
    }

    this.gameState.addEssence(-upgrade.cost);
    upgrade.purchased = true;

    // Apply effects based on upgrade type
    this.applyUpgradeEffect(upgrade);

    return true;
  }

  /**
   * Apply the effect of an essence upgrade
   * @param {object} upgrade - Upgrade object
   */
  applyUpgradeEffect(upgrade) {
    switch (upgrade.id) {
      case 1: // Soul Infusion - +10% click power
        this.gameState.multiplyClickPower(1.10);
        break;
      case 2: // Ritual Overflow - +10% passive income
        this.gameState.multiplyPassiveIncome(1.10);
        break;
      case 3: // Vampiric Preservation - future feature
        // Placeholder for future reset mechanic
        break;
      default:
        console.warn(`Unknown essence upgrade: ${upgrade.id}`);
    }
  }

  /**
   * Check if player can afford essence upgrade
   * @param {number} id - Upgrade ID
   * @returns {boolean} Whether player can afford
   */
  canAffordUpgrade(id) {
    const upgrades = this.gameState.getEssenceUpgrades();
    const upgrade = upgrades.find(u => u.id === id);
    return upgrade && !upgrade.purchased && this.gameState.getEssence() >= upgrade.cost;
  }

  /**
   * Get all available essence upgrades
   * @returns {Array} Array of available upgrades
   */
  getAvailableUpgrades() {
    return this.gameState.getEssenceUpgrades().filter(u => !u.purchased);
  }

  /**
   * Reset essence upgrades (for game reset)
   */
  reset() {
    this.gameState.essenceUpgrades = deepClone(ESSENCE_UPGRADES);
  }
}

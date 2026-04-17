/**
 * UpgradeSystem - Manages upgrades and minions purchasing logic
 */
export class UpgradeSystem {
  constructor(gameState) {
    this.gameState = gameState;
  }

  /**
   * Purchase an upgrade by ID
   * @param {number} id - Upgrade ID
   * @returns {boolean} Whether purchase was successful
   */
  purchaseUpgrade(id) {
    const upgrades = this.gameState.getUpgrades();
    const upgrade = upgrades.find(u => u.id === id);

    if (!upgrade || upgrade.purchased || this.gameState.getBlood() < upgrade.cost) {
      return false;
    }

    this.gameState.addBlood(-upgrade.cost);
    upgrade.purchased = true;
    this.gameState.setClickPower(this.gameState.getClickPower() + upgrade.powerIncrease);

    if (upgrade.unlocksCombo) {
      this.gameState.unlockCombo();
    }

    return true;
  }

  /**
   * Purchase a minion by ID
   * @param {number} id - Minion ID
   * @returns {boolean} Whether purchase was successful
   */
  purchaseMinion(id) {
    const minions = this.gameState.getMinions();
    const minion = minions.find(m => m.id === id);

    if (!minion || this.gameState.getBlood() < minion.cost) {
      return false;
    }

    this.gameState.addBlood(-minion.cost);
    minion.owned++;
    this.gameState.addPassiveIncome(minion.income);
    minion.cost = Math.floor(minion.cost * 1.15);

    return true;
  }

  /**
   * Check if player can afford upgrade
   * @param {number} id - Upgrade ID
   * @returns {boolean} Whether player can afford
   */
  canAffordUpgrade(id) {
    const upgrades = this.gameState.getUpgrades();
    const upgrade = upgrades.find(u => u.id === id);
    return upgrade && !upgrade.purchased && this.gameState.getBlood() >= upgrade.cost;
  }

  /**
   * Check if player can afford minion
   * @param {number} id - Minion ID
   * @returns {boolean} Whether player can afford
   */
  canAffordMinion(id) {
    const minions = this.gameState.getMinions();
    const minion = minions.find(m => m.id === id);
    return minion && this.gameState.getBlood() >= minion.cost;
  }

  /**
   * Get all available upgrades (not purchased)
   * @returns {Array} Array of available upgrades
   */
  getAvailableUpgrades() {
    return this.gameState.getUpgrades().filter(u => !u.purchased);
  }

  /**
   * Get all purchased upgrades
   * @returns {Array} Array of purchased upgrades
   */
  getPurchasedUpgrades() {
    return this.gameState.getUpgrades().filter(u => u.purchased);
  }
}

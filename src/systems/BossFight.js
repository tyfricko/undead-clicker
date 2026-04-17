import { BOSS_CONFIG } from '../utils/constants.js';
import { randomInRange } from '../utils/helpers.js';

/**
 * BossFight - Manages boss battle mechanics
 */
export class BossFight {
  constructor(gameState, onVictory, onDefeat) {
    this.gameState = gameState;
    this.onVictory = onVictory;
    this.onDefeat = onDefeat;
    
    this.hp = 0;
    this.maxHp = 0;
    this.time = 0;
    this.active = false;
    this.interval = null;
  }

  /**
   * Start a boss fight
   */
  start() {
    if (this.active) return;

    this.active = true;
    this.maxHp = BOSS_CONFIG.BASE_HP;
    this.hp = this.maxHp;
    this.time = BOSS_CONFIG.BASE_TIME;

    // Notify UI to show boss modal
    if (this.onBossStart) {
      this.onBossStart();
    }

    // Start boss timer
    this.interval = setInterval(() => this.tick(), 1000);
  }

  /**
   * Boss tick - called every second
   */
  tick() {
    if (!this.active) return;

    this.time--;

    // Passive damage from minions
    this.hp -= this.gameState.getPassiveIncome();

    // Update UI
    if (this.onBossUpdate) {
      this.onBossUpdate(this.hp, this.maxHp, this.time);
    }

    // Check end conditions
    if (this.hp <= 0) {
      this.end(true);
    } else if (this.time <= 0) {
      this.end(false);
    }
  }

  /**
   * Player attacks boss
   */
  attack() {
    if (!this.active) return;

    this.hp -= this.gameState.getClickPower();

    if (this.onBossUpdate) {
      this.onBossUpdate(this.hp, this.maxHp, this.time);
    }

    if (this.hp <= 0) {
      this.end(true);
    }
  }

  /**
   * End the boss fight
   * @param {boolean} victory - Whether player won
   */
  end(victory) {
    if (!this.active) return;

    clearInterval(this.interval);
    this.active = false;

    if (this.onBossEnd) {
      this.onBossEnd();
    }

    if (victory) {
      const bloodReward = randomInRange(
        BOSS_CONFIG.BLOOD_REWARD_BASE,
        BOSS_CONFIG.BLOOD_REWARD_BASE + BOSS_CONFIG.BLOOD_REWARD_VARIANCE
      );
      const essenceReward = randomInRange(
        BOSS_CONFIG.ESSENCE_REWARD_BASE,
        BOSS_CONFIG.ESSENCE_REWARD_BASE + BOSS_CONFIG.ESSENCE_REWARD_VARIANCE
      );

      this.gameState.addBlood(bloodReward);
      this.gameState.addEssence(essenceReward);

      if (this.onVictory) {
        this.onVictory(bloodReward, essenceReward);
      }
    } else {
      if (this.onDefeat) {
        this.onDefeat();
      }
    }
  }

  /**
   * Get current boss state
   * @returns {object} Boss state object
   */
  getState() {
    return {
      hp: this.hp,
      maxHp: this.maxHp,
      time: this.time,
      active: this.active,
      percent: this.maxHp > 0 ? (this.hp / this.maxHp) * 100 : 0
    };
  }

  /**
   * Reset boss state
   */
  reset() {
    if (this.interval) {
      clearInterval(this.interval);
    }
    this.active = false;
    this.hp = 0;
    this.maxHp = 0;
    this.time = 0;
  }
}

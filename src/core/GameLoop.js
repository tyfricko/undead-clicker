/**
 * Game Loop - Manages game timing and periodic updates
 */
import { GAME_CONFIG } from '../utils/constants.js';

export class GameLoop {
  constructor(gameState, uiManager, saveSystem) {
    this.gameState = gameState;
    this.uiManager = uiManager;
    this.saveSystem = saveSystem;
    
    this.passiveInterval = null;
    this.comboInterval = null;
  }

  /**
   * Start the game loop
   */
  start() {
    // Passive income tick
    this.passiveInterval = setInterval(() => {
      const income = this.gameState.getPassiveIncome();
      if (income > 0) {
        this.gameState.addBlood(income);
        this.uiManager.updateResources();
      }
    }, GAME_CONFIG.PASSIVE_INCOME_INTERVAL);

    // Combo update tick
    this.comboInterval = setInterval(() => {
      this.uiManager.updateCombo();
    }, GAME_CONFIG.COMBO_UPDATE_INTERVAL);
  }

  /**
   * Stop the game loop
   */
  stop() {
    if (this.passiveInterval) {
      clearInterval(this.passiveInterval);
      this.passiveInterval = null;
    }
    if (this.comboInterval) {
      clearInterval(this.comboInterval);
      this.comboInterval = null;
    }
  }
}

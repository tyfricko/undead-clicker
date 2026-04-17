import { COMBO_THRESHOLDS, GAME_CONFIG } from '../utils/constants.js';

/**
 * ComboSystem - Manages combo mechanics and multiplier calculations
 */
export class ComboSystem {
  constructor(gameState) {
    this.gameState = gameState;
  }

  /**
   * Get multiplier based on combo count
   * @param {number} count - Current combo count
   * @returns {number} Multiplier value
   */
  getMultiplier(count) {
    for (const threshold of COMBO_THRESHOLDS) {
      if (count >= threshold.count) {
        return threshold.multiplier;
      }
    }
    return 1.0;
  }

  /**
   * Get color for current multiplier
   * @param {number} multiplier - Current multiplier
   * @returns {string} Color hex code
   */
  getMultiplierColor(multiplier) {
    const threshold = COMBO_THRESHOLDS.find(t => t.multiplier === multiplier);
    return threshold ? threshold.color : '#9ca3af';
  }

  /**
   * Update combo state based on click timing
   */
  update() {
    const state = this.gameState.getComboState();
    
    if (!state.unlocked) {
      return { 
        count: 0, 
        multiplier: 1, 
        active: false, 
        percent: 0,
        color: '#9ca3af'
      };
    }

    const now = Date.now();
    const timeSinceClick = now - state.lastClickTime;

    // Check if combo has decayed
    if (timeSinceClick > GAME_CONFIG.COMBO_DECAY_TIME && state.active) {
      this.gameState.updateCombo(0, 1, false, 0);
      return { 
        count: 0, 
        multiplier: 1, 
        active: false,
        percent: 0,
        color: '#9ca3af'
      };
    }

    // Calculate new multiplier
    const multiplier = this.getMultiplier(state.count);
    const active = multiplier > 1;

    this.gameState.updateCombo(state.count, multiplier, active, state.lastClickTime);

    const percent = Math.min(state.count / COMBO_THRESHOLDS[0].count, 1) * 100;
    const color = this.getMultiplierColor(multiplier);

    return {
      count: state.count,
      multiplier,
      active,
      percent,
      color,
      displayText: multiplier > 1 ? `Combo x${multiplier.toFixed(1)}!` : ''
    };
  }

  /**
   * Process a click for combo tracking
   */
  handleClick() {
    const state = this.gameState.getComboState();
    const now = Date.now();

    if (state.unlocked) {
      if (now - state.lastClickTime < GAME_CONFIG.COMBO_WINDOW_TIME) {
        this.gameState.updateCombo(state.count + 1, state.multiplier, state.active, now);
      } else {
        this.gameState.updateCombo(1, 1, false, now);
      }
    }
  }

  /**
   * Reset combo to initial state
   */
  reset() {
    this.gameState.updateCombo(0, 1, false, 0);
  }
}

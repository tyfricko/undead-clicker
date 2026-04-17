import { STORAGE_KEY, GAME_CONFIG } from '../utils/constants.js';

/**
 * SaveSystem - Manages game save/load functionality
 */
export class SaveSystem {
  constructor(gameState) {
    this.gameState = gameState;
    this.saveInterval = null;
  }

  /**
   * Save game to localStorage
   * @returns {boolean} Whether save was successful
   */
  save() {
    try {
      const saveData = {
        gameState: this.gameState.toJSON(),
        version: '1.0.0',
        timestamp: Date.now()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
      return true;
    } catch (error) {
      console.error('Failed to save game:', error);
      return false;
    }
  }

  /**
   * Load game from localStorage
   * @returns {object|null} Loaded data or null if no save exists
   */
  load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return null;

      const data = JSON.parse(saved);
      
      if (data.gameState) {
        this.gameState.fromJSON(data.gameState);
      }
      
      return data;
    } catch (error) {
      console.error('Failed to load game:', error);
      return null;
    }
  }

  /**
   * Start auto-save interval
   */
  startAutoSave() {
    this.stopAutoSave();
    this.saveInterval = setInterval(() => {
      this.save();
    }, GAME_CONFIG.SAVE_INTERVAL);
  }

  /**
   * Stop auto-save interval
   */
  stopAutoSave() {
    if (this.saveInterval) {
      clearInterval(this.saveInterval);
      this.saveInterval = null;
    }
  }

  /**
   * Reset save data
   */
  clearSave() {
    localStorage.removeItem(STORAGE_KEY);
  }

  /**
   * Check if save exists
   * @returns {boolean} Whether a save file exists
   */
  hasSave() {
    return localStorage.getItem(STORAGE_KEY) !== null;
  }
}

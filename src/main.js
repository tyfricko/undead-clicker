/**
 * Main entry point - Initializes and runs the game
 */
import { GameState } from './core/GameState.js';
import { ComboSystem } from './systems/ComboSystem.js';
import { ClickHandler } from './systems/ClickHandler.js';
import { UpgradeSystem } from './systems/UpgradeSystem.js';
import { EssenceSystem } from './systems/EssenceSystem.js';
import { BossFight } from './systems/BossFight.js';
import { EffectSystem } from './systems/EffectSystem.js';
import { SaveSystem } from './systems/SaveSystem.js';
import { UIManager } from './ui/UIManager.js';
import { EventManager } from './core/EventManager.js';
import { GameLoop } from './core/GameLoop.js';

/**
 * Game class - Main orchestrator for all game systems
 */
class Game {
  constructor() {
    // Initialize core state
    this.gameState = new GameState();
    
    // Initialize systems
    this.effectSystem = new EffectSystem();
    this.comboSystem = new ComboSystem(this.gameState);
    this.clickHandler = new ClickHandler(this.gameState, this.comboSystem, this.effectSystem);
    this.upgradeSystem = new UpgradeSystem(this.gameState);
    this.essenceSystem = new EssenceSystem(this.gameState);
    this.bossFight = new BossFight(
      this.gameState,
      (blood, essence) => this.onBossVictory(blood, essence),
      () => this.onBossDefeat()
    );
    this.saveSystem = new SaveSystem(this.gameState);
    
    // Initialize UI and events
    this.uiManager = new UIManager(this.gameState, this.comboSystem);
    this.eventManager = new EventManager(
      this.gameState,
      this.clickHandler,
      this.upgradeSystem,
      this.essenceSystem,
      this.bossFight,
      this.uiManager,
      this.saveSystem
    );
    
    // Initialize game loop
    this.gameLoop = new GameLoop(this.gameState, this.uiManager, this.saveSystem);
  }

  /**
   * Initialize and start the game
   */
  init() {
    // Try to load saved game
    const savedData = this.saveSystem.load();
    
    if (savedData) {
      console.log('Loaded saved game');
    } else {
      console.log('Starting new game');
    }
    
    // Initial UI render
    this.uiManager.update();
    
    // Setup event listeners
    this.eventManager.init();
    
    // Start game loops
    this.gameLoop.start();
    
    // Start auto-save
    this.saveSystem.startAutoSave();
    
    // Setup page unload handler
    window.addEventListener('beforeunload', () => {
      this.saveSystem.save();
    });
    
    console.log('Game initialized successfully!');
  }

  /**
   * Handle boss victory
   * @param {number} bloodReward - Blood reward
   * @param {number} essenceReward - Essence reward
   */
  onBossVictory(bloodReward, essenceReward) {
    console.log(`Boss defeated! Rewards: ${bloodReward} blood, ${essenceReward} essence`);
  }

  /**
   * Handle boss defeat
   */
  onBossDefeat() {
    console.log('Boss fight lost');
  }

  /**
   * Reset the game
   */
  reset() {
    this.gameLoop.stop();
    this.eventManager.destroy();
    this.saveSystem.clearSave();
    this.gameState.reset();
    this.uiManager.update();
    this.init();
  }
}

// Start the game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const game = new Game();
  game.init();
  
  // Expose game instance for debugging (optional)
  window.game = game;
});

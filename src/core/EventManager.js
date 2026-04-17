/**
 * EventManager - Handles event delegation and input binding
 */
export class EventManager {
  constructor(gameState, clickHandler, upgradeSystem, essenceSystem, bossFight, uiManager, saveSystem) {
    this.gameState = gameState;
    this.clickHandler = clickHandler;
    this.upgradeSystem = upgradeSystem;
    this.essenceSystem = essenceSystem;
    this.bossFight = bossFight;
    this.uiManager = uiManager;
    this.saveSystem = saveSystem;

    this.boundHandlers = {};
  }

  /**
   * Initialize all event listeners
   */
  init() {
    this.bindSkullButton();
    this.bindDelegatedEvents();
    this.bindBossEvents();
    this.bindEssenceShopEvents();
    this.bindSaveEvents();
    this.bindResetEvent();
  }

  /**
   * Bind skull button click handler
   */
  bindSkullButton() {
    const skullButton = document.getElementById('skullButton');
    if (!skullButton) return;

    this.boundHandlers.skullClick = (e) => {
      if (this.bossFight.active) {
        this.bossFight.attack();
      } else {
        this.clickHandler.handleClick(e);
      }
      this.uiManager.update();
    };

    skullButton.addEventListener('click', this.boundHandlers.skullClick);
  }

  /**
   * Bind delegated events for dynamic content
   */
  bindDelegatedEvents() {
    // Handle clicks on minions and upgrades containers
    document.addEventListener('click', (e) => {
      const target = e.target.closest('button[data-action]');
      if (!target) return;

      const action = target.dataset.action;
      const id = parseInt(target.dataset.id, 10);

      switch (action) {
        case 'purchase-minion':
          if (this.upgradeSystem.purchaseMinion(id)) {
            this.uiManager.update();
          }
          break;

        case 'purchase-upgrade':
          if (this.upgradeSystem.purchaseUpgrade(id)) {
            this.uiManager.update();
          }
          break;

        case 'buy-essence-upgrade':
          if (this.essenceSystem.buyUpgrade(id)) {
            this.uiManager.renderEssenceUpgrades();
            this.uiManager.updateResources();
          }
          break;
      }
    });
  }

  /**
   * Bind boss-related events
   */
  bindBossEvents() {
    // Boss start button
    const bossButton = document.querySelector('button[onclick="startBossFight()"]');
    if (bossButton) {
      this.boundHandlers.startBoss = () => this.bossFight.start();
      bossButton.addEventListener('click', this.boundHandlers.startBoss);
      
      // Remove old inline handler
      bossButton.removeAttribute('onclick');
    }

    // Setup boss fight callbacks
    this.bossFight.onBossStart = () => this.uiManager.showBossModal();
    this.bossFight.onBossUpdate = (hp, maxHp, time) => this.uiManager.updateBoss(hp, maxHp, time);
    this.bossFight.onBossEnd = () => this.uiManager.hideBossModal();
    this.bossFight.onVictory = (blood, essence) => {
      this.uiManager.showVictory(blood, essence);
      this.uiManager.update();
    };
    this.bossFight.onDefeat = () => {
      this.uiManager.showDefeat();
    };
  }

  /**
   * Bind essence shop events
   */
  bindEssenceShopEvents() {
    // Open essence shop button
    const openButton = document.querySelector('button[onclick="openEssenceShop()"]');
    if (openButton) {
      this.boundHandlers.openShop = () => this.uiManager.showEssenceShop();
      openButton.addEventListener('click', this.boundHandlers.openShop);
      
      // Remove old inline handler
      openButton.removeAttribute('onclick');
    }

    // Close essence shop button
    const closeButton = document.querySelector('#essenceShop button[onclick="closeEssenceShop()"]');
    if (closeButton) {
      this.boundHandlers.closeShop = () => this.uiManager.hideEssenceShop();
      closeButton.addEventListener('click', this.boundHandlers.closeShop);
      
      // Remove old inline handler
      closeButton.removeAttribute('onclick');
    }
  }

  /**
   * Bind save/load events
   */
  bindSaveEvents() {
    // Save button
    const saveButton = document.querySelector('button[onclick="saveGame()"]');
    if (saveButton) {
      this.boundHandlers.save = () => {
        if (this.saveSystem.save()) {
          console.log('Game saved');
        } else {
          alert('⚠️ Could not save your progress!');
        }
      };
      saveButton.addEventListener('click', this.boundHandlers.save);
      
      // Remove old inline handler
      saveButton.removeAttribute('onclick');
    }

    // Load button
    const loadButton = document.querySelector('button[onclick="loadGame()"]');
    if (loadButton) {
      this.boundHandlers.load = () => {
        if (this.saveSystem.load()) {
          this.uiManager.update();
          console.log('Game loaded');
        } else {
          alert('No save data found or failed to load.');
        }
      };
      loadButton.addEventListener('click', this.boundHandlers.load);
      
      // Remove old inline handler
      loadButton.removeAttribute('onclick');
    }
  }

  /**
   * Bind reset event
   */
  bindResetEvent() {
    const resetButton = document.querySelector('button[onclick="resetGame()"]');
    if (resetButton) {
      this.boundHandlers.reset = () => {
        if (this.uiManager.confirmReset()) {
          this.saveSystem.clearSave();
          location.reload();
        }
      };
      resetButton.addEventListener('click', this.boundHandlers.reset);
      
      // Remove old inline handler
      resetButton.removeAttribute('onclick');
    }
  }

  /**
   * Cleanup event listeners
   */
  destroy() {
    const skullButton = document.getElementById('skullButton');
    if (skullButton && this.boundHandlers.skullClick) {
      skullButton.removeEventListener('click', this.boundHandlers.skullClick);
    }

    // Note: Delegated events on document would need more sophisticated cleanup
    // For now, they'll be garbage collected when the page unloads
  }
}

import { getElement } from '../utils/helpers.js';

/**
 * UIManager - Handles all DOM updates and UI rendering
 */
export class UIManager {
  constructor(gameState, comboSystem) {
    this.gameState = gameState;
    this.comboSystem = comboSystem;
    
    // Cache DOM elements
    this.elements = {
      blood: getElement('blood'),
      essence: getElement('essence'),
      clickPower: getElement('clickPower'),
      passiveIncome: getElement('passiveIncome'),
      minions: getElement('minions'),
      upgrades: getElement('upgrades'),
      comboBar: getElement('comboBar'),
      comboDisplay: getElement('comboDisplay'),
      skullButton: getElement('skullButton'),
      bossModal: getElement('bossModal'),
      bossTimer: getElement('bossTimer'),
      bossHealthBar: getElement('bossHealthBar'),
      essenceShop: getElement('essenceShop'),
      essenceUpgrades: getElement('essenceUpgrades')
    };
  }

  /**
   * Update all UI elements
   */
  update() {
    this.updateResources();
    this.updateCombo();
    this.updateMinions();
    this.updateUpgrades();
  }

  /**
   * Update resource displays
   */
  updateResources() {
    if (this.elements.blood) {
      this.elements.blood.textContent = Math.floor(this.gameState.getBlood());
    }
    if (this.elements.essence) {
      this.elements.essence.textContent = this.gameState.getEssence();
    }
    if (this.elements.clickPower) {
      this.elements.clickPower.textContent = Math.floor(this.gameState.getClickPower());
    }
    if (this.elements.passiveIncome) {
      this.elements.passiveIncome.textContent = this.gameState.getPassiveIncome().toFixed(1);
    }
  }

  /**
   * Update combo display
   */
  updateCombo() {
    const comboState = this.comboSystem.update();

    if (this.elements.comboBar) {
      this.elements.comboBar.style.width = `${comboState.percent}%`;
      this.elements.comboBar.style.backgroundColor = comboState.color;
    }

    if (this.elements.comboDisplay) {
      this.elements.comboDisplay.textContent = comboState.displayText;
    }

    // Update skull button visual state
    if (this.elements.skullButton) {
      if (comboState.multiplier > 1) {
        this.elements.skullButton.classList.add('combo-active');
      } else {
        this.elements.skullButton.classList.remove('combo-active');
      }
    }
  }

  /**
   * Update minions list
   */
  updateMinions() {
    if (!this.elements.minions) return;

    const minions = this.gameState.getMinions();
    const blood = this.gameState.getBlood();

    this.elements.minions.innerHTML = minions.map(minion => {
      const canAfford = blood >= minion.cost;
      const disabledClass = canAfford ? '' : 'opacity-50 cursor-not-allowed';
      
      return `
        <div class="flex justify-between bg-gray-700 p-2 rounded">
          <div>
            <p class="font-medium">${minion.name}</p>
            <p class="text-sm text-gray-300">${minion.owned} owned (${minion.income}/s)</p>
          </div>
          <button 
            class="bg-blue-600 px-3 py-1 rounded ${disabledClass}" 
            data-action="purchase-minion"
            data-id="${minion.id}"
            ${!canAfford ? 'disabled' : ''}
          >
            Buy (${minion.cost})
          </button>
        </div>`;
    }).join('');
  }

  /**
   * Update upgrades list
   */
  updateUpgrades() {
    if (!this.elements.upgrades) return;

    const upgrades = this.gameState.getUpgrades();
    const blood = this.gameState.getBlood();

    this.elements.upgrades.innerHTML = upgrades.map(upg => {
      const canAfford = blood >= upg.cost;
      const disabledClass = canAfford ? '' : 'opacity-50 cursor-not-allowed';
      
      return `
        <div class="flex justify-between bg-gray-700 p-2 rounded">
          <div>
            <p class="font-medium">${upg.name}</p>
            <p class="text-sm text-gray-300">+${upg.powerIncrease} power</p>
          </div>
          ${upg.purchased
            ? '<span class="text-green-400 font-bold self-center">✓</span>'
            : `<button 
                class="bg-green-600 px-3 py-1 rounded ${disabledClass}" 
                data-action="purchase-upgrade"
                data-id="${upg.id}"
                ${!canAfford ? 'disabled' : ''}
              >
                Buy (${upg.cost})
              </button>`
          }
        </div>`;
    }).join('');
  }

  /**
   * Show boss modal
   */
  showBossModal() {
    if (this.elements.bossModal) {
      this.elements.bossModal.classList.remove('hidden');
    }
  }

  /**
   * Hide boss modal
   */
  hideBossModal() {
    if (this.elements.bossModal) {
      this.elements.bossModal.classList.add('hidden');
    }
  }

  /**
   * Update boss UI
   * @param {number} hp - Current HP
   * @param {number} maxHp - Max HP
   * @param {number} time - Remaining time
   */
  updateBoss(hp, maxHp, time) {
    if (this.elements.bossTimer) {
      this.elements.bossTimer.textContent = time;
    }
    if (this.elements.bossHealthBar) {
      const percent = Math.max(0, (hp / maxHp) * 100);
      this.elements.bossHealthBar.style.width = `${percent}%`;
    }
  }

  /**
   * Show essence shop
   */
  showEssenceShop() {
    if (this.elements.essenceShop) {
      this.elements.essenceShop.classList.remove('hidden');
    }
    this.renderEssenceUpgrades();
  }

  /**
   * Hide essence shop
   */
  hideEssenceShop() {
    if (this.elements.essenceShop) {
      this.elements.essenceShop.classList.add('hidden');
    }
  }

  /**
   * Render essence upgrades list
   */
  renderEssenceUpgrades() {
    if (!this.elements.essenceUpgrades) return;

    const upgrades = this.gameState.getEssenceUpgrades();
    const essence = this.gameState.getEssence();

    this.elements.essenceUpgrades.innerHTML = upgrades.map(upg => {
      const canAfford = essence >= upg.cost;
      
      return `
        <div class="bg-gray-700 p-3 rounded text-left">
          <p class="font-bold text-white">${upg.name}</p>
          <p class="text-sm text-gray-300">${upg.desc}</p>
          <div class="mt-2 text-right">
            ${upg.purchased 
              ? '<span class="text-green-400">✓</span>'
              : `<button 
                  class="bg-indigo-600 px-3 py-1 rounded text-sm" 
                  data-action="buy-essence-upgrade"
                  data-id="${upg.id}"
                  ${!canAfford ? 'disabled class="opacity-50"' : ''}
                >
                  Buy ✦${upg.cost}
                </button>`
            }
          </div>
        </div>`;
    }).join('');
  }

  /**
   * Show victory message
   * @param {number} bloodReward - Blood reward amount
   * @param {number} essenceReward - Essence reward amount
   */
  showVictory(bloodReward, essenceReward) {
    alert(`Victory! You gained ${bloodReward} blood and ${essenceReward} Dark Essence.`);
  }

  /**
   * Show defeat message
   */
  showDefeat() {
    alert('The Blood Wraith escaped...');
  }

  /**
   * Confirm game reset
   * @returns {boolean} Whether user confirmed
   */
  confirmReset() {
    return confirm('Reset all progress?');
  }
}

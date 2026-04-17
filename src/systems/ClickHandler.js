/**
 * ClickHandler - Manages click interactions and blood collection
 */
export class ClickHandler {
  constructor(gameState, comboSystem, effectSystem) {
    this.gameState = gameState;
    this.comboSystem = comboSystem;
    this.effectSystem = effectSystem;
  }

  /**
   * Handle a click event on the main button
   * @param {Event} event - Click event
   */
  handleClick(event) {
    // Update combo system
    this.comboSystem.handleClick();

    // Get current combo state
    const comboState = this.gameState.getComboState();

    // Calculate blood earned
    const bloodEarned = this.gameState.getClickPower() * comboState.multiplier;
    this.gameState.addBlood(bloodEarned);

    // Show visual effect
    if (this.effectSystem) {
      this.effectSystem.showFloatingText(
        event.clientX,
        event.clientY,
        `+${Math.floor(bloodEarned)}`
      );
    }

    return bloodEarned;
  }
}

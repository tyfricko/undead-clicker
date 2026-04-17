/**
 * EffectSystem - Manages visual effects and animations
 */
export class EffectSystem {
  constructor() {
    this.effects = [];
  }

  /**
   * Show floating text effect at position
   * @param {number} x - X coordinate
   * @param {number} y - Y coordinate
   * @param {string} text - Text to display
   */
  showFloatingText(x, y, text) {
    const element = document.createElement('div');
    element.textContent = text;
    element.className = 'absolute text-red-400 font-bold pointer-events-none animate-float';

    const size = 16 + Math.random() * 16;
    const offsetX = (Math.random() - 0.5) * 30;
    const rotate = (Math.random() - 0.5) * 20;

    element.style.left = `${x + offsetX}px`;
    element.style.top = `${y - 30}px`;
    element.style.fontSize = `${size}px`;
    element.style.transform = `rotate(${rotate}deg)`;
    element.style.zIndex = 100;

    document.body.appendChild(element);
    
    // Auto-remove after animation
    setTimeout(() => element.remove(), 1000);
    
    return element;
  }

  /**
   * Clear all active effects
   */
  clearAll() {
    this.effects.forEach(effect => {
      if (effect.parentNode) {
        effect.remove();
      }
    });
    this.effects = [];
  }
}

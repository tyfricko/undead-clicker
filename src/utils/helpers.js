// Helper utility functions

/**
 * Get DOM element by ID
 * @param {string} id - Element ID
 * @returns {HTMLElement} The DOM element
 */
export const getElement = (id) => document.getElementById(id);

/**
 * Generate random number in range
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Random integer between min and max
 */
export const randomInRange = (min, max) => Math.floor(min + Math.random() * (max - min + 1));

/**
 * Format number for display
 * @param {number} num - Number to format
 * @returns {string} Formatted number
 */
export const formatNumber = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(2) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return Math.floor(num).toString();
};

/**
 * Deep clone an object
 * @param {object} obj - Object to clone
 * @returns {object} Cloned object
 */
export const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

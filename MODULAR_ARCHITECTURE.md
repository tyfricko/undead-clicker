# Undead Clicker - Modular Architecture

This refactored version of Undead Clicker uses a modular, maintainable architecture with clear separation of concerns.

## Project Structure

```
/workspace
├── index.html              # Main HTML file (updated to use ES modules)
├── styles.css              # Game styles and animations
├── app.js                  # Legacy monolithic file (can be removed)
├── src/
│   ├── main.js             # Application entry point and orchestrator
│   ├── core/
│   │   ├── GameState.js    # Centralized game state management
│   │   ├── EventManager.js # Event delegation and input handling
│   │   └── GameLoop.js     # Game timing and periodic updates
│   ├── systems/
│   │   ├── ComboSystem.js  # Combo mechanics and multiplier logic
│   │   ├── ClickHandler.js # Click interaction handling
│   │   ├── UpgradeSystem.js# Upgrade and minion purchasing
│   │   ├── EssenceSystem.js# Dark essence upgrades
│   │   ├── BossFight.js    # Boss battle mechanics
│   │   ├── EffectSystem.js # Visual effects management
│   │   └── SaveSystem.js   # Save/load functionality
│   ├── ui/
│   │   └── UIManager.js    # DOM manipulation and UI rendering
│   └── utils/
│       ├── constants.js    # Game configuration constants
│       └── helpers.js      # Utility functions
```

## Key Improvements

### 1. **Separation of Concerns**
- Each system has a single, well-defined responsibility
- Easy to locate and modify specific features
- Reduced coupling between components

### 2. **Encapsulation**
- `GameState` class encapsulates all game data
- Controlled access through getters/setters
- Prevents accidental state mutations

### 3. **Event Delegation**
- Removed inline `onclick` handlers
- Single delegated event listener for dynamic content
- Cleaner HTML and better performance

### 4. **Configuration Management**
- All magic numbers moved to `constants.js`
- Easy to balance game mechanics
- Centralized configuration

### 5. **Testability**
- Each system can be tested in isolation
- Dependencies are injected via constructor
- Mock-friendly architecture

### 6. **Maintainability**
- JSDoc comments for documentation
- Consistent naming conventions
- Clear module boundaries

## Module Responsibilities

### Core Modules
- **GameState**: Manages all game data, provides serialization
- **EventManager**: Handles user input and event binding
- **GameLoop**: Manages intervals for passive income and combo updates

### System Modules
- **ComboSystem**: Calculates multipliers, tracks combo state
- **ClickHandler**: Processes clicks, calculates rewards
- **UpgradeSystem**: Handles upgrade/minion purchases
- **EssenceSystem**: Manages premium currency upgrades
- **BossFight**: Controls boss battle logic
- **EffectSystem**: Creates visual feedback effects
- **SaveSystem**: Persists and loads game state

### UI Module
- **UIManager**: Renders all UI elements, caches DOM references

### Utility Modules
- **constants**: Game balance values and configuration
- **helpers**: Reusable utility functions

## Usage

The game initializes automatically when the page loads:

```javascript
// In main.js
document.addEventListener('DOMContentLoaded', () => {
  const game = new Game();
  game.init();
});
```

## Future Enhancements

1. Add unit tests for each system
2. Implement achievement system as a new module
3. Add sound effects module
4. Create settings/preferences system
5. Implement cloud save functionality
6. Add analytics tracking module

## Migration Notes

The old `app.js` file is kept for reference but is no longer used. All functionality has been migrated to the modular structure. To use the new version, ensure you're serving the files through a local server (ES modules require HTTP/HTTPS).

```bash
# Example: Using Python's built-in server
python -m http.server 8000

# Then open: http://localhost:8000
```

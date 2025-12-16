// storage.js
// LocalStorage wrapper utilities (skeleton)

// Purpose: keep/read player list, game state, and stats in browser localStorage.
// This file intentionally contains only function signatures and basic DOMContentLoaded wiring.

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    // Initialize or migrate storage structures here.
    // Example keys: 'scratch_run_players', 'scratch_run_stats', 'scratch_run_game'
  });

  // Example exported functions (implement later)
  function savePlayers(players) {
    // localStorage.setItem('scratch_run_players', JSON.stringify(players));
  }

  function loadPlayers() {
    // return JSON.parse(localStorage.getItem('scratch_run_players') || '[]');
    return [];
  }

  // Expose to global for now
  window.ScratchStorage = {
    savePlayers: savePlayers,
    loadPlayers: loadPlayers
  };
})();


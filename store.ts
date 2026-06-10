
import { Player, Prediction } from './types';

const PLAYERS_KEY = 'football_app_players';
const PREDICTIONS_KEY = 'football_app_predictions';

export const store = {
  getPlayers: (): Player[] => {
    const data = localStorage.getItem(PLAYERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  savePlayer: (player: Player) => {
    const players = store.getPlayers();
    localStorage.setItem(PLAYERS_KEY, JSON.stringify([...players, player]));
  },

  updatePlayer: (updatedPlayer: Player) => {
    const players = store.getPlayers();
    const newPlayers = players.map(p => p.id === updatedPlayer.id ? updatedPlayer : p);
    localStorage.setItem(PLAYERS_KEY, JSON.stringify(newPlayers));
  },

  deletePlayer: (id: string) => {
    const players = store.getPlayers();
    localStorage.setItem(PLAYERS_KEY, JSON.stringify(players.filter(p => p.id !== id)));
  },

  getPlayerByUsername: (username: string): Player | undefined => {
    const players = store.getPlayers();
    return players.find(p => p.username.toLowerCase() === username.toLowerCase());
  },

  getPredictions: (): Prediction[] => {
    const data = localStorage.getItem(PREDICTIONS_KEY);
    return data ? JSON.parse(data) : [];
  },

  getPredictionsForPlayer: (playerId: string): Prediction[] => {
    return store.getPredictions().filter(p => p.playerId === playerId);
  },

  savePrediction: (prediction: Prediction) => {
    const predictions = store.getPredictions();
    localStorage.setItem(PREDICTIONS_KEY, JSON.stringify([prediction, ...predictions]));
  }
};

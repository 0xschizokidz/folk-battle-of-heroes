
export type Hero = {
    id: number;
    name: string;
    health: number;
    maxHealth: number;
    attackPower: number;
    image: string;
  };
  
  export type GameState = {
    phase: 'setup' | 'player-turn' | 'enemy-turn' | 'game-over';
    playerCards: Hero[];
    enemyCards: Hero[];
    message: string;
    turnTimer: number;
    round: number;
    maxCards: number;
    winner?: 'player' | 'enemy';
  };
  
  export type GameAction =
    | { type: 'DRAW_PLAYER_CARD'; hero: Hero }
    | { type: 'DRAW_ENEMY_CARD'; hero: Hero }
    | { type: 'PLAYER_ATTACK'; attackerIndex: number; targetIndex: number }
    | { type: 'ENEMY_ATTACK'; attackerIndex: number; targetIndex: number }
    | { type: 'END_TURN' }
    | { type: 'DECREMENT_TIMER' }
    | { type: 'GAME_OVER'; winner: 'player' | 'enemy' }
    | { type: 'SET_MESSAGE'; message: string }
    | { type: 'RESET' };

    export const initialState: GameState = {
        phase: 'setup',
        playerCards: [],
        enemyCards: [],
        message: '',
        turnTimer: 10,
        round: 1,
        maxCards: 3
      };
      
      export function gameReducer(state: GameState, action: GameAction): GameState {
        switch (action.type) {
          case 'DRAW_PLAYER_CARD':
            if (state.playerCards.length >= state.maxCards) return state;
            return {
              ...state,
              playerCards: [...state.playerCards, action.hero],
              message: 'You drew a card!'
            };
      
          case 'DRAW_ENEMY_CARD':
            if (state.enemyCards.length >= state.maxCards) return state;
            return {
              ...state,
              enemyCards: [...state.enemyCards, action.hero],
              message: 'Enemy drew a card!'
            };
      
          case 'PLAYER_ATTACK': {
            const attacker = state.playerCards[action.attackerIndex];
            const enemyCards = state.enemyCards.map((enemy, index) => 
              index === action.targetIndex
                ? { ...enemy, health: Math.max(enemy.health - attacker.attackPower, 0) }
                : enemy
            );
            
            return {
              ...state,
              enemyCards,
              message: `${attacker.name} attacked ${enemyCards[action.targetIndex].name}!`,
              phase: 'enemy-turn'
            };
          }
      
          case 'ENEMY_ATTACK': {
            const attacker = state.enemyCards[action.attackerIndex];
            const playerCards = state.playerCards.map((player, index) =>
              index === action.targetIndex
                ? { ...player, health: Math.max(player.health - attacker.attackPower, 0) }
                : player
            );
      
            return {
              ...state,
              playerCards,
              message: `Enemy's ${attacker.name} attacked!`,
              phase: 'player-turn'
            };
          }
      
          case 'END_TURN':
            return {
              ...state,
              phase: state.phase === 'player-turn' ? 'enemy-turn' : 'player-turn',
              turnTimer: 10
            };
      
          case 'DECREMENT_TIMER':
            return {
              ...state,
              turnTimer: Math.max(state.turnTimer - 1, 0)
            };
      
          case 'GAME_OVER':
            return {
              ...state,
              phase: 'game-over',
              winner: action.winner,
              message: action.winner === 'player' 
                ? 'Victory!' 
                : 'Defeat!',
                turnTimer: 0
            };

          case 'RESET':
            return {
                ...initialState,
                phase: 'setup',
                playerCards: [],
                enemyCards: [],
                message: 'Game reset!',
                round: 1
            };
      
          case 'SET_MESSAGE':
            return { ...state, message: action.message };
      
          default:
            return state;
        }
      }
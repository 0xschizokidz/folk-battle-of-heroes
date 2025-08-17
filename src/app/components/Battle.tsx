'use client'

import React, { useReducer, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button, Text, Column, Fade, Row, StyleOverlay, IconButton, Background, GlitchFx, Heading, TiltFx } from '@once-ui-system/core';
import { allHeroes, Hero } from './data/heroes';
import Link from 'next/link';
import "./Battle.css";
import { motion, AnimatePresence } from 'framer-motion';
import useSound from 'use-sound';


type GameState = {
  phase: 'setup' | 'player-turn' | 'enemy-turn' | 'game-over';
  playerCards: Hero[];
  enemyCards: Hero[];
  message: string;
  turnTimer: number;
  round: number;
  maxCards: number;
  hasActed: boolean;
  winner?: 'player' | 'enemy';
  starter?: 'player' | 'enemy'; 
  stats: {
    totalDamageDealt: number;
    cardsDrawn: number;
    turnsTaken: number;
  };
  damagedCardIds: string[];
};

type GameAction =
  | { type: 'START_BATTLE' }
  | { type: 'DRAW_CARD'; target: 'player' | 'enemy'; hero: Hero }
  | { type: 'ATTACK'; attackerIndex: number; targetIndex: number; attackerType: 'player' | 'enemy' }
  | { type: 'END_TURN' }
  | { type: 'SET_MESSAGE'; message: string }
  | { type: 'SET_TIMER'; timer: number }
  | { type: 'SET_PHASE'; phase: GameState['phase']; message?: string }
  | { type: 'RESET' }
  | { type: 'SET_HAS_ACTED'; value: boolean }
   | { type: 'CLEAR_DAMAGE_FLASH' };
  

const initialState: GameState = {
  phase: 'setup',
  playerCards: [],
  enemyCards: [],
  message: 'Press Start Battle to begin!',
  turnTimer: 10,
  round: 1,
  maxCards: 3,
  hasActed: false,
  stats: {
    totalDamageDealt: 0,
    cardsDrawn: 0,
    turnsTaken: 0,
  },
  damagedCardIds: [],
};


function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'DRAW_CARD': {
      const cards = [...(action.target === 'player' ? state.playerCards : state.enemyCards)];
      if (cards.length >= state.maxCards) return state;
      cards.push(action.hero);
      return {
        ...state,
        stats: {
          ...state.stats,
          cardsDrawn: state.stats.cardsDrawn + 1
        },
        [action.target === 'player' ? 'playerCards' : 'enemyCards']: cards,
        message: `${action.target === 'player' ? 'You' : 'Enemy'} drew ${action.hero.name}!`
      };
    }

    case 'START_BATTLE': {
      const starter = Math.random() > 0.5 ? 'player' : 'enemy';
      return {
        ...state,
        phase: starter === 'player' ? 'player-turn' : 'enemy-turn',
        starter,
        message: `${starter === 'player' ? 'Your' : 'Enemy'} turn!`,
        turnTimer: 10,
        round: 1,
        playerCards: [],
        enemyCards: [],
        hasActed: false
      };
    }

  case 'ATTACK': {
  if (state.round === 1 || state.phase !== action.attackerType + '-turn') return state;

  const attackerArray = action.attackerType === 'player' 
    ? state.playerCards 
    : state.enemyCards;
  
  const attacker = attackerArray[action.attackerIndex];
  if (!attacker || attacker.health <= 0) return state;

  const targetArray = action.attackerType === 'player' 
    ? [...state.enemyCards] 
    : [...state.playerCards];

  const target = targetArray[action.targetIndex];
  if (!target || target.health <= 0) return state;

  targetArray[action.targetIndex] = {
    ...target,
    health: Math.max(target.health - attacker.attackPower, 0)
  };

  const damagedCardId = targetArray[action.targetIndex].id;

  return {
    ...state,
    stats: {
      ...state.stats,
      totalDamageDealt: state.stats.totalDamageDealt + attacker.attackPower
    },
    playerCards: action.attackerType === 'enemy' ? targetArray : state.playerCards,
    enemyCards: action.attackerType === 'player' ? targetArray : state.enemyCards,
    hasActed: true,
    damagedCardIds: [String(damagedCardId)],
  };
}

    case 'END_TURN': {
      const nextPhase = state.phase === 'player-turn' ? 'enemy-turn' : 'player-turn';
      const nextRound = state.phase === 'enemy-turn' ? state.round + 1 : state.round;
      
      return {
        ...state,
        stats: {
          ...state.stats,
          turnsTaken: state.stats.turnsTaken + 1
        },
        phase: nextPhase,
        round: nextRound,
        turnTimer: 10,
        hasActed: false,
        message: `${nextPhase === 'player-turn' ? 'Your' : 'Enemy'} turn!`,
      };
    }

    case 'SET_MESSAGE':
      return { ...state, message: action.message };

    case 'SET_TIMER':
      return { ...state, turnTimer: action.timer };

    case 'SET_PHASE':
      return { ...state, phase: action.phase };

    case 'SET_HAS_ACTED':
      return { ...state, hasActed: action.value };

    case 'CLEAR_DAMAGE_FLASH':
      return {
        ...state,
        damagedCardIds: []
      };

    case 'RESET':
      return {
        ...initialState,
        phase: 'setup',
        message: 'Press Start Battle to begin!',
        playerCards: [],
        enemyCards: []
      };

    default:
      return state;
  }
}


const Battle = () => {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const [playDrawSound] = useSound('/sounds/draw.mp3');
  const [playAttackSound] = useSound('/sounds/attack.mp3');
  const [playVictorySound] = useSound('/sounds/victory.mp3');

  const getAvailableHeroes = (target: 'player' | 'enemy') => {
    return allHeroes.filter(hero => 
      !state.playerCards.some(p => p.id === hero.id) &&
      !state.enemyCards.some(e => e.id === hero.id)
    );
  };

  const handleDrawCard = (target: 'player' | 'enemy') => {
    playDrawSound();
    const currentCards = target === 'player' ? state.playerCards : state.enemyCards;
    if (currentCards.length >= state.maxCards) return;
    const available = getAvailableHeroes(target);
    if (available.length === 0 || state.hasActed) return;
  
    const hero = available[Math.floor(Math.random() * available.length)];
    dispatch({ type: 'DRAW_CARD', target, hero });
    dispatch({ type: 'SET_HAS_ACTED', value: true });
    dispatch({ type: 'END_TURN' }); // Always end turn after drawing
    dispatch({ type: 'SET_MESSAGE', message: `${target === 'player' ? 'You' : 'Enemy'} drew ${hero.name}!` });
  };

  const handlePlayerAttack = (attackerIndex: number) => {
    
    playAttackSound();
    const aliveEnemies = state.enemyCards
      .map((e, i) => e.health > 0 ? i : -1)
      .filter(i => i !== -1);
    
    if (aliveEnemies.length === 0) return;
    
    const targetIndex = aliveEnemies[Math.floor(Math.random() * aliveEnemies.length)];

    const targetName = state.enemyCards[targetIndex].name;
    
    dispatch({
      type: 'ATTACK',
      attackerIndex,
      targetIndex,
      attackerType: 'player'
    });
    dispatch({ type: 'SET_HAS_ACTED', value: true });
    dispatch({ type: 'END_TURN' });
    dispatch({ type: 'SET_MESSAGE', message: `You attacked ${targetName}!` });
    
  };

  // Turn timer
  useEffect(() => {
  if (state.phase !== 'enemy-turn') return;

  const interval = setInterval(() => {
    if (state.turnTimer > 0) {
      dispatch({ type: 'SET_TIMER', timer: state.turnTimer - 1 });
    } else {
      dispatch({ type: 'END_TURN' });
    }
  }, 500);

  return () => clearInterval(interval);
}, [state.phase, state.turnTimer]);

  // Enemy AI Logic
  useEffect(() => {
  if (state.phase !== 'enemy-turn' || state.hasActed) return;

  const timeout = setTimeout(() => {
    if (state.round === 1) {
      handleDrawCard('enemy');
      return;
    }

    const canAttack = state.enemyCards.some(c => c.health > 0);
    const canDraw = state.enemyCards.length < state.maxCards;

    if (canDraw && Math.random() > 0.5) {
      handleDrawCard('enemy');
      return;
    }

    if (canAttack) {
      playAttackSound();
      const aliveAttackers = state.enemyCards
        .map((c, i) => c.health > 0 ? i : -1)
        .filter(i => i !== -1);
      const aliveTargets = state.playerCards
        .map((h, i) => h.health > 0 ? i : -1)
        .filter(i => i !== -1);
      
      if (aliveAttackers.length > 0 && aliveTargets.length > 0) {
        playAttackSound();
        const attackerIndex = aliveAttackers[Math.floor(Math.random() * aliveAttackers.length)];
        const targetIndex = aliveTargets[Math.floor(Math.random() * aliveTargets.length)];
        dispatch({ type: 'ATTACK', attackerIndex, targetIndex, attackerType: 'enemy' });
        dispatch({ type: 'END_TURN' });
        dispatch({ type: 'SET_MESSAGE', message: `Enemy attacked ${state.playerCards[targetIndex].name}!` });
      }
      return;
    }

    // Fallback (shouldn't be reachable)
    dispatch({ type: 'END_TURN' });
  }, 5000);

  return () => clearTimeout(timeout);
}, [state.phase, state.enemyCards, state.playerCards, state.round, state.hasActed]);


  // Game Over Check
  useEffect(() => {
    if (state.phase === 'game-over') return;
  
    // Don't check for game over until both sides have at least one card
    if (state.playerCards.length === 0 || state.enemyCards.length === 0) return;
  
    const playerAlive = state.playerCards.some(c => c.health > 0);
    const enemyAlive = state.enemyCards.some(c => c.health > 0);
  
    if (!playerAlive || !enemyAlive) {
      playVictorySound();
      const winner = !playerAlive ? 'enemy' : 'player';
      dispatch({ type: 'SET_PHASE', phase: 'game-over' });
      dispatch({ type: 'SET_MESSAGE', message: winner === 'player' ? 'You win! 🎉' : 'The enemy wins. Try again!' });
    }
  }, [state.playerCards, state.enemyCards, state.phase]);

  const getHealthBarColor = (current: number, max: number) => 
    (current / max) * 100 <= 50 ? "#ff4444" : "#4CAF50";

  useEffect(() => {
  if (state.damagedCardIds.length === 0) return;

  const timeout = setTimeout(() => {
    dispatch({ type: 'CLEAR_DAMAGE_FLASH' });
  }, 400); // ← must match your CSS animation-duration

  return () => clearTimeout(timeout);
}, [state.damagedCardIds]);


  return (
    <Column fillWidth paddingY="80" paddingX="s" horizontal="center" flex={1}>
      <Fade
        zIndex={3}
        pattern={{ display: true, size: "4" }}
        position="fixed"
        top="0"
        left="0"
        to="bottom"
        height={5}
        fillWidth
        blur={0.25}
      />

      {/* Header Section */}
      <Row position="fixed" top="0" fillWidth horizontal="center" zIndex={3}>
        <Row data-border="rounded" horizontal="space-between" maxWidth="l" paddingRight="64" paddingLeft="32" paddingY="20">
          <Link href="/">
            <Image src="/images/logo.png" alt="Logo" width={100} height={50} />
          </Link>
          
          <div className="flex justify-center items-center w-full mt-8 text-center">
            <GlitchFx fillWidth speed="slow">
              <TiltFx>
                <Heading variant="display-default-s">Battle Arena</Heading>
              </TiltFx>
            </GlitchFx>
          </div>

          <Row gap="12" hide="s">
            <Button
              href="https://discord.com/"
              prefixIcon="discord"
              size="m"
              label="Discord"
              weight="default"
              variant="tertiary"
            />
            <Button
              href="https://github.com/0xschizokidz"
              prefixIcon="github"
              size="m"
              label="GitHub"
              weight="default"
              variant="tertiary"
            />
          </Row>
        </Row>
      </Row>

      {/* Start Game Overlay */}
      
      {state.phase === 'setup' && (
        <div className="start-game-overlay">
          <Heading variant="display-default-l">{state.message}</Heading>
          <Button
            size="l"
            label="Start Battle"
            weight="strong"
            variant="primary"
            onClick={() => dispatch({ type: 'START_BATTLE' })}
          />
        </div>
      )}

      {/* Main Content */}
      
      <Column overflow="hidden" as="main" maxWidth="l" position="relative" radius="xl" horizontal="center" border="neutral-alpha-weak" fillWidth>
        <Column fillWidth horizontal="center" gap="0" radius="xl" paddingTop="0" position="relative">
          <Background
            mask={{ x: 80, y: 0, radius: 100 }}
            position="absolute"
            gradient={{
              display: true,
              tilt: -35,
              height: 50,
              width: 75,
              x: 100,
              y: 40,
              colorStart: "accent-solid-medium",
              colorEnd: "static-transparent",
            }}
          />

          <Column fillWidth horizontal="center" gap="16" padding="8" position="relative">
            <Row gap="32" horizontal="center" fillWidth>
              {/* Left Controls */}
  
              <Column flex={1} fillWidth horizontal="center" gap="16">
                <Button 
                  fillWidth size="s" 
                  label="Reset Game" 
                  weight="strong" 
                  variant="secondary"
                  onClick={() => dispatch({ type: 'RESET' })}
                />
                {/* Add other control buttons as needed */}
              </Column>

              {/* Main Battle Area */}
              <Column flex={8} fillWidth horizontal="center" gap="16">
                {/* Enemy Team */}
                <div className="team enemy-team">
                  <h2 style={{ textAlign: "center" }}>Enemy Team</h2>
                  <div className="card-row">
                  <AnimatePresence>
                    {state.enemyCards.map((hero) => (
                       <motion.div
                       key={`enemy-${hero.id}`}
                       initial={{ opacity: 0, scale: 0.9 }}
                       animate={{ opacity: 1, scale: 1 }}
                       exit={{ opacity: 0, scale: 0.5 }}
                       className={`card ${state.damagedCardIds.includes(String(hero.id)) ? 'damage-flash' : ''}`}
                     >
                      <div key={`enemy-${hero.id}`} className="card">
                        <Image src={hero.image} alt={hero.name} className="card-image" width={150} height={200} />
                        <h3>{hero.name}</h3>
                        <div className="health-bar">
                          <div
                            className="health-bar-fill"
                            style={{
                              width: `${(hero.health / hero.maxHealth) * 100}%`,
                              backgroundColor: getHealthBarColor(hero.health, hero.maxHealth),
                            }}
                          />
                        </div>
                        <p>Health: {hero.health}</p>
                      </div>
                      </motion.div>
                    ))}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Turn Info */}
                    <div className="turn-info">
                      <Text variant="heading-default-xl">
                        {state.phase === 'player-turn' ? "Your turn!" : "Enemy's turn!"}
                        {state.phase === 'enemy-turn' &&  (
                          <Text variant="body-default-xl"> Time Left: {state.turnTimer}</Text>
                        )}
                      </Text>
                      {state.phase === 'enemy-turn' && state.turnTimer > 0 && (
                        <Text variant="body-default-xl" className="text-center text-gray-500 italic">
                          Enemy is thinking...
                        </Text>
                      )}
                      {state.phase === 'player-turn' && state.turnTimer > 0 && state.round >= 2 && state.playerCards.length < state.maxCards && (
                        <Text variant="body-default-xl" className="text-center text-gray-500 italic">
                          You can draw card or Attack the enemy...
                        </Text>
                      )}
                      {state.phase === 'player-turn'  && state.playerCards.length === state.maxCards &&  (
                        <Text variant="body-default-xl" className="text-center text-gray-500 italic">
                          You can Attack the enemy...
                        </Text>
                      )}
                      {state.phase === 'player-turn'  && state.round  < 3  && state.playerCards.length < 1 && (
                        <Text variant="body-default-xl" className="text-center text-gray-500 italic">
                          You need to draw a card first!
                        </Text>
                      )}
                      {state.message && <Text variant="body-default-m">{state.message}</Text>}
                    
                    </div>

                {/* Player Actions */}
                <Row gap="16" horizontal="center">
                <Button
                  size="m"
                  label="Draw Card"
                  weight="strong"
                  variant="primary"
                  disabled={
                    state.phase !== 'player-turn' || 
                    state.hasActed || 
                    state.playerCards.length >= state.maxCards
                  }
                  onClick={() => handleDrawCard('player')}

                />
                  <Button
                    size="m"
                    label="End Turn"
                    weight="strong"
                    variant="danger"
                    onClick={() => dispatch({ type: 'END_TURN' })}
                    disabled={state.phase !== 'player-turn' || !state.hasActed ||
                      state.round === 1}
                  />
                </Row>

                {/* Player Team */}
                <div className="team player-team">
                  <h2 style={{ textAlign: "center" }}>Player Team</h2>
                  <div className="card-row">
                  <AnimatePresence>
                    {state.playerCards.map((hero, index) => (
                      <motion.div
                      key={`player-${hero.id}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      className={`card ${state.damagedCardIds.includes(String(hero.id)) ? 'damage-flash' : ''}`}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div key={`player-${hero.id}`} className="card">
                        
                        <Image src={hero.image} alt={hero.name} className="card-image" width={150} height={200} />
                        <h3>{hero.name}</h3>
                        <div className="health-bar">
                          <div
                            className="health-bar-fill"
                            style={{
                              width: `${(hero.health / hero.maxHealth) * 100}%`,
                              backgroundColor: getHealthBarColor(hero.health, hero.maxHealth),
                            }}
                          />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1px' }}>
                          <p>Health: {hero.health}</p>
                          <p>Attack: {hero.attackPower}</p>
                          <Button
                            size="m"
                            label="Attack"
                            weight="strong"
                            variant="secondary"
                            onClick={() => handlePlayerAttack(index)}
                            disabled={
                              state.phase !== 'player-turn' || 
                              hero.health <= 0 || 
                              state.hasActed ||
                              state.round === 1 || // Prevent attacks in first round
                              state.enemyCards.every(e => e.health <= 0)
                            }
                          />
                        </div>
                      </div>
                      </motion.div>
                    ))}
                    </AnimatePresence>
                  </div>
                </div>
              </Column>
            </Row>
          </Column>
        </Column>
      </Column>

      {/* Game Over Overlay */}
      
      {state.phase === 'game-over' && (
        <div className="game-over-overlay">
          <Heading variant="display-default-l">{state.message}</Heading>
          <div className="stats">
            <Text>Total Damage: {state.stats.totalDamageDealt} </Text>
            <Text>Cards Drawn: {state.stats.cardsDrawn} </Text>
            <Text>Turns Taken: {state.stats.turnsTaken} </Text>
          </div>
          <Button
            size="l"
            label="Play Again"
            weight="strong"
            variant="primary"
            onClick={() => dispatch({ type: 'RESET' })}
          />
        </div>
      )}
    </Column>
  );
};

export default Battle;
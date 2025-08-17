'use client'

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button, Card, Text, Grid, Column, Fade, Row, Logo, StyleOverlay, IconButton, Background, GlitchFx, Flex, Heading, TiltFx, SmartLink } from '@once-ui-system/core';
import { allHeroes, Hero } from './data/heroes';
import Link from 'next/link';
import "./Battle.css"; // Import your CSS file for styling

const Battle   = () => {
  const [playerCards, setPlayerCards] = useState<Hero[]>([]); // Track the player's cards
  const [enemyCards, setEnemyCards] = useState<Hero[]>([]);   // Track the enemy's cards
  const [message, setMessage] = useState("");              // Display messages to the player

  const [turn, setTurn] = useState<"player" | "enemy">("player"); // Track the current turn
  const [timer, setTimer] = useState(10); // Timer for the player's turn
  const [hasActed, setHasActed] = useState(false); // Track if the player has acted
  const [MAX_CARDS] = useState(3);  // Maximum number of cards in the player's hand
  const [round, setRound] = useState(1); // Track the round
  const [isFirstRound, setIsFirstRound] = useState(true); // Track the first round

  const handleTurnChange = (nextTurn: "player" | "enemy") => {
    if (checkForGameOver()) return;
    setTurn(nextTurn);
    setTimer(1);
    if (nextTurn === "player") {
      setHasActed(false);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (turn === "enemy" && timer > 0) {
        setTimer((prev) => prev - 1);
      } else if (timer === 0 && turn === "enemy") {
        handleEnemyTurn();
        handleTurnChange("player");
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [turn, timer]);

  const handleEndTurn = () => {
    handleTurnChange("enemy");
  };

  const handleEnemyTurn = () => {
    // If the round is 1, the enemy might need to draw cards
    if (round === 1) {
      if (enemyCards.length === 0) {
        drawEnemyCard(); // Draw if no cards available
      } else {
        // Attack if there are enemy cards
        attackWithEnemy();
      }
      setRound(2); // After round 1, go to round 2
      setIsFirstRound(false);
      handleTurnChange("player");
    } else {
      // If enemy has fewer than MAX_CARDS, draw cards
      const shouldDrawCard = enemyCards.length < MAX_CARDS;
  
      if (shouldDrawCard) {
        drawEnemyCard();
      } else {
        // If no cards need to be drawn, the enemy should attack
        attackWithEnemy();
      }
      if (checkForGameOver()) return;
      handleTurnChange("player");
    }
  };

  const getBestEnemyTarget = () => {
    // Filter out all heroes that have zero health
    const availableTargets = playerCards.filter(hero => hero.health > 0);
  
    if (availableTargets.length === 0) return null;
  
    // Return the hero with the lowest health from the available ones
    return availableTargets.reduce((prev, curr) => (curr.health < prev.health ? curr : prev));
  };

  const attackWithEnemy = () => {
    const availableEnemyHeroes = enemyCards.filter((hero) => hero.health > 0);
    if (availableEnemyHeroes.length === 0) {
      setMessage("Enemy has no heroes left to attack with!");
      handleTurnChange("player");
      return;
    }
  
    // Randomly select an enemy attacker
    const attacker = availableEnemyHeroes[Math.floor(Math.random() * availableEnemyHeroes.length)];
  
    const availablePlayerHeroes = playerCards.filter((hero) => hero.health > 0);
    if (availablePlayerHeroes.length === 0) {
      setMessage("Player has no heroes left to be attacked!");
      return;
    }
  
    // Randomly select a player target
    const target = availablePlayerHeroes[Math.floor(Math.random() * availablePlayerHeroes.length)];
    const damage = attacker.attackPower;
  
    // Update player's hero health
    const updatedPlayerCards = playerCards.map((hero) =>
      hero.id === target.id
        ? { ...hero, health: Math.max(hero.health - damage, 0) } // Prevent health from going below 0
        : hero
    );
  
    setPlayerCards(updatedPlayerCards);
    setMessage(`Enemy's ${attacker.name} attacked Player's ${target.name} for ${damage} damage!`);
  };

  const drawEnemyCard = () => {
    if (enemyCards.length >= MAX_CARDS) {
      alert("Enemy has already drawn the maximum number of cards.");
      return;
    }

    const availableHeroes = allHeroes.filter(hero => !enemyCards.some(card => card.id === hero.id));

    if (availableHeroes.length === 0) {
      alert("All heroes have been drawn!");
      return;
    }

    const randomIndex = Math.floor(Math.random() * availableHeroes.length);
    const drawnHero = availableHeroes[randomIndex];

    if (drawnHero) {
      setEnemyCards(prev => [...prev, drawnHero]);
      setMessage("Enemy drew a card!");
    }

    checkForGameOver();
  };

  const getLowestHealthHero = (heroes: Hero[]) => {
    return heroes.reduce((lowest, hero) => (hero.health < lowest.health ? hero : lowest), heroes[0]);
  };

  const getHealthBarColor = (currentHealth: number, maxHealth: number) => {
    const healthPercentage = (currentHealth / maxHealth) * 100;
    return healthPercentage <= 50 ? "red" : "green";
  };

  const handleDrawCard = () => {
    if (playerCards.length >= MAX_CARDS) {
      alert("You have already drawn the maximum number of cards.");
      return;
    }

    const availableHeroes = allHeroes.filter(hero => !playerCards.some(card => card.id === hero.id));

    if (availableHeroes.length === 0) {
      alert("All heroes have been drawn!");
      return;
    }

    const randomIndex = Math.floor(Math.random() * availableHeroes.length);
    const drawnHero = availableHeroes[randomIndex];

    if (drawnHero) {
      setPlayerCards(prev => [...prev, drawnHero]);
      setMessage("You drew a card!");
    }

    setHasActed(true);
    handleTurnChange("enemy");
  };

  const handlePlayerAttack = (heroIndex: number) => {
    if (hasActed || turn !== "player") return;
  
    const attacker = playerCards[heroIndex];
    if (attacker.health <= 0) {
      setMessage(`${attacker.name} cannot attack as they are out of health!`);
      return;
    }
  
    // Find the first enemy hero with health greater than 0
    const targetIndex = enemyCards.findIndex((enemy) => enemy.health > 0);
  
    if (targetIndex !== -1) {
      const target = enemyCards[targetIndex];
      let damage = attacker.attackPower;

    
      // Update enemy's health
      const updatedEnemyCards = [...enemyCards];
      updatedEnemyCards[targetIndex] = {
        ...target,
        health: Math.max(target.health - damage, 0), // Prevent health from going below 0
      };
  
      setEnemyCards(updatedEnemyCards);
      setMessage(`Player's ${attacker.name} attacked ${target.name} for ${damage} damage!`);
      setHasActed(true);
      if (checkForGameOver()) return;
      handleTurnChange("enemy");
      
    } else {
      setMessage("No enemies left to attack!");
    }
  };

  const checkForGameOver = () => {
    if (!isFirstRound) {  // Skip check for the first round
      if (playerCards.every(hero => hero.health <= 0)) {
        setMessage("Game Over! Enemy Wins.");
        return true;
        // Reset game or redirect to another screen
      } else if (enemyCards.every(hero => hero.health <= 0)) {
        setMessage("Game Over! Player Wins.");
        return true;
        // Reset game or redirect to another screen
      }
      return false;
    }
  };
  
  useEffect(() => {
    checkForGameOver();
  }, [playerCards, enemyCards]);

  return (
    <Column fillWidth paddingY="80" paddingX="s" horizontal="center" flex={1}>
      <Fade
        zIndex={3}
        pattern={{
          display: true,
          size: "4",
        }}
        position="fixed"
        top="0"
        left="0"
        to="bottom"
        height={5}
        fillWidth
        blur={0.25}
      />
      <Row position="fixed" top="0" fillWidth horizontal="center" zIndex={3}>
        <Row
          data-border="rounded"
          horizontal="space-between"
          maxWidth="l"
          paddingRight="64"
          paddingLeft="32"
          paddingY="20"
        >
          <Link href="/">
            <Image
              src="/images/logo.png"
              alt="Logo"
              width={100}
              height={50}
            />
          </Link>
          <div className="flex justify-center items-center w-full mt-8 text-center">
            <GlitchFx fillWidth speed="slow">
              <TiltFx>
                <Heading variant="display-default-s">
                  Battle Arena
                </Heading>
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
            <Row position="fixed" top="20" right="20">
              <StyleOverlay position="fixed" top="8" right="8" style={{height: "calc(100vh - var(--static-space-16))"}}>
                <Row paddingTop="8" paddingRight="12">
                  <IconButton icon="sparkle" />
                </Row>
              </StyleOverlay>
            </Row>
          </Row>
          <Row gap="16" show="s" horizontal="center" paddingRight="24">
            <IconButton
              href="https://discord.com/"
              icon="discord"
              variant="tertiary"
            />
            <IconButton
              href="https://github.com/0xschizokidz"
              icon="github"
              variant="tertiary"
            />
            <Row position="fixed" top="20" right="20">
              <StyleOverlay position="fixed" top="8" right="8" style={{height: "calc(100vh - var(--static-space-16))"}}>
                <Row paddingTop="8" paddingRight="12">
                  <IconButton icon="sparkle" />
                </Row>
              </StyleOverlay>
            </Row>
          </Row>
        </Row>
      </Row>
      
      <Column
        overflow="hidden"
        as="main"
        maxWidth="l"
        position="relative"
        radius="xl"
        horizontal="center"
        border="neutral-alpha-weak"
        fillWidth
      >
        <Column
          fillWidth
          horizontal="center"
          gap="0"
          radius="xl"
          paddingTop="0"
          position="relative"
        >
          <Background
            mask={{
              x: 80,
              y: 0,
              radius: 100,
            }}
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
          <Background
            mask={{
              x: 100,
              y: 0,
              radius: 100,
            }}
            position="absolute"
            gradient={{
              display: true,
              opacity: 100,
              tilt: -35,
              height: 20,
              width: 120,
              x: 120,
              y: 35,
              colorStart: "brand-solid-strong",
              colorEnd: "static-transparent",
            }}
          />
          <Column fillWidth horizontal="center" gap="16" padding="8" position="relative">
            
          
          
          <Row gap="32" horizontal="center" fillWidth>

          {/* Left Column */}
          <Column flex={1} fillWidth horizontal="center" gap="16">
            <Button fillWidth size="s" label="Start Battle" weight="strong" variant="primary" />
            <Button fillWidth size="s" label="Next Round" weight="strong" variant="secondary" />
            <Button fillWidth size="s" label="Reset" weight="strong" variant="secondary" />
            <Button fillWidth size="s" label="Help" weight="strong" variant="secondary" />
            <Button fillWidth size="s" label="Settings" weight="strong" variant="secondary" />
            <Button fillWidth size="s" label="End Battle" weight="strong" variant="danger" />
            <Button fillWidth size="s" label="Quit" weight="strong" variant="secondary" />
            <Button fillWidth size="s" label="About" weight="strong" variant="secondary" />
            <Button fillWidth size="s" label="Credits" weight="strong" variant="secondary" />
            <Button fillWidth size="s" label="Exit" weight="strong" variant="danger" />
          </Column>

          {/* Right Column */}
          <Column flex={8} fillWidth horizontal="center" gap="16">
            <div className="team enemy-team" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
          
            <div className="card-row" style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
            {enemyCards.map((hero, index) => (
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
                ></div>
              </div>
              <p>Health: {hero.health}</p>
            </div>
            ))}
          </div>
          </div>
          <h2 style={{ textAlign: "center"}}>Enemy Team</h2>

          <div className='turn-info' style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
            <Text variant='heading-default-xl'>
              {turn === "player" ? "Your turn!" : "Enemy's turn!"}
              {turn === "enemy" && <Text variant='body-default-xl'> Time Left: {timer}</Text>}
            </Text>
          </div>

        <div className='player-actions'>
          <Row gap = "16" horizontal="center">  
          <Button
            size='m'
            label='Draw Card'
            weight='strong'
            variant='primary'
            onClick={handleDrawCard}
            disabled={turn === "enemy" || hasActed || playerCards.length >= 3}
            >
              Draw Card
            </Button>

            <Button
              size='m'
              label='End Turn'
              weight='strong'
              variant='danger'
              onClick={handleEndTurn}
              disabled={turn === "enemy" || hasActed}
              >
                End Turn
              </Button>
          </Row>          
        </div>
          
          <div className="team player-team" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
            <h2 style={{ textAlign: "center" }}>Player Team</h2>

            <div className="card-row" style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
            {playerCards.map((hero, index) => (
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
                  ></div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column',alignItems: 'center', gap: '1px' }}>
                  <p>Health: {hero.health}</p>
                  <p>Attack: {hero.attackPower}</p>
                <Button
                  size='m'
                  label='Attack'
                  weight='strong'
                  variant='secondary'
                  onClick={() => handlePlayerAttack(index)}
                  disabled={hero.health <= 0 || hasActed || turn === "enemy"}
                >
                  Attack
                </Button>
                </div>
              </div>
            ))}
          </div>
          </div>

        </Column>
        </Row>

          </Column>
        </Column>
      </Column>
    </Column>
  
  );
};

export default Battle;




      
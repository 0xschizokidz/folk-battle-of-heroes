export interface Hero {
    id: number;
    name: string;
    health: number;
    maxHealth: number;
    attackPower: number;
    defensePower: number;
    specialAbility: {
      name: string;
      cooldown: number;
      damage: number;
    };
    cooldown: number;
    statusEffect: string;
    image: string;
  }
  
  export const allHeroes: Hero[] = [
    
    // Mages
    {
      id: 1,
      name: "Pyromancer",
      health: 120,
      maxHealth: 120,
      attackPower: 75,
      defensePower: 20,
      specialAbility: {
        name: "Fireball",
        cooldown: 2,
        damage: 90,
      },
      cooldown: 0,
      statusEffect: "Burning",
      image: "/images/Pyromancer_c.png",
    },
    {
      id: 2,
      name: "Frost Mage",
      health: 140,
      maxHealth: 140,
      attackPower: 65,
      defensePower: 25,
      specialAbility: {
        name: "Frost Nova",
        cooldown: 3,
        damage: 50,
      },
      cooldown: 0,
      statusEffect: "Frozen",
      image: "/images/Frost Mage_c.png",
    },
    {
      id: 3,
      name: "Thunder Sorcerer",
      health: 130,
      maxHealth: 130,
      attackPower: 80,
      defensePower: 15,
      specialAbility: {
        name: "Lightning Bolt",
        cooldown: 3,
        damage: 100,
      },
      cooldown: 0,
      statusEffect: "Shocked",
      image: "/images/Thunder Sorcerer_c.png",
    },
    
    // Tanks
    {
      id: 4,
      name: "Titanus",
      health: 300,
      maxHealth: 300,
      attackPower: 50,
      defensePower: 150,
      specialAbility: {
        name: "Titan's Wrath",
        cooldown: 4,
        damage: 80,
      },
      cooldown: 0,
      statusEffect: "Taunting",
      image: "/images/Titanus_c.png",
    },

    {
      id: 5,
      name: "Fortress Knight",
      health: 270,
      maxHealth: 270,
      attackPower: 45,
      defensePower: 160,
      specialAbility: {
        name: "Fortify",
        cooldown: 3,
        damage: 0,
      },
      cooldown: 0,
      statusEffect: "Fortified",
      image: "/images/Fortress Knight_c.png",
    },

    {
      id: 6,
      name: "Colossus",
      health: 290,
      maxHealth: 290,
      attackPower: 50,
      defensePower: 210,
      specialAbility: {
        name: "Crushing Blow",
        cooldown: 4,
        damage: 110,
      },
      cooldown: 0,
      statusEffect: "Dazed",
      image: "/images/Colossus_c.png",
    },
    
    // Assassins
    {
      id: 7,
      name: "Assassin's Blade",
      health: 100,
      maxHealth: 100,
      attackPower: 110,
      defensePower: 10,
      specialAbility: {
        name: "Assassinate",
        cooldown: 4,
        damage: 150,
      },
      cooldown: 0,
      statusEffect: "Ambushed",
      image: "/images/Assasin Blade_c.png",
    },
    
    {
      id: 8,
      name: "Dread Hunter",
      health: 130,
      maxHealth: 130,
      attackPower: 85,
      defensePower: 15,
      specialAbility: {
        name: "Hunt Down",
        cooldown: 3,
        damage: 100,
      },
      cooldown: 0,
      statusEffect: "Marked",
      image: "/images/Dread Hunter_c.png",
    },
    
    {
      id: 9,
      name: "Blight",
      health: 120,
      maxHealth: 120,
      attackPower: 80,
      defensePower: 25,
      specialAbility: {
        name: "Corruption",
        cooldown: 3,
        damage: 50,
      },
      cooldown: 0,
      statusEffect: "Poisoned",
      image: "/images/Blight_c.png",
    }
    
  ];
  
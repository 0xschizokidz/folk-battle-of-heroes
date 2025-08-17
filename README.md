# Folk Battle of Heroes - Blockchain Trading Card Game

🎮 **A blockchain-powered trading card game** built with Next.js 14 and Once UI System. Collect, trade, and battle with hero NFT cards, earn ERC20 tokens, and compete against AI opponents in an immersive fantasy world!

Folk Battle of Heroes is a comprehensive trading card game where players collect, trade, and battle with hero NFT cards, each with unique abilities, stats, and rarity levels, while earning cryptocurrency rewards through gameplay and trading.

## ✨ Features

### 🎯 Core Gameplay
- **Trading Card Game**: Collect, trade, and battle with hero cards
- **Turn-based Combat**: Strategic card-based battles with AI opponents
- **9 Unique Heroes**: Choose from Mages, Tanks, and Assassins, each with unique stats
- **Dynamic Card System**: Draw and play cards with visual effects
- **Card Collection**: Build your deck and discover rare heroes
- **Immersive Experience**: Sound effects and smooth animations
- **Responsive Design**: Beautiful UI that works on all devices
- **Real-time Feedback**: Turn timers and visual battle effects

### ⛓️ Blockchain Integration
- **NFT Hero Cards**: Each hero is a unique tradeable NFT with verifiable ownership
- **ERC20 Game Token**: Earn and spend in-game tokens for card packs and trading
- **Trading Marketplace**: Buy, sell, and trade hero NFT cards with other players
- **Card Rarity System**: Common, rare, epic, and legendary cards with different values
- **True Ownership**: Your card collection and tokens are stored on the blockchain
- **Play-to-Earn**: Earn tokens through victories, tournaments, and trading

### Hero Classes

#### 🔥 Mages
- **Pyromancer**: High attack power with burning effects (120 HP, 75 ATK)
- **Frost Mage**: Balanced stats with freezing abilities (140 HP, 65 ATK)
- **Thunder Sorcerer**: Lightning-fast attacks with shock effects (130 HP, 80 ATK)

#### 🛡️ Tanks
- **Titanus**: Massive health pool with taunting abilities (300 HP, 50 ATK)
- **Fortress Knight**: Heavy defense with fortification skills (270 HP, 45 ATK)
- **Colossus**: Ultimate tank with crushing blows (290 HP, 50 ATK)

#### ⚔️ Assassins
- **Assassin's Blade**: Glass cannon with devastating attacks (100 HP, 110 ATK)
- **Dread Hunter**: Balanced assassin with marking abilities (130 HP, 85 ATK)
- **Blight**: Poison-based damage over time (120 HP, 80 ATK)

### Game Mechanics
- **Card Drawing**: Maximum 3 cards per player
- **Turn Timer**: 10-second turns for strategic decision making
- **Visual Effects**: Smooth animations, damage flashes, and tilt effects
- **Sound Effects**: Immersive audio for drawing, attacking, and victory
- **Game Statistics**: Track damage dealt, cards drawn, and turns taken

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FBoH-once-ui
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` (or the port shown in terminal)

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 with App Router
- **UI Library**: Once UI System (@once-ui-system/core)
- **Language**: TypeScript
- **Styling**: CSS Modules + Once UI theming
- **Animations**: Framer Motion
- **Audio**: use-sound library
- **State Management**: React useReducer + useState

### Blockchain (Coming Soon)
- **Smart Contracts**: Solidity for ERC20 tokens and ERC721 NFTs
- **Web3 Integration**: ethers.js or web3.js for blockchain interaction
- **Wallet Connection**: MetaMask and WalletConnect support
- **Network**: Ethereum mainnet/testnet (configurable)
- **IPFS**: Decentralized storage for NFT metadata and images

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── Battle.tsx          # Main battle component (advanced)
│   │   ├── Battle2.tsx         # Alternative battle implementation
│   │   ├── Battle.css          # Battle-specific styles
│   │   ├── gameReducer.ts      # Game state management
│   │   └── data/
│   │       └── heroes.ts       # Hero definitions and data
│   ├── layout.tsx              # Root layout with Once UI setup
│   ├── page.tsx                # Home page with UI showcase
│   └── globals.css             # Global styles
├── once-ui.config.js           # Once UI configuration
└── public/
    ├── images/                 # Hero card images
    └── sounds/                 # Game audio effects
```

## 🎯 How to Play

### Current Gameplay
1. **Start Battle**: Click "Start Battle" to begin a new game
2. **Draw Cards**: Each player starts by drawing hero cards (max 3)
3. **Strategic Combat**: 
   - Choose which hero to attack with
   - Target enemy heroes strategically
   - Manage your turn timer (10 seconds)
4. **Victory Conditions**: Defeat all enemy heroes to win
5. **Game Over**: The game ends when one side has no heroes with health remaining

### Future Blockchain Features
1. **Connect Wallet**: Link your MetaMask or compatible wallet
2. **Mint/Buy Heroes**: Acquire hero NFT cards from the marketplace
3. **Earn Tokens**: Win battles to earn ERC20 game tokens
4. **Trade Cards**: Buy and sell hero NFTs with other players
5. **Stake & Earn**: Stake tokens for additional rewards

## 🎨 Customization

### Adding New Heroes

Edit `src/app/components/data/heroes.ts`:

```typescript
export const allHeroes: Hero[] = [
  {
    id: 10,
    name: "Your Hero",
    health: 150,
    maxHealth: 150,
    attackPower: 70,
    defensePower: 30,
    specialAbility: {
      name: "Special Move",
      cooldown: 3,
      damage: 85,
    },
    cooldown: 0,
    statusEffect: "Custom Effect",
    image: "/images/your-hero.png",
  },
  // ... existing heroes
];
```

### Blockchain Configuration
- Smart contract addresses in environment variables
- Network configuration for different chains
- Token economics and reward structures

### Theming

Customize the game's appearance in `once-ui.config.js`:

```javascript
const config = {
  // Modify colors, fonts, and visual effects
  style: {
    theme: 'dark', // or 'light'
    colors: {
      // Custom color palette
    }
  }
};
```

## 🚀 Available Scripts

### Development
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler

### Blockchain (Coming Soon)
- `npm run compile` - Compile smart contracts
- `npm run deploy` - Deploy contracts to network
- `npm run test:contracts` - Run smart contract tests

## 🗺️ Roadmap

### Phase 1: Core Game ✅
- [x] Turn-based battle system
- [x] Hero selection and stats
- [x] Card drawing mechanics
- [x] AI opponent

### Phase 2: Blockchain Integration 🚧
- [ ] ERC20 game token contract
- [ ] ERC721 hero NFT contract
- [ ] Wallet connection
- [ ] Token rewards system

### Phase 3: Marketplace 📋
- [ ] NFT trading platform
- [ ] Auction system
- [ ] Rarity and pricing mechanics
- [ ] Community features

## ⚠️ Known Issues

- Image optimization warnings (using `<img>` instead of Next.js `<Image />`)
- Git submodules for contracts (frontend-only project)
- Blockchain features are in development

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Smart Contract Development
- Follow Solidity best practices
- Include comprehensive tests
- Document gas optimization strategies

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Once UI System** - For the beautiful component library
- **Next.js** - For the robust React framework
- **Framer Motion** - For smooth animations
- **Fantasy Art Assets** - For the hero card imagery

---

**Enjoy the battle! ⚔️🎮**
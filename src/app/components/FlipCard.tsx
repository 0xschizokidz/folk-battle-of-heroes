// components/FlipCard.tsx

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import '@/app/components/FlipCard.css'; // Import the CSS file for styles

const FlipCard = () => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flip-card-container" onClick={() => setFlipped(!flipped)}>
      <motion.div
        className="flip-card-inner"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="flip-card-face flip-card-front">
          <Image src="/images/Card Back Design_c.png" alt="Card Back" fill />
        </div>
        <div className="flip-card-face flip-card-back">
          <Image src="/images/Pyromancer_c.png" alt="Hero Front" fill />
        </div>
      </motion.div>
    </div>
  );
};

export default FlipCard;

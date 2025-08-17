'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import '@/app/components/FlipCard.css'

const cards = [
  '/images/Blight_c.png',
  '/images/Pyromancer_c.png',
  '/images/Titanus_c.png',
];

export default function TestCardStack() {
  const [spread, setSpread] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div
        className="relative w-[600px] h-[180px] cursor-pointer"
        onClick={() => setSpread((prev) => !prev)}
      >
        {cards.map((card, index) => {
          const offset = spread ? index * 120 : 0;
          return (
            <motion.div
              key={index}
              className="absolute top-0 left-0"
              animate={{
                x: offset,
                rotate: spread ? index * 2 - 4 : 0,
                zIndex: spread ? cards.length - index : index,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div className="relative w-[100px] h-[150px] rounded-xl overflow-hidden shadow-lg border border-white">
                <Image
                  src={card}
                  alt={`Card ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
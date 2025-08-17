import React from 'react';
import Image from 'next/image';


interface CardProps {
    id: number;
    name: string;
    attack: number;
    defense: number;
    healthPoints: number;
    rarity: string;
    specialAbility: string;
    cooldown: number;
    statusEffect: string;
    imageUrl: string;
    isDisabled: boolean;
    onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
    id,
    name,
    attack,
    defense,
    healthPoints,
    rarity,
    specialAbility,
    cooldown,
    statusEffect,
    imageUrl,
    isDisabled,
    onClick,
}) => {
    return (
        <div
            className={`card ${isDisabled ? 'disabled' : ''}`}
            onClick={!isDisabled ? onClick : undefined}
            style={{ cursor: isDisabled ? 'not-allowed' : 'pointer' }}
        >
            {/* Health Bar */}
            <div className='health-bar'>
                <div
                    className='health-bar-progress'
                    style={{
                        width: `${Math.max((healthPoints / 500) * 100, 0)}%`, // Prevent negative width
                      }}
                />
            </div>

            {/* Card Content */}
            <Image
              src={imageUrl}
              alt={name}
              className='card-image'
              width={200}
              height={250}
            />
            <div className='card-content'>
                <h3 className = 'card-name'>{name}</h3>
                <p className='card-stats'>Attack: {attack}</p>
                <p className='card-stats'>Defense: {defense}</p>
                <p className='card-stats'>Health: {healthPoints}</p>
                <p className='card-stats'>Rarity: {rarity}</p>

            {/* Special Ability */}
            <p className='card-ability'>
                Special Ability: {specialAbility}
                {cooldown > 0 ? ` (Cooldown: ${cooldown} turn${cooldown > 1 ? 's' : ''})` : ' (Ready)'}
            </p>    
            
            {/* Status Effect */}
            <p className = 'card-status'>
                Status: {statusEffect || "None"}
            </p>
        </div>
    </div>
    );
};

export default Card;
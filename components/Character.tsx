
import React from 'react';
import { motion } from 'motion/react';
import { Team } from '../types';

interface CharacterProps {
  team: Team;
  isPulling: boolean;
  isWinner?: boolean;
}

const Character: React.FC<CharacterProps> = ({ team, isPulling, isWinner }) => {
  const bgColor = team === Team.BLUE ? '#3b82f6' : '#ef4444';
  const shirtColor = team === Team.BLUE ? '#2563eb' : '#dc2626';

  return (
    <motion.div 
      animate={{ 
        scale: isPulling ? 1.25 : 1.1,
        rotate: isPulling ? (team === Team.BLUE ? -12 : 12) : 0,
        y: isPulling ? 8 : 0
      }}
      className={`relative flex flex-col items-center z-10`}
    >
      {isWinner && (
        <motion.div 
          initial={{ scale: 0, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          className="absolute -top-24 z-30 bg-yellow-400 text-blue-900 px-8 py-3 rounded-3xl font-black text-4xl shadow-2xl border-4 border-white"
        >
          G'OLIB! 👑
        </motion.div>
      )}
      
      <div className="w-40 h-40 md:w-64 md:h-64 relative">
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_20px_20px_rgba(0,0,0,0.3)]">
          {/* Tanasi / Shirt */}
          <path d="M40,190 Q100,140 160,190 L160,200 L40,200 Z" fill={shirtColor} />
          
          {/* Bo'yin */}
          <rect x="85" y="140" width="30" height="20" fill="#ffdbac" />
          
          {/* Yuz */}
          <circle cx="100" cy="90" r="55" fill="#ffdbac" stroke="#e0ac69" strokeWidth="1" />
          
          {/* Do'ppi (Traditional Uzbek Cap) */}
          <g transform="translate(45, 35)">
            <path d="M0,35 Q0,0 55,0 Q110,0 110,35 Z" fill="#1a1a1a" />
            {/* Do'ppi nusxalari (White patterns) */}
            <circle cx="25" cy="18" r="4" fill="white" opacity="0.8" />
            <circle cx="55" cy="10" r="4" fill="white" opacity="0.8" />
            <circle cx="85" cy="18" r="4" fill="white" opacity="0.8" />
            <path d="M20,25 Q25,20 30,25" stroke="white" fill="none" strokeWidth="2" opacity="0.6" />
            <path d="M50,20 Q55,15 60,20" stroke="white" fill="none" strokeWidth="2" opacity="0.6" />
            <path d="M80,25 Q85,20 90,25" stroke="white" fill="none" strokeWidth="2" opacity="0.6" />
          </g>
          
          {/* Ko'zlar */}
          <circle cx="80" cy="95" r="5" fill="#333" />
          <circle cx="120" cy="95" r="5" fill="#333" />
          
          {/* Qoshlar */}
          <path d="M70,85 Q80,80 90,85" stroke="#333" fill="none" strokeWidth="2" />
          <path d="M110,85 Q120,80 130,85" stroke="#333" fill="none" strokeWidth="2" />
          
          {/* Tabassum */}
          <path d="M80,115 Q100,135 120,115" stroke="#d47a6a" fill="none" strokeWidth="4" strokeLinecap="round" />
          
          {/* Quloqlar */}
          <circle cx="45" cy="95" r="8" fill="#ffdbac" />
          <circle cx="155" cy="95" r="8" fill="#ffdbac" />

          {/* Arqon tutayotgan qo'llar (faqat tortayotganda ko'rinadi) */}
          {isPulling && (
            <motion.g 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
                <circle cx="60" cy="160" r="12" fill="#ffdbac" stroke="#e0ac69" />
                <circle cx="140" cy="160" r="12" fill="#ffdbac" stroke="#e0ac69" />
            </motion.g>
          )}
        </svg>
      </div>
      
      <motion.div 
        animate={{ scale: isPulling ? 1.1 : 1 }}
        className={`mt-6 px-12 py-4 rounded-[2rem] text-white font-black text-4xl shadow-2xl border-b-[10px] transition-colors ${team === Team.BLUE ? 'bg-blue-600 border-blue-800' : 'bg-red-600 border-red-800'}`}
      >
        {team === Team.BLUE ? "KO'KLAR" : "QIZILLAR"}
      </motion.div>
    </motion.div>
  );
};

export default Character;

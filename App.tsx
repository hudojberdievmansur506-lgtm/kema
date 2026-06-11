
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question, GameStatus, Team } from './types';
import { generateMathQuestions } from './services/geminiService';
import Character from './components/Character';

const ROPE_SPEED = 8; 

const App: React.FC = () => {
  const [status, setStatus] = useState<GameStatus>(GameStatus.START);
  const [blueQuestions, setBlueQuestions] = useState<Question[]>([]);
  const [redQuestions, setRedQuestions] = useState<Question[]>([]);
  const [blueIdx, setBlueIdx] = useState(0);
  const [redIdx, setRedIdx] = useState(0);
  const [ropePosition, setRopePosition] = useState(50); // 0 (Blue win) dan 100 (Red win) gacha
  const [isLoading, setIsLoading] = useState(false);
  const [winner, setWinner] = useState<Team | null>(null);
  const [shakeSide, setShakeSide] = useState<Team | null>(null);

  const startGame = async () => {
    setIsLoading(true);
    const [q1, q2] = await Promise.all([
      generateMathQuestions(20),
      generateMathQuestions(20)
    ]);
    setBlueQuestions(q1);
    setRedQuestions(q2);
    setRopePosition(50);
    setBlueIdx(0);
    setRedIdx(0);
    setWinner(null);
    setStatus(GameStatus.PLAYING);
    setIsLoading(false);
  };

  const handleAnswer = (team: Team, selected: number) => {
    if (status !== GameStatus.PLAYING) return;

    const currentQ = team === Team.BLUE ? blueQuestions[blueIdx] : redQuestions[redIdx];
    
    if (selected === currentQ.answer) {
      const direction = team === Team.BLUE ? -ROPE_SPEED : ROPE_SPEED;
      const newPos = Math.min(Math.max(ropePosition + direction, 0), 100);
      setRopePosition(newPos);

      if (team === Team.BLUE) setBlueIdx(prev => (prev + 1) % blueQuestions.length);
      else setRedIdx(prev => (prev + 1) % redQuestions.length);

      if (newPos <= 0) {
        setWinner(Team.BLUE);
        setStatus(GameStatus.FINISHED);
      } else if (newPos >= 100) {
        setWinner(Team.RED);
        setStatus(GameStatus.FINISHED);
      }
    } else {
      setShakeSide(team);
      setTimeout(() => setShakeSide(null), 500);
    }
  };

  if (status === GameStatus.START) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-tr from-orange-500 via-pink-600 to-purple-700">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white/15 backdrop-blur-2xl p-12 md:p-20 rounded-[4rem] border-8 border-white/30 shadow-[0_45px_120px_rgba(0,0,0,0.5)] text-center max-w-4xl w-full"
        >
          <motion.h1 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="text-[9rem] md:text-[13rem] font-black text-white mb-2 drop-shadow-[0_12px_15px_rgba(0,0,0,0.6)] tracking-tighter leading-none"
          >
            KEMA
          </motion.h1>
          <div className="h-4 w-full bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-300 mb-10 rounded-full shadow-[0_0_25px_rgba(251,191,36,0.7)]"></div>
          <p className="text-white text-3xl md:text-5xl mb-16 font-extrabold uppercase tracking-[0.25em] drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] opacity-95">
            Matematika Musobaqasi
          </p>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={startGame}
            disabled={isLoading}
            className="bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-purple-950 font-black px-24 py-8 rounded-full text-4xl md:text-5xl shadow-[0_15px_0_rgb(180,83,9)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'YUKLANMOQDA...' : 'BOSHLASH'}
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 relative overflow-hidden font-fredoka">
      
      {/* Yuqori qism: Arqon va Bolalar */}
      <div className="h-[30vh] md:h-[35vh] w-full relative flex items-center justify-center pt-4 border-b-8 border-dashed border-amber-200 bg-gradient-to-b from-amber-100 via-orange-100 to-stone-50">
        
        {/* Orqa fon bezaklari - Quyosh va Bulutlar */}
        <div className="absolute top-4 right-8 md:right-24 text-6xl md:text-8xl opacity-80 pointer-events-none animate-pulse duration-[4000ms]">☀️</div>
        <div className="absolute top-8 left-12 md:left-32 text-4xl md:text-6xl opacity-30 pointer-events-none select-none">☁️</div>
        <div className="absolute top-16 right-1/3 text-3xl opacity-25 pointer-events-none select-none">☁️</div>

        {/* Arqon */}
        <div className="absolute top-1/2 left-0 right-0 h-8 bg-gradient-to-b from-amber-800 to-amber-950 -translate-y-1/2 shadow-2xl z-0 overflow-hidden">
           <div className="w-full h-full opacity-40 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] bg-repeat" />
           <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent" />
        </div>

        {/* Markaziy bayroqcha */}
        <motion.div 
          animate={{ left: `${ropePosition}%` }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="absolute top-1/2 w-12 h-16 md:w-16 md:h-24 bg-yellow-400 border-4 border-yellow-600 -translate-y-1/2 -translate-x-1/2 shadow-[0_15px_30px_rgba(0,0,0,0.4)] z-20 flex items-center justify-center"
        >
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute -top-16 text-5xl md:text-7xl"
          >
            🚩
          </motion.div>
        </motion.div>

        <div className="w-full max-w-7xl flex justify-between px-10 md:px-40 z-10">
          <Character 
            team={Team.BLUE} 
            isPulling={shakeSide === null && ropePosition < 50} 
            isWinner={winner === Team.BLUE} 
          />
          <Character 
            team={Team.RED} 
            isPulling={shakeSide === null && ropePosition > 50} 
            isWinner={winner === Team.RED} 
          />
        </div>
      </div>

      {/* Savollar Paneli */}
      <div className="flex-grow flex w-full overflow-hidden">
        {/* Chap tomon - Ko'klar */}
        <motion.div 
          animate={{ backgroundColor: shakeSide === Team.BLUE ? '#fee2e2' : '#eff8ff' }}
          className="w-1/2 border-r-4 md:border-r-8 border-amber-200 flex flex-col items-center p-4 md:p-8 overflow-y-auto scrollbar-hide"
        >
          <div className="text-blue-700 font-black text-2xl md:text-3xl lg:text-4xl mb-6 bg-white px-6 py-2 rounded-full shadow-md uppercase tracking-tight border-b-4 border-blue-200 whitespace-nowrap">
            KO'KLAR
          </div>
          <AnimatePresence mode="wait">
            <QuestionBox 
              key={`blue-${blueIdx}`}
              question={blueQuestions[blueIdx]} 
              onAnswer={(val) => handleAnswer(Team.BLUE, val)} 
              color="blue"
              isShaking={shakeSide === Team.BLUE}
            />
          </AnimatePresence>
        </motion.div>

        {/* O'ng tomon - Qizillar */}
        <motion.div 
          animate={{ backgroundColor: shakeSide === Team.RED ? '#fee2e2' : '#fff5f5' }}
          className="w-1/2 flex flex-col items-center p-4 md:p-8 overflow-y-auto scrollbar-hide"
        >
          <div className="text-red-700 font-black text-2xl md:text-3xl lg:text-4xl mb-6 bg-white px-6 py-2 rounded-full shadow-md uppercase tracking-tight border-b-4 border-red-200 whitespace-nowrap">
            QIZILLAR
          </div>
          <AnimatePresence mode="wait">
            <QuestionBox 
              key={`red-${redIdx}`}
              question={redQuestions[redIdx]} 
              onAnswer={(val) => handleAnswer(Team.RED, val)} 
              color="red"
              isShaking={shakeSide === Team.RED}
            />
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Finish Overlay */}
      <AnimatePresence>
        {status === GameStatus.FINISHED && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-blue-900/95 backdrop-blur-2xl z-50 flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.5, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-[3rem] md:rounded-[5rem] p-10 md:p-16 lg:p-24 text-center max-w-4xl w-full shadow-[0_0_150px_rgba(255,255,255,0.3)] border-t-[16px] md:border-t-[24px] border-yellow-400"
            >
              <motion.div 
                animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="text-[6rem] md:text-[10rem] lg:text-[15rem] mb-6 md:mb-12"
              >
                🏆
              </motion.div>
              <h2 className={`text-4xl md:text-6xl lg:text-8xl font-black mb-8 md:mb-12 leading-tight ${winner === Team.BLUE ? 'text-blue-600' : 'text-red-600'}`}>
                {winner === Team.BLUE ? "KO'KLAR" : "QIZILLAR"} <br/> G'ALABA QOZONDI!
              </h2>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={startGame}
                className="bg-green-500 hover:bg-green-400 text-white font-black py-6 md:py-10 px-12 md:px-24 rounded-full text-3xl md:text-5xl lg:text-6xl shadow-[0_12px_0_rgb(21,128,61)]"
              >
                YANA BIR BOR!
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface QuestionBoxProps {
  question: Question;
  onAnswer: (val: number) => void;
  color: 'blue' | 'red';
  isShaking?: boolean;
}

const QuestionBox: React.FC<QuestionBoxProps> = ({ question, onAnswer, color, isShaking }) => {
  if (!question) return null;
  
  const baseColor = color === 'blue' ? 'bg-blue-600' : 'bg-red-600';
  const borderColor = color === 'blue' ? 'border-blue-800' : 'border-red-800';

  return (
    <motion.div 
      initial={{ x: 50, opacity: 0 }}
      animate={{ 
        x: isShaking ? [0, -10, 10, -10, 10, 0] : 0, 
        opacity: 1 
      }}
      exit={{ x: -50, opacity: 0 }}
      className={`w-full max-w-lg bg-white rounded-[2.5rem] p-6 md:p-8 shadow-[0_15px_40px_rgba(0,0,0,0.1)] flex flex-col items-center border-b-[10px] border-gray-200`}
    >
      <div className="text-5xl md:text-6xl lg:text-8xl font-black text-gray-800 mb-8 tracking-tighter">
        {question.expression}
      </div>
      <div className="grid grid-cols-1 gap-4 w-full">
        {question.options.map((opt, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.02, brightness: 1.1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onAnswer(opt)}
            className={`w-full py-4 md:py-6 rounded-[2rem] text-3xl md:text-4xl lg:text-5xl font-black text-white transition-all shadow-lg border-b-[8px] ${baseColor} ${borderColor}`}
          >
            {opt}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default App;

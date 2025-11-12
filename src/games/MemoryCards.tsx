import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, RefreshCw } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface MemoryCardsProps {
  kidId?: string;
}

const emojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];

export default function MemoryCards({ kidId }: MemoryCardsProps) {
  const [cards, setCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const initializeGame = () => {
    const shuffled = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setGameOver(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    if (matched.length === cards.length && cards.length > 0) {
      setGameOver(true);
      if (kidId) {
        const score = Math.max(0, 100 - moves * 2);
        supabase.from('game_scores').insert({
          kid_id: kidId,
          game_type: 'memory_cards',
          score
        });
      }
    }
  }, [matched, cards, kidId, moves]);

  const handleCardClick = (index: number) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) {
      return;
    }

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      const [first, second] = newFlipped;

      if (cards[first] === cards[second]) {
        setMatched([...matched, first, second]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  if (gameOver) {
    const score = Math.max(0, 100 - moves * 2);
    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="bg-white rounded-3xl p-8 shadow-2xl text-center max-w-md mx-auto"
      >
        <Trophy className="w-24 h-24 mx-auto text-yellow-500 mb-4" />
        <h3 className="text-4xl font-bold text-gray-800 mb-4">
          You Won! 🎊
        </h3>
        <p className="text-xl text-gray-600 mb-2">Moves: {moves}</p>
        <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500 mb-6">
          {score} points
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={initializeGame}
          className="bg-gradient-to-r from-green-400 to-emerald-500 text-white font-bold py-4 px-8 rounded-full shadow-lg flex items-center gap-2 mx-auto"
        >
          <RefreshCw size={20} />
          Play Again
        </motion.button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto"
    >
      <div className="bg-white rounded-3xl p-6 shadow-2xl mb-6">
        <div className="flex justify-between items-center">
          <div className="bg-gradient-to-r from-purple-400 to-pink-500 text-white font-bold py-2 px-4 rounded-full">
            Moves: {moves}
          </div>
          <div className="bg-gradient-to-r from-blue-400 to-cyan-500 text-white font-bold py-2 px-4 rounded-full">
            Matched: {matched.length / 2}/{emojis.length}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {cards.map((emoji, index) => {
          const isFlipped = flipped.includes(index) || matched.includes(index);

          return (
            <motion.button
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCardClick(index)}
              className={`aspect-square rounded-2xl shadow-lg flex items-center justify-center text-4xl font-bold transition-all ${
                isFlipped
                  ? 'bg-gradient-to-br from-orange-400 to-pink-500'
                  : 'bg-gradient-to-br from-blue-400 to-cyan-500'
              }`}
            >
              <motion.div
                initial={false}
                animate={{ rotateY: isFlipped ? 0 : 180 }}
                transition={{ duration: 0.3 }}
              >
                {isFlipped ? emoji : '?'}
              </motion.div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

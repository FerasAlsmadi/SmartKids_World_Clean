import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import MathQuiz from '../games/MathQuiz';
import MemoryCards from '../games/MemoryCards';
import SpellingChallenge from '../games/SpellingChallenge';
import Mascot from '../components/Mascot';

interface GamesPageProps {
  kidId?: string;
}

export default function GamesPage({ kidId }: GamesPageProps) {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);

  const games = [
    {
      id: 'math',
      title: 'Math Quiz',
      emoji: '🔢',
      description: 'Practice addition, subtraction, and multiplication!',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      id: 'memory',
      title: 'Memory Cards',
      emoji: '🎴',
      description: 'Match the pairs and train your memory!',
      color: 'from-purple-400 to-pink-500'
    },
    {
      id: 'spelling',
      title: 'Spelling Challenge',
      emoji: '📝',
      description: 'Listen and spell the words correctly!',
      color: 'from-orange-400 to-red-500'
    }
  ];

  if (selectedGame) {
    return (
      <div className="max-w-4xl mx-auto">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setSelectedGame(null)}
          className="bg-white text-gray-700 font-bold py-3 px-6 rounded-full shadow-lg mb-6 flex items-center gap-2"
        >
          <ArrowLeft size={20} />
          Back to Games
        </motion.button>

        {selectedGame === 'math' && <MathQuiz kidId={kidId} />}
        {selectedGame === 'memory' && <MemoryCards kidId={kidId} />}
        {selectedGame === 'spelling' && <SpellingChallenge kidId={kidId} />}

        <Mascot message="You're doing great! Keep playing and learning!" position="bottom-right" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
          Choose Your Game! 🎮
        </h2>
        <p className="text-xl text-white/90 font-semibold">
          Pick a game and start learning!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {games.map((game, index) => (
          <motion.button
            key={game.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedGame(game.id)}
            className={`bg-gradient-to-br ${game.color} rounded-3xl p-8 shadow-2xl text-white`}
          >
            <div className="text-6xl mb-4">{game.emoji}</div>
            <h3 className="text-2xl font-bold mb-3">{game.title}</h3>
            <p className="text-white/90 font-medium">{game.description}</p>
          </motion.button>
        ))}
      </div>

      <Mascot message="Pick any game you like! They're all super fun!" />
    </div>
  );
}

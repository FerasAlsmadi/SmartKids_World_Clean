import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, RefreshCw, Volume2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface SpellingChallengeProps {
  kidId?: string;
}

const words = [
  { word: 'cat', hint: 'A furry pet that says meow' },
  { word: 'dog', hint: 'A loyal pet that barks' },
  { word: 'sun', hint: 'Bright and yellow in the sky' },
  { word: 'moon', hint: 'Shines at night' },
  { word: 'tree', hint: 'Tall and has leaves' },
  { word: 'book', hint: 'You read this' },
  { word: 'fish', hint: 'Lives in water and swims' },
  { word: 'bird', hint: 'Has wings and can fly' },
  { word: 'star', hint: 'Twinkles in the night sky' },
  { word: 'rain', hint: 'Water falls from clouds' },
];

export default function SpellingChallenge({ kidId }: SpellingChallengeProps) {
  const [currentWord, setCurrentWord] = useState(words[0]);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [gameOver, setGameOver] = useState(false);

  const speakWord = () => {
    const utterance = new SpeechSynthesisUtterance(currentWord.word);
    utterance.rate = 0.8;
    utterance.pitch = 1.2;
    window.speechSynthesis.speak(utterance);
  };

  const nextWord = () => {
    if (round + 1 >= words.length) {
      setGameOver(true);
      if (kidId) {
        supabase.from('game_scores').insert({
          kid_id: kidId,
          game_type: 'spelling',
          score
        });
      }
      return;
    }

    setCurrentWord(words[round + 1]);
    setUserInput('');
    setFeedback('');
    setRound(round + 1);
  };

  const checkSpelling = () => {
    if (userInput.toLowerCase() === currentWord.word.toLowerCase()) {
      setScore(score + 10);
      setFeedback('🎉 Perfect! Great spelling!');
      setTimeout(nextWord, 1500);
    } else {
      setFeedback(`❌ Not quite! The word was "${currentWord.word}". Try the next one!`);
      setTimeout(nextWord, 2000);
    }
  };

  const resetGame = () => {
    setScore(0);
    setRound(0);
    setCurrentWord(words[0]);
    setUserInput('');
    setFeedback('');
    setGameOver(false);
  };

  useEffect(() => {
    setTimeout(() => speakWord(), 500);
  }, [currentWord]);

  if (gameOver) {
    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="bg-white rounded-3xl p-8 shadow-2xl text-center max-w-md mx-auto"
      >
        <Trophy className="w-24 h-24 mx-auto text-yellow-500 mb-4" />
        <h3 className="text-4xl font-bold text-gray-800 mb-4">
          Amazing Work! 🎊
        </h3>
        <p className="text-2xl text-gray-600 mb-2">Your Score:</p>
        <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500 mb-6">
          {score} points
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={resetGame}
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
      className="bg-white rounded-3xl p-8 shadow-2xl max-w-md mx-auto"
    >
      <div className="flex justify-between items-center mb-6">
        <div className="bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold py-2 px-4 rounded-full">
          Score: {score}
        </div>
        <div className="bg-gradient-to-r from-blue-400 to-cyan-500 text-white font-bold py-2 px-4 rounded-full">
          {round + 1}/{words.length}
        </div>
      </div>

      <motion.div
        key={currentWord.word}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center mb-8"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={speakWord}
          className="bg-gradient-to-r from-purple-400 to-pink-500 text-white rounded-full p-6 shadow-xl mx-auto mb-6 flex items-center justify-center"
        >
          <Volume2 size={48} />
        </motion.button>

        <p className="text-xl text-gray-600 mb-4 font-semibold">
          Hint: {currentWord.hint}
        </p>

        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && userInput && checkSpelling()}
          className="w-full text-3xl font-bold text-center border-4 border-gray-300 rounded-2xl py-4 px-6 focus:border-purple-400 focus:outline-none"
          placeholder="Type the word..."
          autoFocus
        />
      </motion.div>

      {feedback && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-center text-xl font-bold mb-4 ${
            feedback.includes('Perfect') ? 'text-green-500' : 'text-orange-500'
          }`}
        >
          {feedback}
        </motion.div>
      )}

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={checkSpelling}
        disabled={!userInput}
        className="w-full bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold py-4 px-8 rounded-full shadow-lg text-xl disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Check Spelling! ✨
      </motion.button>
    </motion.div>
  );
}

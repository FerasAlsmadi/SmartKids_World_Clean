import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, RefreshCw } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface MathQuizProps {
  kidId?: string;
}

export default function MathQuiz({ kidId }: MathQuizProps) {
  const [score, setScore] = useState(0);
  const [question, setQuestion] = useState({ num1: 0, num2: 0, operator: '+', answer: 0 });
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const generateQuestion = () => {
    const operators = ['+', '-', '×'];
    const operator = operators[Math.floor(Math.random() * operators.length)];
    let num1 = Math.floor(Math.random() * 20) + 1;
    let num2 = Math.floor(Math.random() * 20) + 1;

    if (operator === '-') {
      if (num1 < num2) [num1, num2] = [num2, num1];
    }

    let answer = 0;
    if (operator === '+') answer = num1 + num2;
    else if (operator === '-') answer = num1 - num2;
    else answer = num1 * num2;

    setQuestion({ num1, num2, operator, answer });
    setUserAnswer('');
    setFeedback('');
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleSubmit = async () => {
    const correct = parseInt(userAnswer) === question.answer;

    if (correct) {
      setScore(score + 10);
      setFeedback('🎉 Correct! Amazing!');

      if (questionsAnswered + 1 >= 10) {
        setGameOver(true);
        if (kidId) {
          await supabase.from('game_scores').insert({
            kid_id: kidId,
            game_type: 'math_quiz',
            score: score + 10
          });
        }
      } else {
        setTimeout(() => {
          generateQuestion();
          setQuestionsAnswered(questionsAnswered + 1);
        }, 1500);
      }
    } else {
      setFeedback(`❌ Not quite! The answer was ${question.answer}. Try the next one!`);
      setTimeout(() => {
        generateQuestion();
        setQuestionsAnswered(questionsAnswered + 1);
        if (questionsAnswered + 1 >= 10) setGameOver(true);
      }, 2000);
    }
  };

  const resetGame = () => {
    setScore(0);
    setQuestionsAnswered(0);
    setGameOver(false);
    generateQuestion();
  };

  if (gameOver) {
    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="bg-white rounded-3xl p-8 shadow-2xl text-center max-w-md mx-auto"
      >
        <Trophy className="w-24 h-24 mx-auto text-yellow-500 mb-4" />
        <h3 className="text-4xl font-bold text-gray-800 mb-4">
          Game Over! 🎊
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
          {questionsAnswered + 1}/10
        </div>
      </div>

      <motion.div
        key={`${question.num1}-${question.num2}`}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center mb-8"
      >
        <p className="text-6xl font-bold text-gray-800 mb-8">
          {question.num1} {question.operator} {question.num2} = ?
        </p>

        <input
          type="number"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && userAnswer && handleSubmit()}
          className="w-full text-4xl font-bold text-center border-4 border-gray-300 rounded-2xl py-4 px-6 focus:border-orange-400 focus:outline-none"
          placeholder="?"
          autoFocus
        />
      </motion.div>

      {feedback && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-center text-xl font-bold mb-4 ${
            feedback.includes('Correct') ? 'text-green-500' : 'text-orange-500'
          }`}
        >
          {feedback}
        </motion.div>
      )}

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleSubmit}
        disabled={!userAnswer}
        className="w-full bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold py-4 px-8 rounded-full shadow-lg text-xl disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Check Answer! ✨
      </motion.button>
    </motion.div>
  );
}

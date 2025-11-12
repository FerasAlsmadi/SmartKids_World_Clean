import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Award, BookOpen, BarChart3, Shield } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function ParentsPage() {
  const [totalScores, setTotalScores] = useState({ math: 0, memory: 0, spelling: 0 });
  const [totalGames, setTotalGames] = useState(0);
  const [totalStories, setTotalStories] = useState(0);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const { data: scores } = await supabase
      .from('game_scores')
      .select('game_type, score');

    const { data: stories } = await supabase
      .from('story_history')
      .select('id');

    if (scores) {
      const mathScores = scores.filter(s => s.game_type === 'math_quiz');
      const memoryScores = scores.filter(s => s.game_type === 'memory_cards');
      const spellingScores = scores.filter(s => s.game_type === 'spelling');

      setTotalScores({
        math: mathScores.reduce((sum, s) => sum + s.score, 0),
        memory: memoryScores.reduce((sum, s) => sum + s.score, 0),
        spelling: spellingScores.reduce((sum, s) => sum + s.score, 0)
      });

      setTotalGames(scores.length);
    }

    if (stories) {
      setTotalStories(stories.length);
    }
  };

  const stats = [
    {
      icon: BarChart3,
      title: 'Total Games Played',
      value: totalGames,
      color: 'from-blue-400 to-cyan-500'
    },
    {
      icon: BookOpen,
      title: 'Stories Created',
      value: totalStories,
      color: 'from-purple-400 to-pink-500'
    },
    {
      icon: Award,
      title: 'Math Score',
      value: totalScores.math,
      color: 'from-orange-400 to-red-500'
    },
    {
      icon: TrendingUp,
      title: 'Memory Score',
      value: totalScores.memory,
      color: 'from-green-400 to-emerald-500'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
          Parental Dashboard 👨‍👩‍👧‍👦
        </h2>
        <p className="text-xl text-white/90 font-semibold">
          Track your child's learning progress
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-gradient-to-br ${stat.color} rounded-3xl p-6 shadow-2xl text-white`}
          >
            <stat.icon size={40} className="mb-4" />
            <h3 className="text-xl font-bold mb-2">{stat.title}</h3>
            <p className="text-4xl font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-3xl p-8 shadow-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="text-green-500" size={32} />
            <h3 className="text-2xl font-bold text-gray-800">Learning Progress</h3>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-gray-700">Math Quiz</span>
                <span className="font-bold text-blue-500">{totalScores.math} pts</span>
              </div>
              <div className="bg-gray-200 rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((totalScores.math / 500) * 100, 100)}%` }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  className="bg-gradient-to-r from-blue-400 to-cyan-500 h-3 rounded-full"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-gray-700">Memory Cards</span>
                <span className="font-bold text-purple-500">{totalScores.memory} pts</span>
              </div>
              <div className="bg-gray-200 rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((totalScores.memory / 500) * 100, 100)}%` }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="bg-gradient-to-r from-purple-400 to-pink-500 h-3 rounded-full"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-gray-700">Spelling</span>
                <span className="font-bold text-orange-500">{totalScores.spelling} pts</span>
              </div>
              <div className="bg-gray-200 rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((totalScores.spelling / 500) * 100, 100)}%` }}
                  transition={{ delay: 0.9, duration: 0.5 }}
                  className="bg-gradient-to-r from-orange-400 to-red-500 h-3 rounded-full"
                />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-3xl p-8 shadow-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <Shield className="text-blue-500" size={32} />
            <h3 className="text-2xl font-bold text-gray-800">Safety & Privacy</h3>
          </div>

          <div className="space-y-4 text-gray-700">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
              <p className="font-medium">All content is age-appropriate for children 6-12</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
              <p className="font-medium">No external links or advertisements</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
              <p className="font-medium">Progress data is securely stored</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
              <p className="font-medium">Educational content aligned with learning standards</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
              <p className="font-medium">All AI-generated content is pre-filtered for safety</p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl"
          >
            <p className="text-sm text-gray-600 font-semibold">
              💡 Tip: Regular play sessions of 20-30 minutes are most effective for learning!
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

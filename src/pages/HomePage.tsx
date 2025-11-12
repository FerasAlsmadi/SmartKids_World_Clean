import { motion } from 'framer-motion';
import { Brain, Sparkles, Trophy, Rocket } from 'lucide-react';
import Mascot from '../components/Mascot';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: Brain,
      title: 'Learn Math',
      description: 'Practice addition, subtraction, and multiplication!',
      color: 'from-blue-400 to-cyan-500',
      action: () => onNavigate('games')
    },
    {
      icon: Sparkles,
      title: 'Create Stories',
      description: 'Make magical stories with your imagination!',
      color: 'from-purple-400 to-pink-500',
      action: () => onNavigate('stories')
    },
    {
      icon: Trophy,
      title: 'Play Games',
      description: 'Memory cards, spelling, and more fun challenges!',
      color: 'from-orange-400 to-red-500',
      action: () => onNavigate('games')
    },
    {
      icon: Rocket,
      title: 'Track Progress',
      description: 'Parents can see how much you are learning!',
      color: 'from-green-400 to-emerald-500',
      action: () => onNavigate('parents')
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <motion.h2
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg"
        >
          Welcome to SmartKids World! 🌟
        </motion.h2>
        <p className="text-xl md:text-2xl text-white/90 font-semibold">
          Where learning is always fun and exciting!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={feature.action}
            className={`bg-gradient-to-br ${feature.color} rounded-3xl p-8 shadow-2xl cursor-pointer transform transition-all`}
          >
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-white rounded-full p-4 shadow-lg">
                  <feature.icon size={32} className="text-gray-700" />
                </div>
                <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
              </div>
              <p className="text-white/90 text-lg font-medium">
                {feature.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl text-center"
      >
        <h3 className="text-2xl font-bold text-gray-800 mb-4">
          Ready to Start Learning? 🚀
        </h3>
        <p className="text-gray-600 mb-6 text-lg">
          Choose any activity above to begin your adventure!
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onNavigate('games')}
          className="bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold py-4 px-8 rounded-full shadow-lg text-xl"
        >
          Let's Play! 🎮
        </motion.button>
      </motion.div>

      <Mascot message="Hi friend! Click on any card to start your learning adventure!" />
    </div>
  );
}

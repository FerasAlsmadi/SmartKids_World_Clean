import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface MascotProps {
  message?: string;
  position?: 'bottom-right' | 'center';
}

const messages = [
  "Hi friend! Ready to learn something fun?",
  "Great job! You're doing amazing!",
  "Let's explore together!",
  "Learning is an adventure!",
  "You're a superstar learner!",
];

export default function Mascot({ message, position = 'bottom-right' }: MascotProps) {
  const [currentMessage, setCurrentMessage] = useState(message || messages[0]);
  const [showMessage, setShowMessage] = useState(true);

  useEffect(() => {
    if (message) {
      setCurrentMessage(message);
      setShowMessage(true);
    }
  }, [message]);

  const positionClasses = position === 'bottom-right'
    ? 'fixed bottom-20 right-4 md:bottom-8 md:right-8'
    : 'mx-auto';

  return (
    <div className={`${positionClasses} z-40`}>
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="relative"
      >
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center shadow-2xl cursor-pointer"
          onClick={() => setShowMessage(!showMessage)}
        >
          <span className="text-4xl md:text-5xl">🦊</span>
        </motion.div>

        {showMessage && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute bottom-full right-0 mb-4 mr-2 bg-white rounded-2xl shadow-xl p-4 max-w-xs"
          >
            <div className="relative">
              <p className="text-sm md:text-base font-semibold text-gray-700">
                {currentMessage}
              </p>
              <div className="absolute -bottom-6 right-4 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-white"></div>
            </div>
          </motion.div>
        )}

        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"
        />
      </motion.div>
    </div>
  );
}

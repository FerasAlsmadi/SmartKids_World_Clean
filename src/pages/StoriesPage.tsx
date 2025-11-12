import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Volume2, BookOpen } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Mascot from '../components/Mascot';

interface StoriesPageProps {
  kidId?: string;
}

export default function StoriesPage({ kidId }: StoriesPageProps) {
  const [prompt, setPrompt] = useState('');
  const [story, setStory] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isReading, setIsReading] = useState(false);

  const storyTemplates = [
    (words: string) => `Once upon a time, there was a magical ${words}. Every morning, it would wake up and go on amazing adventures. One day, it discovered a secret that changed everything! The ${words} learned that being kind and brave was the most important thing of all. And they lived happily ever after! ✨`,
    (words: string) => `In a faraway land, a young ${words} dreamed of exploring the world. With courage and curiosity, the ${words} set out on a journey. Along the way, they made wonderful friends and learned valuable lessons. The adventure taught them that friendship makes everything better! 🌟`,
    (words: string) => `Deep in an enchanted forest lived a special ${words}. This ${words} had a magical power to spread joy wherever it went. One sunny day, it decided to share its gift with everyone. All the creatures were so happy, and the forest became the most joyful place ever! 🌈`,
    (words: string) => `There once was a clever ${words} who loved to solve puzzles. Every day brought a new challenge to figure out. With smart thinking and determination, the ${words} always found creative solutions. Everyone admired how the ${words} never gave up! 🎯`,
  ];

  const generateStory = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    const template = storyTemplates[Math.floor(Math.random() * storyTemplates.length)];
    const generatedStory = template(prompt.trim());
    setStory(generatedStory);

    if (kidId) {
      await supabase.from('story_history').insert({
        kid_id: kidId,
        prompt: prompt.trim(),
        story_text: generatedStory
      });
    }

    setIsGenerating(false);
  };

  const readStory = () => {
    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(story);
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    utterance.onend = () => setIsReading(false);

    window.speechSynthesis.speak(utterance);
    setIsReading(true);
  };

  const startNewStory = () => {
    setStory('');
    setPrompt('');
    window.speechSynthesis.cancel();
    setIsReading(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
          AI Story Generator ✨
        </h2>
        <p className="text-xl text-white/90 font-semibold">
          Create magical stories with your imagination!
        </p>
      </motion.div>

      {!story ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-8 shadow-2xl"
        >
          <div className="mb-6">
            <label className="block text-2xl font-bold text-gray-800 mb-4">
              What should the story be about? 🤔
            </label>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && prompt && !isGenerating && generateStory()}
              placeholder="Type something like: space explorer, friendly dragon, or brave princess..."
              className="w-full text-xl border-4 border-gray-300 rounded-2xl py-4 px-6 focus:border-purple-400 focus:outline-none"
              disabled={isGenerating}
            />
          </div>

          <div className="mb-6">
            <p className="text-gray-600 font-semibold mb-3">Try these ideas:</p>
            <div className="flex flex-wrap gap-2">
              {['unicorn', 'robot', 'pirate ship', 'superhero', 'dinosaur', 'mermaid'].map((idea) => (
                <motion.button
                  key={idea}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setPrompt(idea)}
                  className="bg-gradient-to-r from-purple-200 to-pink-200 text-purple-700 font-semibold py-2 px-4 rounded-full"
                >
                  {idea}
                </motion.button>
              ))}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={generateStory}
            disabled={!prompt || isGenerating}
            className="w-full bg-gradient-to-r from-purple-400 to-pink-500 text-white font-bold py-4 px-8 rounded-full shadow-lg text-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles size={24} />
                </motion.div>
                Creating Your Story...
              </>
            ) : (
              <>
                <Sparkles size={24} />
                Generate Story!
              </>
            )}
          </motion.button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-8 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <BookOpen className="text-purple-500" size={32} />
              <h3 className="text-2xl font-bold text-gray-800">Your Story</h3>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={readStory}
              className={`p-3 rounded-full shadow-lg ${
                isReading
                  ? 'bg-red-500 text-white'
                  : 'bg-gradient-to-r from-purple-400 to-pink-500 text-white'
              }`}
            >
              <Volume2 size={24} />
            </motion.button>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 mb-6"
          >
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-medium">
              {story}
            </p>
          </motion.div>

          <div className="flex gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startNewStory}
              className="flex-1 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold py-4 px-6 rounded-full shadow-lg text-lg"
            >
              Create Another Story! ✨
            </motion.button>
          </div>
        </motion.div>
      )}

      <Mascot message="Type any words you like and I'll create a magical story for you!" />
    </div>
  );
}

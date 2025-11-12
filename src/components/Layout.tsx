import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Home, BookOpen, Gamepad2, Users } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Layout({ children, currentPage, onNavigate }: LayoutProps) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'games', icon: Gamepad2, label: 'Games' },
    { id: 'stories', icon: BookOpen, label: 'Stories' },
    { id: 'parents', icon: Users, label: 'Parents' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-400 via-sky-300 to-blue-400">
      <header className="bg-white/90 backdrop-blur-sm shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center gap-3"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-2xl">🦊</span>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500">
                  SmartKids World
                </h1>
                <p className="text-xs md:text-sm text-gray-600">Learn, Play, Grow!</p>
              </div>
            </motion.div>

            <nav className="hidden md:flex gap-2">
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-all ${
                    currentPage === item.id
                      ? 'bg-gradient-to-r from-orange-400 to-pink-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                </motion.button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {children}
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-2xl border-t-2 border-gray-200">
        <div className="flex justify-around items-center py-3">
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.9 }}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
                currentPage === item.id
                  ? 'text-orange-500'
                  : 'text-gray-500'
              }`}
            >
              <item.icon size={24} />
              <span className="text-xs font-semibold">{item.label}</span>
            </motion.button>
          ))}
        </div>
      </nav>
    </div>
  );
}

import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useAppStore } from '../../store/appStore';

export default function ThemeToggle({ className = '' }) {
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const isLight = theme === 'light';

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className={`relative p-2 rounded-lg transition-colors ${
        isLight
          ? 'text-amber-500 hover:bg-amber-500/10'
          : 'text-gray-400 hover:text-white hover:bg-white/[0.06]'
      } ${className}`}
      title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      <motion.div
        initial={false}
        animate={{ rotate: isLight ? 0 : 180, scale: isLight ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <Sun size={18} />
      </motion.div>
      <motion.div
        initial={false}
        animate={{ rotate: isLight ? -180 : 0, scale: isLight ? 0 : 1 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="flex items-center justify-center"
      >
        <Moon size={18} />
      </motion.div>
    </motion.button>
  );
}

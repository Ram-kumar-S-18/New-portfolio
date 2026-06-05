import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Sync initial state
    const isDarkMode = document.documentElement.classList.contains('dark');
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsDark(isDarkMode);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
    }
  };

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className="p-2 w-10 h-10 rounded-full bg-bg-secondary text-text-primary shadow-sm flex items-center justify-center border border-border-color cursor-pointer z-50 hover:bg-bg-primary transition-colors duration-300"
      aria-label="Toggle Theme"
      title="Adaptive UI: Synchronized with System Theme"
    >
      {isDark ? (
        <i className="ri-sun-fill text-xl text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.6)]" />
      ) : (
        <i className="ri-moon-clear-fill text-xl text-blue-600" />
      )}
    </motion.button>
  );
};

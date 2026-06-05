import { motion } from 'framer-motion';
import { Magnet } from './Magnet';

interface LiveProjectButtonProps {
  onClick?: () => void;
  className?: string;
}

export const LiveProjectButton = ({ onClick, className = '' }: LiveProjectButtonProps) => {
  return (
    <Magnet padding={50} strength={5}>
      <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
        className={`relative rounded-full border-2 border-accent text-text-primary font-semibold uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base cursor-pointer transition-all duration-300 group ${className} overflow-hidden`}
      >
        {/* Glowing Background Pulse */}
        <div className="absolute inset-0 bg-accent/10 blur-md group-hover:bg-accent/30 transition-colors duration-300 animate-pulse" />
        
        {/* Glow border effect */}
        <div className="absolute inset-[-2px] border-2 border-accent/50 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Content */}
        <span className="relative z-10 flex items-center gap-2 drop-shadow-sm">
          <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
          Live Project
        </span>
      </motion.button>
    </Magnet>
  );
};

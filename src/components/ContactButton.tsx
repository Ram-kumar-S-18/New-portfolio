import { motion } from 'framer-motion';

interface ContactButtonProps {
  onClick?: () => void;
  className?: string;
}

export const ContactButton = ({ onClick, className = '' }: ContactButtonProps) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className={`rounded-full border-2 border-transparent bg-gradient-to-r from-[#18011F] via-[#B600A8] to-[#BE4C00] bg-[length:200%_auto] hover:animate-gradient-shift text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${className}`}
    >
      Contact Me
    </motion.button>
  );
};

import { motion } from 'framer-motion';
import { FadeIn } from './FadeIn';

export const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-bg-primary border-t border-border-color px-6 md:px-10 py-16 md:py-24 text-center select-none transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Title */}
        <FadeIn delay={0} y={20} className="mb-8">
          <h2 className="hero-heading font-black uppercase text-4xl sm:text-5xl md:text-6xl tracking-tight text-text-primary">
            Start a project
          </h2>
        </FadeIn>

        {/* Pitch */}
        <FadeIn delay={0.1} y={20} className="mb-12">
          <p className="text-text-secondary font-light max-w-md text-sm sm:text-base leading-relaxed uppercase tracking-wide">
            Looking for robust full-stack applications, cybersecurity solutions, or high-fidelity digital experiences? Let&apos;s talk.
          </p>
        </FadeIn>

        {/* Contact Links */}
        <FadeIn delay={0.2} y={20} className="w-full flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-12 mb-16 text-sm sm:text-base md:text-lg">
          {/* Email */}
          <motion.a
            href="mailto:ramkumars.1821@gmail.com"
            whileHover="linkHover"
            className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors duration-200 cursor-pointer"
          >
            <motion.i
              variants={{ linkHover: { rotate: [0, -10, 10, 0], scale: 1.2 } }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
              className="ri-mail-line text-lg sm:text-xl"
            />
            <span>ramkumars.1821@gmail.com</span>
          </motion.a>

          {/* Phone */}
          <motion.a
            href="tel:9551733526"
            whileHover="linkHover"
            className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors duration-200 cursor-pointer"
          >
            <motion.i
              variants={{ linkHover: { rotate: [0, -10, 10, 0], scale: 1.2 } }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
              className="ri-phone-line text-lg sm:text-xl"
            />
            <span>+91 9551733526</span>
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover="linkHover"
            className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors duration-200 cursor-pointer"
          >
            <motion.i
              variants={{ linkHover: { rotate: [0, -10, 10, 0], scale: 1.2 } }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
              className="ri-linkedin-box-fill text-lg sm:text-xl"
            />
            <span className="flex items-center gap-1">
              LinkedIn <i className="ri-external-link-line text-xs sm:text-sm opacity-60" />
            </span>
          </motion.a>
        </FadeIn>

        {/* Copyright */}
        <FadeIn delay={0.3} y={10} className="w-full border-t border-border-color pt-8 flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm text-text-secondary opacity-50">
          <span>RAM &mdash; FULL STACK DEVELOPER</span>
          <span>&copy; {new Date().getFullYear()} ALL RIGHTS RESERVED.</span>
        </FadeIn>
      </div>
    </footer>
  );
};

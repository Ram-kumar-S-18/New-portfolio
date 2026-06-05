import { motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { ContactButton } from '../components/ContactButton';
import { ThemeToggle } from '../components/ThemeToggle';
import { Magnet } from '../components/Magnet';

export const HeroSection = () => {
  const navLinks = ["About", "Services", "Projects", "Contact"];

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen md:h-screen flex flex-col justify-between overflow-x-clip select-none px-6 md:px-10 pb-8 md:pb-10 pt-4 md:pt-0 gap-6 md:gap-0 items-center md:items-stretch"
    >
      {/* Navbar */}
      <FadeIn delay={0} y={-20} as="nav" className="w-full flex justify-between items-center pt-2 md:pt-8 z-30">
        <div className="flex gap-4 sm:gap-6 md:gap-8 items-center">
          {navLinks.map((link, i) => (
            <motion.button
              key={i}
              onClick={() => handleScrollTo(link)}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="text-text-primary font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] cursor-pointer bg-transparent border-none outline-none relative pb-1 group"
            >
              {link}
              {/* Sliding Underline */}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full" />
            </motion.button>
          ))}
        </div>
        <ThemeToggle />
      </FadeIn>

      {/* Canvas Container Boilerplate */}
      <div id="hero-canvas-container" className="absolute inset-0 z-0 pointer-events-none" />

      {/* Hero Heading Container */}
      <div className="relative w-full z-20 flex flex-col items-center justify-center text-center md:flex-row md:items-start md:justify-center md:flex-grow mt-4 md:mt-0 md:-mt-5 overflow-hidden">
        <FadeIn delay={0.15} y={40} className="w-full text-center">
          <h1 
            className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full"
            style={{ fontSize: 'clamp(3.5rem, 16vw, 240px)' }}
          >
            Hi, i&apos;m ram
          </h1>
        </FadeIn>
      </div>

      {/* Mobile-Only Description (Subtext) */}
      <FadeIn delay={0.3} y={20} className="w-full text-center z-20 md:hidden px-4">
        <p
          style={{ fontSize: 'clamp(0.9rem, 4vw, 1.25rem)' }}
          className="text-text-secondary font-light uppercase tracking-widest leading-relaxed max-w-md mx-auto"
        >
          a full stack engineer architecting seamless logic and bold digital experiences
        </p>
      </FadeIn>

      {/* Mobile-Only Contact Button */}
      <FadeIn delay={0.4} y={20} className="z-20 md:hidden">
        <ContactButton onClick={() => handleScrollTo('contact')} />
      </FadeIn>

      {/* Hero Portrait - relative flow on mobile, absolute centered on desktop */}
      <FadeIn
        delay={0.6}
        y={30}
        className="relative md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-0 z-10 w-full max-w-[300px] md:max-w-none md:w-[440px] lg:w-[520px] mt-6 md:mt-0 flex items-center justify-center"
      >
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
          className="w-full h-full flex items-center justify-center"
        >
          {/* Dark rounded panel behind avatar — looks identical in light & dark themes */}
          <div className="relative w-full rounded-[32px] overflow-hidden" style={{ background: 'radial-gradient(ellipse at center bottom, #1a1a2e 0%, #0C0C0C 70%)' }}>
            <img
              id="hero-avatar"
              src="/avatar.png"
              alt="Ram Portrait"
              className="w-full h-auto object-contain select-none"
              style={{ display: 'block', mixBlendMode: 'normal', filter: 'none' }}
            />
          </div>
        </Magnet>
      </FadeIn>

      {/* Desktop-Only Bottom Bar */}
      <div className="hidden md:flex w-full justify-between items-end z-20 mt-auto">
        {/* Left Side: Pitch Text */}
        <FadeIn delay={0.35} y={20} className="w-auto text-left">
          <p
            style={{ fontSize: 'clamp(0.8rem, 1.6vw, 1.5rem)' }}
            className="text-text-secondary font-light uppercase tracking-widest leading-relaxed max-w-[450px]"
          >
            a full stack engineer architecting seamless logic and bold digital experiences
          </p>
        </FadeIn>

        {/* Right Side: Contact Button */}
        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={() => handleScrollTo('contact')} />
        </FadeIn>
      </div>
    </section>
  );
};

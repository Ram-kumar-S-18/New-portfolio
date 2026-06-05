import { motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { ContactButton } from '../components/ContactButton';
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
    <section id="hero" className="relative h-screen flex flex-col justify-between overflow-x-clip select-none px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
      {/* Navbar */}
      <FadeIn delay={0} y={-20} as="nav" className="w-full flex justify-between items-center pt-6 md:pt-8 z-20">
        {navLinks.map((link, i) => (
          <motion.button
            key={i}
            onClick={() => handleScrollTo(link)}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] cursor-pointer bg-transparent border-none outline-none relative pb-1 group"
          >
            {link}
            {/* Sliding Underline */}
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#D7E2EA] transition-all duration-300 group-hover:w-full" />
          </motion.button>
        ))}
      </FadeIn>

      {/* Hero Heading Container */}
      <div className="relative w-full z-20 flex-grow flex items-start justify-center mt-6 sm:mt-4 md:-mt-5 overflow-hidden">
        <FadeIn delay={0.15} y={40} className="w-full text-center">
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]">
            Hi, i&apos;m ram
          </h1>
        </FadeIn>
      </div>

      {/* Hero Portrait - absolute centered with Magnet (mouse following effect) */}
      <FadeIn
        delay={0.6}
        y={30}
        className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0"
      >
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
          className="w-full h-full flex items-center justify-center"
        >
          <img
            src="/avatar.png?v=2"
            alt="Ram Portrait"
            className="w-full h-auto object-contain select-none pointer-events-none"
          />
        </Magnet>
      </FadeIn>

      {/* Bottom Bar */}
      <div className="w-full flex justify-between items-end z-20">
        {/* Left Side: Pitch Text */}
        <FadeIn delay={0.35} y={20}>
          <p
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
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

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { FadeIn } from '../components/FadeIn';
import { AnimatedText } from '../components/AnimatedText';
import { ContactButton } from '../components/ContactButton';

export const AboutSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax transforms for the floating holographic icons
  const y1 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [-50, 150]);
  const y4 = useTransform(scrollYProgress, [0, 1], [50, -150]);

  const handleScrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative min-h-[80vh] flex flex-col justify-center items-center px-5 sm:px-8 md:px-10 py-24 overflow-hidden select-none bg-bg-primary transition-colors duration-300"
    >
      {/* 3D Holographic Parallax Icons */}
      
      {/* Top-left: Moon icon */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-[2%] sm:top-[5%] left-[-5%] sm:left-[5%] md:left-[8%] z-10 w-[80px] sm:w-[120px] md:w-[160px] pointer-events-none opacity-20 sm:opacity-40 md:opacity-70 mix-blend-screen dark:mix-blend-screen"
      >
        <motion.div animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
          <img src="/about/moon_icon.png" alt="Moon Icon" className="w-full h-auto object-contain drop-shadow-[0_0_15px_var(--accent-color)]" />
        </motion.div>
      </motion.div>

      {/* Bottom-left: 3D object */}
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-[5%] sm:bottom-[10%] left-[-2%] sm:left-[10%] z-10 w-[100px] sm:w-[140px] pointer-events-none opacity-20 sm:opacity-40 md:opacity-70 mix-blend-screen dark:mix-blend-screen"
      >
        <motion.div animate={{ y: [0, 10, 0], rotate: [0, -3, 3, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
          <img src="/about/shape_icon.png" alt="3D Abstract Shape" className="w-full h-auto object-contain drop-shadow-[0_0_15px_var(--accent-color)]" />
        </motion.div>
      </motion.div>

      {/* Top-right: Lego icon */}
      <motion.div
        style={{ y: y3 }}
        className="absolute top-[8%] sm:top-[10%] right-[-5%] sm:right-[10%] z-10 w-[90px] sm:w-[130px] pointer-events-none opacity-20 sm:opacity-40 md:opacity-70 mix-blend-screen dark:mix-blend-screen"
      >
        <motion.div animate={{ y: [0, -12, 0], rotate: [0, -4, 4, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
          <img src="/about/lego_icon.png" alt="Lego Icon" className="w-full h-auto object-contain drop-shadow-[0_0_15px_var(--accent-color)]" />
        </motion.div>
      </motion.div>

      {/* Bottom-right: 3D group */}
      <motion.div
        style={{ y: y4 }}
        className="absolute bottom-[2%] sm:bottom-[5%] right-[-8%] sm:right-[8%] z-10 w-[110px] sm:w-[150px] pointer-events-none opacity-20 sm:opacity-40 md:opacity-70 mix-blend-screen dark:mix-blend-screen"
      >
        <motion.div animate={{ y: [0, 15, 0], rotate: [0, 4, -4, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
          <img src="/about/group_icon.png" alt="3D Group Icon" className="w-full h-auto object-contain drop-shadow-[0_0_15px_var(--accent-color)]" />
        </motion.div>
      </motion.div>

      {/* Bento Box Layout Wrapper */}
      <div className="z-20 w-full max-w-5xl flex flex-col gap-8 sm:gap-6">
        
        {/* Main Title Row */}
        <FadeIn delay={0} y={40} className="w-full flex justify-center mb-8 sm:mb-6">
          <h2
            style={{ fontSize: 'clamp(3.5rem, 12vw, 130px)' }}
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          >
            About me
          </h2>
        </FadeIn>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full">
          
          {/* Main Content Card (Spans 2 cols) */}
          <FadeIn delay={0.2} y={30} className="md:col-span-2 w-full">
            <div className="h-full backdrop-blur-xl bg-card-bg border border-border-color rounded-[32px] p-8 sm:p-10 flex flex-col justify-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-colors duration-300">
              <h3 className="text-text-secondary font-semibold uppercase tracking-widest text-sm sm:text-base mb-4">Background</h3>
              <AnimatedText
                text="I am a dedicated IT graduate and full-stack developer focused on building practical, high-performance software. From custom AI search utilities and hardware-software integrations to complete web platforms, I use Python, Java, and JavaScript to solve real-world challenges. Let's build something incredible!"
                className="text-text-primary font-medium leading-relaxed"
                style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.25rem)' }}
              />
            </div>
          </FadeIn>

          {/* Side Cards (Stacked) - Asymmetrical on mobile */}
          <div className="flex flex-col gap-6 sm:gap-8 md:col-span-1 w-[90%] md:w-full self-end md:self-auto mt-2 md:mt-0">
            
            {/* Highlights Card */}
            <FadeIn delay={0.3} y={30} className="flex-1">
              <div className="h-full backdrop-blur-xl bg-card-bg border border-border-color rounded-[32px] p-8 flex flex-col items-center justify-center text-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] group hover:bg-bg-secondary transition-colors duration-500">
                <i className="ri-code-s-slash-line text-4xl text-accent mb-3 group-hover:scale-110 transition-transform duration-300"></i>
                <h4 className="text-text-primary font-bold text-xl uppercase tracking-wider">Full-Stack</h4>
                <p className="text-text-secondary text-sm mt-2">Engineer & Innovator</p>
              </div>
            </FadeIn>

            {/* Contact Action Card */}
            <FadeIn delay={0.4} y={30} className="flex-1">
              <div className="h-full backdrop-blur-xl bg-card-bg border border-border-color rounded-[32px] p-8 flex flex-col items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-colors duration-300 hover:bg-bg-secondary group">
                <ContactButton onClick={handleScrollToContact} className="group-hover:scale-[1.02] transition-transform" />
              </div>
            </FadeIn>
            
          </div>
        </div>

      </div>
    </section>
  );
};

import { motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { AnimatedText } from '../components/AnimatedText';
import { ContactButton } from '../components/ContactButton';

export const AboutSection = () => {
  const handleScrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="about"
      className="relative min-h-[70vh] flex flex-col justify-center items-center px-5 sm:px-8 md:px-10 py-24 overflow-hidden select-none bg-[#0C0C0C]"
    >
      {/* Decorative 3D images (absolute corners) */}
      
      {/* Top-left: Moon icon */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute top-[10%] left-[2%] sm:left-[4%] md:left-[6%] z-10 w-[100px] sm:w-[130px] md:w-[170px] pointer-events-none opacity-30 md:opacity-80"
      >
        <motion.div
          animate={{
            y: [0, -12, 0],
            rotate: [0, 3, -3, 0]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt="Moon Icon"
            className="w-full h-auto object-contain"
          />
        </motion.div>
      </FadeIn>

      {/* Bottom-left: 3D object */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[10%] left-[4%] sm:left-[8%] md:left-[10%] z-10 w-[90px] sm:w-[120px] md:w-[150px] pointer-events-none opacity-30 md:opacity-80"
      >
        <motion.div
          animate={{
            y: [0, 10, 0],
            rotate: [0, -2, 2, 0]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
            alt="3D Abstract Shape"
            className="w-full h-auto object-contain"
          />
        </motion.div>
      </FadeIn>

      {/* Top-right: Lego icon */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute top-[10%] right-[2%] sm:right-[4%] md:right-[6%] z-10 w-[100px] sm:w-[130px] md:w-[170px] pointer-events-none opacity-30 md:opacity-80"
      >
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [0, -3, 3, 0]
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt="Lego Icon"
            className="w-full h-auto object-contain"
          />
        </motion.div>
      </FadeIn>

      {/* Bottom-right: 3D group */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[10%] right-[4%] sm:right-[8%] md:right-[10%] z-10 w-[110px] sm:w-[140px] md:w-[170px] pointer-events-none opacity-30 md:opacity-80"
      >
        <motion.div
          animate={{
            y: [0, 8, 0],
            rotate: [0, 2, -2, 0]
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
            alt="3D Group Icon"
            className="w-full h-auto object-contain"
          />
        </motion.div>
      </FadeIn>

      {/* About Content Wrapper */}
      <div className="flex flex-col items-center justify-center text-center z-20 w-full max-w-3xl">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-8 sm:mb-12">
          <h2
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          >
            About me
          </h2>
        </FadeIn>

        {/* Animated text paragraph */}
        <AnimatedText
          text="I am a dedicated IT graduate and full-stack developer focused on building practical, high-performance software. From custom AI search utilities and hardware-software integrations to complete web platforms, I use Python, Java, and JavaScript to solve real-world challenges. Let's build something incredible!"
          className="text-[#D7E2EA] font-medium leading-relaxed max-w-[650px] text-center mb-12 sm:mb-16"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
        />

        {/* Contact button */}
        <FadeIn delay={0.4} y={20}>
          <ContactButton onClick={handleScrollToContact} />
        </FadeIn>
      </div>
    </section>
  );
};

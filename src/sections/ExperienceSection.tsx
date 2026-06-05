import { motion, useScroll } from 'framer-motion';
import { useRef } from 'react';
import { FadeIn } from '../components/FadeIn';

interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  icon: string;
}

const experiences: Experience[] = [
  {
    role: "Full Stack Web Development Intern",
    company: "Corizo Edutech",
    period: "Sep 2024 – Oct 2024",
    description: "Designed and deployed responsive UI components using HTML, CSS, and JavaScript, ensuring seamless client-server interaction and backend integration.",
    icon: "ri-macbook-line"
  },
  {
    role: "Cybersecurity Intern",
    company: "Corizo Edutech",
    period: "Nov 2024 – Dec 2024",
    description: "Investigated 15 diverse cybersecurity use cases, documenting critical attack vectors and proposing 5 effective defensive countermeasures.",
    icon: "ri-shield-keyhole-line"
  },
  {
    role: "Event Coordinator – Department Symposium",
    company: "Sparkle’25",
    period: "2025",
    description: "Involvement in symposium planning, registration workflows, and management of the official event website.",
    icon: "ri-calendar-event-line"
  },
  {
    role: "Social Worker / Volunteer",
    company: "Young Indians Club",
    period: "Ongoing",
    description: "Participated in organizing social initiatives for Persons with Disabilities (PWDs) through coordinated student activities.",
    icon: "ri-user-heart-line"
  },
  {
    role: "Volunteer",
    company: "CII 5th Edition Surface & Coating Expo",
    period: "2025",
    description: "Involvement in on-ground event operations and coordination activities during an industry exhibition at Chennai Trade Centre.",
    icon: "ri-team-line"
  }
];

export const ExperienceSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  return (
    <section
      id="experience"
      className="bg-bg-primary px-5 sm:px-8 md:px-10 py-24 select-none relative w-full text-left perspective-1000 transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Heading */}
        <FadeIn delay={0} y={40} className="mb-20 text-center">
          <h2
            style={{ fontSize: 'clamp(2.5rem, 8vw, 110px)' }}
            className="hero-heading font-black uppercase leading-none tracking-tight"
          >
            Experience
          </h2>
        </FadeIn>

        {/* Timeline container */}
        <div ref={containerRef} className="relative ml-3 sm:ml-6 flex flex-col gap-12 sm:gap-16">
          
          {/* Background Line */}
          <div className="absolute left-[-1px] top-0 bottom-0 w-[2px] bg-border-color" />
          
          {/* Animated Neon Progress Line */}
          <motion.div 
            style={{ scaleY: scrollYProgress, originY: 0 }}
            className="absolute left-[-1px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent to-transparent shadow-[0_0_15px_var(--accent-color)] z-0" 
          />

          {experiences.map((exp, idx) => (
            <FadeIn
              key={idx}
              delay={idx * 0.1}
              y={30}
              className="w-full relative z-10"
            >
              <div className="relative pl-6 sm:pl-10 group">
                {/* Timeline Bullet */}
                <div className="absolute left-[-7px] top-2 w-3.5 h-3.5 rounded-full bg-bg-primary border-2 border-accent group-hover:bg-accent group-hover:scale-150 group-hover:shadow-[0_0_15px_var(--accent-color)] transition-all duration-300 z-10" />

                {/* Box Wrapper with 3D Tilt */}
                <motion.div
                  whileHover="hover"
                  whileTap="tap"
                  variants={{
                    hover: {
                      rotateX: 2,
                      rotateY: -2,
                      scale: 1.02,
                      borderColor: 'var(--accent-color)',
                      boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.15)',
                      x: 8
                    },
                    tap: {
                      scale: 0.98,
                      borderColor: 'var(--accent-color)',
                      x: 2
                    }
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="bg-card-bg border border-border-color rounded-[24px] p-6 sm:p-8 transition-colors duration-300 cursor-default backdrop-blur-sm"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                    <div className="flex items-start gap-4">
                      {/* Modern Distinct Iconography */}
                      <div className="p-3 rounded-xl bg-bg-secondary border border-border-color text-text-primary shadow-sm flex-shrink-0">
                        <i className={`${exp.icon} text-xl sm:text-2xl`}></i>
                      </div>
                      
                      <div className="flex flex-col pt-1">
                        <h3 className="text-text-primary font-medium text-lg sm:text-xl uppercase tracking-wide leading-tight group-hover:text-accent transition-colors duration-200">
                          {exp.role}
                        </h3>
                        <span className="text-text-secondary text-xs sm:text-sm uppercase tracking-widest font-light mt-1">
                          {exp.company}
                        </span>
                      </div>
                    </div>
                    
                    <span className="bg-bg-secondary border border-border-color text-accent rounded-lg px-3 py-1.5 text-[10px] sm:text-xs font-semibold tracking-widest whitespace-nowrap self-start">
                      {exp.period}
                    </span>
                  </div>
                  
                  <p className="text-text-secondary text-sm sm:text-base leading-relaxed font-light pl-[60px] sm:pl-[68px]">
                    {exp.description}
                  </p>
                </motion.div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

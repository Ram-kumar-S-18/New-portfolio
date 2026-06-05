import { motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';

const achievements: string[] = [
  "Appointed as Campus Mantri (Official Campus Representative) for Geeks for Geeks, serving as primary student community coordinator.",
  "Selected for the Global Immersion Program and completed a 5-day academic visit to UCSI University, Kuala Lumpur, Malaysia.",
  "Successfully completed the Employability Skill Training Program conducted by Mahindra Pride Classroom.",
  "Secured 2nd Prize in the “Canva with AI” Workshop conducted at SRM Institute of Science and Technology (SRMIST).",
  "Selected for the Internal SIH (Smart India Hackathon) Hackathon, recognizing problem-solving ability.",
  "Selected for the GIAN Course “Chain of Things: Blockchain & IoT” conducted by IIT Ropar.",
  "Secured 2nd Prize in the Hackathon conducted by Agni College of Technology for developing the \"MedAlert\" system.",
  "Secured 2nd Prize in the Vel Tech Hackathon for implementing a Rapido-style resource allocation optimizer using advanced algorithms.",
  "Awarded the SIRPI Award, recognizing the best overall contributor to the department.",
  "Honored as the Star Student of the Year within the university department.",
  "Recognized as the Best Editorial Board Member for designing outstanding websites and departmental magazines."
];

// Helper to create asymmetrical masonry-like dense grid
const getColSpan = (idx: number) => {
  if (idx === 0 || idx === 4 || idx === 7 || idx === 10) return "md:col-span-2";
  return "md:col-span-1";
};

export const AchievementsSection = () => {
  return (
    <section
      id="achievements"
      className="bg-bg-primary px-5 sm:px-8 md:px-10 py-24 select-none relative w-full text-left transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-20 text-center">
          <h2
            style={{ fontSize: 'clamp(2.5rem, 8vw, 110px)' }}
            className="hero-heading font-black uppercase leading-none tracking-tight"
          >
            Achievements
          </h2>
        </FadeIn>

        {/* Achievements Dense Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 grid-flow-dense">
          {achievements.map((ach, idx) => (
            <FadeIn
              key={idx}
              delay={idx * 0.08}
              y={30}
              className={`w-full ${getColSpan(idx)}`}
            >
              <motion.div
                whileHover="hover"
                className="bg-card-bg border border-border-color hover:border-accent/30 rounded-[28px] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5 transition-all duration-500 cursor-default h-full group shadow-sm"
                variants={{
                  hover: {
                    scale: 1.02,
                    y: -4,
                    boxShadow: '0 15px 35px -10px rgba(0,0,0,0.1)',
                    backgroundColor: 'var(--bg-secondary)'
                  }
                }}
              >
                {/* Metallic Gradient Icon */}
                <motion.div
                  variants={{
                    hover: { rotate: [0, -15, 15, -15, 0], scale: 1.15 }
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 10 }}
                  className="bg-gradient-to-br from-text-primary via-accent to-text-secondary rounded-2xl flex-shrink-0 flex items-center justify-center w-12 h-12 shadow-sm transition-all duration-300"
                >
                  <i className="ri-trophy-fill text-xl text-bg-primary" />
                </motion.div>

                {/* Description */}
                <p className="text-text-secondary text-sm sm:text-base leading-relaxed font-light mt-0.5 group-hover:text-text-primary transition-colors duration-300">
                  {ach}
                </p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

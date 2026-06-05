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

export const AchievementsSection = () => {
  return (
    <section
      id="achievements"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 select-none relative w-full text-left"
    >
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-20 text-center">
          <h2
            style={{ fontSize: 'clamp(2.5rem, 8vw, 110px)' }}
            className="hero-heading font-black uppercase leading-none tracking-tight"
          >
            Achievements
          </h2>
        </FadeIn>

        {/* Achievements List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {achievements.map((ach, idx) => (
            <FadeIn
              key={idx}
              delay={idx * 0.05}
              y={25}
              className="w-full"
            >
              <motion.div
                whileHover="hover"
                className="bg-[#D7E2EA]/5 border border-[#D7E2EA]/10 hover:border-[#D7E2EA]/25 rounded-[24px] p-5 flex items-start gap-4 transition-all duration-300 cursor-default h-full"
                variants={{
                  hover: {
                    scale: 1.02,
                    y: -2,
                    boxShadow: '0 8px 25px -8px rgba(215, 226, 234, 0.1)'
                  }
                }}
              >
                {/* Icon */}
                <motion.div
                  variants={{
                    hover: { rotate: [0, -15, 15, -15, 0], scale: 1.1, backgroundColor: 'rgba(215, 226, 234, 0.25)' }
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 10 }}
                  className="p-3 bg-[#D7E2EA]/10 rounded-xl text-[#D7E2EA] flex-shrink-0 flex items-center justify-center w-10 h-10"
                >
                  <i className="ri-trophy-line text-lg" />
                </motion.div>

                {/* Description */}
                <p className="text-[#D7E2EA]/85 text-xs sm:text-sm leading-relaxed font-light mt-0.5">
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

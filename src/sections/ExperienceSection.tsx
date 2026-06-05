import { motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';

interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

const experiences: Experience[] = [
  {
    role: "Full Stack Web Development Intern",
    company: "Corizo Edutech",
    period: "Sep 2024 – Oct 2024",
    description: "Designed and deployed responsive UI components using HTML, CSS, and JavaScript, ensuring seamless client-server interaction and backend integration."
  },
  {
    role: "Cybersecurity Intern",
    company: "Corizo Edutech",
    period: "Nov 2024 – Dec 2024",
    description: "Investigated 15 diverse cybersecurity use cases, documenting critical attack vectors and proposing 5 effective defensive countermeasures."
  },
  {
    role: "Event Coordinator – Department Symposium",
    company: "Sparkle’25",
    period: "2025",
    description: "Involvement in symposium planning, registration workflows, and management of the official event website."
  },
  {
    role: "Social Worker / Volunteer",
    company: "Young Indians Club",
    period: "Ongoing",
    description: "Participated in organizing social initiatives for Persons with Disabilities (PWDs) through coordinated student activities."
  },
  {
    role: "Volunteer",
    company: "CII 5th Edition Surface & Coating Expo",
    period: "2025",
    description: "Involvement in on-ground event operations and coordination activities during an industry exhibition at Chennai Trade Centre."
  }
];

export const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 select-none relative w-full text-left"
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
        <div className="relative border-l border-[#D7E2EA]/20 ml-3 sm:ml-6 flex flex-col gap-12 sm:gap-16">
          {experiences.map((exp, idx) => (
            <FadeIn
              key={idx}
              delay={idx * 0.1}
              y={30}
              className="w-full"
            >
              <motion.div
                whileHover="hover"
                className="relative pl-6 sm:pl-10"
              >
                {/* Timeline Bullet */}
                <motion.div
                  variants={{
                    hover: { scale: 1.6, backgroundColor: '#FFFFFF' }
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="absolute left-[-5px] top-1.5 w-[9px] h-[9px] rounded-full bg-[#D7E2EA] border-2 border-[#0C0C0C] z-10"
                />

                {/* Box Wrapper */}
                <motion.div
                  variants={{
                    hover: {
                      scale: 1.02,
                      borderColor: 'rgba(215, 226, 234, 0.35)',
                      boxShadow: '0 10px 30px -10px rgba(215, 226, 234, 0.15)',
                      x: 6
                    }
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="bg-[#D7E2EA]/5 border border-[#D7E2EA]/10 rounded-2xl p-6 transition-all duration-300 cursor-default"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-3">
                    <div className="flex flex-col">
                      <h3 className="text-white font-medium text-lg sm:text-xl uppercase tracking-wide">
                        {exp.role}
                      </h3>
                      <span className="text-[#D7E2EA]/60 text-xs sm:text-sm uppercase tracking-wider font-light">
                        {exp.company}
                      </span>
                    </div>
                    <span className="bg-[#D7E2EA]/10 text-[#D7E2EA] rounded px-3 py-1 text-xs font-semibold tracking-wider解决方案 whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[#D7E2EA]/80 text-sm leading-relaxed font-light">
                    {exp.description}
                  </p>
                </motion.div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

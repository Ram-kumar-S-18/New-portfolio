import { motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';

export const EducationSection = () => {
  return (
    <section
      id="education"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 select-none relative w-full text-left"
    >
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-20 text-center">
          <h2
            style={{ fontSize: 'clamp(2.5rem, 8vw, 110px)' }}
            className="hero-heading font-black uppercase leading-none tracking-tight"
          >
            Education
          </h2>
        </FadeIn>

        {/* Education Panels */}
        <div className="flex flex-col gap-8">
          {/* Undergrad */}
          <FadeIn delay={0.1} y={30} className="w-full">
            <motion.div
              whileHover={{
                scale: 1.02,
                borderColor: 'rgba(215, 226, 234, 0.35)',
                boxShadow: '0 15px 40px -15px rgba(215, 226, 234, 0.15)',
                y: -4
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-[#D7E2EA]/5 border border-[#D7E2EA]/10 rounded-[32px] p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all duration-300 cursor-default"
            >
              <div className="flex flex-col gap-2">
                <h3 className="text-white font-medium text-lg sm:text-xl uppercase tracking-wider">
                  Dr. M.G.R Educational and Research Institute
                </h3>
                <p className="text-[#D7E2EA]/60 text-xs sm:text-sm uppercase tracking-widest font-light">
                  Bachelor of Engineering, Information Technology
                </p>
                <p className="text-[#D7E2EA]/40 text-xs sm:text-sm font-medium">
                  October 2022 - May 2026
                </p>
              </div>
              
              {/* Score Stats Badge */}
              <motion.div
                whileHover={{ scale: 1.05, rotate: [0, -3, 3, 0] }}
                className="bg-[#D7E2EA]/10 text-white rounded-2xl px-6 py-4 flex flex-col items-center justify-center border border-[#D7E2EA]/10 min-w-[120px] self-start md:self-auto"
              >
                <span className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/50 font-semibold mb-1">
                  CGPA
                </span>
                <span className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-none">
                  8.23
                </span>
              </motion.div>
            </motion.div>
          </FadeIn>

          {/* Schooling */}
          <FadeIn delay={0.2} y={30} className="w-full">
            <motion.div
              whileHover={{
                scale: 1.02,
                borderColor: 'rgba(215, 226, 234, 0.35)',
                boxShadow: '0 15px 40px -15px rgba(215, 226, 234, 0.15)',
                y: -4
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-[#D7E2EA]/5 border border-[#D7E2EA]/10 rounded-[32px] p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 transition-all duration-300 cursor-default"
            >
              <div className="flex flex-col gap-2">
                <h3 className="text-white font-medium text-lg sm:text-xl uppercase tracking-wider">
                  Don Bosco Matriculation Higher Secondary School
                </h3>
                <p className="text-[#D7E2EA]/60 text-xs sm:text-sm uppercase tracking-widest font-light">
                  Secondary & Higher Secondary Education
                </p>
                <p className="text-[#D7E2EA]/40 text-xs sm:text-sm font-medium">
                  Graduated High School
                </p>
              </div>
              
              {/* School Scores */}
              <div className="flex gap-4 self-start md:self-auto">
                {/* SSLC */}
                <motion.div
                  whileHover={{ scale: 1.05, rotate: -3 }}
                  className="bg-[#D7E2EA]/10 text-white rounded-2xl px-5 py-3.5 flex flex-col items-center justify-center border border-[#D7E2EA]/10 min-w-[100px]"
                >
                  <span className="text-[9px] uppercase tracking-widest text-[#D7E2EA]/50 font-semibold mb-1">
                    10th (SSLC)
                  </span>
                  <span className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-none">
                    82.2%
                  </span>
                </motion.div>
                
                {/* HSC */}
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 3 }}
                  className="bg-[#D7E2EA]/10 text-white rounded-2xl px-5 py-3.5 flex flex-col items-center justify-center border border-[#D7E2EA]/10 min-w-[100px]"
                >
                  <span className="text-[9px] uppercase tracking-widest text-[#D7E2EA]/50 font-semibold mb-1">
                    12th (HSC)
                  </span>
                  <span className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-none">
                    80.5%
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

import { motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';

export const EducationSection = () => {
  return (
    <section
      id="education"
      className="bg-bg-primary px-5 sm:px-8 md:px-10 py-24 select-none relative w-full text-left transition-colors duration-300"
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
                scale: 1.015,
                y: -2,
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 20px 40px rgba(0,0,0,0.1)',
                borderColor: 'var(--accent-color)'
              }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="bg-bg-primary border border-border-color rounded-[32px] p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all duration-300 cursor-default shadow-sm"
            >
              <div className="flex flex-col gap-2">
                <h3 className="text-text-primary font-medium text-lg sm:text-xl uppercase tracking-wider group-hover:text-accent transition-colors duration-200">
                  Dr. M.G.R Educational and Research Institute
                </h3>
                <p className="text-text-secondary text-xs sm:text-sm uppercase tracking-widest font-light">
                  Bachelor of Engineering, Information Technology
                </p>
                <p className="text-text-secondary opacity-70 text-xs sm:text-sm font-medium mt-1">
                  October 2022 - May 2026
                </p>
              </div>
              
              {/* Score Stats Badge */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-card-bg rounded-2xl px-6 py-4 flex flex-col items-center justify-center border border-border-color min-w-[120px] self-start md:self-auto shadow-inner"
              >
                <span className="text-[10px] uppercase tracking-widest text-text-secondary font-semibold mb-1.5">
                  CGPA
                </span>
                <span className="text-3xl sm:text-4xl font-bold tracking-tight leading-none bg-gradient-to-br from-text-primary via-accent to-text-secondary text-transparent bg-clip-text pb-1">
                  8.23
                </span>
              </motion.div>
            </motion.div>
          </FadeIn>

          {/* Schooling */}
          <FadeIn delay={0.2} y={30} className="w-full">
            <motion.div
              whileHover={{
                scale: 1.015,
                y: -2,
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 20px 40px rgba(0,0,0,0.1)',
                borderColor: 'var(--accent-color)'
              }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="bg-bg-primary border border-border-color rounded-[32px] p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 transition-all duration-300 cursor-default shadow-sm"
            >
              <div className="flex flex-col gap-2">
                <h3 className="text-text-primary font-medium text-lg sm:text-xl uppercase tracking-wider group-hover:text-accent transition-colors duration-200">
                  Don Bosco Matriculation Higher Secondary School
                </h3>
                <p className="text-text-secondary text-xs sm:text-sm uppercase tracking-widest font-light">
                  Secondary & Higher Secondary Education
                </p>
                <p className="text-text-secondary opacity-70 text-xs sm:text-sm font-medium mt-1">
                  Graduated High School
                </p>
              </div>
              
              {/* School Scores */}
              <div className="flex gap-3 sm:gap-4 self-start md:self-auto">
                {/* SSLC */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-card-bg rounded-2xl px-5 py-4 flex flex-col items-center justify-center border border-border-color min-w-[100px] shadow-inner"
                >
                  <span className="text-[9px] uppercase tracking-widest text-text-secondary font-semibold mb-1.5">
                    10th (SSLC)
                  </span>
                  <span className="text-xl sm:text-2xl font-bold tracking-tight leading-none bg-gradient-to-br from-accent to-text-secondary text-transparent bg-clip-text pb-1">
                    82.2%
                  </span>
                </motion.div>
                
                {/* HSC */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-card-bg rounded-2xl px-5 py-4 flex flex-col items-center justify-center border border-border-color min-w-[100px] shadow-inner"
                >
                  <span className="text-[9px] uppercase tracking-widest text-text-secondary font-semibold mb-1.5">
                    12th (HSC)
                  </span>
                  <span className="text-xl sm:text-2xl font-bold tracking-tight leading-none bg-gradient-to-br from-accent to-text-secondary text-transparent bg-clip-text pb-1">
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

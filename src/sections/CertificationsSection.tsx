import { motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';

interface Certification {
  name: string;
  issuer: string;
}

const certifications: Certification[] = [
  { name: "AWS Cloud Practitioner Essentials", issuer: "AWS (cloud fundamentals, services, pricing)" },
  { name: "AWS S3 Basics", issuer: "AWS / Coursera (object storage, buckets, access control)" },
  { name: "Microsoft Azure – Basics", issuer: "Infosys Springboard (Azure services, cloud concepts)" },
  { name: "Build a Computer Vision App with Azure Cognitive Services", issuer: "Microsoft (computer vision APIs, AI basics)" },
  { name: "Technology Job Simulation", issuer: "Deloitte / Forage (coding tasks, real-world workflows)" },
  { name: "Gen AI Powered Data Analytics Job Simulation", issuer: "Tata / Forage (data analysis, Gen AI insights)" },
  { name: "Basics of Data Structures and Algorithms", issuer: "Simplilearn (core data structures, algorithms)" },
  { name: "Employability Skill Training Program", issuer: "Mahindra Pride Classroom / Naandi Foundation (professional communication)" },
  { name: "Information Technology, AI, Cyber Security & Cultural Immersion Program", issuer: "UCSI University, Malaysia (AI & cybersecurity)" },
  { name: "Project Presentation: AR-Guided Industrial Training System", issuer: "14th International Conference on Contemporary Engineering and Technology 2026" }
];

const getColSpan = (idx: number) => {
  if (idx === 0 || idx === 5 || idx === 8) return "md:col-span-2";
  return "md:col-span-1";
};

export const CertificationsSection = () => {
  return (
    <section
      id="certifications"
      className="bg-bg-primary px-5 sm:px-8 md:px-10 py-24 select-none relative w-full text-left transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-20 text-center">
          <h2
            style={{ fontSize: 'clamp(2.5rem, 8vw, 110px)' }}
            className="hero-heading font-black uppercase leading-none tracking-tight"
          >
            Certifications
          </h2>
        </FadeIn>

        {/* Certifications Dense Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 grid-flow-dense">
          {certifications.map((cert, idx) => (
            <FadeIn
              key={idx}
              delay={idx * 0.05}
              y={25}
              className={`w-full ${getColSpan(idx)}`}
            >
              <motion.div
                whileHover="hover"
                className="bg-card-bg border border-border-color hover:border-accent/30 rounded-[28px] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5 transition-all duration-500 cursor-default grayscale hover:grayscale-0 hover:bg-bg-secondary group h-full shadow-sm"
                variants={{
                  hover: {
                    scale: 1.02,
                    y: -4,
                    boxShadow: '0 15px 35px -10px rgba(0,0,0,0.1)'
                  }
                }}
              >
                {/* Metallic Icon Container */}
                <motion.div
                  variants={{
                    hover: { rotate: 360, scale: 1.15 }
                  }}
                  transition={{ type: "spring", stiffness: 200, damping: 12 }}
                  className="p-3 bg-gradient-to-br from-text-primary via-accent to-text-secondary rounded-2xl flex-shrink-0 flex items-center justify-center w-12 h-12 shadow-sm transition-all duration-300"
                >
                  <i className="ri-award-fill text-xl text-bg-primary" />
                </motion.div>

                {/* Text Content */}
                <div className="flex flex-col gap-1.5 mt-2 sm:mt-0">
                  <h3 className="text-text-primary font-medium text-sm md:text-base leading-tight group-hover:text-accent transition-colors duration-300">
                    {cert.name}
                  </h3>
                  <span className="text-text-secondary text-[10px] sm:text-xs font-light uppercase tracking-wide group-hover:text-text-primary transition-colors duration-300">
                    {cert.issuer}
                  </span>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

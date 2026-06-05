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

export const CertificationsSection = () => {
  return (
    <section
      id="certifications"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 select-none relative w-full text-left"
    >
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-20 text-center">
          <h2
            style={{ fontSize: 'clamp(2.5rem, 8vw, 110px)' }}
            className="hero-heading font-black uppercase leading-none tracking-tight"
          >
            Certifications
          </h2>
        </FadeIn>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {certifications.map((cert, idx) => (
            <FadeIn
              key={idx}
              delay={idx * 0.05}
              y={25}
              className="w-full"
            >
              <motion.div
                whileHover="hover"
                className="bg-[#D7E2EA]/5 border border-[#D7E2EA]/10 hover:border-[#D7E2EA]/25 rounded-[24px] p-5 flex items-start gap-4 transition-all duration-300 cursor-default"
                variants={{
                  hover: {
                    scale: 1.02,
                    y: -2,
                    boxShadow: '0 8px 25px -8px rgba(215, 226, 234, 0.1)'
                  }
                }}
              >
                {/* Icon Container */}
                <motion.div
                  variants={{
                    hover: { rotate: 360, scale: 1.1, backgroundColor: 'rgba(215, 226, 234, 0.25)' }
                  }}
                  transition={{ type: "spring", stiffness: 200, damping: 12 }}
                  className="p-3 bg-[#D7E2EA]/10 rounded-xl text-[#D7E2EA] flex-shrink-0 flex items-center justify-center w-10 h-10"
                >
                  <i className="ri-award-line text-lg" />
                </motion.div>

                {/* Text */}
                <div className="flex flex-col gap-1">
                  <h3 className="text-white font-medium text-sm sm:text-base leading-tight">
                    {cert.name}
                  </h3>
                  <span className="text-[#D7E2EA]/60 text-[10px] sm:text-xs font-light uppercase tracking-wide">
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

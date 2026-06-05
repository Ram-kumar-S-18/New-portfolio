import { motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';

interface ServiceItem {
  num: string;
  name: string;
  description: string;
}

const servicesList: ServiceItem[] = [
  {
    num: "01",
    name: "Full Stack Development",
    description: "Design and deployment of highly responsive web applications using React Js, Node Js, MongoDB, and SQL databases, ensuring clean client-server interaction."
  },
  {
    num: "02",
    name: "Cybersecurity Auditing",
    description: "Threat analysis and vulnerability assessments across diverse use cases, formulating countermeasures and defensive strategies to secure client software."
  },
  {
    num: "03",
    name: "AI Integration & Prompting",
    description: "Integrating smart conversational AI assistants, custom file-search indexers, and utilizing prompt engineering to optimize workflows and application logic."
  },
  {
    num: "04",
    name: "AR & Hardware Systems",
    description: "Developing immersive Augmented Reality applications in Unity and integrating embedded hardware like Arduino Uno and ESP modules to bridge physical-digital spaces."
  },
  {
    num: "05",
    name: "UI/UX & Web Design",
    description: "Designing clean, modern, and conversion-focused websites with attention to layout, custom CSS typography systems, and user experience."
  }
];

export const ServicesSection = () => {
  return (
    <section
      id="services"
      className="bg-bg-primary rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 select-none z-20 relative transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28 text-center">
          <h2
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            className="text-text-primary font-black uppercase centered leading-none tracking-tight transition-colors duration-300"
          >
            Services
          </h2>
        </FadeIn>

        {/* Services List */}
        <div className="flex flex-col w-full gap-4 sm:gap-6">
          {servicesList.map((service, idx) => (
            <FadeIn
              key={idx}
              delay={idx * 0.1}
              y={30}
              className="w-full"
            >
              <motion.div
                whileHover="hover"
                whileTap="tap"
                className="w-full flex flex-col md:flex-row items-start md:items-center py-6 sm:py-10 md:py-12 cursor-pointer transition-colors duration-500 bg-card-bg border border-border-color px-6 sm:px-10 rounded-[32px] group"
                variants={{
                  hover: { 
                    y: -10,
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
                    borderColor: "var(--accent-color)",
                    backgroundColor: "var(--bg-secondary)"
                  },
                  tap: {
                    scale: 0.98,
                    borderColor: "var(--accent-color)"
                  }
                }}
              >
                {/* Number (Outlined Typography) */}
                <motion.div
                  variants={{
                    hover: { scale: 1.05, x: 8 },
                    tap: { scale: 0.95 }
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  style={{ 
                    fontSize: 'clamp(3.5rem, 12vw, 120px)',
                    WebkitTextStroke: '2px var(--border-color)',
                    color: 'transparent'
                  }}
                  className="font-black w-24 sm:w-32 md:w-44 flex-shrink-0 leading-none select-none transition-all duration-500 group-hover:[-webkit-text-stroke:2px_var(--accent-color)]"
                >
                  {service.num}
                </motion.div>

                {/* Text content stack */}
                <motion.div
                  variants={{
                    hover: { x: 12 },
                    tap: { x: 4 }
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="flex flex-col gap-3 flex-grow mt-2 sm:mt-4 md:mt-0"
                >
                  <h3
                    style={{ fontSize: 'clamp(1.4rem, 2.5vw, 2.1rem)' }}
                    className="font-medium uppercase text-text-primary group-hover:text-accent transition-colors duration-300"
                  >
                    {service.name}
                  </h3>
                  <p
                    style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.15rem)' }}
                    className="font-light leading-relaxed text-text-secondary max-w-2xl transition-colors duration-300"
                  >
                    {service.description}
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

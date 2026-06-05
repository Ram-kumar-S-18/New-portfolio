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
      className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 select-none text-[#0C0C0C] z-20 relative"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28 text-center">
          <h2
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            className="text-[#0C0C0C] font-black uppercase centered leading-none tracking-tight"
          >
            Services
          </h2>
        </FadeIn>

        {/* Services List */}
        <div className="flex flex-col w-full">
          {servicesList.map((service, idx) => (
            <FadeIn
              key={idx}
              delay={idx * 0.1}
              y={30}
              className={`w-full ${
                idx < servicesList.length - 1 ? 'border-b border-[#0C0C0C]/15' : ''
              }`}
            >
              <motion.div
                whileHover="hover"
                className="w-full flex flex-row items-center py-8 sm:py-10 md:py-12 cursor-pointer transition-colors duration-300 hover:bg-[#0C0C0C]/5 px-4 rounded-[24px]"
              >
                {/* Number */}
                <motion.div
                  variants={{
                    hover: { scale: 1.08, x: 8 }
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                  className="font-black text-[#0C0C0C] w-24 sm:w-32 md:w-44 flex-shrink-0 leading-none select-none"
                >
                  {service.num}
                </motion.div>

                {/* Text content stack */}
                <motion.div
                  variants={{
                    hover: { x: 12 }
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="flex flex-col gap-2 flex-grow"
                >
                  <h3
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                    className="font-medium uppercase text-[#0C0C0C]"
                  >
                    {service.name}
                  </h3>
                  <p
                    style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                    className="font-light leading-relaxed text-[#0C0C0C]/60 max-w-2xl"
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

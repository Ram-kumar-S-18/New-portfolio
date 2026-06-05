import { motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';

interface Skill {
  name: string;
  icon?: string; // Optional devicon class name
}

interface SkillGroup {
  title: string;
  items: Skill[];
}

const skillCategories: SkillGroup[] = [
  {
    title: "Technical Skills",
    items: [
      { name: "Python", icon: "devicon-python-plain colored" },
      { name: "Java", icon: "devicon-java-plain colored" },
      { name: "JavaScript", icon: "devicon-javascript-plain colored" },
      { name: "HTML", icon: "devicon-html5-plain colored" },
      { name: "CSS", icon: "devicon-css3-plain colored" }
    ]
  },
  {
    title: "Frameworks & Tools",
    items: [
      { name: "React Js", icon: "devicon-react-original colored" },
      { name: "Node Js", icon: "devicon-nodejs-plain colored" },
      { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
      { name: "SQL", icon: "devicon-mysql-plain colored" },
      { name: "AWS Cloud", icon: "devicon-amazonwebservices-plain colored" },
      { name: "Linux (Basics)", icon: "devicon-linux-plain text-white" },
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "GitHub", icon: "devicon-github-original text-white" },
      { name: "VS Code", icon: "devicon-vscode-plain colored" },
      { name: "Antigravity", icon: "devicon-google-plain colored" }
    ]
  },
  {
    title: "Core Concepts",
    items: [
      { name: "Data Structures & Algorithms" },
      { name: "Programming" },
      { name: "Database Management" },
      { name: "Web Development" },
      { name: "Prompt Engineering" }
    ]
  },
  {
    title: "Soft Skills",
    items: [
      { name: "Leadership" },
      { name: "Decision-making" },
      { name: "Communication" },
      { name: "Logical Thinking" }
    ]
  }
];

export const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 select-none relative w-full text-left"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-20 text-center">
          <h2
            style={{ fontSize: 'clamp(2.5rem, 8vw, 110px)' }}
            className="hero-heading font-black uppercase leading-none tracking-tight"
          >
            Skills
          </h2>
        </FadeIn>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {skillCategories.map((cat, idx) => (
            <FadeIn
              key={idx}
              delay={idx * 0.08}
              y={30}
              className="w-full"
            >
              <div className="bg-[#D7E2EA]/5 border border-[#D7E2EA]/10 hover:border-[#D7E2EA]/25 rounded-[32px] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-white/5 h-full">
                <div className="flex flex-col gap-5">
                  {/* Header */}
                  <h3 className="text-white font-medium text-lg sm:text-xl uppercase tracking-wider border-b border-[#D7E2EA]/5 pb-3">
                    {cat.title}
                  </h3>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {cat.items.map((skill, i) => (
                      <motion.span
                        key={i}
                        whileHover="badgeHover"
                        whileTap={{ scale: 0.95 }}
                        variants={{
                          badgeHover: {
                            scale: 1.05,
                            backgroundColor: '#D7E2EA',
                            color: '#0C0C0C',
                            borderColor: '#FFFFFF'
                          }
                        }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                        className="flex items-center gap-2 bg-[#D7E2EA]/10 text-[#D7E2EA] px-4 py-2 rounded-xl text-xs sm:text-sm tracking-wide font-light border border-[#D7E2EA]/5 cursor-default transition-colors duration-200"
                      >
                        {skill.icon && (
                          <motion.i
                            variants={{
                              badgeHover: { rotate: 360, scale: 1.15 }
                            }}
                            transition={{ type: "spring", stiffness: 200, damping: 10 }}
                            className={`${skill.icon} text-lg`}
                          />
                        )}
                        <span>{skill.name}</span>
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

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
      { name: "Linux (Basics)", icon: "devicon-linux-plain text-text-primary" },
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "GitHub", icon: "devicon-github-original text-text-primary" },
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
      className="bg-bg-primary px-5 sm:px-8 md:px-10 py-24 select-none relative w-full text-left transition-colors duration-300"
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

        {/* Skills Masonry Layout */}
        <div className="columns-1 md:columns-2 gap-6 sm:gap-8 w-full">
          {skillCategories.map((cat, idx) => (
            <FadeIn
              key={idx}
              delay={idx * 0.08}
              y={30}
              className="w-full break-inside-avoid mb-6 sm:mb-8"
            >
              <div className="relative rounded-[32px] overflow-hidden group p-[1px]">
                {/* Subtle animated glowing border - hardware accelerated */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-accent/20 to-transparent group-hover:via-accent/40 opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-[32px] blur-sm md:animate-[spin_6s_linear_infinite] will-change-transform" style={{ margin: '-50%' }} />
                
                {/* Card Content */}
                <div className="relative bg-bg-primary bg-opacity-95 backdrop-blur-xl border border-border-color group-hover:border-accent/30 rounded-[32px] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 h-full z-10 shadow-inner">
                  <div className="flex flex-col gap-6">
                    {/* Header */}
                    <h3 className="text-text-primary font-semibold text-2xl uppercase tracking-wider border-b border-border-color pb-4">
                      {cat.title}
                    </h3>

                    {/* Glowing Badges */}
                    <div className="flex flex-wrap gap-2 sm:gap-3">
                      {cat.items.map((skill, i) => (
                        <motion.span
                          key={i}
                          whileHover="badgeHover"
                          whileTap={{ scale: 0.95 }}
                          variants={{
                            badgeHover: {
                              scale: 1.05,
                              y: -3,
                              backgroundColor: 'var(--card-bg)',
                              color: 'var(--accent-color)',
                              borderColor: 'var(--accent-color)',
                              boxShadow: '0 5px 15px rgba(14, 165, 233, 0.4)',
                            }
                          }}
                          transition={{ type: "spring", stiffness: 400, damping: 15 }}
                          className="flex items-center gap-2 bg-bg-secondary text-text-secondary px-4 py-2.5 rounded-xl text-xs sm:text-sm tracking-wide font-medium border border-border-color cursor-default transition-all duration-300"
                        >
                          {skill.icon && (
                            <motion.i
                              variants={{
                                badgeHover: { rotate: 360, scale: 1.2 }
                              }}
                              transition={{ type: "spring", stiffness: 200, damping: 10 }}
                              className={`${skill.icon} text-lg drop-shadow-md`}
                            />
                          )}
                          <span>{skill.name}</span>
                        </motion.span>
                      ))}
                    </div>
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

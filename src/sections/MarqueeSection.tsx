import { useEffect, useRef } from 'react';

const row1Skills = [
  { name: "Python", icon: "devicon-python-plain colored" },
  { name: "JavaScript", icon: "devicon-javascript-plain colored" },
  { name: "HTML5", icon: "devicon-html5-plain colored" },
  { name: "CSS3", icon: "devicon-css3-plain colored" },
  { name: "React Js", icon: "devicon-react-original colored" },
  { name: "Node Js", icon: "devicon-nodejs-plain colored" },
  { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
  { name: "MySQL", icon: "devicon-mysql-plain colored" },
];

const row2Skills = [
  { name: "Java", icon: "devicon-java-plain colored" },
  { name: "AWS Cloud", icon: "devicon-amazonwebservices-plain colored" },
  { name: "Linux OS", icon: "devicon-linux-plain text-text-primary" },
  { name: "Git", icon: "devicon-git-plain colored" },
  { name: "GitHub", icon: "devicon-github-original text-text-primary" },
  { name: "VS Code", icon: "devicon-vscode-plain colored" },
  { name: "Antigravity", icon: "devicon-google-plain colored" },
  { name: "Data Structures", icon: "ri-code-box-line text-text-secondary" },
];

const row1Tripled = [...row1Skills, ...row1Skills, ...row1Skills];
const row2Tripled = [...row2Skills, ...row2Skills, ...row2Skills];

export const MarqueeSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      const row1 = row1Ref.current;
      const row2 = row2Ref.current;
      if (!section || !row1 || !row2) return;

      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      
      // Calculate scroll offset formula
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      // Update styling directly to avoid React state triggers/re-renders
      row1.style.transform = `translate3d(${offset - 200}px, 0, 0)`;
      row2.style.transform = `translate3d(${-(offset - 200)}px, 0, 0)`;
    };

    // Initial load layout trigger
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="marquee"
      className="bg-bg-primary pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden flex flex-col gap-4 select-none transition-colors duration-300"
    >
      {/* Row 1: moves RIGHT */}
      <div className="w-full overflow-hidden">
        <div
          ref={row1Ref}
          className="flex gap-4 w-max will-change-transform"
          style={{ transform: 'translate3d(-200px, 0, 0)' }}
        >
          {row1Tripled.map((skill, i) => (
            <div
              key={`r1-${i}`}
              className="flex items-center gap-4 bg-card-bg border border-border-color rounded-full px-8 py-5 flex-shrink-0 hover:bg-bg-secondary hover:border-accent/30 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 cursor-pointer group shadow-sm"
            >
              {skill.icon && <i className={`${skill.icon} text-3xl group-hover:rotate-12 transition-transform duration-300`} />}
              <span className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-text-secondary group-hover:text-accent tracking-wider whitespace-nowrap transition-colors duration-300">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: moves LEFT */}
      <div className="w-full overflow-hidden">
        <div
          ref={row2Ref}
          className="flex gap-4 w-max will-change-transform"
          style={{ transform: 'translate3d(200px, 0, 0)' }}
        >
          {row2Tripled.map((skill, i) => (
            <div
              key={`r2-${i}`}
              className="flex items-center gap-4 bg-card-bg border border-border-color rounded-full px-8 py-5 flex-shrink-0 hover:bg-bg-secondary hover:border-accent/30 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 cursor-pointer group shadow-sm"
            >
              {skill.icon && <i className={`${skill.icon} text-3xl group-hover:rotate-12 transition-transform duration-300`} />}
              <span className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-text-secondary group-hover:text-accent tracking-wider whitespace-nowrap transition-colors duration-300">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

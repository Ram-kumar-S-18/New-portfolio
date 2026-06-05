import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';

interface Project {
  num: string;
  name: string;
  category: string;
  description: string;
  col1Img1: string;
  col1Img2: string;
  col2Img: string;
}

const stickyProjectsList: Project[] = [
  {
    num: "01",
    name: "AR-Guided Industrial Training System",
    category: "Final Year Project",
    description: "Augmented Reality (AR) app built using Unity. Integrated Arduino Uno & ESP-12E to bridge hardware/software for interactive training workflows.",
    col1Img1: "/projects/ar_hardware_setup_1780640698856.png",
    col1Img2: "/projects/ar_tablet_view_1780640713772.png",
    col2Img: "/projects/ar_unity_editor_1780640728170.png"
  },
  {
    num: "02",
    name: "Scout (AI-Assisted File Search)",
    category: "Windows Utility",
    description: "Built custom file retrieval mechanism for Windows using AI IDEs, enabling users to locate files instantly based on keywords & timestamps.",
    col1Img1: "/projects/scout_search_results_1780640769460.png",
    col1Img2: "/projects/scout_desktop_widget_1780640755334.png",
    col2Img: "/projects/scout_presentation_1780640782998.png"
  },
  {
    num: "03",
    name: "Portfolio & AI Recruiter Assistant",
    category: "Web Application",
    description: "Personal portfolio website with integrated AI chatbot that interacts with recruiters & responds to queries using structured replies.",
    col1Img1: "/projects/portfolio_chat_ui_1780640804541.png",
    col1Img2: "/projects/portfolio_chatbot_widget_1780640832544.png",
    col2Img: "/projects/portfolio_landing_page_ram_1780641127000.png"
  }
];

interface GridProject {
  name: string;
  category: string;
  description: string;
  techStack: string[];
  link?: string;
  icon: string; // Remix Icon class name
}

const gridProjectsList: GridProject[] = [
  {
    name: "Sparkle’25 – Symposium Website",
    category: "Web App (Solo)",
    description: "Created a responsive symposium website with online registration and event information, supporting participant onboarding and event coordination.",
    techStack: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com",
    icon: "ri-code-s-slash-line"
  },
  {
    name: "Foodiee – Recipes Finder",
    category: "Full Stack Web App",
    description: "Implemented a recipe and restaurant search web application featuring a responsive user interface and basic backend connectivity for data handling.",
    techStack: ["React Js", "Node Js", "MongoDB", "CSS"],
    icon: "ri-restaurant-line"
  },
  {
    name: "Phishing Email Detection Extension",
    category: "Chrome Extension",
    description: "Implemented a Chrome extension integrated with the Gmail API to identify and flag phishing links using rule-based pattern-matching techniques.",
    techStack: ["JavaScript", "Chrome APIs", "Regex"],
    icon: "ri-shield-keyhole-line"
  },
  {
    name: "Study Portal",
    category: "Web Platform",
    description: "Created a centralized study portal to organize and share programming notes and learning resources, improving accessibility for student users.",
    techStack: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com",
    icon: "ri-book-open-line"
  },
  {
    name: "To-Do Application",
    category: "Interactive Web App",
    description: "Built a functional to-do application by iteratively refining prompts to generate accurate UI structure and application logic.",
    techStack: ["React Js", "Tailwind CSS"],
    link: "https://github.com",
    icon: "ri-todo-line"
  }
];

export const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-24 pb-32 select-none z-10 relative"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28 text-center">
          <h2
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            className="hero-heading font-black uppercase leading-none tracking-tight text-center animate-pulse-slow"
          >
            Project
          </h2>
        </FadeIn>

        {/* Sticky Stacking Cards Container */}
        <div className="flex flex-col gap-16 md:gap-24 relative w-full mb-32">
          {stickyProjectsList.map((project, idx) => (
            <ProjectCard
              key={idx}
              project={project}
              index={idx}
              totalCards={stickyProjectsList.length}
            />
          ))}
        </div>

        {/* More Ventures Grid */}
        <div className="w-full border-t border-[#D7E2EA]/10 pt-20">
          <FadeIn delay={0} y={30} className="mb-12 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <span className="text-[#D7E2EA]/50 uppercase tracking-widest text-xs font-semibold">
                Complete Works
              </span>
              <h3 className="hero-heading font-black uppercase text-3xl sm:text-4xl md:text-5xl tracking-tight mt-1">
                More Ventures
              </h3>
            </div>
            <p className="text-[#D7E2EA]/60 max-w-sm text-sm font-light leading-relaxed text-center md:text-right">
              Explore secondary applications, utility builds, and interactive tools from Ramkumar&apos;s development history.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {gridProjectsList.map((project, idx) => {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "50px" }}
                  transition={{
                    delay: idx * 0.08,
                    duration: 0.7,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  whileHover="hover"
                  whileTap="tap"
                  variants={{
                    hover: { y: -3, scale: 1.03 },
                    tap: { scale: 0.98 },
                  }}
                  className="bg-[#D7E2EA]/5 border border-[#D7E2EA]/10 hover:border-[#D7E2EA]/30 rounded-[24px] p-6 flex flex-col justify-between group cursor-pointer transition-colors duration-300"
                >
                  <div className="flex flex-col gap-4">
                    {/* Header */}
                    <div className="flex justify-between items-center w-full">
                      <motion.div
                        variants={{
                          hover: { rotate: 360, backgroundColor: "#D7E2EA", color: "#0C0C0C" }
                        }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="p-3 bg-[#D7E2EA]/10 rounded-xl text-[#D7E2EA] flex items-center justify-center w-10 h-10"
                      >
                        <i className={`${project.icon} text-lg`} />
                      </motion.div>
                      <span className="text-[#D7E2EA]/50 uppercase tracking-wider text-[10px] font-semibold">
                        {project.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col gap-1.5">
                      <h4 className="text-white font-medium text-lg tracking-wide uppercase group-hover:text-[#BBCCD7] transition-colors duration-200">
                        {project.name}
                      </h4>
                      <p className="text-[#D7E2EA]/75 font-light text-xs sm:text-sm leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack & Footer Links */}
                  <div className="flex flex-col gap-4 mt-6 border-t border-[#D7E2EA]/5 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech, i) => (
                        <span key={i} className="text-[10px] bg-[#D7E2EA]/10 text-[#D7E2EA]/80 px-2 py-0.5 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-[#D7E2EA]/60 hover:text-white transition-colors duration-200 font-medium uppercase tracking-wider w-fit"
                      >
                        <span>Demo Link</span>
                        <i className="ri-external-link-line" />
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: Project;
  index: number;
  totalCards: number;
}

const ProjectCard = ({ project, index, totalCards }: ProjectCardProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Calculate targetScale: 1 - (totalCards - 1 - index) * 0.03
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;

  // Track the scroll of this card's container relative to the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Scale down the card as we scroll past it
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="h-[85vh] flex flex-col justify-start relative w-full"
    >
      <motion.div
        style={{
          scale,
          top: `calc(var(--sticky-top, 6rem) + ${index * 28}px)`,
        }}
        className="sticky w-full bg-[#0C0C0C] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] p-4 sm:p-6 md:p-8 flex flex-col gap-6 md:gap-8 [--sticky-top:6rem] md:[--sticky-top:8rem] shadow-2xl shadow-black/50"
      >
        {/* Top Row */}
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center gap-4 sm:gap-6 flex-grow pr-4">
            {/* Number */}
            <span
              style={{ fontSize: 'clamp(2.5rem, 7vw, 90px)' }}
              className="font-black text-[#D7E2EA] leading-none"
            >
              {project.num}
            </span>
            {/* Project Title Stack */}
            <div className="flex flex-col max-w-lg">
              <span className="text-[#D7E2EA]/60 uppercase tracking-widest text-[0.65rem] sm:text-xs font-semibold">
                {project.category}
              </span>
              <h3 className="text-white font-medium uppercase text-sm sm:text-lg md:text-2xl tracking-wider mb-1 line-clamp-1">
                {project.name}
              </h3>
              <p className="text-[#D7E2EA]/70 font-light text-xs leading-relaxed hidden sm:line-clamp-2 md:line-clamp-3">
                {project.description}
              </p>
            </div>
          </div>

          {/* Action Button */}
          <LiveProjectButton />
        </div>

        {/* Bottom Row: Image Grid */}
        <div className="flex flex-row gap-4 sm:gap-6 w-full flex-grow items-stretch">
          {/* Left Column (40% width) */}
          <div className="w-[40%] flex flex-col gap-4 sm:gap-6">
            <img
              src={project.col1Img1}
              alt={`${project.name} - Image 1`}
              className="w-full object-cover rounded-[20px] sm:rounded-[35px] md:rounded-[50px]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <img
              src={project.col1Img2}
              alt={`${project.name} - Image 2`}
              className="w-full object-cover rounded-[20px] sm:rounded-[35px] md:rounded-[50px] flex-grow"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>

          {/* Right Column (60% width) */}
          <div className="w-[60%] flex">
            <img
              src={project.col2Img}
              alt={`${project.name} - Cover`}
              className="w-full h-full object-cover rounded-[20px] sm:rounded-[35px] md:rounded-[50px]"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

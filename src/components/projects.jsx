import React from "react";
import { FaGithub } from "react-icons/fa";
import { useTheme } from '../App';

const projects = [
  {
    number: "PROJECT 1",
    title: "Dating Mobile App Design",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.",
    image: "/images/projects/investa.png",
    type: "mobile",
    github: "https://github.com/yourusername/dating-app"
  },
  {
    number: "PROJECT 2",
    title: "E Commerce Mobile App Design",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.",
    image: "/images/projects/orebi.png",
    type: "mobile",
    github: "https://github.com/yourusername/ecommerce-app"
  },
  {
    number: "PROJECT 3",
    title: "Business Website Design",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.",
    image: "/images/projects/carhub.png",
    type: "website",
    github: "https://github.com/yourusername/business-website"
  }
];

const ProjectSection = () => {
  const [activeType, setActiveType] = React.useState("mobile");
  const { isDarkMode } = useTheme();
  const filteredProjects = projects.filter(
    (project) => project.type === activeType
  );

  return (
    <section id="projects" className={`py-20 relative overflow-hidden transition-colors duration-300 ${
      isDarkMode ? 'bg-[#162330]' : 'bg-gray-50'
    }`}>
      {/* Background Effects (copied from skills section) */}
      <div className="absolute inset-0">
        <div className={`absolute inset-0 transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-gradient-to-b from-[#162330] via-[#1a2b3d] to-[#162330] opacity-40' 
            : 'bg-gradient-to-b from-gray-50 via-white to-gray-50 opacity-40'
        }`}></div>
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-full ${
                isDarkMode ? 'bg-[#3B82F6]/10' : 'bg-[#3B82F6]/5'
              }`}
              style={{
                width: Math.random() * 4 + 2 + "px",
                height: Math.random() * 4 + 2 + "px",
                top: Math.random() * 100 + "%",
                left: Math.random() * 100 + "%",
                animation: `floatingParticle ${Math.random() * 10 + 15}s linear infinite`,
                animationDelay: `-${Math.random() * 15}s`
              }}
            />
          ))}
        </div>
        <div 
          className={`absolute top-20 left-10 w-72 h-72 rounded-full blur-[80px] animate-pulse ${
            isDarkMode ? 'bg-[#3B82F6]/5' : 'bg-[#3B82F6]/3'
          }`}
          style={{ animationDuration: '8s' }}
        />
        <div 
          className={`absolute bottom-20 right-10 w-96 h-96 rounded-full blur-[100px] animate-pulse ${
            isDarkMode ? 'bg-[#3B82F6]/5' : 'bg-[#3B82F6]/3'
          }`}
          style={{ animationDuration: '12s' }}
        />
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative">
        {/* Title */}
        <div className="flex flex-col items-center mb-16">
          <div className="relative group">
            <h2 className={`text-[2.5rem] font-semibold bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] text-transparent bg-clip-text animate-title ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Projects
            </h2>
            <span className="absolute -bottom-2 left-1/2 w-0 h-0.5 bg-[#3B82F6] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </div>
        </div>
        {/* Tabs */}
        <div className="flex justify-center gap-8 mt-6 mb-12">
          <button
            onClick={() => setActiveType("mobile")}
            className={`transition-colors ${
              activeType === "mobile" 
                ? "text-[#4CC9F0]" 
                : isDarkMode 
                  ? "text-white/60 hover:text-white" 
                  : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Mobile App
          </button>
          <button
            onClick={() => setActiveType("website")}
            className={`transition-colors ${
              activeType === "website" 
                ? "text-[#4CC9F0]" 
                : isDarkMode 
                  ? "text-white/60 hover:text-white" 
                  : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Website
          </button>
        </div>
        <div className="space-y-32">
          {filteredProjects.map((project, index) => (
            <div
              key={project.number}
              className={`flex flex-col lg:flex-row gap-8 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div className={`relative group overflow-hidden rounded-2xl ${
                  isDarkMode ? 'bg-[#1E2B4A]' : 'bg-white shadow-lg'
                }`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div className="space-y-4">
                  <p className={`text-sm font-medium tracking-wider ${
                    isDarkMode ? 'text-[#4CC9F0]' : 'text-[#3B82F6]'
                  }`}>
                    {project.number}
                  </p>
                  <h3 className={`text-3xl font-bold ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {project.title}
                  </h3>
                  <p className={`text-lg leading-relaxed ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {project.description}
                  </p>
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors duration-300"
                  >
                    <FaGithub className="w-5 h-5" />
                    View on GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes floatingParticle {
          0% {
            transform: translateY(0px) translateX(0px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(100px);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default ProjectSection;

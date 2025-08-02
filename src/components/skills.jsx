import React, { useState, useEffect } from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPython, FaJava, FaGitAlt, FaDocker, FaAws, FaLinux, FaFigma } from 'react-icons/fa';
import { SiTypescript, SiNextdotjs, SiExpress, SiMongodb, SiFirebase, SiAdobephotoshop } from 'react-icons/si';
import { useTheme } from '../App';

const SkillCard = ({ name, icon: Icon, percentage }) => {
  const [progress, setProgress] = useState(0);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(percentage);
    }, 200);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className={`group rounded-lg p-6 transition-colors duration-300 ${
      isDarkMode ? 'bg-[#0B1120]' : 'bg-white shadow-lg border border-gray-200'
    }`}>
      <div className="flex flex-col items-center">
        <div className="relative w-20 h-20 mb-4">
          {/* Main circle with border */}
          <div className={`absolute inset-0 rounded-full border-2 flex items-center justify-center ${
            isDarkMode 
              ? 'border-[#1E2B4A] bg-[#0B1120]' 
              : 'border-gray-300 bg-white'
          }`}>
            {/* Icon */}
            <Icon className="w-8 h-8 text-[#3B82F6] opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          {/* Colored ring overlay */}
          <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-[#3B82F6] transition-colors duration-300" />
          {/* Percentage text */}
          <div className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 px-2 py-0.5 rounded text-xs font-medium text-[#3B82F6] ${
            isDarkMode ? 'bg-[#1E2B4A]' : 'bg-gray-100'
          }`}>
            {Math.round(progress)}%
          </div>
        </div>
        <h3 className={`text-sm font-medium group-hover:text-[#3B82F6] transition-colors duration-300 ${
          isDarkMode ? 'text-[#999] group-hover:text-white' : 'text-gray-600 group-hover:text-gray-900'
        }`}>
          {name}
        </h3>
      </div>
    </div>
  );
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('Frontend');
  const { isDarkMode } = useTheme();

  const skillCategories = {
    Frontend: [
      { name: 'HTML', icon: FaHtml5, percentage: 95 },
      { name: 'CSS', icon: FaCss3Alt, percentage: 90 },
      { name: 'JavaScript', icon: FaJs, percentage: 85 },
      { name: 'React', icon: FaReact, percentage: 88 },
      { name: 'Next.js', icon: SiNextdotjs, percentage: 82 },
      { name: 'TypeScript', icon: SiTypescript, percentage: 80 }
    ],
    Backend: [
      { name: 'Node.js', icon: FaNodeJs, percentage: 82 },
      { name: 'Express', icon: SiExpress, percentage: 80 },
      { name: 'MongoDB', icon: SiMongodb, percentage: 85 },
      { name: 'Python', icon: FaPython, percentage: 75 },
      { name: 'Java', icon: FaJava, percentage: 78 },
      { name: 'Firebase', icon: SiFirebase, percentage: 85 }
    ],
    Others: [
      { name: 'Git', icon: FaGitAlt, percentage: 88 },
      { name: 'Docker', icon: FaDocker, percentage: 75 },
      { name: 'AWS', icon: FaAws, percentage: 70 },
      { name: 'Linux', icon: FaLinux, percentage: 80 },
      { name: 'Figma', icon: FaFigma, percentage: 85 },
      { name: 'Photoshop', icon: SiAdobephotoshop, percentage: 80 }
    ]
  };

  return (
    <section id="skills" className={`py-20 relative overflow-hidden transition-colors duration-300 ${
      isDarkMode ? 'bg-[#162330]' : 'bg-gray-50'
    }`}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Overlay */}
        <div className={`absolute inset-0 transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-gradient-to-b from-[#162330] via-[#1a2b3d] to-[#162330] opacity-40' 
            : 'bg-gradient-to-b from-gray-50 via-white to-gray-50 opacity-40'
        }`}></div>
        
        {/* Animated Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-full ${
                isDarkMode ? 'bg-[#3B82F6]/10' : 'bg-[#3B82F6]/5'
              }`}
              style={{
                width: Math.random() * 4 + 2 + 'px',
                height: Math.random() * 4 + 2 + 'px',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                animation: `floatingParticle ${Math.random() * 10 + 15}s linear infinite`,
                animationDelay: `-${Math.random() * 15}s`
              }}
            />
          ))}
        </div>

        {/* Glowing Orbs */}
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

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            My{" "}
            <span className="bg-gradient-to-r from-[#3B82F6] to-[#4CC9F0] text-transparent bg-clip-text">
              Skills
            </span>
          </h2>
          <p className={`text-lg md:text-xl max-w-3xl mx-auto ${
            isDarkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            I specialize in modern web technologies and have extensive experience in both frontend and backend development.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className={`flex rounded-lg p-1 ${
            isDarkMode ? 'bg-[#1E2B4A]' : 'bg-gray-200'
          }`}>
            {Object.keys(skillCategories).map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                  activeTab === category
                    ? 'bg-[#3B82F6] text-white shadow-lg'
                    : isDarkMode
                      ? 'text-gray-300 hover:text-white'
                      : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {skillCategories[activeTab].map((skill, index) => (
            <SkillCard
              key={skill.name}
              name={skill.name}
              icon={skill.icon}
              percentage={skill.percentage}
            />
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

export default Skills;

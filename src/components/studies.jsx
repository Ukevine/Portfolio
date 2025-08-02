import React from 'react';
import { FaGraduationCap, FaSchool } from 'react-icons/fa';
import { HiAcademicCap } from 'react-icons/hi';
import { useTheme } from '../App';

const TimelineItem = ({ year, title, subtitle, color, isLeft }) => {
  const { isDarkMode } = useTheme();
  
  return (
    <div className={`flex ${isLeft ? 'flex-row' : 'flex-row-reverse'} w-full items-center justify-center gap-4 group`}>
      {/* Content Box */}
      <div className={`w-[45%] p-6 rounded-xl backdrop-blur-sm transition-all duration-300
        ${isLeft ? 'text-left' : 'text-right'} hover:transform hover:scale-105 hover:bg-opacity-20
        bg-gradient-to-r ${color} ${
          isDarkMode ? 'bg-opacity-10' : 'bg-opacity-5'
        }`}>
        <h3 className={`text-lg font-semibold mb-1 ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>{title}</h3>
        <p className={`text-sm mb-2 ${
          isDarkMode ? 'text-[#999]' : 'text-gray-600'
        }`}>{subtitle}</p>
        <span className="text-[#3B82F6] text-sm font-medium">{year}</span>
      </div>

      {/* Timeline Node */}
      <div className="w-4 h-4 rounded-full bg-[#3B82F6] relative z-10">
        <div className="absolute w-6 h-6 rounded-full border-2 border-[#3B82F6] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-ping opacity-50" />
      </div>
    </div>
  );
};

const Studies = () => {
  const { isDarkMode } = useTheme();
  
  const educationHistory = [
    {
      year: "2023 - Now",
      title: "Rwanda Coding Academy",
      subtitle: "SPE | Software Programming & Engineering",
      color: "from-blue-600/10 to-blue-400/5",
      icon: HiAcademicCap
    },
    {
      year: "2020 - 2023",
      title: "Fawe Girls' School - Gisozi",
      subtitle: "Ordinary Level Education",
      color: "from-green-600/10 to-green-400/5",
      icon: FaGraduationCap
    },
    {
      year: "2011 - 2019",
      title: "Ecole San Marco",
      subtitle: "Nursery & Primary Education",
      color: "from-yellow-600/10 to-yellow-400/5",
      icon: FaSchool
    }
  ];

  return (
    <section className={`py-20 relative overflow-hidden transition-colors duration-300 ${
      isDarkMode ? 'bg-[#0A0F1C]' : 'bg-gray-50'
    }`}>
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className={`absolute inset-0 transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-gradient-to-b from-[#0A0F1C] via-[#111827] to-[#0A0F1C] opacity-80' 
            : 'bg-gradient-to-b from-gray-50 via-white to-gray-50 opacity-80'
        }`}></div>
        <div className={`absolute inset-0 transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-[radial-gradient(circle_at_50%_0%,#1E2B4A,transparent_50%)] opacity-40' 
            : 'bg-[radial-gradient(circle_at_50%_0%,#3B82F6,transparent_50%)] opacity-20'
        }`}></div>
        {/* Glowing Orbs */}
        <div className={`absolute top-20 left-10 w-72 h-72 rounded-full blur-[80px] animate-pulse ${
          isDarkMode ? 'bg-[#3B82F6]/5' : 'bg-[#3B82F6]/3'
        }`}
          style={{ animationDuration: '8s' }} />
        <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full blur-[100px] animate-pulse ${
          isDarkMode ? 'bg-[#3B82F6]/5' : 'bg-[#3B82F6]/3'
        }`}
          style={{ animationDuration: '12s' }} />
      </div>

      <div className="container mx-auto px-4 max-w-4xl relative">
        {/* Title */}
        <div className="flex flex-col items-center mb-16">
          <div className="relative group">
            <h2 className={`text-[2.5rem] font-semibold bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] text-transparent bg-clip-text animate-title ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Studies
            </h2>
            <span className="absolute -bottom-2 left-1/2 w-0 h-0.5 bg-[#3B82F6] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-[#3B82F6]/0 via-[#3B82F6]/50 to-[#3B82F6]/0"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {educationHistory.map((item, index) => (
              <TimelineItem
                key={index}
                year={item.year}
                title={item.title}
                subtitle={item.subtitle}
                color={item.color}
                isLeft={index % 2 === 0}
              />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes titleSlide {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-title {
          animation: titleSlide 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Studies; 
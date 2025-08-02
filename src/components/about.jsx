import React, { useEffect, useRef, useState } from "react";
import { useTheme } from '../App';

const AnimatedCounter = ({ number, label }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const increment = number / (2 * 60); // 2 seconds duration
          const timer = setInterval(() => {
            start += increment;
            if (start >= number) {
              setCount(number);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 1000 / 60);
          
          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => {
      if (countRef.current) {
        observer.unobserve(countRef.current);
      }
    };
  }, [number]);

  return (
    <div className="flex flex-col items-center justify-center">
      <div ref={countRef} className="text-6xl md:text-7xl font-bold text-[#3B82F6]">
        {count}
        <span className="text-[#3B82F6]">+</span>
      </div>
      <div className="text-sm md:text-base text-[#3B82F6] mt-2 uppercase tracking-wider text-center">
        {label}
      </div>
    </div>
  );
};

const About = () => {
  const { isDarkMode } = useTheme();

  return (
    <section
      id="about"
      className={`flex flex-col gap-16 items-center justify-center py-20 px-4 md:px-20 lg:px-44 relative overflow-hidden -mt-20 transition-colors duration-300 ${
        isDarkMode ? 'text-white' : 'text-gray-900'
      }`}
    >
      {/* Background Elements */}
      <div className={`absolute inset-0 transition-colors duration-300 ${
        isDarkMode ? 'bg-[#0A0F1C]' : 'bg-gray-50'
      }`}>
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
      </div>

      {/* Main Content */}
      <div className="relative flex flex-col md:flex-row gap-10 items-center">
        {/* Left Side - Enhanced Image Display */}
        <div className="relative w-full md:w-1/2 flex justify-center group">
          <div className="relative">
            {/* Background Decorative Elements */}
            <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full backdrop-blur-sm border animate-float ${
              isDarkMode 
                ? 'bg-[#6C63FF]/5 border-[#6C63FF]/20' 
                : 'bg-[#3B82F6]/5 border-[#3B82F6]/20'
            }`}></div>
            <div className={`absolute -bottom-20 -left-20 w-32 h-32 rounded-full backdrop-blur-sm border animate-float delay-1000 ${
              isDarkMode 
                ? 'bg-[#6C63FF]/5 border-[#6C63FF]/20' 
                : 'bg-[#4CC9F0]/5 border-[#4CC9F0]/20'
            }`}></div>
            
            {/* Main Image Container */}
            <div 
              className="relative w-[350px] h-[450px] transform transition-transform duration-300"
            >
              {/* Outer Frame */}
              <div className={`absolute inset-0 rounded-3xl transform rotate-3 transition-all duration-300 group-hover:rotate-0 shadow-2xl ${
                isDarkMode 
                  ? 'bg-gradient-to-br from-[#6C63FF]/20 to-[#6C63FF]/10' 
                  : 'bg-gradient-to-br from-[#3B82F6]/20 to-[#4CC9F0]/10'
              }`}></div>
              
              {/* Middle Frame */}
              <div className={`absolute inset-2 rounded-2xl transform -rotate-2 transition-all duration-300 group-hover:rotate-0 ${
                isDarkMode 
                  ? 'bg-gradient-to-br from-[#6C63FF]/10 to-[#6C63FF]/5' 
                  : 'bg-gradient-to-br from-[#3B82F6]/10 to-[#4CC9F0]/5'
              }`}></div>
              
              {/* Inner Frame */}
              <div className={`absolute inset-4 backdrop-blur-xl rounded-xl overflow-hidden shadow-2xl transform rotate-1 transition-all duration-300 group-hover:rotate-0 ${
                isDarkMode 
                  ? 'bg-[#1a2234]/80 border border-[#6C63FF]/10' 
                  : 'bg-white/80 border border-[#3B82F6]/20'
              }`}>
                {/* Main Image */}
                <img
                  src="/images/about.png"
                  alt="About"
                  className="w-full h-full object-cover transform transition-transform duration-700"
                />
                
                {/* Overlay gradient */}
                <div className={`absolute inset-0 ${
                  isDarkMode 
                    ? 'bg-gradient-to-t from-[#1a2234]/50 to-transparent' 
                    : 'bg-gradient-to-t from-white/50 to-transparent'
                }`}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Text Content */}
        <div className="w-full md:w-1/2 space-y-8">
          <div className="space-y-6">
            <h2 className={`text-4xl md:text-5xl font-bold leading-tight ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              About{" "}
              <span className="bg-gradient-to-r from-[#3B82F6] to-[#4CC9F0] text-transparent bg-clip-text">
                Me
              </span>
            </h2>
            
            <p className={`text-lg md:text-xl leading-relaxed ${
              isDarkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              I'm a passionate Full Stack Developer with expertise in modern web technologies. 
              I love creating innovative solutions and bringing ideas to life through code.
            </p>
            
            <p className={`text-lg md:text-xl leading-relaxed ${
              isDarkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              With a strong foundation in both frontend and backend development, 
              I specialize in building scalable applications that deliver exceptional user experiences.
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
            <AnimatedCounter number={50} label="Projects" />
            <AnimatedCounter number={3} label="Years" />
            <AnimatedCounter number={100} label="Happy Clients" />
            <AnimatedCounter number={24} label="Hours" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import { useEffect, useRef, useState } from "react";
import Typed from "typed.js";
import { useTheme } from '../App';

export default function Hero() {
  const typedRef = useRef(null);
  const avatarRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { isDarkMode } = useTheme();

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: ["Web Development", "3D Modelling", "CyberSecurity", "Embedded Systems"],
      typeSpeed: 75,
      backSpeed: 50,
      loop: true,
    });

    // Enhanced parallax effect for avatar
    const handleMouseMove = (e) => {
      if (avatarRef.current) {
        const { left, top, width, height } = avatarRef.current.getBoundingClientRect();
        const x = (e.clientX - left) / width;
        const y = (e.clientY - top) / height;
        
        avatarRef.current.style.transform = `
          perspective(1000px)
          rotateY(${(x - 0.5) * 15}deg)
          rotateX(${(y - 0.5) * -15}deg)
          scale3d(1.05, 1.05, 1.05)
        `;
      }

      // Update mouse position for background effects
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseLeave = () => {
      if (avatarRef.current) {
        avatarRef.current.style.transform = `
          perspective(1000px)
          rotateY(0deg)
          rotateX(0deg)
          scale3d(1, 1, 1)
        `;
      }
    };

    const avatarElement = avatarRef.current;
    if (avatarElement) {
      avatarElement.addEventListener('mousemove', handleMouseMove);
      avatarElement.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      typed.destroy();
      if (avatarElement) {
        avatarElement.removeEventListener('mousemove', handleMouseMove);
        avatarElement.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <div id="home" className={`relative flex items-center justify-center min-h-screen py-[115px] px-4 sm:px-8 lg:px-16 scroll-mt-20 overflow-hidden transition-colors duration-300 ${
      isDarkMode ? 'text-white' : 'text-gray-900'
    }`}>
      {/* Enhanced Background Gradient */}
      <div className={`absolute inset-0 transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 opacity-90' 
          : 'bg-gradient-to-br from-gray-50 via-white to-gray-100 opacity-90'
      }`}>
        {/* Animated Gradient Overlay */}
        <div className={`absolute inset-0 animate-pulse ${
          isDarkMode 
            ? 'bg-[radial-gradient(circle_at_50%_50%,rgba(21,185,185,0.1),transparent_50%)]' 
            : 'bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]'
        }`}></div>
        
        {/* Interactive Gradient */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, ${
              isDarkMode ? 'rgba(21,185,185,0.2)' : 'rgba(59,130,246,0.2)'
            }, transparent 50%)`,
            transition: 'background 0.1s ease-out'
          }}
        ></div>
      </div>
      
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute w-full h-full bg-[url('/images/pattern.png')] animate-pulse ${
          isDarkMode ? 'opacity-5' : 'opacity-10'
        }`}></div>
      </div>

      {/* Modern Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Glowing Orbs */}
        {[...Array(4)].map((_, i) => (
          <div
            key={`orb-${i}`}
            className={`absolute rounded-full backdrop-blur-sm ${
              isDarkMode 
                ? 'bg-gradient-to-r from-primary/20 to-secondary/20' 
                : 'bg-gradient-to-r from-[#3B82F6]/20 to-[#4CC9F0]/20'
            }`}
            style={{
              width: `${Math.random() * 300 + 200}px`,
              height: `${Math.random() * 300 + 200}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: 'blur(60px)',
              opacity: 0.3,
              animation: `pulse ${Math.random() * 10 + 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Light Beams */}
      {[...Array(3)].map((_, i) => (
        <div
          key={`beam-${i}`}
          className={`absolute ${
            isDarkMode 
              ? 'bg-gradient-to-r from-primary/10 to-transparent' 
              : 'bg-gradient-to-r from-[#3B82F6]/10 to-transparent'
          }`}
          style={{
            width: '100%',
            height: '1px',
            left: 0,
            top: `${Math.random() * 100}%`,
            transform: `rotate(${Math.random() * 360}deg)`,
            animation: `beam ${Math.random() * 20 + 10}s linear infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}

      {/* Floating Code Elements */}
      {[...Array(5)].map((_, i) => (
        <div
          key={`code-${i}`}
          className={`absolute font-mono text-sm ${
            isDarkMode ? 'text-primary/10' : 'text-[#3B82F6]/10'
          }`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `float ${Math.random() * 15 + 5}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        >
          {i % 2 === 0 ? '<div>' : 'const'}
        </div>
      ))}

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full ${
              isDarkMode ? 'bg-white/10' : 'bg-[#3B82F6]/10'
            }`}
            style={{
              width: Math.random() * 5 + 2 + 'px',
              height: Math.random() * 5 + 2 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animation: `float ${Math.random() * 5 + 5}s linear infinite`,
              animationDelay: Math.random() * 5 + 's',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="grid md:grid-cols-2 gap-10 w-full max-w-6xl relative z-10">
        {/* Left Side */}
        <div className="flex flex-col justify-center gap-6">
          <h3 className={`text-2xl font-light tracking-wider animate-fade-in ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>👋 Hey there!</h3>
          <h1 className={`text-5xl font-bold leading-tight animate-slide-in ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary animate-gradient">Uwase Kevine</span>
          </h1>
          <h2 className={`text-3xl font-medium animate-fade-in ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            I'm into <span className="text-primary font-semibold" ref={typedRef}></span>
          </h2>
          <p className={`text-xl leading-relaxed animate-fade-in ${
            isDarkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            I'm a Fullstack developer, web & graphic designer, competitive
            programmer, and an open-source enthusiast.
          </p>
          <div className="mt-6 animate-fade-in">
            <button className="px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-lg text-white font-semibold 
            hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 transform hover:-translate-y-1
            relative overflow-hidden group">
              <span className="relative z-10">About me</span>
              <div className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>

        {/* Right Side - Enhanced Avatar Display */}
        <div className="flex justify-center items-center relative">
          {/* Background Decorative Elements */}
          <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full backdrop-blur-sm border ${
            isDarkMode 
              ? 'bg-primary/5 border-primary/20' 
              : 'bg-[#3B82F6]/5 border-[#3B82F6]/20'
          }`}></div>
          <div className={`absolute -bottom-20 -left-20 w-32 h-32 rounded-full backdrop-blur-sm border ${
            isDarkMode 
              ? 'bg-secondary/5 border-secondary/20' 
              : 'bg-[#4CC9F0]/5 border-[#4CC9F0]/20'
          }`}></div>
          
          {/* Main Avatar Container */}
          <div 
            ref={avatarRef}
            className="relative w-[350px] h-[450px] transform transition-transform duration-300"
          >
            {/* Outer Frame */}
            <div className={`absolute inset-0 rounded-3xl transform rotate-3 transition-all duration-300 group-hover:rotate-0 shadow-2xl ${
              isDarkMode 
                ? 'bg-gradient-to-br from-primary/20 to-secondary/20' 
                : 'bg-gradient-to-br from-[#3B82F6]/20 to-[#4CC9F0]/20'
            }`}></div>
            
            {/* Middle Frame */}
            <div className={`absolute inset-2 rounded-2xl transform -rotate-2 transition-all duration-300 group-hover:rotate-0 ${
              isDarkMode 
                ? 'bg-gradient-to-br from-primary/10 to-secondary/10' 
                : 'bg-gradient-to-br from-[#3B82F6]/10 to-[#4CC9F0]/10'
            }`}></div>
            
            {/* Inner Frame */}
            <div className={`absolute inset-4 backdrop-blur-xl rounded-xl overflow-hidden shadow-2xl transform rotate-1 transition-all duration-300 group-hover:rotate-0 ${
              isDarkMode 
                ? 'bg-black/20 border border-white/10' 
                : 'bg-white/20 border border-gray-200'
            }`}>
              {/* Avatar Image */}
              <img
                src="/images/hero.png"
                alt="Hero"
                className="w-full h-full object-cover transform transition-transform duration-700"
              />
              
              {/* Decorative Elements */}
              <div className={`absolute inset-0 ${
                isDarkMode 
                  ? 'bg-gradient-to-t from-black/50 to-transparent' 
                  : 'bg-gradient-to-t from-white/50 to-transparent'
              }`}></div>
              
              {/* Corner Accents */}
              <div className={`absolute top-6 left-6 w-16 h-16 rounded-full backdrop-blur-sm border animate-pulse ${
                isDarkMode 
                  ? 'bg-primary/20 border-primary/30' 
                  : 'bg-[#3B82F6]/20 border-[#3B82F6]/30'
              }`}></div>
              <div className={`absolute bottom-6 right-6 w-12 h-12 rounded-full backdrop-blur-sm border animate-pulse delay-1000 ${
                isDarkMode 
                  ? 'bg-secondary/20 border-secondary/30' 
                  : 'bg-[#4CC9F0]/20 border-[#4CC9F0]/30'
              }`}></div>
              
              {/* Floating Elements */}
              <div className={`absolute top-2 -right-2 w-6 h-6 rounded-full backdrop-blur-sm border ${
                isDarkMode 
                  ? 'bg-primary/10 border-primary/20' 
                  : 'bg-[#3B82F6]/10 border-[#3B82F6]/20'
              }`}></div>
              <div className={`absolute bottom-2 -left-2 w-5 h-5 rounded-full backdrop-blur-sm border ${
                isDarkMode 
                  ? 'bg-secondary/10 border-secondary/20' 
                  : 'bg-[#4CC9F0]/10 border-[#4CC9F0]/20'
              }`}></div>
            </div>
            
            {/* Floating Tech Icons */}
            <div className={`absolute -top-4 -right-4 w-12 h-12 rounded-full backdrop-blur-sm border flex items-center justify-center ${
              isDarkMode 
                ? 'bg-white/5 border-white/10' 
                : 'bg-gray-100/50 border-gray-200'
            }`}>
              <span className="text-lg">💻</span>
            </div>
            <div className={`absolute -bottom-4 -left-4 w-10 h-10 rounded-full backdrop-blur-sm border flex items-center justify-center ${
              isDarkMode 
                ? 'bg-white/5 border-white/10' 
                : 'bg-gray-100/50 border-gray-200'
            }`}>
              <span className="text-lg">🎨</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
          100% { transform: translateY(0) rotate(360deg); }
        }
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.2); opacity: 0.5; }
          100% { transform: scale(1); opacity: 0.3; }
        }
        @keyframes beam {
          0% { transform: rotate(0deg) translateX(-100%); }
          100% { transform: rotate(360deg) translateX(100%); }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 5s ease infinite;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
        .delay-1500 {
          animation-delay: 1.5s;
        }
        .delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}

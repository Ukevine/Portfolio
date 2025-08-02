import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '../App';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');
  const [scrolled, setScrolled] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = (section) => {
    setActiveSection(section);
    const element = document.querySelector(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const offset = 100;
      let currentSection = 'Home';
      setScrolled(window.scrollY > 50);

      navLinks.forEach(({ name, href }) => {
        const section = document.querySelector(href);
        if (section) {
          const { top } = section.getBoundingClientRect();
          if (top <= offset) {
            currentSection = name;
          }
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? isDarkMode 
          ? 'bg-black/30 backdrop-blur-xl py-3' 
          : 'bg-white/80 backdrop-blur-xl py-3 shadow-lg'
        : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src="/logo.png" 
              alt="GM Logo" 
              className="w-20 h-10 md:w-20 md:h-12 hover:scale-110 transition-transform duration-300"
            />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={toggleTheme} 
              className={`transition-all duration-300 p-2 rounded-full ${
                isDarkMode 
                  ? 'text-white hover:text-[#3B82F6] hover:bg-white/10' 
                  : 'text-gray-900 hover:text-[#3B82F6] hover:bg-gray-100'
              }`}
            >
              {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
            </button>
            <button 
              onClick={toggleMenu} 
              className={`transition-all duration-300 p-2 rounded-full ${
                isDarkMode 
                  ? 'text-white hover:text-[#3B82F6] hover:bg-white/10' 
                  : 'text-gray-900 hover:text-[#3B82F6] hover:bg-gray-100'
              }`}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
            {navLinks.map(({ name, href }) => (
              <button
                key={name}
                onClick={() => handleNavClick(href)}
                className={`relative group text-sm lg:text-base font-medium transition-all duration-300 ${
                  activeSection === name 
                    ? 'text-[#3B82F6]' 
                    : isDarkMode 
                      ? 'text-white/70 hover:text-white' 
                      : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                {name}
                <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-[#3B82F6] to-[#4CC9F0] 
                  transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                    activeSection === name ? 'scale-x-100' : ''
                  }`}></span>
              </button>
            ))}
          </div>

          {/* Desktop Theme Toggle */}
          <div className="hidden md:flex items-center">
            <button 
              onClick={toggleTheme} 
              className={`transition-all duration-300 p-2 rounded-full ${
                isDarkMode 
                  ? 'text-white hover:text-[#3B82F6] hover:bg-white/10' 
                  : 'text-gray-900 hover:text-[#3B82F6] hover:bg-gray-100'
              }`}
            >
              {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={`md:hidden absolute top-full left-0 right-0 mt-4 rounded-lg overflow-hidden transform transition-all duration-300 ${
            isDarkMode 
              ? 'bg-black/80 backdrop-blur-xl' 
              : 'bg-white/90 backdrop-blur-xl shadow-lg'
          }`}>
            <div className="flex flex-col">
              {navLinks.map(({ name, href }) => (
                <button
                  key={name}
                  onClick={() => handleNavClick(href)}
                  className={`transition-all duration-200 px-4 py-3 border-b last:border-b-0 ${
                    activeSection === name 
                      ? 'text-[#3B82F6] bg-[#3B82F6]/10' 
                      : isDarkMode 
                        ? 'text-white/70 hover:text-white hover:bg-white/5 border-white/10' 
                        : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100 border-gray-200'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;

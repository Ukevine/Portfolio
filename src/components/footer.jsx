import React from 'react';
import { FaGithub, FaLinkedinIn, FaTwitter, FaInstagram, FaEnvelope } from 'react-icons/fa';
import { useTheme } from '../App';

const Footer = () => {
  const { isDarkMode } = useTheme();

  return (
    <footer className={`transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-[#0A0F1C] text-white' 
        : 'bg-white text-gray-900 border-t border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Left Section - Brand & Social Media */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <img 
                src="/logo.png" 
                alt="Portfolio Logo" 
                className="w-16 h-8 md:w-20 md:h-10"
              />
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-[#3B82F6] to-[#4CC9F0] text-transparent bg-clip-text">
                  Portfolio
                </h3>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Full Stack Developer
                </p>
              </div>
            </div>
            
            <p className={`text-sm leading-relaxed ${
              isDarkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Passionate about creating innovative web solutions and delivering exceptional user experiences.
            </p>
            
            <div className="flex space-x-4">
              <a href="https://github.com/Ukevine" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#3B82F6] text-white rounded-full flex items-center justify-center hover:bg-[#2563EB] transition-all duration-300 hover:scale-110">
                <FaGithub size={16} />
              </a>
              <a href="#" className="w-10 h-10 bg-[#3B82F6] text-white rounded-full flex items-center justify-center hover:bg-[#2563EB] transition-all duration-300 hover:scale-110">
                <FaLinkedinIn size={16} />
              </a>
              <a href="#" className="w-10 h-10 bg-[#3B82F6] text-white rounded-full flex items-center justify-center hover:bg-[#2563EB] transition-all duration-300 hover:scale-110">
                <FaTwitter size={16} />
              </a>
              <a href="https://www.instagram.com/uwase_.__/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#3B82F6] text-white rounded-full flex items-center justify-center hover:bg-[#2563EB] transition-all duration-300 hover:scale-110">
                <FaInstagram size={16} />
              </a>
            </div>
          </div>

          {/* Middle Section - Quick Links */}
          <div className="space-y-6">
            <h4 className={`text-lg font-semibold mb-4 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Quick Links
            </h4>
            <nav className="flex flex-col space-y-3">
              <a href="#home" className={`hover:text-[#3B82F6] transition-colors duration-300 hover:translate-x-2 transform ${
                isDarkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Home
              </a>
              <a href="#about" className={`hover:text-[#3B82F6] transition-colors duration-300 hover:translate-x-2 transform ${
                isDarkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                About
              </a>
              <a href="#skills" className={`hover:text-[#3B82F6] transition-colors duration-300 hover:translate-x-2 transform ${
                isDarkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Skills
              </a>
              <a href="#projects" className={`hover:text-[#3B82F6] transition-colors duration-300 hover:translate-x-2 transform ${
                isDarkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Projects
              </a>
              <a href="#contact" className={`hover:text-[#3B82F6] transition-colors duration-300 hover:translate-x-2 transform ${
                isDarkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Contact
              </a>
            </nav>
          </div>

          {/* Right Section - Contact & Services */}
          <div className="space-y-6">
            <h4 className={`text-lg font-semibold mb-4 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Services
            </h4>
            <div className={`space-y-3 text-sm ${
              isDarkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              <p>• Web Development</p>
              <p>• Mobile Applications</p>
              <p>• UI/UX Design</p>
              <p>• Database Design</p>
              <p>• API Development</p>
            </div>
            
            <div className="pt-4">
              <h4 className={`text-lg font-semibold mb-4 ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Contact Info
              </h4>
              <div className={`space-y-2 text-sm ${
                isDarkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                <p>📍 Available for remote work</p>
                <p>📧uwasek21@gmail.com</p>
                <p>📱 +250 782 768 095</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className={`border-t mt-8 pt-8 ${
          isDarkMode ? 'border-gray-800' : 'border-gray-200'
        }`}>
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className={`text-sm text-center md:text-left ${
              isDarkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              © 2024 Portfolio. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className={`hover:text-[#3B82F6] transition-colors duration-300 ${
                isDarkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Privacy Policy
              </a>
              <a href="#" className={`hover:text-[#3B82F6] transition-colors duration-300 ${
                isDarkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

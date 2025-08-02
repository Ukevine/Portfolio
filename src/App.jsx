import React, { useState, useEffect, createContext, useContext } from "react";
import Header from "./components/header";
import Hero from "./components/heroSection";
import About from "./components/about";
import MySkills from "./components/skills";
import ContactForm from "./components/contact";
import Footer from "./components/footer";
import ProjectSection from "./components/projects";
import Testimonials from "./components/testimonials";
import Studies from "./components/studies";

// Create Theme Context
export const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 200); // Show button after scrolling 200px
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed right-8 bg-gradient-to-b from-gradient1 to-gradient2 text-white px-4 py-2 rounded-full shadow-lg transition-all duration-500 ease-in-out ${
        isVisible ? "bottom-8 opacity-100" : "bottom-[-50px] opacity-0"
      }`}
    >
      ↑
    </button>
  );
};

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to dark mode

  // Load theme preference from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    }
  }, []);

  // Save theme preference to localStorage
  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const themeValue = {
    isDarkMode,
    toggleTheme
  };

  return (
    <ThemeContext.Provider value={themeValue}>
      <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
        isDarkMode ? 'bg-[#0A0F1C] text-white' : 'bg-gray-50 text-gray-900'
      }`}>
        <div className="flex-1 flex flex-col">
          <Header />
          <Hero />
          <About />
          <MySkills />
          <Studies />
          <ProjectSection />
          <Testimonials />
          <ContactForm />
        </div>
        <Footer />
        <ScrollToTopButton />
      </div>
    </ThemeContext.Provider>
  );
}

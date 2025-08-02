import React, { useState, useEffect } from "react";
import { useTheme } from '../App';

const testimonials = [
  {
    name: "TETA Ciara",
    text: (
      <>
        Fantastic experience working with <a href="#" className="testimonial-link">Webskitters!</a> They designed my website beautifully and seamlessly migrated my blog content from my previous site. The final result is elegant, professional, and exactly what I envisioned.
      </>
    ),
    highlight: "Highly recommend!",
    stars: 5,
  },
  {
    name: "Sarah Johnson",
    text: (
      <>
        Working with this team was an absolute pleasure! They transformed my outdated website into a modern, responsive masterpiece. Their attention to detail and creative solutions exceeded my expectations.
      </>
    ),
    highlight: "Exceeded expectations!",
    stars: 5,
  },
  {
    name: "Michael Chen",
    text: (
      <>
        The level of professionalism and technical expertise is outstanding. They not only delivered a stunning website but also provided valuable insights that helped improve my online presence significantly.
      </>
    ),
    highlight: "Outstanding service!",
    stars: 5,
  }
];

const Star = ({ filled }) => (
  <span className={`star ${filled ? "filled" : ""}`}>★</span>
);

const FloatingParticle = ({ delay, duration, size, left, top }) => (
  <div
    className="floating-particle"
    style={{
      animationDelay: `${delay}s`,
      animationDuration: `${duration}s`,
      width: size,
      height: size,
      left: `${left}%`,
      top: `${top}%`,
    }}
  />
);

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { isDarkMode } = useTheme();

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
        setIsAnimating(false);
      }, 500);
    }, 5000);

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      setMousePosition({
        x: (clientX / innerWidth) * 100,
        y: (clientY / innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      clearInterval(interval);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section className={`testimonials-section transition-colors duration-300 ${
      isDarkMode ? 'bg-[#0A0F1C]' : 'bg-gray-50'
    }`} id="testimonials">
      <style>{`
        .testimonials-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          padding: 0;
        }
        .testimonials-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.3;
          animation: pulse 8s ease-in-out infinite;
        }
        .testimonial-card {
          background: ${isDarkMode ? 'rgba(30, 43, 74, 0.8)' : 'rgba(255, 255, 255, 0.9)'};
          backdrop-filter: blur(20px);
          border: 1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'};
          border-radius: 20px;
          padding: 50px 40px;
          max-width: 700px;
          width: 100%;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          position: relative;
        }
        .testimonial-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.15);
        }
        .testimonial-text {
          font-size: 1.1rem;
          line-height: 1.7;
          margin-bottom: 35px;
          color: ${isDarkMode ? '#ffffff' : '#1f2937'};
          text-align: left;
          font-style: italic;
        }
        .testimonial-info {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding-top: 25px;
          border-top: 1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
        }
        .testimonial-name {
          font-size: 1.3rem;
          font-weight: bold;
          color: ${isDarkMode ? '#ffffff' : '#111827'};
          margin: 0;
        }
        .testimonial-highlight {
          color: #3B82F6;
          font-weight: 600;
          font-size: 1rem;
          margin: 0;
        }
        .stars {
          display: flex;
          justify-content: center;
          gap: 3px;
          margin-top: 12px;
        }
        .star {
          font-size: 1.5rem;
          color: #6b7280;
        }
        .star.filled {
          color: #fbbf24;
        }
        .testimonial-link {
          color: #3B82F6;
          text-decoration: underline;
          font-weight: 500;
        }
        .floating-particle {
          position: absolute;
          background: ${isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)'};
          border-radius: 50%;
          animation: float 15s linear infinite;
        }
        @keyframes float {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }
        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.1);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* Background Glow Effects */}
      <div 
        className="testimonials-glow"
        style={{
          background: isDarkMode ? 'radial-gradient(circle, #3B82F6, transparent)' : 'radial-gradient(circle, #3B82F6, transparent)',
          left: `${mousePosition.x}%`,
          top: `${mousePosition.y}%`,
        }}
      />

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <FloatingParticle
          key={i}
          delay={Math.random() * 15}
          duration={Math.random() * 10 + 15}
          size={Math.random() * 10 + 5}
          left={Math.random() * 100}
          top={Math.random() * 100}
        />
      ))}

      {/* Main Content */}
      <div className="relative z-10 px-4">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Client{" "}
            <span className="bg-gradient-to-r from-[#3B82F6] to-[#4CC9F0] text-transparent bg-clip-text">
              Testimonials
            </span>
          </h2>
          <p className={`text-lg md:text-xl max-w-3xl mx-auto ${
            isDarkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Hear what our clients have to say about their experience working with us.
          </p>
        </div>

        <div className={`testimonial-card animate-fade-in ${
          isAnimating ? 'opacity-50' : 'opacity-100'
        }`}>
          <div className="testimonial-text">
            {testimonials[currentTestimonial].text}
          </div>
          
          <div className="testimonial-info">
            <div className="testimonial-name">
              {testimonials[currentTestimonial].name}
            </div>
            
            <div className="testimonial-highlight">
              {testimonials[currentTestimonial].highlight}
            </div>
            
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} filled={i < testimonials[currentTestimonial].stars} />
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentTestimonial
                  ? 'bg-[#3B82F6] scale-125'
                  : isDarkMode
                    ? 'bg-gray-600 hover:bg-gray-500'
                    : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
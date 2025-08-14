import React, { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { useTheme } from '../App';

const Notification = ({ type, message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div 
      className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg 
        ${type === 'success' 
          ? 'bg-green-500 text-white' 
          : 'bg-red-500 text-white'}`}
    >
      <div className="flex items-center space-x-2">
        <span>{message}</span>
      </div>
    </div>
  );
};

const ContactForm = () => {
  const [formData, setFormData] = useState({
    from_name: "",
    email: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [notification, setNotification] = useState(null);
  const [isHuman, setIsHuman] = useState(false);
  const { isDarkMode } = useTheme();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.from_name.trim()) newErrors.from_name = "Name is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!emailRegex.test(formData.email)) newErrors.email = "Invalid email address";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    if (!isHuman) newErrors.human = "Please confirm you are human.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotification(null);
    if (!validateForm()) return;
    setIsSending(true);
    
    // Create the email content
    const emailContent = {
      to: "uwasek21@gmail.com",
      subject: "New Contact Form Message",
      body: `
Name: ${formData.from_name}
Email: ${formData.email}
Message: ${formData.message}

Sent from your portfolio contact form.
      `.trim()
    };
    
    // Use FormSubmit service - this will actually send emails to your address
    const formDataToSend = new FormData();
    formDataToSend.append('email', 'uwasek21@gmail.com');
    formDataToSend.append('subject', emailContent.subject);
    formDataToSend.append('message', emailContent.body);
    formDataToSend.append('name', formData.from_name);
    formDataToSend.append('replyto', formData.email);
    
    // Send to FormSubmit service
    fetch('https://formsubmit.co/uwasek21@gmail.com', {
      method: 'POST',
      body: formDataToSend,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(response => {
      if (response.ok) {
        console.log('Email sent successfully!');
        setNotification({ type: 'success', message: `Message sent` });
        setFormData({ from_name: "", email: "", message: "" });
        setIsHuman(false);
      } else {
        throw new Error('Failed to send email');
      }
    })
    .catch(error => {
      console.error('Email sending error:', error);
      
      // Fallback: Open email client with pre-filled content
      const mailtoLink = `mailto:${emailContent.to}?subject=${encodeURIComponent(emailContent.subject)}&body=${encodeURIComponent(emailContent.body)}`;
      window.open(mailtoLink);
      
      setNotification({ type: 'info', message: `Email client opened! Please send the message manually to uwasek21@gmail.com` });
      setFormData({ from_name: "", email: "", message: "" });
      setIsHuman(false);
    })
    .finally(() => {
      setIsSending(false);
    });
  };

  const clearNotification = () => setNotification(null);

  return (
    <div id="contact" className={`contact-section min-h-screen flex flex-col justify-center items-center relative overflow-hidden transition-colors duration-300 ${
      isDarkMode ? 'bg-[#162330]' : 'bg-gray-50'
    }`}>
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <div className={`absolute inset-0 transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-gradient-to-b from-[#162330] via-[#1a2b3d] to-[#162330] opacity-40' 
            : 'bg-gradient-to-b from-gray-50 via-white to-gray-50 opacity-40'
        }`}></div>
        {/* Glowing Orbs */}
        <div className={`absolute top-20 left-10 w-72 h-72 rounded-full blur-[80px] animate-pulse ${
          isDarkMode ? 'bg-[#3B82F6]/10' : 'bg-[#3B82F6]/5'
        }`} style={{ animationDuration: '8s' }} />
        <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full blur-[100px] animate-pulse ${
          isDarkMode ? 'bg-[#3B82F6]/10' : 'bg-[#3B82F6]/5'
        }`} style={{ animationDuration: '12s' }} />
      </div>
      <div className="contact-container grid grid-cols-1 md:grid-cols-2 w-full max-w-6xl mx-auto pt-12 md:pt-24 px-4 gap-8 relative z-10 items-start">
        {/* Left: Contact Info */}
        <div className="flex flex-col justify-start items-start px-4 md:px-8">
          <div className="relative inline-flex flex-col items-center mb-6 md:ml-8" style={{height: '50px'}}>
            <img src="./logo.png" alt="logo watermark" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 md:w-40 opacity-20 select-none pointer-events-none" style={{zIndex: 1}} />
            <h2 className="font-bold text-2xl md:text-3xl bg-gradient-to-r from-[#3B82F6] to-[#4CC9F0] text-transparent bg-clip-text z-10 tracking-wide animate-title text-center relative" style={{zIndex: 2}}>
              GET IN TOUCH
            </h2>
          </div>
          <div className={`flex flex-col gap-6 text-lg z-10 mt-2 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#3B82F6] rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>uwasek21@gmail.com</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#3B82F6] rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>+250 782 768 095</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#3B82F6] rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold">Location</h3>
                <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Available for remote work</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="flex flex-col justify-start items-start px-4 md:px-8">
          <form onSubmit={handleSubmit} className="w-full space-y-6">
            <div>
              <label htmlFor="from_name" className={`block text-sm font-medium mb-2 ${
                isDarkMode ? 'text-white' : 'text-gray-700'
              }`}>
                Name
              </label>
              <input
                type="text"
                id="from_name"
                name="from_name"
                value={formData.from_name}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border transition-colors duration-300 ${
                  isDarkMode 
                    ? 'bg-[#1E2B4A] border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                } focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent`}
                placeholder="Your name"
              />
              {errors.from_name && (
                <p className="text-red-500 text-sm mt-1">{errors.from_name}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className={`block text-sm font-medium mb-2 ${
                isDarkMode ? 'text-white' : 'text-gray-700'
              }`}>
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border transition-colors duration-300 ${
                  isDarkMode 
                    ? 'bg-[#1E2B4A] border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                } focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent`}
                placeholder="your.email@example.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="message" className={`block text-sm font-medium mb-2 ${
                isDarkMode ? 'text-white' : 'text-gray-700'
              }`}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className={`w-full px-4 py-3 rounded-lg border transition-colors duration-300 ${
                  isDarkMode 
                    ? 'bg-[#1E2B4A] border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                } focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent resize-none`}
                placeholder="Your message..."
              />
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">{errors.message}</p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="human"
                checked={isHuman}
                onChange={(e) => setIsHuman(e.target.checked)}
                className="w-4 h-4 text-[#3B82F6] bg-gray-100 border-gray-300 rounded focus:ring-[#3B82F6] focus:ring-2"
              />
              <label htmlFor="human" className={`text-sm ${
                isDarkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                I confirm that I am human
              </label>
            </div>
            {errors.human && (
              <p className="text-red-500 text-sm">{errors.human}</p>
            )}

            <button
              type="submit"
              disabled={isSending}
              className="w-full bg-gradient-to-r from-[#3B82F6] to-[#4CC9F0] text-white py-3 px-6 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#3B82F6]/25 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSending ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
      {notification && (
        <Notification
          type={notification.type}
          message={notification.message}
          onClose={clearNotification}
        />
      )}
    </div>
  );
};

export default ContactForm;

'use client';
import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Message sent successfully! Thank you for reaching out.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      alert('There was an error sending your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 px-4 gradient-bg-secondary animate-slide-in-bottom">
      <div className="max-w-4xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16 animate-fade-in-up animation-delay-200">
          <h2 className="text-4xl md:text-5xl font-bold heading-thick-black mb-4 animate-fade-in-up animation-delay-300">
            Contact Me
          </h2>
          <p className="text-lg max-w-2xl mx-auto animate-fade-in animation-delay-500 text-light-accent dark:text-dark-accent">
            Have a project in mind or want to collaborate? I'd love to hear from you. 
            Send me a message and I'll get back to you as soon as possible.
          </p>
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto animate-fade-in-up animation-delay-600">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div className="animate-fade-in-up animation-delay-700">
              <label 
                htmlFor="name" 
                className="block text-sm font-medium text-light-text dark:text-dark-text mb-2"
              >
                Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-colors duration-200 text-light-text dark:text-dark-text resize-vertical gradient-bg-primary ${
                  errors.name
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-light-card dark:border-dark-card focus:ring-light-accent dark:focus:ring-dark-accent'
                }`}
                placeholder="Your full name"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-400">{errors.name}</p>
              )}
            </div>

            {/* Email Field */}
            <div className="animate-fade-in-up animation-delay-800">
              <label 
                htmlFor="email" 
                className="block text-sm font-medium text-light-text dark:text-dark-text mb-2"
              >
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-colors duration-200 text-light-text dark:text-dark-text gradient-bg-primary ${
                  errors.email
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-light-card dark:border-dark-card focus:ring-light-accent dark:focus:ring-dark-accent'
                }`}
                placeholder="your.email@example.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-400">{errors.email}</p>
              )}
            </div>

            {/* Message Field */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
              <label 
                htmlFor="message" 
                className="block text-sm font-medium text-light-text dark:text-dark-text mb-2"
              >
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-colors duration-200 text-light-text dark:text-dark-text resize-vertical gradient-bg-primary ${
                  errors.message
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-light-card dark:border-dark-card focus:ring-light-accent dark:focus:ring-dark-accent'
                }`}
                placeholder="Tell me about your project or just say hello..."
              />
              {errors.message && (
                <p className="mt-1 text-sm text-red-400">{errors.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="text-center animate-pop-up" style={{ animationDelay: '1s' }}>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 text-light-text dark:text-dark-text gradient-bg-accent hover:gradient-bg-primary ${
                  isSubmitting
                    ? 'cursor-not-allowed'
                    : 'hover:shadow-lg'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

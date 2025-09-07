// components/Hero.jsx
import React from 'react';

const Hero = () => {
  return (
    <section
      className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden"
      style={{
        backgroundImage: "url('/images/hero-bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-black/70 dark:bg-black/60"></div>

      <div className="relative z-10 p-4 animate-slide-in-bottom">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight gradient-text animate-fade-in-up animation-delay-200">
          Janet Pushpa
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-2 animate-fade-in-up animation-delay-400 text-blue-300 dark:text-blue-400">
          Software Developer
        </h2>
        <p className="text-lg md:text-xl max-w-2xl mx-auto font-light text-blue-300 dark:text-blue-400 animate-fade-in animation-delay-600">
          Bringing ideas to life, one line of code at a time.
        </p>
      </div>
    </section>
  );
};

export default Hero;

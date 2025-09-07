'use client';
import React from 'react';

const About = () => {
  const skills = {
    "Programming Languages & Frameworks": [
      "Python",
      "C/C++",
      "JavaScript / TypeScript",
      "Next.js / React"
    ],
    "AI / Machine Learning": [
      "Machine Learning (NLP & Computer Vision)",
      "PyTorch",
      "TensorFlow (with Keras)",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Scikit-learn"
    ],
    "Tools & Platforms": [
      "Git & GitHub",
      "AWS",
      "Google Cloud Platform (GCP)",
      "Microsoft Azure",
      "Docker"
    ]
  };

  return (
    <section className="py-20 px-4 gradient-bg-primary animate-slide-in-bottom">
      <div className="max-w-6xl mx-auto">
        {/* About Me Heading */}
        <div className="text-center mb-16 animate-fade-in-up animation-delay-200">
          <h2 className="text-4xl md:text-5xl font-bold heading-thick-black mb-8 animate-fade-in-up animation-delay-300">
            About Me
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg md:text-xl leading-relaxed animate-fade-in animation-delay-500 text-light-accent dark:text-dark-accent">
              Hello! As a Software Engineer in the AI and Machine Learning space, I'm driven by a 
              fascination with how we can teach machines to learn. I thrive on the challenge of 
              turning raw data into insightful models and creating smart, efficient applications. 
              My goal is to contribute to projects that have a meaningful impact on the world.
            </p>
          </div>
        </div>

        {/* Skills Section */}
        <div className="animate-fade-in-up animation-delay-600">
          <div className="grid gap-12 md:gap-16">
            {Object.entries(skills).map(([category, skillList], categoryIndex) => (
              <div key={category} className="text-center animate-fade-in-up" style={{ animationDelay: `${0.7 + (categoryIndex * 0.2)}s` }}>
                <h3 className="text-2xl md:text-3xl font-semibold text-light-text dark:text-dark-text mb-8 animate-fade-in-up" style={{ animationDelay: `${0.8 + (categoryIndex * 0.2)}s` }}>
                  {category}
                </h3>
                <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                  {skillList.map((skill, skillIndex) => (
                    <span
                      key={skill}
                      className="inline-block px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base font-medium transition-all duration-300 transform hover:scale-105 animate-pop-up gradient-bg-secondary hover:gradient-bg-accent text-light-text dark:text-dark-text"
                      style={{
                        animationDelay: `${0.9 + (categoryIndex * 0.2) + (skillIndex * 0.05)}s`
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import React from 'react';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const projectsData = [
    {
      title: "Artilink - AI-Powered Marketplace for Local Artisans",
      description: "Connects local artisans with a global audience, using AI for personalized product recommendations, supply chain optimization, and price comparison to empower sellers.",
      technologies: [
        "Next.js",
        "Python",
        "TensorFlow",
        "AWS (S3, Lambda)",
        "PostgreSQL",
        "Stripe API",
        "Tailwind CSS",
        "Recommender Systems",
        "Natural Language Processing"
      ],
      imageSrc: "/images/artilink.png",
      imageAlt: "A vibrant online marketplace interface with unique handcrafted artisan products, a search bar, and AI recommendation elements"
    },
    {
      title: "EduScan Attendance",
      description: "Automates attendance tracking in educational settings by analyzing live CCTV footage with computer vision, significantly reducing manual effort and improving accuracy.",
      technologies: [
        "Python",
        "OpenCV",
        "Deep Learning (YOLO/SSD)",
        "Flask",
        "Docker",
        "Hugging Face Transformers",
        "Computer Vision Models"
      ],
      imageSrc: "/images/attendance.png",
      imageAlt: "A classroom setting with CCTV cameras, overlaid with facial recognition bounding boxes and an attendance dashboard interface"
    },
    {
      title: "FloraHealth AI",
      description: "Helps farmers and gardeners identify plant diseases early by analyzing leaf images, leveraging deep learning for accurate diagnosis and suggesting timely remedies.",
      technologies: [
        "TensorFlow/PyTorch",
        "Convolutional Neural Networks (CNNs)",
        "React Native",
        "FastAPI",
        "Google Cloud Vision API",
        "PostgreSQL",
        "Image Recognition"
      ],
      imageSrc: "/images/Florahealth.png",
      imageAlt: "A close-up of a plant leaf with visible disease symptoms, next to a mobile app interface showing diagnosis results and treatment suggestions"
    }
  ];

  return (
    <section className="py-20 px-4 gradient-bg-secondary animate-slide-in-bottom">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16 animate-fade-in-up animation-delay-200">
          <h2 className="text-4xl md:text-5xl font-bold heading-thick-black mb-4 animate-fade-in-up animation-delay-300">
            My Projects
          </h2>
          <p className="text-lg max-w-2xl mx-auto animate-fade-in animation-delay-500 text-light-accent dark:text-dark-accent">
            Here are some of the projects I've worked on, showcasing my expertise in AI, machine learning, and full-stack development.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in-up animation-delay-600">
          {projectsData.map((project, index) => (
            <div
              key={index}
              className="animate-pop-up"
              style={{
                animationDelay: `${0.7 + (index * 0.2)}s`
              }}
            >
              <ProjectCard
                title={project.title}
                description={project.description}
                technologies={project.technologies}
                imageSrc={project.imageSrc}
                imageAlt={project.imageAlt}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

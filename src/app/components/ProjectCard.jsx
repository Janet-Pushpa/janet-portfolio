'use client';
import React from 'react';
import Image from 'next/image';

const ProjectCard = ({ title, description, technologies, imageSrc, imageAlt }) => {
  return (
    <div className="rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 transform gradient-bg-secondary">
      {/* Project Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover transition-transform duration-300 hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      
      {/* Card Content */}
      <div className="p-6">
        {/* Project Title */}
        <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-3 line-clamp-2">
          {title}
        </h3>
        
        {/* Project Description */}
        <p className="mb-4 text-sm leading-relaxed line-clamp-3 text-light-accent dark:text-dark-accent">
          {description}
        </p>
        
        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <span
              key={index}
              className="rounded-full px-2 py-1 text-xs font-medium transition-all duration-200 hover:scale-105 gradient-bg-skill text-light-text dark:text-dark-text"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

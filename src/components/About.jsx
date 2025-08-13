import React from 'react';
import { Code, Users, Zap, Award } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Clean Code",
      description: "Writing maintainable, scalable code following best practices"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Team Player",
      description: "Collaborative spirit with excellent communication skills"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Fast Learner",
      description: "Quick to adapt to new technologies and frameworks"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Quality Focus",
      description: "Delivering high-quality solutions that drive success"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Passionate Full Stack Developer
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Proficient in modern front-end frameworks, responsive design principles, 
              and seamless API integrations. Demonstrates strong expertise in performance 
              optimization, security best practices, and maintainable code architecture.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Recognized for a problem-solving mindset, adaptability, and collaborative 
              spirit, consistently delivering innovative, high-quality digital solutions. 
              Skilled in integrating RESTful APIs, leveraging containerization tools like 
              Docker and Kubernetes, and blending technical precision with intuitive user 
              experiences to drive project success.
            </p>
            
            <div className="flex items-center gap-4 pt-4">
              <span className="text-gray-600">Phone:</span>
              <a href="tel:9808720112" className="text-blue-600 hover:text-blue-800 transition-colors duration-300">
                9808720112
              </a>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-600">Portfolio:</span>
              <a 
                href="https://nandiniverma.netlify.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 transition-colors duration-300"
              >
                nandiniverma.netlify.app
              </a>
            </div>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
              >
                <div className="text-blue-600 mb-4 group-hover:text-purple-600 transition-colors duration-300">
                  {item.icon}
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
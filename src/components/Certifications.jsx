import React from 'react';
import { Award, ExternalLink } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: "Online Course Certificate",
      issuer: "IIT Madras",
      description: "Awarded certificate from specialized online course program",
      year: "2024"
    },
    {
      title: "Crash Course of Python",
      issuer: "Google",
      description: "Comprehensive Python programming fundamentals and advanced concepts",
      year: "2024"
    },
    {
      title: "Python for Data Science and Machine Learning Bootcamp",
      issuer: "Udemy",
      description: "Complete data science and machine learning course with Python",
      year: "2024"
    },
    {
      title: "The Complete 2023 Web Development Bootcamp",
      issuer: "Udemy",
      description: "Full-stack web development course covering modern technologies",
      year: "2023"
    }
  ];

  return (
    <section id="certifications" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Certifications</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 group"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <Award className="text-white" size={24} />
                  </div>
                </div>
                
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    {cert.title}
                  </h3>
                  <h4 className="text-lg text-blue-600 font-semibold mb-2">{cert.issuer}</h4>
                  <p className="text-gray-600 text-sm mb-3 leading-relaxed">{cert.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-sm">{cert.year}</span>
                    <ExternalLink 
                      size={16} 
                      className="text-gray-400 group-hover:text-blue-600 transition-colors duration-300" 
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
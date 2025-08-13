import React from 'react';
import { GraduationCap, Calendar } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: "Master of Science",
      institution: "Dayalbagh Educational Institute",
      year: "2024",
      description: "Advanced studies in Science with focus on research and practical applications."
    },
    {
      degree: "Bachelor of Vocation (Water Sanitation and Waste Management)",
      institution: "Dayalbagh Educational Institute", 
      year: "2022",
      description: "Specialized program combining environmental science with practical management skills."
    }
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-purple-50 to-green-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Education</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 mb-8 hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <GraduationCap className="text-white" size={24} />
                  </div>
                </div>
                
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{edu.degree}</h3>
                  <h4 className="text-xl text-blue-600 font-semibold mb-3">{edu.institution}</h4>
                  
                  <div className="flex items-center gap-2 mb-4 text-gray-600">
                    <Calendar size={16} />
                    <span>{edu.year}</span>
                  </div>
                  
                  <p className="text-gray-600 leading-relaxed">{edu.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
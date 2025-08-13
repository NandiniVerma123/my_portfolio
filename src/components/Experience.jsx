import React from 'react';
import { Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Web Developer",
      company: "CodSoft",
      location: "West Bengal",
      period: "November 2024 - December 2024",
      description: [
        "Developed and maintained server-side applications using Node.js for efficient and scalable backend solutions.",
        "Optimized server-side logic to ensure fast data processing and reduced latency for client applications.",
        "Designed and developed engaging animations with SCSS to enhance user interactions and provide a dynamic user experience."
      ]
    },
    {
      title: "Web Developer",
      company: "Omnist Techhub Solutions",
      location: "Noida, India",
      period: "October 2024 – November 2024",
      description: [
        "Built RESTful APIs using Express.js to handle client-server communication efficiently.",
        "Created reusable components using React and used Tailwind for frontend design.",
        "Worked with the Fetch API, Axios and utilized the Context API. Added Redux Toolkit for state management."
      ]
    },
    {
      title: "Web Developer",
      company: "Oasis Infobyte",
      location: "Noida, India",
      period: "May 2024 – October 2024",
      description: [
        "Developed and maintained React components to build efficient, reusable, and scalable front-end solutions.",
        "Optimized component rendering and state management to ensure seamless user interactions and reduced latency.",
        "Coded websites using HTML, CSS, JavaScript, and jQuery languages.",
        "Implemented animations using SCSS and learned Tailwind CSS for responsive design.",
        "Gained proficiency in using Figma to translate design concepts into functional web components."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Work Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative mb-12 bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              {/* Timeline Line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-8 top-full w-0.5 h-12 bg-gradient-to-b from-blue-600 to-purple-600"></div>
              )}
              
              {/* Timeline Dot */}
              <div className="absolute -left-4 top-8 w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>

              <div className="ml-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{exp.title}</h3>
                <h4 className="text-xl text-blue-600 font-semibold mb-4">{exp.company}</h4>
                
                <div className="flex flex-wrap gap-4 mb-4 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-gray-600 flex items-start gap-2">
                      <span className="text-blue-600 mt-2">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
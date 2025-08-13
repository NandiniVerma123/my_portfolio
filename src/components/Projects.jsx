import React, { useState } from 'react';
import { ExternalLink, Github, Code, Database, Smartphone } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    // Real Projects
    {
      title: "Mines Game",
      description: "Developed a Mines Game with React, utilizing state management and logic to deliver dynamic, engaging, and scalable gameplay without database integration.",
      image: "https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=400",
      technologies: ["React", "JavaScript", "CSS"],
      category: "game",
      github: "#",
      demo: "#"
    },
    {
      title: "E-commerce Website",
      description: "Built an e-commerce website using React, Context API, and Fake Store API, enabling seamless state management, dynamic product listings, and a responsive user-friendly shopping experience.",
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=400",
      technologies: ["React", "Context API", "Fake Store API", "CSS"],
      category: "web"
    },
    {
      title: "Dashboard with Supabase",
      description: "Developed a React-based Globe UI website connected to Supabase, displaying college distance center on a map and dynamically updating the URL and location based on user-selected IDs.",
      image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=400",
      technologies: ["React", "Supabase", "Maps API", "JavaScript"],
      category: "web"
    },
    {
      title: "Cervical Cancer ML Prediction",
      description: "Conducted a study on cervical cancer risk prediction using machine learning, analyzing various algorithms to optimize accuracy, leveraging comprehensive datasets for actionable health insights.",
      image: "https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=400",
      technologies: ["Python", "Machine Learning", "Data Science", "Pandas"],
      category: "ml"
    },
    // Fake Projects
    {
      title: "Task Management App",
      description: "A comprehensive task management application with real-time collaboration, drag-and-drop functionality, and advanced filtering options.",
      image: "https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
      category: "web"
    },
    {
      title: "Weather Forecast App",
      description: "Modern weather application with location-based forecasts, interactive maps, and detailed weather analytics for multiple cities.",
      image: "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=400",
      technologies: ["React Native", "Weather API", "Redux", "Maps"],
      category: "mobile"
    },
    {
      title: "Online Learning Platform",
      description: "Full-featured e-learning platform with video streaming, interactive quizzes, progress tracking, and certificate generation.",
      image: "https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=400",
      technologies: ["React", "Node.js", "Video APIs", "MongoDB"],
      category: "web"
    },
  ];

  const categories = [
    { key: 'all', label: 'All Projects', icon: <Code /> },
    { key: 'web', label: 'Web Apps', icon: <Code /> },
    { key: 'mobile', label: 'Mobile Apps', icon: <Smartphone /> },
    { key: 'ml', label: 'Machine Learning', icon: <Database /> },
    { key: 'game', label: 'Games', icon: <Code /> }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Projects Portfolio</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setFilter(category.key)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ${
                filter === category.key
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.icon}
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-100 text-blue-600 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors duration-300"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors duration-300"
                    >
                      <ExternalLink size={16} />
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
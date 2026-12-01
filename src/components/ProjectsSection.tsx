import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const ProjectsSection = () => {
  const projects = [
    {
      title: "E-commerce Food App",
      subtitle: "Online Grocery Marketplace",
      description: "A feature-rich online grocery marketplace allowing users to browse, manage, and purchase grocery items. Includes shopping cart management, product search, discount coupons, and purchase history.",
      technologies: ["Spring Boot", "ReactJS", "REST APIs", "MySQL", "Bootstrap"],
      features: [
        "User authentication and authorization",
        "Product catalog with search functionality", 
        "Shopping cart with add/remove items",
        "Discount coupon system",
        "Purchase history tracking",
        "Responsive design"
      ]
    },
    {
      title: "Hospital Management System",
      subtitle: "REST API Backend", 
      description: "A comprehensive RESTful API for Hospital Management System using Spring Boot and Spring Data JPA. Implements full CRUD operations for patients, doctors, and appointments.",
      technologies: ["Spring Boot", "Spring Data JPA", "MySQL", "H2 Database", "Swagger", "Postman"],
      features: [
        "Patient management (CRUD operations)",
        "Doctor management system",
        "Appointment scheduling", 
        "RESTful API endpoints",
        "Swagger API documentation",
        "Database integration with MySQL/H2"
      ]
    },
    {
      title: "Sneha Kakde Portfolio",
      subtitle: "Personal Software Engineer Portfolio",
      description: "A responsive portfolio built with React, TypeScript, and Vite to showcase my profile, skills, projects, education, and certificates, with a downloadable resume and contact links.",
      technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
      features: [
        "Responsive home page with profile photo",
        "Organized skills and featured projects",
        "Education and certificate sections",
        "Downloadable resume",
        "Direct email, GitHub, and LinkedIn links"
      ]
    },
    {
      title: "AI Study Planner",
      subtitle: "Smart Timetable Generator",
      description: "An AI-powered study planner that generates personalized study schedules based on subjects, study hours, priorities, and exam dates.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "AI"],
      features: [
        "Personalized timetable generation",
        "User authentication and dashboard",
        "Quiz generation and flashcards",
        "Smart timetable features using the MERN stack",
        "Responsive React.js interface",
        "REST API integration between frontend and backend"
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Showcasing my expertise in full-stack development with real-world applications
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <div key={index} className="glass-card rounded-xl p-8">
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-primary text-lg font-medium mb-4">
                      {project.subtitle}
                    </p>
                    <p className="text-white/80 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge 
                          key={tech} 
                          variant="outline" 
                          className="glass-card border-white/30 text-white px-3 py-1"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button variant="outline" className="glass-card border-white/30 text-white hover:bg-white/10">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Code
                  </Button>
                </div>

                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-white">
                    Key Features
                  </h4>
                  <ul className="space-y-3">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3 text-white/80">
                        <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
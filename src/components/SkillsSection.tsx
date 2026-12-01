import { Badge } from "@/components/ui/badge";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Java", "JavaScript (ES6+)", "TypeScript"]
    },
    {
      title: "Frontend Development",
      skills: ["React.js", "Redux", "React Router", "Axios", "HTML5", "CSS3", "React Testing Library"]
    },
    {
      title: "Backend & API Development",
      skills: ["Spring Boot (MVC, REST)", "JPA", "Node.js", "Express.js", "RESTful APIs", "RESTful API Design"]
    },
    {
      title: "Databases & ORM",
      skills: ["SQL", "Oracle", "MS SQL Server", "MongoDB"]
    },
    {
      title: "Microservices & Cloud",
      skills: ["Feign Client", "Eureka", "API Gateway", "Config Server", "Resilience4j", "Zipkin", "Docker", "Microservices Architecture"]
    },
    {
      title: "Development Tools & Practices",
      skills: [
        "Git",
        "GitHub",
        "Maven",
        "Postman",
        "Swagger/OpenAPI",
        "GitHub Copilot",
        "JWT Authentication",
        "CI/CD",
        "Agile/Scrum",
        "Code Reviews",
        "Technical Documentation",
        "OOP"
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Skills & Technologies
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Technologies and practices I work with
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((category, index) => (
            <div key={index} className="glass-card rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <Badge 
                    key={skill} 
                    variant="outline" 
                    className="glass-card border-white/30 text-white px-4 py-2 hover:bg-white/10 transition-colors"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SkillsSection;
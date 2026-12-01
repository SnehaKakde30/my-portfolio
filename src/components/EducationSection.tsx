import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

const EducationSection = () => {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      field: "Computer Science",
      year: "2024-2026",
      percentage: "2nd Year, 3rd Semester",
      institution: "Pursuing",
      location: "Maharashtra",
      status: "In Progress"
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      field: "Computer Science",
      year: "2024",
      percentage: "73%",
      institution: "Sardar Patel Mahavidyalaya",
      location: "Chandrapur, Maharashtra",
      status: "Completed"
    },
    {
      degree: "Intermediate (12th)",
      field: "Science", 
      year: "2021",
      percentage: "73%",
      institution: "Guru Nanak College Of Science",
      location: "Ballarpur",
      status: "Completed"
    }
  ];

  return (
    <section id="education" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Education
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            My academic journey in computer science and technology
          </p>
        </div>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <div key={index} className="glass-card rounded-xl p-8">
              <div className="grid lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-primary text-lg font-medium">
                        {edu.field}
                      </p>
                      <p className="text-white/80">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-white/70 ml-16">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-white">
                    <Calendar className="w-4 h-4" />
                    <span className="font-medium">{edu.year}</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-success">
                      {edu.percentage}
                    </div>
                    <Badge 
                      variant="outline" 
                      className="glass-card border-success/30 text-success bg-success/10"
                    >
                      {edu.status}
                    </Badge>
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

export default EducationSection;
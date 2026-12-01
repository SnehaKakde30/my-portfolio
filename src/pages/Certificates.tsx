import { useState } from "react";
import Navigation from "@/components/Navigation";
import FooterSection from "@/components/FooterSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Award, ExternalLink, CheckCircle } from "lucide-react";
import CertificatePreview, { Certificate } from "@/components/CertificatePreview";

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const certificates: Certificate[] = [
    {
      title: "AI for Beginners",
      issuer: "HP LIFE, HP Foundation",
      date: "June 27, 2026",
      status: "Completed",
      credentialId: "57056716-9712-48fc-9bec-31744789d16d",
      description: "Successfully completed the HP LIFE online course covering AI fundamentals, data in AI, business applications, and ethical considerations.",
      skills: ["Artificial Intelligence", "AI Fundamentals", "Data in AI", "Business Applications", "AI Ethics"],
      verifyLink: "https://www.life-global.org/",
      certificateImage: "/certificates/ai-for-beginners.png"
    },
    {
      title: "Java Full Stack Development Course",
      issuer: "Sathya Technologies, Hyderabad",
      duration: "6 months",
      status: "Completed",
      credentialId: "Not provided",
      description: "Completed a six-month Java Full Stack course at Sathya Technologies in Hyderabad, covering frontend, backend, databases, REST APIs, and software development fundamentals.",
      skills: ["Java", "Spring Boot", "Spring MVC", "REST APIs", "React.js", "JavaScript", "MySQL", "Data Structures", "Object-Oriented Programming", "Git"],
      verifyLink: "https://sathyatech.com/",
      recordType: "Course"
    },
    {
      title: "Battle of Brains",
      issuer: "Department of MCA, Suryodaya College of Engineering & Technology, Nagpur",
      date: "April 23, 2026",
      status: "Completed",
      credentialId: "Not provided",
      description: "Actively participated in the Battle of Brains event organized by the Department of MCA, Suryodaya College of Engineering & Technology, Nagpur.",
      skills: ["Problem Solving", "Knowledge Building", "Learning", "Participation"],
      verifyLink: "#",
      certificateImage: "/certificates/battle-of-brains.png"
    },
    {
      title: "Career Guidance Session",
      issuer: "Grad Guru Innovation (ISO-Certified Organization)",
      date: "April 1, 2026",
      status: "Completed",
      credentialId: "Not provided",
      description: "Participated in the Career Guidance Session webinar organized by Grad Guru Innovation, an ISO-certified organization.",
      skills: ["Career Planning", "Skill Development", "Professional Growth", "Webinar"],
      verifyLink: "https://spoken-tutorial.org/",
      certificateImage: "/certificates/career-guidance.png"
    },
    {
      title: "HTML Training",
      issuer: "Spoken Tutorial Project, IIT Bombay",
      date: "October 23, 2023",
      status: "Completed",
      credentialId: "33920010SS",
      description: "Successfully completed HTML training and the online examination through the Spoken Tutorial Project, IIT Bombay. Score: 50.00%.",
      skills: ["HTML", "Web Development", "HTML Fundamentals", "IIT Bombay", "Online Examination"],
      verifyLink: "#",
      certificateImage: "/certificates/html-training.png"
    },
    {
      title: "Introduction to HTML",
      issuer: "Simplilearn SkillUp",
      date: "May 10, 2024",
      status: "Completed",
      credentialId: "5202103",
      description: "Successfully completed the Introduction to HTML course on Simplilearn SkillUp.",
      skills: ["HTML", "Web Development"],
      verifyLink: "https://www.simplilearn.com/",
      certificateImage: "/certificates/simplilearn-html.png"
    },
  ];
  const certificateCount = certificates.filter((cert) => cert.certificateImage).length;
  const courseCount = certificates.filter((cert) => cert.recordType === "Course").length;

  return (
    <div className="gradient-bg">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Professional <span className="gradient-text">Certificates</span>
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
            Training completions and participation certificates from my learning journey.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="bg-white/10 text-white border-white/20">
              <Award className="w-4 h-4 mr-2" />
              {certificateCount} Certificates
            </Badge>
            <Badge variant="outline" className="text-white border-white/20">
              <CheckCircle className="w-4 h-4 mr-2" />
              {courseCount} Course{courseCount === 1 ? "" : "s"} listed
            </Badge>
          </div>
        </div>
      </section>

      {/* Certificates Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificates.map((cert, index) => (
              <Card key={index} className="glass-card border-white/20 floating-element hover:scale-105 transition-transform duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                    <Badge 
                      variant={cert.status === 'Active' ? 'default' : 'secondary'}
                      className={cert.status === 'Active' ? 'bg-success text-white' : ''}
                    >
                      {cert.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-white text-lg leading-tight">
                    {cert.title}
                  </CardTitle>
                  <div className="flex items-center text-white/60 text-sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    {cert.issuer} • {cert.duration ?? cert.date}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-white/80 text-sm">
                    {cert.description}
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="text-white font-medium text-sm">Skills Validated:</h4>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, skillIndex) => (
                        <Badge 
                          key={skillIndex} 
                          variant="outline" 
                          className="text-xs text-white/80 border-white/20 bg-white/5"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                    <div className="pt-4 border-t border-white/10">
                      <div className="flex flex-col gap-3 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
                        <span className="break-all">
                          {cert.recordType === "Course" ? "Course completed" : `ID: ${cert.credentialId}`}
                        </span>
                        {cert.certificateImage ? (
                          <button
                            type="button"
                            onClick={() => setSelectedCertificate(cert)}
                            className="flex shrink-0 items-center text-primary hover:text-primary/80 transition-colors"
                          >
                            Verify <ExternalLink className="w-3 h-3 ml-1" />
                          </button>
                        ) : (
                          <span>Certificate not provided</span>
                        )}
                      </div>
                    </div>

                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {selectedCertificate && (
        <CertificatePreview
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      )}

      {/* Additional Info */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="glass-card border-white/20">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-white">Continuous Learning</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-white/80 mb-6">
                I'm committed to staying current with the latest technologies and industry best practices. 
                All certifications are maintained through continuing education and hands-on experience.
              </p>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary mb-2">{certificateCount}</div>
                  <div className="text-white/80">Certificates attached</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-secondary mb-2">4+</div>
                  <div className="text-white/80">Years Experience</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent mb-2">20+</div>
                  <div className="text-white/80">Skills Validated</div>
                </div>
              </div>

            </CardContent>
          </Card>
        </div>
      </section>

      <FooterSection />
    </div>
  );
};

export default Certificates;
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Github, MapPin, Mail, Phone } from "lucide-react";

const HeroSection = () => {
  const techStack = ["Java", "Spring Boot", "React", "MySQL", "Microservices"];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8">
          <Badge variant="outline" className="glass-card border-white/30 text-white w-fit">
            ✨ Available for Work ⚡
          </Badge>

          <div className="space-y-4">
            <h1 className="text-6xl lg:text-7xl font-bold text-white leading-tight">
              Hi, I'm{" "}
              <span className="gradient-text block">
                Sneha Kakde
              </span>
            </h1>
            
            <div className="flex items-center gap-3 text-xl lg:text-2xl text-white">
              <span className="text-2xl">⚡</span>
              <span>Software Engineer</span>
              <span className="text-2xl">⚡</span>
            </div>
          </div>

          <div className="space-y-3 text-white/90 text-lg leading-relaxed max-w-2xl">
            <p className="flex items-start gap-3">
              <span className="text-xl shrink-0" aria-hidden="true">🚀</span>
              <span>
                Passionate about building <span className="font-semibold text-white">reliable, scalable applications</span> with Java, Spring Boot, and React.
              </span>
            </p>
            <p className="flex items-start gap-3">
              <span className="text-xl shrink-0" aria-hidden="true">⚡</span>
              <span>
                Focused on clean APIs, <span className="font-semibold text-white">microservices</span>, and intuitive experiences that make software easier to use.
              </span>
            </p>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card rounded-xl p-4 text-center text-white">
              <MapPin className="w-5 h-5 mx-auto mb-2 text-white/80" />
              <p className="font-medium">Chandrapur, MH</p>
            </div>
            <a
              href="mailto:snehakakde234@gmail.com"
              className="glass-card rounded-xl p-4 text-center text-white transition-colors hover:bg-white/15"
              aria-label="Email Sneha Kakde"
            >
              <Mail className="w-5 h-5 mx-auto mb-2 text-white/80" />
              <p className="mb-1 text-xs text-white/70">Email</p>
              <p className="break-all text-sm font-medium leading-snug">snehakakde234@gmail.com</p>
            </a>
            <div className="glass-card rounded-xl p-4 text-center text-white">
              <Phone className="w-5 h-5 mx-auto mb-2 text-white/80" />
              <p className="font-medium">•••• 6087</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="bg-success text-success-foreground shadow-lg shadow-emerald-950/20 transition-transform hover:-translate-y-0.5 hover:bg-success/90"
            >
              <a href="/SnehaKakdeResume.pdf" download="SnehaKakdeResume.pdf">
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="glass-card border-white/30 text-white shadow-lg shadow-indigo-950/10 transition-transform hover:-translate-y-0.5 hover:bg-white/20"
            >
              <a href="https://github.com/SnehaKakde30" target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4" />
                View GitHub
              </a>
            </Button>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-3">
            {techStack.map((tech) => (
              <Badge key={tech} variant="outline" className="glass-card border-white/30 text-white px-4 py-2">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* Right Side - Profile Circle */}
        <div className="relative flex items-center justify-center">
          <div className="relative">
            {/* Main Circle */}
            <div className="w-80 h-80 lg:w-96 lg:h-96 overflow-hidden rounded-full border border-white/30 shadow-2xl">
              <img
                src="/sneha-kakde.jpeg"
                alt="Sneha Kakde"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center floating-element">
              <span className="text-2xl">🎯</span>
            </div>
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-white rounded-full flex items-center justify-center floating-element" style={{ animationDelay: '2s' }}>
              <span className="text-2xl">💻</span>
            </div>
            <div className="absolute top-1/2 -right-8 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center floating-element" style={{ animationDelay: '4s' }}>
              <div className="w-2 h-2 bg-primary rounded-full"></div>
            </div>
            <div className="absolute top-1/4 -left-8 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center floating-element" style={{ animationDelay: '1s' }}>
              <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
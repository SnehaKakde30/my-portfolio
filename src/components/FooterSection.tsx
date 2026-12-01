import { Github, Linkedin, Twitter, Mail, ChevronUp, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const FooterSection = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-20 px-4 border-t border-white/10">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">
              <span className="gradient-text">Portfolio</span>
            </h3>
            <p className="text-white/80 text-sm leading-relaxed">
              Full-stack developer passionate about creating beautiful, functional web applications with modern technologies.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-primary/20 hover:text-primary transition-all duration-300">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-primary/20 hover:text-primary transition-all duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-primary/20 hover:text-primary transition-all duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-primary/20 hover:text-primary transition-all duration-300">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-white/80 hover:text-primary transition-colors duration-300">Home</a></li>
              <li><a href="/#skills" className="text-white/80 hover:text-primary transition-colors duration-300">Skills</a></li>
              <li><a href="/#projects" className="text-white/80 hover:text-primary transition-colors duration-300">Projects</a></li>
              <li><a href="/#education" className="text-white/80 hover:text-primary transition-colors duration-300">Education</a></li>
              <li><a href="/certificates" className="text-white/80 hover:text-primary transition-colors duration-300">Certificates</a></li>
              <li><a href="/contact" className="text-white/80 hover:text-primary transition-colors duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Services</h4>
            <ul className="space-y-2">
              <li className="text-white/80">Web Development</li>
              <li className="text-white/80">Mobile Apps</li>
              <li className="text-white/80">UI/UX Design</li>
              <li className="text-white/80">Cloud Solutions</li>
              <li className="text-white/80">Consulting</li>
              <li className="text-white/80">Maintenance</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Get In Touch</h4>
            <div className="space-y-3">
              <div className="text-white/80">
                <p className="text-sm">Phone</p>
                <p className="text-secondary">•••• 6087</p>
              </div>
              <div className="text-white/80">
                <p className="text-sm">GitHub</p>
                <a
                  className="text-primary hover:text-white transition-colors"
                  href="https://github.com/SnehaKakde30"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  SnehaKakde30
                </a>
              </div>
              <div className="text-white/80">
                <p className="text-sm">LinkedIn</p>
                <a
                  className="text-primary hover:text-white transition-colors"
                  href="https://www.linkedin.com/in/sneha-kakde-b29327312"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Sneha Kakde
                </a>
              </div>
              <div className="text-white/80">
                <p className="text-sm">Location</p>
                <p>Chandrapur, Maharashtra</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/60 text-sm mb-4 md:mb-0 flex items-center">
            © 2024 Portfolio. Made with <Heart className="w-4 h-4 mx-1 text-red-400" /> using React & TypeScript
          </p>
          
          <div className="flex items-center space-x-6">
            <a href="#" className="text-white/60 hover:text-white text-sm transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-white/60 hover:text-white text-sm transition-colors duration-300">
              Terms of Service
            </a>
            <Button
              onClick={scrollToTop}
              size="sm"
              className="bg-white/10 hover:bg-white/20 text-white border-white/20"
            >
              <ChevronUp className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
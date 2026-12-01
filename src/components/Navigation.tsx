import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a
          href="/"
          aria-label="Sneha Kakde, home"
          className="text-2xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(15,23,42,0.55)] transition-transform hover:scale-[1.03]"
        >
          Sneha Kakde<span className="ml-1.5 inline-block h-2 w-2 rounded-full bg-emerald-300 align-middle shadow-[0_0_10px_rgba(110,231,183,0.8)]" aria-hidden="true" />
        </a>
        
        <div className="hidden md:flex items-center space-x-8">
          <a href="/" className="text-white hover:text-white/80 transition-colors">
            Home
          </a>
          <a href="/#skills" className="text-white hover:text-white/80 transition-colors">
            Skills
          </a>
          <a href="/#projects" className="text-white hover:text-white/80 transition-colors">
            Projects
          </a>
          <a href="/#education" className="text-white hover:text-white/80 transition-colors">
            Education
          </a>
          <a href="/#certificates" className="text-white hover:text-white/80 transition-colors">
            Certificates
          </a>
          <a href="/#contact" className="text-white hover:text-white/80 transition-colors">
            Contact
          </a>
        </div>

        <Button variant="secondary" className="glass-card border-white/20 text-white hover:bg-white/20">
          <Download className="w-4 h-4 mr-2" />
          Resume
        </Button>
      </div>
    </nav>
  );
};

export default Navigation;
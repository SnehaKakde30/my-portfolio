import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, Github, Linkedin, MapPin, Phone } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 rounded-3xl border border-white/20 bg-white/5 p-8 backdrop-blur-lg md:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <Badge variant="outline" className="glass-card border-white/30 text-white">
              Available for opportunities
            </Badge>
            <h2 className="mt-6 text-4xl font-bold leading-tight text-white md:text-5xl">
              Let&apos;s build something <span className="gradient-text">meaningful.</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
              Have a role, project, or idea in mind? I&apos;d be happy to connect and hear more about it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="ghost" className="glass-card border-white/30 text-white hover:bg-white/20">
                <a href="https://github.com/SnehaKakde30" target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                  GitHub Profile
                </a>
              </Button>
              <Button asChild size="lg" variant="ghost" className="glass-card border-white/30 text-white hover:bg-white/20">
                <a href="https://www.linkedin.com/in/sneha-kakde-b29327312" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="glass-card rounded-2xl p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-secondary/20 text-secondary">
                <Phone className="h-6 w-6" />
              </div>
              <p className="text-sm text-white/60">Phone</p>
              <p className="mt-1 font-semibold text-white">•••• 6087</p>
              <p className="mt-4 text-sm text-white/60">Full number shared on request</p>
            </div>

            <Card className="glass-card border-white/20 bg-white/10 text-white">
              <CardContent className="p-6">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-white">
                  <MapPin className="h-6 w-6" />
                </div>
                <p className="text-sm text-white/60">Based in</p>
                <p className="mt-1 font-semibold text-white">Chandrapur, Maharashtra</p>
              </CardContent>
            </Card>

            <a
              href="https://github.com/SnehaKakde30"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group rounded-2xl p-4 transition-transform hover:-translate-y-1 sm:p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                    <Github className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-white/60">GitHub Profile</p>
                    <p className="mt-1 break-all font-semibold text-white">@SnehaKakde30</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/sneha-kakde-b29327312"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group rounded-2xl p-4 transition-transform hover:-translate-y-1 sm:p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                    <Linkedin className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-white/60">LinkedIn Profile</p>
                    <p className="mt-1 font-semibold text-white">Sneha Kakde</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

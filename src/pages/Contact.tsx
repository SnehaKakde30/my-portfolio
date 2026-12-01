import Navigation from "@/components/Navigation";
import FooterSection from "@/components/FooterSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Github, Linkedin, MapPin, Phone } from "lucide-react";

const Contact = () => {
  return (
    <div className="gradient-bg">
      <Navigation />

      <main>
        <section className="px-6 pb-24 pt-36">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 max-w-3xl">
              <Badge variant="outline" className="glass-card border-white/30 text-white">
                Available for opportunities
              </Badge>
              <h1 className="mt-6 text-5xl font-bold leading-tight text-white md:text-7xl">
                Let&apos;s build something <span className="gradient-text">meaningful.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
                Have a role, project, or idea in mind? I&apos;d be happy to connect and hear more about it.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="glass-card rounded-2xl p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-secondary/20 text-secondary">
                    <Phone className="h-6 w-6" />
                  </div>
                  <p className="text-sm text-white/60">Phone</p>
                  <p className="mt-1 font-semibold text-white">•••• 6087</p>
                  <p className="mt-4 text-sm text-white/60">Full number shared on request</p>
                </div>

                <div className="glass-card rounded-2xl p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-white">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <p className="text-sm text-white/60">Based in</p>
                  <p className="mt-1 font-semibold text-white">Chandrapur, Maharashtra</p>
                </div>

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

              <Card className="glass-card flex flex-col justify-center border-white/20 bg-white/10 p-2 text-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-2xl text-white">Let&apos;s connect</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-8 leading-relaxed text-white/75">
                    I&apos;m open to discussing software engineering opportunities and collaborative projects.
                    Connect with me on LinkedIn or explore my work on GitHub.
                  </p>
                  <div className="flex flex-wrap gap-3">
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
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  );
};

export default Contact;

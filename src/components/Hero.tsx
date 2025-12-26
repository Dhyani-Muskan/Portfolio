import { Github, Linkedin, ChevronDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        {/* Lighter overlay for brightness */}
        <div className="absolute inset-0 bg-background/50" />

        {/* FADE OUT at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-background" />
      </div>

      {/* Main Layout */}
      <div className="relative z-10 min-h-screen flex flex-col justify-between">
        
        {/* CENTER CONTENT */}
        <div className="flex flex-col items-center justify-center flex-1 text-center px-4 sm:px-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 animate-slide-up">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/90">
              Software Engineer | AI & Systems
            </span>
          </div>

          {/* Heading */}
          <h1
            className="text-7xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6 animate-slide-up max-w-5xl text-foreground"
            style={{ animationDelay: "0.1s" }}
          >
            I build intelligent systems to{" "}
            <span className="text-primary">
              solve real-world problems
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-lg sm:text-xl text-foreground/80 max-w-2xl mb-12 animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            Software Engineer with 2.8+ years of experience, specializing in{" "}
            <span className="text-foreground font-medium">
              C++, Python, and AI-driven applications
            </span>.
          </p>

          {/* CTA Buttons — BIGGER */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-5 animate-slide-up"
            style={{ animationDelay: "0.3s" }}
          >
            <Button
              size="lg"
              className="glow-box hover-glow px-10 py-6 text-lg font-semibold"
            >
              <a href="#projects">View Projects</a>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border border-border/60 px-10 py-6 text-lg font-semibold text-foreground"
            >
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>

          {/* SOCIAL LINKS */}
          <div
            className="flex items-center justify-center gap-4 mt-12 animate-slide-up"
            style={{ animationDelay: "0.4s" }}
          >
            <a
              href="https://github.com/Dhyani-Muskan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="p-3 rounded-full glass hover-glow transition-all hover:scale-110"
            >
              <Github className="w-5 h-5 text-foreground" />
            </a>

            <a
              href="https://www.linkedin.com/in/muskan-dhyani/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="p-3 rounded-full glass hover-glow transition-all hover:scale-110"
            >
              <Linkedin className="w-5 h-5 text-foreground" />
            </a>
          </div>
        </div>

        {/* SCROLL INDICATOR */}
        <div className="flex justify-center pb-6 animate-float">
          <ChevronDown className="w-6 h-6 text-foreground/60" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

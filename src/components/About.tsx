import { useEffect, useRef, useState } from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import SkillTag from './SkillTag';
import {
  Code, Database, Terminal, Workflow, FileCode, Palette,
  GitBranch, SquareCode, Box, RefreshCw, Beaker,
  Boxes, Server, FlaskConical, Table, LayoutGrid, Layers
} from "lucide-react";
import profileImg from "@/assets/profile.png";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const skills = [
    { icon: Code, label: 'C++', delay: 0 },
    { icon: Database, label: 'SQL', delay: 0.1 },
    { icon: Terminal, label: 'Bash Scripting', delay: 0.2 },
    { icon: Workflow, label: 'Python', delay: 0.3 },
    { icon: FileCode, label: 'HTML', delay: 0.4 },
    { icon: Palette, label: 'CSS', delay: 0.5 },
    { icon: GitBranch, label: 'Git', delay: 0.6 },
    { icon: SquareCode, label: 'VS Code', delay: 0.7 },
    { icon: Box, label: 'Docker', delay: 0.8 },
    { icon: RefreshCw, label: 'CI/CD', delay: 0.9 },
    { icon: Beaker, label: 'Testing', delay: 1.0 },
    { icon: Database, label: 'MySQL Workbench', delay: 1.1 },
    { icon: Boxes, label: 'Virtual Box', delay: 1.2 },
    { icon: Server, label: 'Linux', delay: 1.3 },
    { icon: FlaskConical, label: 'Flask', delay: 1.4 },
    { icon: Table, label: 'Pandas', delay: 1.5 },
    { icon: LayoutGrid, label: 'shadcn/ui', delay: 1.6 },
    { icon: Layers, label: 'Bootstrap', delay: 1.7 },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 md:py-32 relative overflow-hidden"
    >
      {/* BACKGROUND EFFECTS — FIX 1 APPLIED */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-purple-950/5 to-background pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2
          className={`font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          About <span className="text-gradient">Me</span>
        </h2>

        <div
          className={`h-1 w-32 bg-gradient-to-r from-primary to-purple-600 mx-auto mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}
        />

        <div className="grid md:grid-cols-5 gap-12 items-start mb-16">
          {/* TEXT + SKILLS */}
          <div className="md:col-span-3 space-y-6">
            <Card
              className={`p-6 glass-morphism border-primary/20 transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              <div className="space-y-4 text-lg">
                <p className="text-foreground leading-relaxed">
                  Hey there! I'm <span className="font-bold text-gradient">Muskan Dhyani</span>, software engineer who enjoys
                  building systems that are clean, efficient, and designed to scale. 
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  With 2+ years of industry experience, I’ve worked on production-grade applications where performance, reliability, and clarity of thought actually
                  matter—not just on paper, but in real-world impact.
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  My core strength lies in problem-solving. I approach challenges by breaking them down,
                  identifying the right data structures or system design patterns, and writing code that is both 
                  readable and maintainable. I’ve spent a significant amount of time strengthening my fundamentals 
                  in Data Structures & Algorithms, C++, Python, Linux, and system-level thinking, which allows me to 
                  move confidently between low-level logic and high-level design.
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  Currently, I’m deepening my expertise in Generative AI, exploring how modern models are built, optimized,
                  and applied to solve real problems. I enjoy learning fast, adapting faster, and staying curious about how 
                  technology evolves beyond buzzwords.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  What sets me apart is my ownership mindset—I don’t just write code, I think about why it exists, 
                  how it scales, and how it can be improved. I’m actively seeking opportunities where I can work on 
                  challenging problems, collaborate with strong engineering teams, and build products that push technical boundaries.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  If you’re looking for someone who values fundamentals, thinks long-term, and executes with intent—you’re in the right place.
                </p>
              </div>
            </Card>

            {/* TECH STACK */}
            <div
              className={`pt-4 transition-all duration-1000 delay-500 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              <h3 className="font-serif text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="text-gradient">Tech Stack</span>
                <span className="text-2xl">⚡</span>
              </h3>

              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <div
                    key={skill.label}
                    className={`transition-all duration-500 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: `${skill.delay + 0.5}s` }}
                  >
                    <SkillTag icon={skill.icon} label={skill.label} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AVATAR */}
          <div
            className={`md:col-span-2 flex justify-center transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="relative group">
              <div className="absolute -inset-8 bg-gradient-to-r from-primary via-purple-500 to-pink-500 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 animate-glow" />
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-purple-500 rounded-full blur-xl opacity-20 animate-pulse" />

              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-purple-600 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
                <Avatar className="h-64 w-64 border-4 border-primary/30 hover:border-primary/50 transition-all duration-500 hover:scale-105">
                  <AvatarImage src={profileImg} alt="Muskan Dhyani" className="object-cover object-top" />
                  <AvatarFallback className="text-4xl font-bold bg-gradient-to-br from-primary to-purple-600">
                    MD
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { Briefcase, ArrowRight } from "lucide-react";

interface Experience {
  year: string;
  title: string;
  company: string;
  description: string[];
  skills: string[];
}

export default function ExperienceRoadmap() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const roadmapRef = useRef<HTMLDivElement>(null);

  const experiences: Experience[] = [
    {
      year: "2019",
      title: "Communication Intern",
      company: "BHARAT SANCHAR NIGAM LIMITED",
      description:
        ["Brief overview about WAN and LAN connectivity technologies."],
      skills: ["Cross-Team Communication", "Network Protocol Awareness"],
    },
    {
      year: "2021",
      title: "Communication Intern",
      company: "POWERGRID",
      description:
        ["Developed knowledge of efficient, coordinated, and economical inter-state transmission line systems for reliable electricity flow from generation to consumption centers."],
      skills: ["Network Planning & Optimization", "Technical Communication"],
    },
    {
      year: "2022",
      title: "Software Engineer ",
      company: "HCL Tech",
      description: ["Test Automation And Execution, Issue Resolution And Troubleshooting, Version Control Management, Conflict Resolution, Tool Performance Tuning"],
      skills: ["C++", "Scripting", "Linux", "Git"],
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!roadmapRef.current) return;

      const rect = roadmapRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const visibleTop = Math.max(0, windowHeight - rect.top);
      const progress = Math.min(
        1,
        visibleTop / (rect.height + windowHeight)
      );

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="experience" className="relative py-20 bg-background">
      <div ref={roadmapRef} className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold flex items-center justify-center gap-2">
            <Briefcase className="h-8 w-8 md:h-10 md:w-10 text-primary" />
            <span className="text-gradient">Experience Roadmap</span>
          </h2>
        </div>

        <div className="relative">
          {/* Timeline background */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 transform md:-translate-x-1/2 bg-gradient-to-b from-primary via-purple-600 to-pink-500 opacity-30" />

          {/* Animated glow line */}
          <div
            className="absolute left-0 md:left-1/2 w-1 transform md:-translate-x-1/2 pointer-events-none"
            style={{
              top: 0,
              height: `${scrollProgress * 100}%`,
              background:
                "linear-gradient(to bottom, transparent, rgba(147,51,234,0.6), transparent)",
              boxShadow: "0 0 20px rgba(147,51,234,0.8)",
              transition: "height 0.1s ease-out",
              zIndex: 5,
            }}
          />

          {/* Experience items */}
          <div className="space-y-10">
            {experiences.map((exp, index) => {
              const dotProgress = (scrollProgress - index * 0.25) / 0.25;
              const isDotActive = dotProgress >= 0 && dotProgress <= 1;

              return (
                <div
                  key={exp.year}
                  className={`transition-all duration-700`}
                >
                  <div
                    className={`flex relative ${
                      index % 2 === 0
                        ? "md:flex-row"
                        : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Card */}
                    <div className="md:w-1/2 pb-8 md:pb-0">
                      <div className="group relative">
                        {/* Glow layer */}
                        <div
                          className="absolute -inset-0.5 rounded-lg blur transition duration-500"
                          style={{
                            background:
                              "linear-gradient(to right, #9333ea, #ec4899)",
                            opacity: isDotActive ? 0.7 : 0,
                          }}
                        />
                        <div className="relative bg-card rounded-lg p-5 border border-card-border hover-elevate">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <span className="text-sm font-bold text-primary">
                                {exp.year}
                              </span>
                              <h4 className="text-lg font-bold">
                                {exp.title}
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                {exp.company}
                              </p>
                            </div>
                            <ArrowRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>

                          <p className="text-sm text-muted-foreground mb-3">
                            {exp.description}
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {exp.skills.map((skill) => (
                              <span
                                key={skill}
                                className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Timeline dot */}
                    <div className="absolute left-0 md:left-1/2 top-1/2 transform -translate-y-1/2 md:-translate-x-1/2 pointer-events-none">
                      <div
                        className="w-4 h-4 bg-primary rounded-full border-4 border-background transition-all"
                        style={{
                          opacity: isDotActive ? 1 : 0.6,
                          transform: isDotActive
                            ? "scale(1.5)"
                            : "scale(1)",
                          boxShadow: isDotActive
                            ? "0 0 20px rgba(147,51,234,0.8), 0 0 40px rgba(147,51,234,0.4)"
                            : "none",
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


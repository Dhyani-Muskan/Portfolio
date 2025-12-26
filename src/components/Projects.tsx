import { ExternalLink, Github, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import projectSent from "@/assets/sentiment.png";

const projects = [
  {
    title: "Sentiment and Emotion Detector",
    description:
      "Built an end-to-end Emotion and Sentiment Analysis system that classifies user text into emotional states and sentiment polarity using NLP and deep learning techniques. The application processes raw text, performs preprocessing, and generates accurate emotional insights that can be applied to real-world user feedback and opinion analysis.",
    image: projectSent,
    tags: ["Python", "Flask", "Huggingface", "NLP"],
    code: "https://github.com/Dhyani-Muskan/sentiment-analysis",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-16 md:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold flex items-center justify-center gap-2">
            <span className="text-gradient">Things I've Built</span>
          </h2>
          <br />
          <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
            A collection of projects that range from "actually useful" to
            "seemed like a good idea at 2 AM"
          </p>
        </div>

        {/* 👇 WIDTH-CONSTRAINED GRID */}
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group relative glass rounded-2xl overflow-hidden hover-glow transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

                  {/* Overlay Actions */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        className="p-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    {project.code && (
                      <a
                        href={project.code}
                        className="p-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs border border-primary/30">
                        <Star className="w-3 h-3" />
                        Featured Project
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 font-display">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tech-badge">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;

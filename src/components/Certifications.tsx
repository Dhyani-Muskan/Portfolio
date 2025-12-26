import { ExternalLink } from "lucide-react";
import certGoogle from "@/assets/Hack2skill-Certificate.png";
import certMk from "@/assets/mcKinsey-certificate.png";
import certIbm from "@/assets/IBM-certificate.png";


const certifications = [
  {
    title: "Gen AI Exchange Program by Google Cloud",
    issuer: "Google",
    link: "https://certificate.hack2skill.com/user/genai16/2025H2S04GENAI-A1600005",
    image: certGoogle,
  },
  {
    title: "McKinsey.org Forward Program",
    issuer: "McKinsey.org",
    link: "https://www.credly.com/badges/50bd84eb-5ab4-4086-b25c-9ee9b25ce110/public_url",
    image: certMk,
  },
  {
    title: "Artificial Intelligence Essentials V2",
    issuer: "IBM",
    link: "hhttps://www.credly.com/badges/38d5d2ee-0957-43c8-aa83-66e0d09fa9ef/public_url",
    image: certIbm,
  },
  
];

const Certifications = () => {
  return (
    <section className="py-16 md:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold">
            <span className="text-gradient">
              Certifications & Achievements
            </span>
          </h2>
          <br />
          <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
            Industry-recognized credentials and professional achievements
          </p>
        </div>

        {/* Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {certifications.map((cert) => (
              <a
                key={cert.title}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative glass rounded-2xl overflow-hidden hover-glow transition-all duration-500 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  <ExternalLink className="absolute top-3 right-3 w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-semibold mb-1 font-display text-sm leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {cert.issuer}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;


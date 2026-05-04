import { Megaphone, BookOpen, Calendar, Palette, Eye, Lightbulb } from "lucide-react";

const services = [
  {
    icon: Megaphone,
    title: "Experiential Marketing",
    desc: "Create engaging brand experiences using creative storytelling and interactive technology.",
  },
  {
    icon: BookOpen,
    title: "Interactive Museums",
    desc: "Design modern museum experiences with interactive displays and digital exhibits.",
  },
  {
    icon: Calendar,
    title: "Events & Conferences",
    desc: "Enhance events with technology-driven solutions and immersive setups.",
  },
  {
    icon: Palette,
    title: "Brand Activations",
    desc: "Bring brands to life through innovative and engaging activations.",
  },
  {
    icon: Eye,
    title: "Immersive Exhibitions",
    desc: "Build multi-sensory exhibition experiences using modern tech.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Centers",
    desc: "Create spaces that showcase technology, ideas, and company vision.",
  },
];

export default function ServicesSection() {
  return (
    <section className="bg-dark-primary py-20 px-6">
      
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Our Services
        </h2>
        <p className="text-slate-text mt-2 text-sm md:text-base">
          What we offer to our clients
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <div
              key={i}
              className="bg-dark-secondary border border-card rounded-lg p-5"
            >
              <div className="mb-3 text-blue">
                <Icon size={22} />
              </div>

              <h3 className="text-white font-semibold text-lg mb-2">
                {service.title}
              </h3>

              <p className="text-slate-text text-sm">
                {service.desc}
              </p>
            </div>
          );
        })}
      </div>

    </section>
  );
}
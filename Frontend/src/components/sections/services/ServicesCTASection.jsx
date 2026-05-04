import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ServicesCTASection() {
  return (
    <section className="bg-dark-secondary py-20 px-6 text-center">
      
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        Ready to Create Something Extraordinary?
      </h2>

      <p className="text-slate-text text-sm md:text-base mb-6 max-w-xl mx-auto">
        Let’s discuss how our services can help you build better experiences.
      </p>

      <Link
        to="/contacts"
        className="inline-flex items-center gap-2 px-6 py-3 bg-blue text-dark-primary rounded-md text-sm font-semibold"
      >
        Get in Touch <ArrowRight size={16} />
      </Link>

    </section>
  );
}
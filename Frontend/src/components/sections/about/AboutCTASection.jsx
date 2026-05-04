import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function AboutCTASection() {
  return (
    <section className="bg-dark-primary py-24 px-8">
      <div className="max-w-3xl mx-auto text-center">

        <h2 className="font-black text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
          Ready to Build Your Own{" "}
          <span className="text-blue">
            Experience UI
            <br />
            Project
          </span>
          ?
        </h2>

        <p className="text-slate-text text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          This project demonstrates a modern React + Tailwind UI system with reusable components and responsive design.
        </p>

        <Link
          to="/contacts"
          className="inline-flex items-center gap-2 px-10 py-4 bg-blue hover:bg-blue-light text-dark-primary font-bold rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(13,162,231,0.45)] no-underline text-base"
        >
          Start Project <ArrowRight size={18} />
        </Link>

      </div>
    </section>
  );
}
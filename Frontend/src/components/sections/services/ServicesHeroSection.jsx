import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Bg from "../../../public/bg04.jpg";


export default function ServicesHeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center text-center px-6 overflow-hidden">

      {/* Background Image */}
      <img
        src={Bg}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 -z-10" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl">

        <p className="text-blue text-xs font-semibold mb-3">
          WHAT WE DO
        </p>

        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
          We Build Modern UI Experiences
        </h1>

        <p className="text-gray-300 text-sm md:text-base mb-6">
          A simple React project showcasing components, routing, and responsive layouts using Tailwind CSS.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3">

          <Link
            to="/contacts"
            className="px-6 py-3 bg-blue text-black rounded-md text-sm font-semibold flex items-center justify-center gap-2"
          >
            Start Project <ArrowRight size={16} />
          </Link>

          <Link
            to="/products"
            className="px-6 py-3 border border-white text-white rounded-md text-sm font-semibold flex items-center justify-center gap-2"
          >
            View Work <ArrowRight size={16} />
          </Link>

        </div>

      </div>
    </section>
  );
}
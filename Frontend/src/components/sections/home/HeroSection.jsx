import bg01 from "../../../public/bg01.jpg"
import { useState, useEffect } from "react";

const words = ["Immersive", "Innovative", "Modern"];

export default function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-6 bg-dark-primary">

      {/* Background */}
      <img
        src={bg01}
        alt="bg"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 max-w-2xl">

        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
          We Build{" "}
          <span className="text-blue">{words[index]}</span>
          <br />
          Tech Experiences
        </h1>

        <p className="text-gray-300 mb-6 text-sm md:text-base">
          A simple React project showing components, routing and UI using Tailwind CSS.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#products"
            className="px-6 py-3 bg-blue text-black rounded-md text-sm font-semibold"
          >
            Explore
          </a>

          <a
            href="#contact"
            className="px-6 py-3 border border-white text-white rounded-md text-sm font-semibold"
          >
            Contact
          </a>
        </div>

      </div>
    </section>
  );
}
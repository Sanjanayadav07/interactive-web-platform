import { ArrowRight } from "lucide-react";

export default function RentalsCTASection() {
  return (
    <section className="py-16 px-6 bg-dark-secondary text-center">
      
      <div className="max-w-xl mx-auto">

        <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
          Need a Custom Rental Package?
        </h2>

        <p className="text-gray-400 text-sm md:text-base mb-6">
          Tell us your requirements and we’ll suggest the best setup for your event.
        </p>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue text-black rounded font-semibold"
        >
          Get in Touch <ArrowRight size={16} />
        </a>

      </div>

    </section>
  );
}
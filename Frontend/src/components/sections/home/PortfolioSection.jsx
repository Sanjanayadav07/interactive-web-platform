import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const items = [
  { tag: "Experience Centres", title: "Bosch Experience Centre" },
  { tag: "Brand Activations", title: "Samsung Galaxy Activation" },
  { tag: "Exhibitions", title: "GITEX Technology Week" },
  { tag: "Museums", title: "Science City Museum" },
];

export default function PortfolioSection() {
  const [index, setIndex] = useState(0);

  const prev = () => {
    setIndex((index - 1 + items.length) % items.length);
  };

  const next = () => {
    setIndex((index + 1) % items.length);
  };

  const current = items[index];

  return (
    <section className="py-16 px-6 bg-dark-secondary">
      <div className="max-w-4xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-2xl md:text-4xl font-bold text-white mb-8">
          Our Portfolio
        </h2>

        {/* Card */}
        <div className="bg-dark-card border rounded-lg p-8 mb-6">
          <p className="text-blue text-sm mb-2">{current.tag}</p>
          <h3 className="text-xl md:text-2xl font-semibold text-white">
            {current.title}
          </h3>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mb-4">
          <button onClick={prev} className="p-2 border rounded">
            <ChevronLeft />
          </button>

          <button onClick={next} className="p-2 border rounded">
            <ChevronRight />
          </button>
        </div>

        {/* Counter */}
        <p className="text-gray-400 text-sm">
          {index + 1} / {items.length}
        </p>

      </div>
    </section>
  );
}
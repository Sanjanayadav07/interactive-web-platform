import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { expertiseItems } from "../../../data/expertiseData";

export default function ExpertiseSection() {
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const current = expertiseItems[active];

  return (
    <section className="py-16 px-6 bg-dark-primary">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-blue text-xs font-semibold mb-2">
            OUR EXPERTISE
          </p>
          <h2 className="text-3xl font-bold text-white">
            What We Do
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {expertiseItems.map((item, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`px-4 py-2 rounded-md text-sm border transition ${
                active === i
                  ? "bg-blue text-black border-blue"
                  : "text-white border-gray-600"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="text-center">
          <h3 className="text-xl font-semibold text-white mb-3">
            {current.label}
          </h3>

          <p className="text-gray-400 text-sm max-w-xl mx-auto mb-6">
            {current.description}
          </p>

          <button
            onClick={() => navigate(`/expertise/${current.slug}`)}
            className="inline-flex items-center gap-2 px-5 py-2 bg-blue text-black rounded-md text-sm font-semibold"
          >
            Explore <ArrowRight size={14} />
          </button>
        </div>

      </div>
    </section>
  );
}
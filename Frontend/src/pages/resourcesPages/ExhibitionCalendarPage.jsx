import { useState } from "react";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

const TABS = ["Tradeshows UAE", "Tradeshows KSA", "Tradeshows India"];

const tradeshows = {
  "Tradeshows UAE": [
    {
      name: "GITEX Technology Week",
      dates: "14th–18th October 2025",
      location: "Dubai World Trade Centre, Dubai",
      description: "Largest tech event in the Middle East showcasing immersive tech.",
    },
  ],
  "Tradeshows KSA": [
    {
      name: "LEAP Tech Conference",
      dates: "9th-12th February 2026",
      location: "Riyadh",
      description: "Saudi Arabia’s flagship innovation event.",
    },
  ],
  "Tradeshows India": [
    {
      name: "IndiaSoft",
      dates: "23rd–26th March 2026",
      location: "New Delhi",
      description: "Global IT & software expo.",
    },
  ],
};

export default function ExhibitionCalendarPage() {
  const [activeTab, setActiveTab] = useState("Tradeshows India");
  const shows = tradeshows[activeTab];

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-dark-primary pt-28 pb-14 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Exhibition <span className="text-blue">Calendar</span>
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
          Explore upcoming tradeshows where we showcase our technology.
        </p>
      </section>

      {/* Tabs + Cards */}
      <section className="bg-dark-primary px-6 pb-20">
        <div className="max-w-4xl mx-auto">

          {/* Tabs */}
          <div className="flex justify-center gap-3 flex-wrap mb-10">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-sm transition-all ${
                  activeTab === tab
                    ? "bg-blue text-black"
                    : "bg-dark-card text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Cards */}
          <div className="flex flex-col gap-5">
            {shows.map((show, i) => (
              <div
                key={i}
                className="bg-dark-card border border-gray-700 rounded-xl p-5 hover:border-blue transition-all duration-200 hover:shadow-md"
              >
                {/* Top line accent */}
                <div className="h-[2px] w-10 bg-blue mb-4" />

                <h3 className="text-white font-semibold text-lg mb-2">
                  {show.name}
                </h3>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {show.dates}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} /> {show.location}
                  </span>
                </div>

                <p className="text-gray-400 text-sm mb-4">
                  {show.description}
                </p>

                <a
                  href="#"
                  className="text-blue text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
                >
                  View details <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}
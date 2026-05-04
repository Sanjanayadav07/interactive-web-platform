import { useState } from "react";
import Bg from "../../../public/bg01.jpg";
export default function RentalsHeroSection({ onSearch, onFilter, activeFilter }) {
  const [query, setQuery] = useState("");

  const categories = ["All", "Displays", "AR & VR", "Interactive"];

  const handleSearch = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <section className="relative py-16 px-6 text-center overflow-hidden">

      {/* Background Image */}
      <img
        src={Bg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto">

        {/* Heading */}
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Technology Rentals
        </h1>

        <p className="text-gray-300 text-sm md:text-base mb-6">
          Browse and search different rental solutions.
        </p>

        {/* Search */}
        <input
          type="text"
          placeholder="Search..."
          value={query}
          onChange={handleSearch}
          className="w-full mb-4 p-2 rounded bg-dark-secondary border text-white"
        />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onFilter(cat)}
              className={`px-4 py-1 rounded text-sm ${
                activeFilter === cat
                  ? "bg-blue text-black"
                  : "bg-dark-card text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
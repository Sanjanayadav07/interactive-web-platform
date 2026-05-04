import { useState } from "react";

export default function RentalsHeroSection({ onSearch, onFilter, activeFilter }) {
  const [query, setQuery] = useState("");

  const categories = ["All", "Displays", "AR & VR", "Interactive"];

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  return (
    <section className="py-16 px-6 bg-dark-primary text-center">
      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Technology Rentals
        </h1>

        <p className="text-gray-400 text-sm md:text-base mb-6">
          Browse and search different rental solutions.
        </p>

        {/* Search */}
        <input
          type="text"
          placeholder="Search rentals..."
          value={query}
          onChange={handleSearch}
          className="w-full mb-4 p-3 rounded bg-dark-secondary border border-gray-600 text-white outline-none"
        />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onFilter(cat)}
              className={`px-4 py-1.5 rounded text-sm font-medium ${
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
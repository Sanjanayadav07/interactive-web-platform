import { useState } from "react";
import { MapPin, Briefcase, Users, Clock, ArrowRight } from "lucide-react";
const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    location: "Remote",
    type: "Full-time",
    vacancies: "2 Openings",
    posted: "2 days ago",
    description: "Build modern UI using React and Tailwind.",
    responsibilities: [
      "Develop responsive UI",
      "Work with APIs",
      "Collaborate with team",
    ],
    requirements: [
      "Strong React knowledge",
      "Good CSS skills",
      "Basic Git understanding",
    ],
  },
  {
    id: 2,
    title: "UI/UX Designer",
    location: "Delhi",
    type: "Full-time",
    vacancies: "1 Opening",
    posted: "5 days ago",
    description: "Design intuitive and engaging user experiences.",
    responsibilities: [
      "Create wireframes",
      "Design UI screens",
      "User research",
    ],
    requirements: [
      "Figma knowledge",
      "Design sense",
      "Portfolio required",
    ],
  },
];


export default function CareersPage() {
  const [openJobId, setOpenJobId] = useState(null);

  return (
    <section className="bg-gray-900 text-white py-16 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Join Our Team
          </h1>
          <p className="text-gray-400">
            Explore opportunities and grow with us.
          </p>
        </div>

        {/* Job Cards */}
        <div className="space-y-5">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-gray-800 border border-gray-700 rounded-xl p-6 hover:border-blue-400 transition"
            >
              {/* Top */}
              <div className="flex flex-col md:flex-row md:justify-between gap-4">

                {/* Left */}
                <div>
                  <h3 className="text-xl font-semibold mb-2">{job.title}</h3>

                  <div className="flex flex-wrap gap-3 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase size={14} /> {job.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={14} /> {job.vacancies}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} /> {job.posted}
                    </span>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      setOpenJobId(openJobId === job.id ? null : job.id)
                    }
                    className="px-4 py-2 border border-gray-600 rounded-md text-sm hover:border-blue-400"
                  >
                    {openJobId === job.id ? "Hide" : "Details"}
                  </button>

                  <a
                    href="mailto:hello@crossworksdi.com"
                    className="px-4 py-2 bg-blue-500 text-black rounded-md text-sm font-semibold"
                  >
                    Apply
                  </a>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm mt-3">
                {job.description}
              </p>

              {/* Expand */}
              {openJobId === job.id && (
                <div className="mt-4 pt-4 border-t border-gray-700">
                  
                  {/* Responsibilities */}
                  <h4 className="font-semibold mb-2">Responsibilities</h4>
                  <ul className="text-sm text-gray-400 mb-4 space-y-1">
                    {job.responsibilities.map((r, i) => (
                      <li key={i} className="flex gap-2">
                        <ArrowRight size={14} /> {r}
                      </li>
                    ))}
                  </ul>

                  {/* Requirements */}
                  <h4 className="font-semibold mb-2">Requirements</h4>
                  <ul className="text-sm text-gray-400 space-y-1">
                    {job.requirements.map((r, i) => (
                      <li key={i} className="flex gap-2">
                        <ArrowRight size={14} /> {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
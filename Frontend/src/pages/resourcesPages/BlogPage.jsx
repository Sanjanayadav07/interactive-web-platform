import { useState } from "react";
import { Calendar, Clock, ArrowRight, Bookmark } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import img1 from "../../public/BuildInnovate.jpg";
import img2 from "../../public/Collaborate.jpg";
import img3 from "../../public/DemoDay.jpg";
import img4 from "../../public/LearnGrow.jpg";
import img5 from "../../public/TechExploration.jpg";
import img6 from "../../public/WorkMode.jpg";

const CATEGORIES = ["All", "Technology", "Design", "Events", "Industry"];

const posts = [
  {
    id: 1,
    title: "The Future of Immersive Brand Experiences in 2026",
    excerpt: "How brands are using spatial computing, LED environments, and generative AI to create never-before-seen consumer touchpoints.",
    category: "Technology",
    date: "3 March 2026",
    readTime: "5 min read",
    image: img1,
    featured: true,
  },
  {
    id: 2,
    title: "Designing for Emotion: What Makes an Exhibition Unforgettable",
    excerpt: "Our design team breaks down the psychology behind immersive space design and how we engineer emotional journeys.",
    category: "Design",
    date: "18 February 2026",
    readTime: "7 min read",
    image: img2,
    featured: false,
  },
  {
    id: 3,
    title: "Behind the Scenes: Building the Bosch Experience Centre",
    excerpt: "A deep dive into how we delivered one of India's most technically complex brand experience spaces in under 90 days.",
    category: "Industry",
    date: "5 February 2026",
    readTime: "9 min read",
    image: img3,
    featured: false,
  },
  {
    id: 4,
    title: "Projection Mapping at Scale: Lessons From GITEX 2025",
    excerpt: "Key technical and creative takeaways from running a 180° projection-mapped dome at the Middle East's biggest tech show.",
    category: "Technology",
    date: "29 January 2026",
    readTime: "6 min read",
    image: img4,
    featured: false,
  },
  {
    id: 5,
    title: "How Event Technology Is Reshaping Corporate Conferences",
    excerpt: "Interactive walls, real-time data visualisation, and audience engagement tools are redefining what a conference can be.",
    category: "Events",
    date: "10 January 2026",
    readTime: "4 min read",
    image: img5,
    featured: false,
  },
  {
    id: 6,
    title: "Our Sustainability Pledge: Green Experiential Installations",
    excerpt: "From low-power LED rigs to reusable modular structures, here is how Crossworks is building more sustainably.",
    category: "Industry",
    date: "22 December 2025",
    readTime: "5 min read",
    image: img6,
    featured: false,
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const featured = posts.find((p) => p.featured);

  const filtered =
    activeCategory === "All"
      ? posts.filter((p) => !p.featured)
      : posts.filter((p) => p.category === activeCategory && !p.featured);

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-dark-primary text-center pt-24 pb-10">
        <h1 className="text-4xl text-white font-bold">
          Our <span className="text-blue">Blog</span>
        </h1>
        <p className="text-slate-text mt-3">
          Insights and stories from our work.
        </p>
      </section>

      {/* Content */}
      <section className="bg-dark-primary px-6 pb-20">
        {/* Categories */}
        <div className="flex gap-2 justify-center mb-10 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 border rounded ${
                activeCategory === cat
                  ? "bg-blue text-black"
                  : "text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured */}
        {activeCategory === "All" && featured && (
          <div className="border p-6 mb-8 bg-dark-card">
            <span className="text-xs bg-blue text-black px-2 py-1 rounded">
              Featured
            </span>
            <h2 className="text-xl text-white mt-3">
              {featured.title}
            </h2>
            <p className="text-slate-text mt-2">
              {featured.excerpt}
            </p>
            <div className="text-sm text-slate-muted mt-2">
              <Calendar size={12} /> {featured.date} |{" "}
              <Clock size={12} /> {featured.readTime}
            </div>
          </div>
        )}

        {/* Posts */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((post) => (
            <div key={post.id} className="border p-4 bg-dark-card">
              <h3 className="text-white">{post.title}</h3>
              <p className="text-slate-text text-sm mt-2">
                {post.excerpt}
              </p>
              <div className="text-xs text-slate-muted mt-2">
                {post.date} | {post.readTime}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-slate-muted mt-10">
            No posts found
          </p>
        )}
      </section>

      <Footer />
    </>
  );
}
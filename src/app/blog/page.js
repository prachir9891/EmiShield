import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, BookOpen } from "lucide-react";
import BlogCard from "../../components/BlogCard";
import { BLOG_POSTS } from "../../data/siteData";

export default function BlogListPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(BLOG_POSTS.map((p) => p.category))];

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchCat = category === "All" || post.category === category;
      const matchQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, category]);

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Header */}
      <section className="relative bg-shield-gradient text-white py-14 sm:py-20 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-dark-grid opacity-70" />
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-4"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 border border-white/15 text-[#FFA726]">
            <BookOpen className="w-4 h-4" />
            EMI Shield Knowledge Hub
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Guides, Playbooks &amp;{" "}
            <span className="text-light-gradient">Recovery Insights</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-lg">
            Practical frameworks for Indian mobile retailers, regional smartphone distributors, and NBFC lending teams scaling EMI sales safely.
          </p>
        </motion.div>
      </section>

      {/* Filter & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-7 relative z-20">
        <div className="rounded-2xl bg-white p-4 sm:p-5 border border-slate-200 shadow-xl flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  category === cat
                    ? "bg-[#061A40] text-white shadow"
                    : "bg-slate-100 text-[#061A40] hover:bg-[#0077E6]/10 hover:text-[#0077E6]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search playbooks & guides..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0077E6]/40 focus:border-[#0077E6]"
            />
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6">
        {filteredPosts.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-10 sm:p-12 text-center">
            <p className="text-lg font-bold text-[#061A40]">No matching articles found</p>
            <p className="text-sm text-slate-500 mt-1">
              Try clearing your search filter or selecting “All”.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            <BlogCard post={filteredPosts[0]} featured index={0} />
            {filteredPosts.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.slice(1).map((post, idx) => (
                  <BlogCard key={post.slug} post={post} index={idx + 1} />
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, Calendar, User, Sparkles, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "../../../data/siteData";
import BlogCard from "../../../components/BlogCard";
import Tilt3DCard from "../../../components/Tilt3DCard";

export default function BlogDetailPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
        <h1 className="text-3xl font-extrabold text-[#061A40]">Article Not Found</h1>
        <p className="text-slate-600">
          The guide you’re looking for may have been moved or updated.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#061A40] text-white text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Knowledge Hub
        </Link>
      </div>
    );
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="bg-[#F8FAFC]">
      {/* Article Header */}
      <section className="relative bg-shield-gradient text-white py-14 sm:py-20 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-dark-grid opacity-70" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 space-y-5">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7CC4FF] hover:text-[#FFA726] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All Knowledge Hub Articles
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0077E6]/30 text-[#7CC4FF] border border-[#0077E6]/40">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#FF8C00] text-white">
              <Sparkles className="w-3.5 h-3.5" />
              {post.metricsHighlight}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            {post.title}
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300 border-t border-white/15">
            <span className="inline-flex items-center gap-2">
              <User className="w-4 h-4 text-[#FF8C00]" />
              <strong className="text-white">{post.author}</strong> — {post.authorRole}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#7CC4FF]" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#FF8C00]" />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="py-10 sm:py-14 max-w-4xl mx-auto px-4 sm:px-6">
        <article className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-11 shadow-xl space-y-7 sm:space-y-8">
          {post.sections.map((sec, idx) => (
            <div key={sec.heading} className="space-y-3">
              <div className="flex items-start sm:items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-[#061A40] text-[#FFA726] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                  0{idx + 1}
                </span>
                <h2 className="text-lg sm:text-2xl font-extrabold text-[#061A40]">
                  {sec.heading}
                </h2>
              </div>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base sm:pl-10">
                {sec.body}
              </p>
            </div>
          ))}

          {/* Embedded Partner Callout */}
          <Tilt3DCard
            maxTilt={5}
            accent="amber"
            className="mt-8 sm:mt-10 rounded-2xl bg-shield-gradient text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FFA726]">
                Deploy Safe EMI Locker
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold mt-1">
                Put This Playbook Into Action at Your Store
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                Get free trial EMI keys and a 10-minute walkthrough from our Bengaluru team.
              </p>
            </div>
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-[#FF8C00] to-[#E67300] text-white shrink-0 shadow-lg hover:brightness-110 transition"
            >
              Get Trial Keys
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Tilt3DCard>
        </article>
      </section>

      {/* Related Guides */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 border-t border-slate-200">
        <h2 className="text-2xl font-extrabold text-[#061A40] mb-6">
          More Guides from EMI Shield
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {related.map((item) => (
            <BlogCard key={item.slug} post={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

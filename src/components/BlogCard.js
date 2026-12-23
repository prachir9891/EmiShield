import { Link } from "react-router-dom";
import { ArrowRight, Clock, User, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Tilt3DCard from "./Tilt3DCard";

export default function BlogCard({ post, featured = false, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.28) }}
      className="h-full"
    >
      <Tilt3DCard
        maxTilt={7}
        accent="gradient"
        className={`group h-full rounded-2xl bg-white border border-slate-200/90 hover:border-[#0077E6]/50 transition-all duration-300 flex flex-col ${
          featured ? "lg:flex-row" : ""
        }`}
      >
        {/* Visual 3D Cover Header */}
        <div
          className={`relative bg-shield-gradient p-6 sm:p-7 flex flex-col justify-between overflow-hidden ${
            featured ? "lg:w-5/12 min-h-[230px] lg:min-h-[290px]" : "min-h-[185px]"
          }`}
        >
          {/* Animated orbital rings */}
          <div
            aria-hidden="true"
            className="absolute -right-12 -top-12 w-44 h-44 rounded-full border-2 border-[#0077E6]/35 group-hover:scale-110 transition-transform duration-500"
          />
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-8 w-36 h-36 rounded-full border border-[#FF8C00]/55 group-hover:rotate-45 transition-transform duration-700"
          />
          <div
            aria-hidden="true"
            className="absolute -left-10 -bottom-10 w-36 h-36 rounded-full bg-[#0077E6]/20 blur-2xl"
          />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#0077E6]/25 text-[#7CC4FF] border border-[#0077E6]/40 backdrop-blur-sm">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r from-[#FF8C00] to-[#E67300] text-white shadow-md">
              <Sparkles className="w-3 h-3" />
              {post.metricsHighlight}
            </span>
          </div>

          <div className="relative z-10 mt-6">
            <span className="text-[11px] uppercase tracking-widest text-slate-300/85 font-semibold">
              {post.coverTag}
            </span>
            <div className="mt-1.5 h-1 w-14 rounded-full bg-gradient-to-r from-[#0077E6] to-[#FF8C00] group-hover:w-28 transition-all duration-300" />
          </div>
        </div>

        {/* Card Content */}
        <div
          className={`p-5 sm:p-6 flex flex-col justify-between flex-1 ${
            featured ? "lg:p-8" : ""
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-500 font-medium mb-3">
              <span>{post.date}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0077E6]/8 text-[#0077E6] font-semibold">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>

            <h3
              className={`font-extrabold text-[#061A40] group-hover:text-[#0077E6] transition-colors leading-snug ${
                featured ? "text-xl sm:text-2xl lg:text-3xl" : "text-lg"
              }`}
            >
              <Link to={`/blog/${post.slug}`} className="focus:outline-none">
                {post.title}
              </Link>
            </h3>

            <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
              {post.excerpt}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-slate-600">
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#061A40] to-[#0077E6] text-white flex items-center justify-center font-bold shadow-sm">
                <User className="w-3.5 h-3.5 text-[#FFA726]" />
              </span>
              <div>
                <p className="font-bold text-[#061A40]">{post.author}</p>
                <p className="text-[11px] text-slate-500">{post.authorRole}</p>
              </div>
            </div>

            <Link
              to={`/blog/${post.slug}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FF8C00]/10 text-xs sm:text-sm font-bold text-[#E67300] hover:bg-[#FF8C00] hover:text-white transition-all"
            >
              Read Guide
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </Tilt3DCard>
    </motion.div>
  );
}

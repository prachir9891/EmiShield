import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Layers,
  Zap,
  BellRing,
  Lock,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Building2,
  Store,
  Landmark,
  UserCheck,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import HeroSection from "../components/HeroSection";
import Tilt3DCard from "../components/Tilt3DCard";
import BlogCard from "../components/BlogCard";
import {
  KEY_METRICS,
  AUDIENCE_SEGMENTS,
  CORE_CAPABILITIES,
  BLOG_POSTS,
  FAQS,
} from "../data/siteData";

const AUDIENCE_ICONS = {
  distributors: Building2,
  retailers: Store,
  lenders: Landmark,
  customers: UserCheck,
};

const CAPABILITY_ICONS = [Layers, Zap, BellRing, Lock, BarChart3, ShieldCheck];

export default function HomePage() {
  const [selectedAudience, setSelectedAudience] = useState(AUDIENCE_SEGMENTS[0].id);
  const [openFaq, setOpenFaq] = useState(0);

  const activeAudience =
    AUDIENCE_SEGMENTS.find((a) => a.id === selectedAudience) || AUDIENCE_SEGMENTS[0];

  return (
    <div className="bg-[#F8FAFC]">
      {/* 1. Interactive 3D Hero */}
      <HeroSection />

      {/* 2. Floating 3D Key Metrics Ribbon */}
      <section className="relative z-20 -mt-8 sm:-mt-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {KEY_METRICS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08 }}
            >
              <Tilt3DCard
                maxTilt={9}
                accent={item.accent === "amber" ? "amber" : "cobalt"}
                className="h-full rounded-2xl bg-white p-5 sm:p-6 border border-slate-200/90"
              >
                <p className="text-2xl sm:text-3xl font-extrabold text-[#061A40] tracking-tight">
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                  {item.label}
                </p>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Who EMI Shield Serves — Interactive 4-Audience Switcher */}
      <section className="py-16 sm:py-20 bg-tech-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0077E6]/10 text-[#0077E6] border border-[#0077E6]/20">
              <Sparkles className="w-3.5 h-3.5 text-[#FF8C00]" />
              One Connected Ecosystem
            </span>
            <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-[#061A40] tracking-tight">
              Built for Every Role in Smartphone Financing
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-lg">
              From regional distributors allocating thousands of keys to neighborhood retailers and NBFC lenders, EMI Shield keeps every stakeholder aligned.
            </p>
          </div>

          {/* Interactive Role Selector Tabs */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-2.5 sm:gap-3 mb-8 sm:mb-10">
            {AUDIENCE_SEGMENTS.map((seg) => {
              const Icon = AUDIENCE_ICONS[seg.id];
              const isSelected = seg.id === selectedAudience;
              return (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => setSelectedAudience(seg.id)}
                  className={`inline-flex items-center justify-center sm:justify-start gap-2 px-3.5 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#061A40] text-white shadow-[0_12px_28px_-8px_rgba(6,26,64,0.45)] scale-[1.02]"
                      : "bg-white text-[#061A40] border border-slate-200 hover:border-[#0077E6]/50 hover:text-[#0077E6]"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? "text-[#FF8C00]" : "text-[#0077E6]"
                    }`}
                  />
                  <span className="truncate">{seg.badge}</span>
                </button>
              );
            })}
          </div>

          {/* Active Audience 3D Spotlight Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeAudience.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Tilt3DCard
                maxTilt={5}
                accent="gradient"
                className="rounded-3xl bg-white border border-slate-200 overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-7 p-6 sm:p-10 space-y-4 sm:space-y-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#FF8C00]/12 text-[#E67300]">
                      {activeAudience.badge}
                    </div>
                    <h3 className="text-xl sm:text-3xl font-extrabold text-[#061A40]">
                      {activeAudience.title}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold text-[#0077E6]">
                      {activeAudience.subtitle}
                    </p>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {activeAudience.description}
                    </p>

                    <ul className="space-y-2.5 sm:space-y-3 pt-1">
                      {activeAudience.highlights.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#061A40]"
                        >
                          <CheckCircle2 className="w-5 h-5 text-[#FF8C00] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 flex flex-col sm:flex-row flex-wrap gap-3">
                      <Link
                        to={`/services#${activeAudience.id}`}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#0077E6] hover:bg-[#0066CC] shadow-lg transition-all"
                      >
                        Explore {activeAudience.badge} Workflow
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to="/contact"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-[#061A40] border border-slate-200 hover:border-[#FF8C00] hover:text-[#E67300] transition-all"
                      >
                        Request Pricing &amp; Keys
                      </Link>
                    </div>
                  </div>

                  {/* Right 3D Impact Visual Panel */}
                  <div className="lg:col-span-5 bg-shield-gradient p-6 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="absolute -right-14 -bottom-14 w-56 h-56 rounded-full border-2 border-[#FF8C00]/40"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full border border-[#0077E6]/50"
                    />
                    <div>
                      <span className="text-xs uppercase tracking-widest text-[#7CC4FF] font-bold">
                        Verified Impact
                      </span>
                      <p className="mt-3 text-2xl sm:text-4xl font-extrabold text-light-gradient">
                        {activeAudience.metric}
                      </p>
                      <p className="mt-2 text-sm text-slate-300">
                        Measured across active Emi Shield say pay secureretail counters and NBFC portfolios in India.
                      </p>
                    </div>

                    <div className="mt-8 rounded-2xl bg-white/10 border border-white/15 p-5 backdrop-blur-md space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-300">
                        <span>Automated Enforcement</span>
                        <span className="text-[#FFA726] font-bold">99.98% Uptime</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
                        <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-[#0077E6] to-[#FF8C00]" />
                      </div>
                      <p className="text-[11px] text-slate-400">
                        Android Enterprise Device Owner • Zero-Touch Cloud Sync
                      </p>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. 6-Step EMI Recovery Workflow (3D Cards Grid) */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF8C00]">
                Emi Shield say pay secureArchitecture
              </span>
              <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-[#061A40] tracking-tight">
                Complete EMI Recovery Workflow — From Sale to NOC
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0077E6] hover:text-[#FF8C00] transition-colors"
            >
              View Full Technical Specs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_CAPABILITIES.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
              return (
                <motion.div
                  key={cap.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: idx * 0.06 }}
                  className="h-full"
                >
                  <Tilt3DCard
                    maxTilt={8}
                    accent={idx % 2 === 0 ? "cobalt" : "amber"}
                    energyWave
                    className="h-full rounded-2xl bg-[#F8FAFC] p-6 sm:p-7 border border-slate-200/90 hover:bg-white hover:border-[#0077E6]/45 flex flex-col justify-between"
                  >
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-5">
                        <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#061A40] to-[#0B2962] text-white flex items-center justify-center shadow-lg">
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 rounded-2xl animate-pulse-ring"
                            style={{
                              border: `1.5px solid ${idx % 2 === 0 ? "#0077E6" : "#FF8C00"}`,
                            }}
                          />
                          <Icon className="w-6 h-6 text-[#FF8C00]" />
                        </div>
                        <span className="text-3xl font-extrabold text-slate-200 select-none">
                          {cap.step}
                        </span>
                      </div>

                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0077E6]/10 text-[#0077E6] mb-2">
                        {cap.tag}
                      </span>
                      <h3 className="text-xl font-extrabold text-[#061A40]">
                        {cap.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {cap.summary}
                      </p>
                    </div>

                    <div className="relative z-10 mt-5 pt-4 border-t border-slate-200/70 flex flex-wrap gap-1.5">
                      {cap.specs.map((sp) => (
                        <span
                          key={sp}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[#061A40]"
                        >
                          {sp}
                        </span>
                      ))}
                    </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Featured Knowledge Hub & Blogs */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0077E6]">
                Knowledge &amp; Partner Resources
              </span>
              <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-[#061A40]">
                Playbooks for Distributors &amp; Retailers
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#061A40] text-white hover:bg-[#0077E6] transition-colors w-full sm:w-auto"
            >
              Browse All Articles
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-8">
            <BlogCard post={BLOG_POSTS[0]} featured index={0} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {BLOG_POSTS.slice(1, 4).map((post, idx) => (
                <BlogCard key={post.slug} post={post} index={idx + 1} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Quick FAQ + High-Conversion Partner Banner */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* FAQ Preview */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF8C00]">
              Common Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#061A40]">
              Clarity for Partners &amp; Smartphone Buyers
            </h2>
            <div className="space-y-3 pt-2">
              {FAQS.slice(0, 4).map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-slate-200 bg-[#F8FAFC] overflow-hidden transition-colors hover:border-[#0077E6]/40"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
                    >
                      <span className="font-bold text-sm sm:text-base text-[#061A40]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#0077E6] shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3 bg-white">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3D CTA Card */}
          <div className="lg:col-span-5">
            <Tilt3DCard
              maxTilt={7}
              accent="amber"
              className="rounded-3xl bg-shield-gradient p-7 sm:p-10 text-white shadow-2xl border border-[#0077E6]/40"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FF8C00] text-white">
                Partner Onboarding
              </span>
              <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold leading-tight">
                Ready to Protect Your Financed Mobile Inventory?
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                Get an instant distributor or retailer demo account with test Emi Shield say pay securekeys from our Bengaluru onboarding desk.
              </p>
              <div className="mt-6 space-y-3">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-gradient-to-r from-[#FF8C00] to-[#E67300] text-white shadow-lg hover:brightness-110 transition"
                >
                  Schedule Free Demo &amp; Key Pack
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/about"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/18 text-white border border-white/15 transition"
                >
                  Meet Our Leadership Team
                </Link>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>
    </div>
  );
}

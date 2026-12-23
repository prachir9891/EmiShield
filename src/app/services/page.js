import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Layers,
  Zap,
  BellRing,
  Lock,
  BarChart3,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Smartphone,
  Building2,
  Store,
  Landmark,
  UserCheck,
} from "lucide-react";
import Tilt3DCard from "../../components/Tilt3DCard";
import { AUDIENCE_SEGMENTS, CORE_CAPABILITIES, FAQS } from "../../data/siteData";

const AUDIENCE_ICONS = {
  distributors: Building2,
  retailers: Store,
  lenders: Landmark,
  customers: UserCheck,
};

const CAPABILITY_ICONS = [Layers, Zap, BellRing, Lock, BarChart3, ShieldCheck];

const SUPPORTED_BRANDS = [
  "Samsung Galaxy",
  "Vivo",
  "Oppo",
  "Xiaomi / Redmi",
  "Realme",
  "OnePlus",
  "Motorola",
  "iQOO & Poco",
];

export default function ServicesPage() {
  const [faqCategory, setFaqCategory] = useState("All");
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const categories = ["All", ...new Set(FAQS.map((f) => f.category))];
  const filteredFaqs =
    faqCategory === "All" ? FAQS : FAQS.filter((f) => f.category === faqCategory);

  return (
    <div className="bg-[#F8FAFC]">
      {/* Header */}
      <section className="relative bg-shield-gradient text-white py-14 sm:py-20 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-dark-grid opacity-70" />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-[#FF8C00]/20 blur-[120px]"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-white/10 border border-white/15 text-[#7CC4FF]">
            <ShieldCheck className="w-4 h-4 text-[#FF8C00]" />
            Flagship Solution • Safe EMI Locker
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Automated EMI Recovery,{" "}
            <span className="text-light-gradient">Engineered for Scale</span>
          </h1>
          <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
            Explore how EMI Shield unites bulk key distribution, 45-second checkout activation, automated payment alerts, and policy-level Android locking into one dependable system.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#FF8C00] to-[#E67300] shadow-lg hover:brightness-110 transition"
            >
              Request Bulk Keys &amp; Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#audience"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition"
            >
              Jump to Audience Solutions
            </a>
          </div>
        </motion.div>
      </section>

      {/* Supported Brands Strip */}
      <section className="bg-white border-b border-slate-200 py-5 sm:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 w-full sm:w-auto justify-center">
            <Smartphone className="w-4 h-4 text-[#0077E6]" />
            Compatible OEMs (Android 9–15):
          </span>
          {SUPPORTED_BRANDS.map((brand) => (
            <span
              key={brand}
              className="px-3 py-1 rounded-full text-xs font-bold bg-[#F8FAFC] text-[#061A40] border border-slate-200 hover:border-[#0077E6]/50 transition-colors"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* 6 Core Capabilities */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF8C00]">
            Platform Modules
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-[#061A40]">
            Six Core Capabilities of Safe EMI Locker
          </h2>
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
                  className="h-full rounded-2xl bg-white p-6 sm:p-7 border border-slate-200 flex flex-col justify-between"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#061A40] to-[#0B2962] text-white flex items-center justify-center shadow-md">
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-2xl animate-pulse-ring"
                          style={{
                            border: `1.5px solid ${idx % 2 === 0 ? "#0077E6" : "#FF8C00"}`,
                          }}
                        />
                        <Icon className="w-6 h-6 text-[#FF8C00]" />
                      </div>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#0077E6]/10 text-[#0077E6]">
                        {cap.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-[#061A40]">{cap.title}</h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {cap.summary}
                    </p>
                  </div>
                  <ul className="relative z-10 mt-5 pt-4 border-t border-slate-100 space-y-2">
                    {cap.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-center gap-2 text-xs font-semibold text-[#061A40]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0077E6] shrink-0" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Dedicated Audience Sections */}
      <section id="audience" className="py-16 sm:py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0077E6]">
              Tailored Role Solutions
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-[#061A40]">
              For Distributors, Retailers, NBFCs &amp; Buyers
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {AUDIENCE_SEGMENTS.map((seg, idx) => {
              const Icon = AUDIENCE_ICONS[seg.id];
              return (
                <motion.div
                  id={seg.id}
                  key={seg.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: idx * 0.08 }}
                  className="scroll-mt-24 h-full"
                >
                  <Tilt3DCard
                    maxTilt={6}
                    accent={seg.accent === "amber" ? "amber" : "cobalt"}
                    energyWave
                    className="h-full rounded-3xl bg-[#F8FAFC] p-6 sm:p-8 border border-slate-200 hover:bg-white hover:border-[#0077E6]/40 flex flex-col justify-between"
                  >
                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span
                          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold ${
                            seg.accent === "amber"
                              ? "bg-[#FF8C00]/15 text-[#E67300]"
                              : "bg-[#0077E6]/12 text-[#0077E6]"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          {seg.badge}
                        </span>
                        <span className="text-xs font-extrabold text-[#061A40] bg-white px-3 py-1 rounded-lg border border-slate-200">
                          {seg.metric}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#061A40]">
                        {seg.title}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#0077E6]">
                        {seg.subtitle}
                      </p>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                        {seg.description}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {seg.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-sm font-medium text-[#061A40]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative z-10 mt-6 pt-4 border-t border-slate-200/80">
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0077E6] hover:text-[#FF8C00] transition-colors"
                      >
                        Get started as {seg.badge.replace("For ", "")}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full Interactive FAQ Hub */}
      <section id="faq" className="py-16 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF8C00]">
            Knowledge Base &amp; FAQs
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#061A40]">
            Frequently Asked Questions
          </h2>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFaqCategory(cat);
                  setOpenFaqIdx(0);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                  faqCategory === cat
                    ? "bg-[#061A40] text-white shadow"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-[#0077E6]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={faq.q}
                className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden transition-colors hover:border-[#0077E6]/40"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  className="w-full px-5 sm:px-6 py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0077E6]">
                      {faq.category}
                    </span>
                    <h3 className="font-bold text-[#061A40] text-sm sm:text-base mt-0.5">
                      {faq.q}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#FF8C00] shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

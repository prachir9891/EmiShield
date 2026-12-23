import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Target,
  Eye,
  Award,
  MapPin,
  ArrowRight,
  Users,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import Tilt3DCard from "../../components/Tilt3DCard";
import { BRAND, LEADERSHIP_TEAM, KEY_METRICS } from "../../data/siteData";

const PILLAR_CARDS = [
  {
    id: "mission",
    tag: "01 • Core Mission",
    title: "Our Mission",
    description:
      "Empower India’s mobile retailers, distributors, and lending partners to grow EMI smartphone sales with complete confidence—replacing manual payment chasing with intelligent automation, policy-grade device protection, and predictable on-time cash recovery.",
    highlight: "Zero Manual Chasing",
    accent: "cobalt",
    iconBg: "bg-gradient-to-br from-[#0077E6] to-[#061A40] text-white",
    pillClass: "bg-[#0077E6]/10 text-[#0077E6] border-[#0077E6]/25",
    icon: Target,
  },
  {
    id: "vision",
    tag: "02 • Long-Term Vision",
    title: "Our Vision",
    description:
      "Enable 10 million+ first-time smartphone buyers across tier-2, tier-3, and rural India to access affordable 5G devices through confident, fair, and transparent credit.",
    highlight: "10M+ Financed Smartphones",
    accent: "amber",
    iconBg: "bg-gradient-to-br from-[#FF8C00] to-[#E67300] text-white",
    pillClass: "bg-[#FF8C00]/12 text-[#E67300] border-[#FF8C00]/30",
    icon: Eye,
  },
  {
    id: "ethical",
    tag: "03 • Governance & Trust",
    title: "Ethical Design",
    description:
      "Every Emi Shield say pay securedeployment enforces explicit customer consent, polite pre-due alerts, uninterrupted emergency calling, and automatic removal upon final payment.",
    highlight: "100% Consent & NOC Flow",
    accent: "gradient",
    iconBg: "bg-gradient-to-br from-[#061A40] to-[#0B2962] text-[#FFA726]",
    pillClass: "bg-[#061A40]/8 text-[#061A40] border-[#061A40]/20",
    icon: Award,
  },
];

export default function AboutPage() {
  const [selectedLeader, setSelectedLeader] = useState(LEADERSHIP_TEAM[0]);

  return (
    <div className="bg-[#F8FAFC]">
      {/* Hero Banner */}
      <section className="relative bg-shield-gradient text-white py-14 sm:py-20 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-dark-grid opacity-70" />
        <div
          aria-hidden="true"
          className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#0077E6]/25 blur-[110px]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-5"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 border border-white/15 text-[#FFA726]">
              <ShieldCheck className="w-4 h-4" />
              About EMI Shield Technologies
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Making Smartphone Financing{" "}
              <span className="text-light-gradient">Safe, Predictable &amp; Scalable</span>
            </h1>
            <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Headquartered in Bengaluru, EMI Shield builds the Emi Shield say pay secureplatform—connecting India’s mobile distributors, retail showrooms, and lending institutions on one automated credit-protection network.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <Tilt3DCard
              maxTilt={8}
              accent="gradient"
              quantumOrbit
              className="rounded-3xl bg-white p-5 sm:p-6 shadow-2xl border border-white/20 text-[#061A40]"
            >
              <img
                src={BRAND.logoPath}
                alt="EMI Shield Brand Emblem"
                className="relative z-10 w-full max-w-[240px] sm:max-w-[260px] mx-auto rounded-xl object-contain"
              />
              <div className="relative z-10 mt-5 pt-4 border-t border-slate-200 grid grid-cols-2 gap-3 text-center">
                {KEY_METRICS.slice(0, 2).map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl bg-[#F8FAFC] border border-slate-200/70 p-3"
                  >
                    <p className="text-xl font-extrabold text-[#0077E6]">{m.value}</p>
                    <p className="text-[11px] font-medium text-slate-600">{m.label}</p>
                  </div>
                ))}
              </div>
            </Tilt3DCard>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Ethical Promise — Enhanced 3D Cards */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0077E6]/10 text-[#0077E6] border border-[#0077E6]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#FF8C00]" />
            Why We Exist
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-[#061A40] tracking-tight">
            Built on Trust, Automation &amp; Partner Growth
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLAR_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="h-full"
              >
                <Tilt3DCard
                  maxTilt={8}
                  accent={card.accent}
                  quantumOrbit
                  className="h-full rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/90 hover:border-[#0077E6]/45 flex flex-col justify-between"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div
                        className={`w-13 h-13 rounded-2xl ${card.iconBg} flex items-center justify-center shadow-lg`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {card.tag}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#061A40]">
                      {card.title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 pt-4 border-t border-slate-100">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${card.pillClass}`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {card.highlight}
                    </span>
                  </div>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Interactive Leadership Profiles */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#FF8C00]">
                <Users className="w-4 h-4" />
                Interactive Leadership Profiles
              </span>
              <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-[#061A40]">
                Built by Fintech, Android Security &amp; Retail Veterans
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Select any leader below to inspect their focus area and background
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Cards Selector */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {LEADERSHIP_TEAM.map((leader, idx) => {
                const isSelected = leader.name === selectedLeader.name;
                return (
                  <motion.button
                    key={leader.name}
                    type="button"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.06 }}
                    onClick={() => setSelectedLeader(leader)}
                    className={`text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#061A40] text-white border-[#0077E6] shadow-[0_18px_35px_-12px_rgba(6,26,64,0.45)] -translate-y-0.5"
                        : "bg-[#F8FAFC] text-[#061A40] border-slate-200 hover:border-[#0077E6]/50 hover:bg-white hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-sm shrink-0 ${
                          isSelected
                            ? "bg-gradient-to-br from-[#0077E6] to-[#FF8C00] text-white shadow-md"
                            : "bg-[#061A40] text-[#FFA726]"
                        }`}
                      >
                        {leader.initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-extrabold text-base truncate">{leader.name}</h3>
                        <p
                          className={`text-xs font-medium ${
                            isSelected ? "text-[#7CC4FF]" : "text-[#0077E6]"
                          }`}
                        >
                          {leader.role}
                        </p>
                      </div>
                    </div>
                    <p
                      className={`mt-3 text-xs ${
                        isSelected ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {leader.tenure}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {/* Active Leader 3D Spotlight */}
            <motion.div
              key={selectedLeader.name}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-5"
            >
              <Tilt3DCard
                maxTilt={7}
                accent="amber"
                quantumOrbit
                className="rounded-3xl bg-shield-gradient text-white p-6 sm:p-8 shadow-2xl border border-[#0077E6]/40"
              >
                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-[#0077E6] to-[#FF8C00] flex items-center justify-center text-lg sm:text-xl font-extrabold shadow-lg shrink-0">
                    {selectedLeader.initials}
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-[#FFA726] font-bold">
                      Executive Profile
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold">{selectedLeader.name}</h3>
                    <p className="text-xs sm:text-sm text-[#7CC4FF] font-medium">
                      {selectedLeader.role}
                    </p>
                  </div>
                </div>

                <p className="relative z-10 mt-5 sm:mt-6 text-sm sm:text-base text-slate-200 leading-relaxed">
                  {selectedLeader.bio}
                </p>

                <div className="relative z-10 mt-6 pt-5 border-t border-white/15 space-y-2.5 text-xs sm:text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0" />
                    <span className="text-slate-300">Experience:</span>
                    <span className="font-semibold text-white">{selectedLeader.tenure}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1E9BFF] shrink-0" />
                    <span className="text-slate-300">Domain:</span>
                    <span className="font-semibold text-white">{selectedLeader.focus}</span>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bengaluru HQ Banner */}
      <section className="py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <Tilt3DCard
          maxTilt={4}
          accent="gradient"
          quantumOrbit
          className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
        >
          <div className="relative z-10 space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0077E6]">
              <MapPin className="w-4 h-4 text-[#FF8C00]" />
              {BRAND.hq.city}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#061A40]">
              Visit or Connect with Our Bengaluru Engineering &amp; Partner Hub
            </h3>
            <p className="text-sm text-slate-600">
              {BRAND.hq.addressLine1} • {BRAND.hq.addressLine2}, {BRAND.hq.addressLine3}
            </p>
          </div>
          <Link
            to="/contact"
            className="relative z-10 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#FF8C00] to-[#E67300] shadow-lg hover:brightness-110 shrink-0 transition"
          >
            Contact Bengaluru Office
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Tilt3DCard>
      </section>
    </div>
  );
}

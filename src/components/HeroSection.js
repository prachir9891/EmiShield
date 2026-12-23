import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  Unlock,
  BellRing,
  ArrowRight,
  CheckCircle2,
  Smartphone,
  CreditCard,
  Zap,
} from "lucide-react";
import { BRAND } from "../data/siteData";

const SIMULATOR_STATES = [
  {
    id: "active",
    label: "1. Fast Activation",
    badge: "Enrolled in 42s",
    statusTitle: "EMI Shield Active",
    statusSubtitle: "Device Secured • IMEI Bound",
    screenHeading: "Welcome, Rahul Verma",
    screenDesc: "Your Samsung Galaxy A55 is protected by Safe EMI Locker.",
    nextDue: "₹2,450 due on 05 Jan 2027",
    accentColor: "#0077E6",
    pillClass: "bg-[#0077E6] text-white",
    icon: ShieldCheck,
    actionText: "EMI Schedule Active (3/9 Paid)",
  },
  {
    id: "alert",
    label: "2. Smart Alert",
    badge: "Pre-Due Nudge",
    statusTitle: "Payment Reminder",
    statusSubtitle: "Due in 24 Hours",
    screenHeading: "EMI #4 Due Tomorrow",
    screenDesc: "Pay ₹2,450 via UPI before 8:00 PM to keep uninterrupted access.",
    nextDue: "Auto-reminder via Screen + WhatsApp",
    accentColor: "#FF8C00",
    pillClass: "bg-[#FF8C00] text-white",
    icon: BellRing,
    actionText: "Pay Now with UPI • Zero Fee",
  },
  {
    id: "locked",
    label: "3. Auto-Locked",
    badge: "Overdue Policy",
    statusTitle: "Device Restricted",
    statusSubtitle: "Grace Period Elapsed",
    screenHeading: "EMI Overdue — Action Needed",
    screenDesc: "Apps paused automatically. Emergency calls (112) remain active.",
    nextDue: "Overdue Amount: ₹2,450",
    accentColor: "#DC2626",
    pillClass: "bg-rose-600 text-white",
    icon: Lock,
    actionText: "Pay ₹2,450 to Unlock in 3 Sec",
  },
  {
    id: "unlocked",
    label: "4. Instant Unlock",
    badge: "Paid via UPI",
    statusTitle: "Unlocked in 2.4s",
    statusSubtitle: "Payment Confirmed",
    screenHeading: "Thank You! Access Restored",
    statusProgress: 100,
    screenDesc: "EMI #4 verified. Full smartphone access has been restored instantly.",
    nextDue: "Next EMI: 05 Feb 2027",
    accentColor: "#10B981",
    pillClass: "bg-emerald-600 text-white",
    icon: Unlock,
    actionText: "Receipt Sent • Device Unlocked",
  },
];

export default function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 4, ry: -8 });
  const current = SIMULATOR_STATES[activeIdx];
  const StatusIcon = current.icon;

  const handleStageMouseMove = (e) => {
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 14).toFixed(2)),
      ry: Number((x * 18).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 4, ry: -8 });

  return (
    <section className="relative overflow-hidden bg-shield-gradient text-white pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Background Tech Grid & Glows */}
      <div aria-hidden="true" className="absolute inset-0 bg-dark-grid opacity-70" />
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-24 w-[420px] sm:w-[500px] h-[420px] sm:h-[500px] rounded-full bg-[#0077E6]/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 right-0 w-[380px] sm:w-[460px] h-[380px] sm:h-[460px] rounded-full bg-[#FF8C00]/20 blur-[120px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-5 sm:space-y-6"
        >
          {/* Prominent Home Page Logo Showcase */}
          <div className="inline-flex flex-wrap items-center gap-3 sm:gap-4 p-2.5 sm:p-3 pr-4 sm:pr-5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_18px_40px_-14px_rgba(0,119,230,0.45)]">
            <div className="bg-white rounded-xl p-1.5 sm:p-2 shadow-lg ring-2 ring-[#0077E6]/45">
              <img
                src={BRAND.logoPath}
                alt="EMI Shield — Lock • Pay • Secure"
                className="h-14 sm:h-16 w-auto object-contain rounded-lg"
              />
            </div>
            <div className="space-y-0.5">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#7CC4FF]">
                <span className="w-2 h-2 rounded-full bg-[#FF8C00] animate-ping" />
                Safe EMI Locker
              </div>
              <p className="text-[11px] sm:text-xs text-slate-200 font-medium">
                India’s Smart EMI Recovery Ecosystem
              </p>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl xl:text-[3.4rem] font-extrabold tracking-tight leading-[1.12]">
            Eliminate EMI Defaults.{" "}
            <span className="text-light-gradient">
              Scale Financed Smartphone Sales.
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-xl">
            Built for India’s smartphone distributors, mobile retailers, and NBFC lending partners. Secure financed Android devices in under 45 seconds, automate smart repayment reminders, and trigger instant cloud lock &amp; unlock with zero manual chasing.
          </p>

          {/* 3 Logo Pillars */}
          <div className="grid grid-cols-1 xs:grid-cols-3 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-1 max-w-lg">
            <div className="rounded-xl bg-white/8 hover:bg-white/12 border border-white/15 px-3.5 py-3 backdrop-blur-sm transition-colors">
              <Smartphone className="w-5 h-5 text-[#1E9BFF] mb-1.5" />
              <p className="text-xs font-bold text-white">Device Security</p>
              <p className="text-[11px] text-slate-400">Tamper-proof policy</p>
            </div>
            <div className="rounded-xl bg-white/8 hover:bg-white/12 border border-white/15 px-3.5 py-3 backdrop-blur-sm transition-colors">
              <CreditCard className="w-5 h-5 text-[#FF8C00] mb-1.5" />
              <p className="text-xs font-bold text-white">EMI Payments</p>
              <p className="text-[11px] text-slate-400">UPI instant unlock</p>
            </div>
            <div className="rounded-xl bg-white/8 hover:bg-white/12 border border-white/15 px-3.5 py-3 backdrop-blur-sm transition-colors">
              <Zap className="w-5 h-5 text-[#7CC4FF] mb-1.5" />
              <p className="text-xs font-bold text-white">Smart Management</p>
              <p className="text-[11px] text-slate-400">Bulk key network</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white bg-gradient-to-r from-[#FF8C00] to-[#E67300] hover:from-[#FFA726] hover:to-[#FF8C00] shadow-[0_14px_30px_-8px_rgba(255,140,0,0.65)] hover:-translate-y-0.5 transition-all"
            >
              Onboard as Partner
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/20 backdrop-blur-md transition-all"
            >
              Explore Safe EMI Locker
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#FF8C00]" /> Android 9–15 Ready
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#1E9BFF]" /> Factory-Reset Guarded
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 3-Second Cloud Unlock
            </span>
          </div>
        </motion.div>

        {/* Right Interactive 3D Shield & Phone Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-6 flex flex-col items-center"
        >
          <div
            onMouseMove={handleStageMouseMove}
            onMouseLeave={resetTilt}
            className="relative w-full max-w-[490px] min-h-[420px] sm:h-[510px] py-3 sm:py-0 flex items-center justify-center perspective-1200 cursor-pointer select-none"
          >
            {/* 3D Orbital Rings matching the EMI Shield logo swoosh */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[265px] sm:w-[410px] h-[265px] sm:h-[410px] rounded-full border-[3px] border-[#0077E6]/55 shadow-[0_0_40px_rgba(0,119,230,0.35)] animate-orbit-blue"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[235px] sm:w-[365px] h-[235px] sm:h-[365px] rounded-full border-[3px] border-[#FF8C00]/70 shadow-[0_0_35px_rgba(255,140,0,0.35)] animate-orbit-amber"
            />

            {/* 3D Tilting Smartphone Device */}
            <div
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transformStyle: "preserve-3d",
                transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="relative w-[248px] sm:w-[290px] rounded-[34px] sm:rounded-[38px] p-2.5 sm:p-3 bg-gradient-to-b from-slate-700 via-slate-900 to-[#04122E] border-2 border-[#0077E6]/60 shadow-[0_35px_80px_-15px_rgba(0,0,0,0.85),0_0_45px_rgba(0,119,230,0.35)]"
            >
              {/* Floating 3D Shield Badge (Desktop/Tablet Z-lifted) */}
              <div
                style={{ transform: "translateZ(42px)" }}
                className="hidden sm:flex absolute -left-16 top-12 items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white text-[#061A40] shadow-2xl border border-slate-200 animate-float-3d"
              >
                <div className="w-8 h-8 rounded-xl bg-[#0077E6]/15 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-[#0077E6]" />
                </div>
                <div>
                  <p className="text-[11px] font-extrabold leading-none">IMEI Protected</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">FRP + Boot Lock</p>
                </div>
              </div>

              {/* Floating 3D Payment Badge (Desktop/Tablet Z-lifted) */}
              <div
                style={{ transform: "translateZ(48px)" }}
                className="hidden sm:flex absolute -right-14 bottom-16 items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#061A40] text-white shadow-2xl border border-[#FF8C00]/50 animate-float-3d"
              >
                <div className="w-8 h-8 rounded-xl bg-[#FF8C00] flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-[11px] font-extrabold leading-none">3s Cloud Sync</p>
                  <p className="text-[10px] text-[#FFA726] mt-0.5">UPI Auto-Unlock</p>
                </div>
              </div>

              {/* Phone Inner Screen */}
              <div className="relative rounded-[26px] sm:rounded-[28px] bg-[#061A40] overflow-hidden border border-white/10 min-h-[375px] sm:min-h-[410px] flex flex-col justify-between p-3.5 sm:p-4">
                {/* Speaker Notch */}
                <div className="mx-auto w-20 h-4 rounded-full bg-black/70 border border-white/10 flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#0077E6]/60" />
                  <span className="w-8 h-1 rounded-full bg-slate-700" />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.96 }}
                    transition={{ duration: 0.28 }}
                    className="my-auto py-3 space-y-3.5 sm:space-y-4 text-center"
                  >
                    <div className="flex justify-center">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold shadow ${current.pillClass}`}
                      >
                        {current.badge}
                      </span>
                    </div>

                    <div className="relative mx-auto w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center bg-white/10 border border-white/20">
                      <span
                        className="absolute inset-0 rounded-2xl animate-pulse-ring"
                        style={{ border: `2px solid ${current.accentColor}` }}
                      />
                      <StatusIcon
                        className="w-7 h-7 sm:w-8 sm:h-8"
                        style={{ color: current.accentColor }}
                      />
                    </div>

                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                        {current.statusSubtitle}
                      </p>
                      <h3 className="text-base sm:text-lg font-extrabold text-white mt-0.5">
                        {current.screenHeading}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-slate-300 mt-1.5 leading-relaxed px-1">
                        {current.screenDesc}
                      </p>
                    </div>

                    <div className="rounded-xl bg-white/8 border border-white/12 p-2.5 sm:p-3 text-left">
                      <p className="text-[10px] uppercase tracking-wider text-slate-400">
                        Live Policy Telemetry
                      </p>
                      <p className="text-xs font-semibold text-white mt-0.5">
                        {current.nextDue}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((prev) => (prev + 1) % SIMULATOR_STATES.length)
                  }
                  className="w-full py-2.5 px-3 rounded-xl text-xs font-bold text-white shadow-lg transition-transform active:scale-95 cursor-pointer"
                  style={{ backgroundColor: current.accentColor }}
                >
                  {current.actionText}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Compact Telemetry Chips */}
          <div className="flex sm:hidden flex-wrap justify-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1E9BFF]" /> IMEI Protected
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-[11px] font-bold">
              <Zap className="w-3.5 h-3.5 text-[#FF8C00]" /> 3s Cloud Unlock
            </span>
          </div>

          {/* Interactive Stage Switcher Pills */}
          <div className="mt-1 flex flex-wrap justify-center gap-2">
            {SIMULATOR_STATES.map((state, idx) => (
              <button
                key={state.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeIdx === idx
                    ? "bg-[#FF8C00] text-white shadow-[0_6px_18px_-4px_rgba(255,140,0,0.7)] scale-105"
                    : "bg-white/10 text-slate-300 hover:bg-white/20"
                }`}
              >
                {state.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-[11px] text-slate-400 text-center">
            Interactive 3D Preview — Tap any stage above to preview EMI Lock &amp; Unlock
          </p>
        </motion.div>
      </div>
    </section>
  );
}

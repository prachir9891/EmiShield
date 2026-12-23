import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ShieldCheck, ArrowRight, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND } from "../data/siteData";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Blogs & Guides", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_10px_30px_-12px_rgba(6,26,64,0.18)] border-b border-slate-200/80"
          : "bg-white/90 backdrop-blur-sm border-b border-slate-200/60"
      }`}
    >
      {/* Top Partner Bar */}
      <div className="hidden md:block bg-[#061A40] text-slate-200 text-xs py-1.5">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[#FFA726] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Safe EMI Locker Platform
            </span>
            <span className="text-slate-500">|</span>
            <span>Powering India’s Smartphone Distributors, Retailers &amp; NBFCs</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${BRAND.hq.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-[#FFA726] transition-colors"
            >
              <PhoneCall className="w-3 h-3 text-[#1E9BFF]" />
              Bengaluru Desk: {BRAND.hq.phone}
            </a>
            <span className="text-slate-500">|</span>
            <span className="text-[#7CC4FF] font-medium">{BRAND.tagline}</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-18 sm:h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative bg-white rounded-xl p-1 shadow-md ring-1 ring-slate-200/90 group-hover:ring-[#0077E6]/60 transition-all duration-300 group-hover:scale-[1.03]">
            <img
              src={BRAND.logoPath}
              alt="EMI Shield Logo"
              className="h-12 sm:h-14 w-auto object-contain rounded-lg"
            />
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1.5">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                  isActive
                    ? "text-[#0077E6] bg-[#0077E6]/8"
                    : "text-[#061A40] hover:text-[#0077E6] hover:bg-slate-100/80"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-[#0077E6] to-[#FF8C00]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/services#audience"
            className="px-4 py-2.5 text-sm font-semibold text-[#061A40] hover:text-[#0077E6] rounded-xl border border-slate-200 hover:border-[#0077E6]/40 bg-white transition-all"
          >
            Partner Plans
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white rounded-xl bg-gradient-to-r from-[#FF8C00] to-[#E67300] hover:from-[#FFA726] hover:to-[#FF8C00] shadow-[0_8px_20px_-6px_rgba(255,140,0,0.55)] hover:shadow-[0_12px_24px_-6px_rgba(255,140,0,0.7)] hover:-translate-y-0.5 transition-all"
          >
            Get EMI Keys
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2.5 rounded-xl border border-slate-200 text-[#061A40] hover:bg-slate-100 transition"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-white border-t border-slate-200 shadow-xl"
          >
            <div className="px-4 py-4 space-y-1.5">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#061A40] text-white"
                        : "text-[#061A40] hover:bg-slate-100"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-3 flex flex-col gap-2">
                <Link
                  to="/services#audience"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#061A40] rounded-xl border border-slate-200 bg-slate-50"
                >
                  Partner Plans
                </Link>
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white rounded-xl bg-gradient-to-r from-[#FF8C00] to-[#E67300]"
                >
                  Request Partner Demo
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

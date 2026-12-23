import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Smartphone,
  CreditCard,
  ArrowUpRight,
} from "lucide-react";
import { BRAND } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="relative bg-[#04122E] text-slate-300 overflow-hidden border-t border-[#0077E6]/30">
      {/* Decorative gradient glow matching logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 w-96 h-96 rounded-full bg-[#0077E6]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/5 w-96 h-96 rounded-full bg-[#FF8C00]/12 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block bg-white rounded-2xl p-2 shadow-lg">
              <img
                src={BRAND.logoPath}
                alt="EMI Shield — Lock • Pay • Secure"
                className="h-14 w-auto object-contain rounded-xl"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300/90 max-w-sm">
              India’s trusted <strong className="text-white">Safe EMI Locker</strong> ecosystem—connecting smartphone distributors, mobile retailers, and NBFC lending partners to eliminate EMI defaults with automated recovery.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#0077E6]/20 text-[#7CC4FF] border border-[#0077E6]/35">
                <Smartphone className="w-3.5 h-3.5" /> Device Security
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FF8C00]/15 text-[#FFA726] border border-[#FF8C00]/35">
                <CreditCard className="w-3.5 h-3.5" /> EMI Payments
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white border border-white/20">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1E9BFF]" /> Smart Management
              </span>
            </div>
          </div>

          {/* Platform Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#FFA726] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#FFA726] transition-colors">
                  Safe EMI Locker
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FFA726] transition-colors">
                  About & Leadership
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#FFA726] transition-colors">
                  Knowledge Hub & Blogs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FFA726] transition-colors">
                  Partner Onboarding
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Who We Serve
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/services#distributors"
                  className="inline-flex items-center gap-1 hover:text-[#7CC4FF] transition-colors"
                >
                  For Distributors (Bulk Keys)
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link
                  to="/services#retailers"
                  className="inline-flex items-center gap-1 hover:text-[#7CC4FF] transition-colors"
                >
                  For Mobile Retailers (45s Setup)
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link
                  to="/services#lenders"
                  className="inline-flex items-center gap-1 hover:text-[#7CC4FF] transition-colors"
                >
                  For Lenders & NBFC Partners
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link
                  to="/services#customers"
                  className="inline-flex items-center gap-1 hover:text-[#7CC4FF] transition-colors"
                >
                  For End Customers & FAQs
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Get in touch */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Get in touch
            </h4>
            <div className="space-y-3 text-sm text-slate-300/90">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF8C00] shrink-0" />
                <a
                  href={`mailto:${BRAND.hq.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {BRAND.hq.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#1E9BFF] shrink-0 mt-0.5" />
                <div className="flex flex-col space-y-1">
                  <a
                    href={`tel:${BRAND.hq.phone.replace(/\s+/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    {BRAND.hq.phone}
                  </a>
                  <a
                    href={`tel:${BRAND.hq.supportPhone.replace(/\s+/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    {BRAND.hq.supportPhone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" />
                <span>
                  {BRAND.hq.addressLine2}, {BRAND.hq.addressLine3}.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} EMI Shield Technologies Pvt. Ltd. All rights reserved.
          </p>
          <p className="font-medium text-slate-300">
            <span className="text-[#1E9BFF]">Lock</span> •{" "}
            <span className="text-[#FF8C00]">Pay</span> •{" "}
            <span className="text-white">Secure</span> — Built for India’s Financed Smartphone Ecosystem
          </p>
        </div>
      </div>
    </footer>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  Send,
  Building2,
  Store,
  Landmark,
  HelpCircle,
} from "lucide-react";
import Tilt3DCard from "../../components/Tilt3DCard";
import { BRAND } from "../../data/siteData";

const PARTNER_TYPES = [
  { id: "distributor", label: "Distributor (Bulk Keys)", icon: Building2 },
  { id: "retailer", label: "Mobile Retailer", icon: Store },
  { id: "lender", label: "NBFC / Lender", icon: Landmark },
  { id: "support", label: "Buyer / Support", icon: HelpCircle },
];

export default function ContactPage() {
  const [partnerType, setPartnerType] = useState("distributor");
  const [form, setForm] = useState({
    fullName: "",
    businessName: "",
    phone: "",
    email: "",
    city: "",
    monthlyVolume: "50 – 250 devices / month",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F8FAFC]">
      {/* Header */}
      <section className="relative bg-shield-gradient text-white py-14 sm:py-20 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-dark-grid opacity-70" />
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-4"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 border border-white/15 text-[#7CC4FF]">
            Bengaluru HQ • Pan-India Onboarding
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Partner With <span className="text-light-gradient">EMI Shield</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-lg">
            Request bulk Emi Shield say pay securekeys, schedule a live store onboarding demo, or connect with our Bengaluru partner success desk.
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Bengaluru Office & Channels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-5 space-y-6"
        >
          <Tilt3DCard
            maxTilt={7}
            accent="amber"
            className="rounded-3xl bg-shield-gradient text-white p-6 sm:p-8 shadow-2xl border border-[#0077E6]/40 space-y-6"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FFA726]">
                Corporate Head Office
              </span>
              <h2 className="mt-1 text-2xl font-extrabold">{BRAND.hq.city}</h2>
              <p className="text-sm text-slate-300 mt-1">{BRAND.hq.addressLine1}</p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FF8C00] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Office Address</p>
                  <p className="text-slate-300">
                    {BRAND.hq.addressLine2}, {BRAND.hq.addressLine3}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#1E9BFF] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Partner &amp; Sales Desk</p>
                  <p className="text-slate-300">
                    {BRAND.hq.phone} • Support: {BRAND.hq.supportPhone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#FF8C00] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Email Channels</p>
                  <p className="text-slate-300 break-all">
                    {BRAND.hq.email} | {BRAND.hq.supportEmail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#1E9BFF] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Operating Hours</p>
                  <p className="text-slate-300">{BRAND.hq.hours}</p>
                </div>
              </div>
            </div>
          </Tilt3DCard>

          {/* Fast Onboarding Promise */}
          <Tilt3DCard
            maxTilt={5}
            accent="cobalt"
            className="rounded-2xl bg-white p-6 border border-slate-200 space-y-3"
          >
            <h3 className="font-extrabold text-[#061A40] text-base">
              What Happens After You Submit?
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0077E6] shrink-0 mt-0.5" />
                <span>Callback from our regional territory manager within 2 business hours</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" />
                <span>Complimentary sandbox keys to test activation &amp; instant unlock</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0077E6] shrink-0 mt-0.5" />
                <span>Custom wholesale tier pricing for distributors &amp; NBFCs</span>
              </li>
            </ul>
          </Tilt3DCard>
        </motion.div>

        {/* Right: Interactive Inquiry Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="lg:col-span-7"
        >
          <div className="rounded-3xl bg-white p-6 sm:p-10 border border-slate-200 card-premium">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#061A40]">
                  Inquiry Received by EMI Shield!
                </h2>
                <p className="text-slate-600 max-w-md mx-auto text-sm sm:text-base">
                  Thank you, <strong>{form.fullName || "Partner"}</strong>. Our Bengaluru onboarding specialist will contact{" "}
                  <strong>{form.phone || form.email}</strong> shortly with your Emi Shield say pay securedemo access.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-[#061A40] text-white hover:bg-[#0077E6] transition cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#061A40]">
                    Partner Onboarding &amp; Key Request Form
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Select your role and share your monthly device volume.
                  </p>
                </div>

                {/* Role Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    I am inquiring as a:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {PARTNER_TYPES.map((type) => {
                      const Icon = type.icon;
                      const active = partnerType === type.id;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setPartnerType(type.id)}
                          className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                            active
                              ? "bg-[#061A40] text-white border-[#0077E6] shadow-md"
                              : "bg-[#F8FAFC] text-[#061A40] border-slate-200 hover:border-[#0077E6]/50"
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 mb-1.5 ${
                              active ? "text-[#FF8C00]" : "text-[#0077E6]"
                            }`}
                          />
                          <span className="block text-xs font-bold leading-snug">
                            {type.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#061A40] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g., Rajesh Kulkarni"
                      className="w-full px-4 py-2.5 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0077E6]/40 focus:border-[#0077E6]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#061A40] mb-1.5">
                      Store / Company Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.businessName}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                      placeholder="e.g., Sri Balaji Mobiles"
                      className="w-full px-4 py-2.5 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0077E6]/40 focus:border-[#0077E6]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#061A40] mb-1.5">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-2.5 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0077E6]/40 focus:border-[#0077E6]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#061A40] mb-1.5">
                      Business Email
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.in"
                      className="w-full px-4 py-2.5 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0077E6]/40 focus:border-[#0077E6]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#061A40] mb-1.5">
                      City &amp; State *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="e.g., Bengaluru, Karnataka"
                      className="w-full px-4 py-2.5 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0077E6]/40 focus:border-[#0077E6]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#061A40] mb-1.5">
                      Monthly Financed Smartphones
                    </label>
                    <select
                      value={form.monthlyVolume}
                      onChange={(e) =>
                        setForm({ ...form, monthlyVolume: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl text-sm border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0077E6]/40 focus:border-[#0077E6]"
                    >
                      <option>Under 50 devices / month</option>
                      <option>50 – 250 devices / month</option>
                      <option>250 – 1,000 devices / month</option>
                      <option>1,000+ devices / month (Distributor / NBFC)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#061A40] mb-1.5">
                    Message / Requirements
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your sub-dealer network, retail counters, or LMS integration needs..."
                    className="w-full px-4 py-2.5 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0077E6]/40 focus:border-[#0077E6]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm sm:text-base font-bold text-white bg-gradient-to-r from-[#FF8C00] to-[#E67300] hover:from-[#FFA726] hover:to-[#FF8C00] shadow-[0_14px_30px_-8px_rgba(255,140,0,0.6)] transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Request Partner Demo &amp; Key Pricing
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </section>
    </div>
  );
}

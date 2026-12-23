export const BRAND = {
  name: "EMI Shield",
  productName: "Safe EMI Locker",
  tagline: "Lock • Pay • Secure",
  pillars: ["Device Security", "EMI Payments", "Smart Management"],
  logoPath: "/images/emi-shield-logo.jpg",
  hq: {
    city: "Bengaluru, Karnataka",
    addressLine1: "EMI Shield Technologies Pvt. Ltd.",
    addressLine2: "#417, Dinnur Main Road, Whitefield",
    addressLine3: "Bengaluru, Karnataka 560067",
    phone: "+91 97396 94929",
    supportPhone: "+91 63612 78256",
    email: "kvslocker81@gmail.com",
    supportEmail: "kvslocker81@gmail.com",
    hours: "Mon – Sat, 9:30 AM – 7:30 PM IST",
  },
};

export const KEY_METRICS = [
  { value: "420K+", label: "Financed Smartphones Secured", accent: "cobalt" },
  { value: "98.4%", label: "On-Time EMI Recovery Rate", accent: "amber" },
  { value: "< 45s", label: "Retailer Checkout Activation", accent: "cobalt" },
  { value: "3,800+", label: "Active Dealers & Distributors", accent: "amber" },
];

export const AUDIENCE_SEGMENTS = [
  {
    id: "distributors",
    badge: "For Distributors",
    title: "Territory-Wide Bulk Key Control",
    subtitle: "Scale sub-dealer networks without credit exposure.",
    description:
      "Purchase EMI locking keys in bulk, transfer allocations to hundreds of retail counters in seconds, and monitor territory-level delinquency and activation velocity from one command dashboard.",
    highlights: [
      "Instant bulk key transfer & sub-dealer wallet ledger",
      "Real-time territory risk & overdue heatmaps",
      "Automated low-balance alerts & GST-ready invoicing",
    ],
    metric: "10x faster key distribution",
    accent: "cobalt",
  },
  {
    id: "retailers",
    badge: "For Mobile Retailers",
    title: "Approve More EMI Sales Without Chasing",
    subtitle: "45-second checkout binding. Zero awkward follow-up calls.",
    description:
      "Convert walk-in smartphone buyers confidently. Link financed Android devices to EMI Shield before handover, let automated on-screen reminders nudge buyers on time, and protect store working capital.",
    highlights: [
      "QR & Zero-Touch enrollment in under 45 seconds",
      "Custom store-branded reminder banners & UPI payment link",
      "Instant auto-unlock seconds after installment clears",
    ],
    metric: "42% higher EMI conversion",
    accent: "amber",
  },
  {
    id: "lenders",
    badge: "For Lenders & NBFCs",
    title: "Policy-Level Compliance & Lower NPAs",
    subtitle: "Deterministic Android Enterprise enforcement at scale.",
    description:
      "Integrate EMI Shield via REST APIs and webhooks directly into your Loan Management System (LMS). Automate grace windows, soft reminders, partial-app restrictions, and full compliance locks.",
    highlights: [
      "Tamper-resistant device owner policy & factory-reset guard",
      "Automated LMS webhook sync for real-time reconciliation",
      "Audit-ready consent logs & RBI digital lending aligned flows",
    ],
    metric: "68% drop in 30+ DPD defaults",
    accent: "cobalt",
  },
  {
    id: "customers",
    badge: "For End Customers",
    title: "Transparent Reminders & Instant Freedom",
    subtitle: "No surprise lockouts. Clear dues, instant UPI unlock.",
    description:
      "Smartphone buyers stay informed with polite pre-due alerts, clear installment schedules, emergency calling access at all times, and immediate one-tap unlock after paying—plus permanent unbinding on loan closure.",
    highlights: [
      "Pre-due notifications 3 days & 24 hours before due date",
      "Emergency dialer & payment apps remain accessible during lock",
      "Automatic permanent shield removal after final EMI",
    ],
    metric: "100% transparent repayment flow",
    accent: "amber",
  },
];

export const CORE_CAPABILITIES = [
  {
    step: "01",
    title: "Bulk Key Allocation",
    tag: "Distributor Network",
    summary:
      "Distributors purchase key packs and allocate licenses across hundreds of retail outlets in seconds with hierarchical sub-wallet tracking and instant recall for unused keys.",
    specs: ["Instant OTP / API Key Transfer", "Sub-Dealer Credit Limits", "Live Key Ledger"],
  },
  {
    step: "02",
    title: "Fast Device Activation",
    tag: "< 45s Store Checkout",
    summary:
      "Retailers bind any financed Android smartphone (Android 9–15 across Samsung, Vivo, Oppo, Xiaomi, Realme, Motorola & OnePlus) via QR scan or USB provisioning before customer exit.",
    specs: ["Zero-Touch QR Setup", "IMEI + SIM Binding", "Customer Consent Capture"],
  },
  {
    step: "03",
    title: "Smart Payment Alerts",
    tag: "Automated Nudges",
    summary:
      "Scheduled on-screen reminders, WhatsApp/SMS notifications, and interactive payment overlays appear automatically before and after EMI due dates—cutting forgetfulness before lock is ever needed.",
    specs: ["3-Day Pre-Due Alerts", "Embedded UPI QR / Link", "Regional Language Support"],
  },
  {
    step: "04",
    title: "Automated Lock & Instant Unlock",
    tag: "Policy Enforcement",
    summary:
      "When an installment passes the configured grace period, Emi Shield say pay secureapplies a tamper-proof lock screen showing due amount and pay button. The moment payment settles, the phone unlocks automatically.",
    specs: ["Factory-Reset Protection", "Emergency Calls Preserved", "< 3s Cloud Unlock"],
  },
  {
    step: "05",
    title: "Real-Time Tracking & Reports",
    tag: "Territory Intelligence",
    summary:
      "Gain live visibility into active financed devices, upcoming collections, overdue buckets (1–7, 8–30, 30+ DPD), and store-by-store repayment scores with downloadable MIS exports.",
    specs: ["Live Collection Heatmap", "Retailer Scorecard", "Automated LMS Webhooks"],
  },
  {
    step: "06",
    title: "End-of-Tenure Auto Release",
    tag: "Clean Closure",
    summary:
      "Upon completion of the final EMI, EMI Shield issues an automatic permanent release command, removing all enterprise management policies and sending a digital NOC confirmation to the buyer.",
    specs: ["Zero-Touch Unenrollment", "Digital Closure Receipt", "Full Device Ownership"],
  },
];

export const LEADERSHIP_TEAM = [
  {
    name: "Arjun Deshmukh",
    role: "Co-Founder & Chief Executive Officer",
    tenure: "14 yrs in Fintech & Retail Credit",
    bio: "Previously led merchant credit distribution across 18 Indian states. Founded EMI Shield to give neighborhood mobile retailers and regional distributors bank-grade default protection.",
    focus: "Distributor Strategy & NBFC Partnerships",
    initials: "AD",
  },
  {
    name: "Kavya Subramanian",
    role: "Co-Founder & Chief Technology Officer",
    tenure: "12 yrs in Android Systems & MDM",
    bio: "Former Principal Android Security Architect in Bengaluru. Designed Safe EMI Locker's low-latency policy engine, tamper-resistant provisioning, and sub-3-second cloud unlock pipeline.",
    focus: "Android Enterprise & Cloud Security",
    initials: "KS",
  },
  {
    name: "Rohan Malhotra",
    role: "VP of Channel Growth & Operations",
    tenure: "11 yrs in Telecom & Mobile Retail",
    bio: "Built tier-2 and tier-3 smartphone distribution networks across North and West India. Heads distributor onboarding, retailer training academies, and 24/7 partner support.",
    focus: "Pan-India Retail & Distributor Network",
    initials: "RM",
  },
  {
    name: "Meera Nair",
    role: "Head of Compliance & Customer Trust",
    tenure: "9 yrs in Digital Lending Governance",
    bio: "Champions transparent borrower communication, explicit digital consent workflows, emergency-access safeguards, and fair-practice compliance across every Emi Shield say pay securedeployment.",
    focus: "Borrower Trust & Lending Governance",
    initials: "MN",
  },
];

export const FAQS = [
  {
    category: "Retailers & Activation",
    q: "How long does it take to activate Emi Shield say pay secureon a new smartphone?",
    a: "Under 45 seconds. During store billing, the retailer scans the Emi Shield say pay secureQR code during initial setup (or via quick provisioning), enters the IMEI and EMI schedule, captures digital buyer consent, and hands over the phone.",
  },
  {
    category: "Security & Tampering",
    q: "Can a buyer bypass the lock by performing a factory reset or flashing firmware?",
    a: "No. Emi Shield say pay secureoperates at the Android Enterprise Device Owner policy level with FRP (Factory Reset Protection) and boot-persistence safeguards. Even if someone attempts a hard reset or removes the SIM, the device re-locks automatically upon boot.",
  },
  {
    category: "End Customers",
    q: "What happens if the customer needs to make an emergency call while locked?",
    a: "Safety first: emergency numbers (112, police, ambulance) and the designated retailer/lender support helpline remain reachable at all times, alongside the UPI payment screen for instant self-unlock.",
  },
  {
    category: "Payments & Unlocking",
    q: "How fast does the smartphone unlock after an overdue EMI is paid?",
    a: "Within 3 to 5 seconds of payment confirmation via integrated UPI/payment gateway or retailer portal marking. If the device is temporarily offline, an encrypted offline unlock token can also be issued by the retailer.",
  },
  {
    category: "Distributors",
    q: "How does bulk key allocation work for distributors with multiple sub-dealers?",
    a: "Distributors buy key bundles at wholesale tiers and transfer any quantity of keys to linked retailer accounts instantly from the mobile app or web console. Unused keys can be recalled or reallocated anytime.",
  },
  {
    category: "Loan Closure",
    q: "Is the locker permanently removed once the customer pays all EMIs?",
    a: "Yes. As soon as the final EMI is settled, EMI Shield triggers a permanent release policy that cleanly removes Emi Shield say pay securefrom the device with zero residual restrictions.",
  },
];

export const BLOG_POSTS = [
  {
    slug: "how-safe-emi-locker-reduces-smartphone-defaults-by-68-percent",
    title: "How Emi Shield say pay secureReduces Smartphone Financing Defaults by 68%",
    category: "Recovery Strategy",
    readTime: "5 min read",
    date: "Dec 14, 2026",
    author: "Arjun Deshmukh",
    authorRole: "CEO, EMI Shield",
    excerpt:
      "Why manual phone calls fail in India's zero-down-payment mobile market—and how automated pre-due nudges plus policy-level locking transform cash recovery.",
    coverTag: "Default Prevention",
    metricsHighlight: "68% Lower 30+ DPD",
    sections: [
      {
        heading: "The Hidden Cost of Manual EMI Follow-Ups",
        body: "Across India's tier-2 and tier-3 smartphone counters, retailers and local financiers lose between 8% and 14% of net margins simply chasing delayed installments. Staff spend hours calling unresponsive numbers, while overdue inventory quickly ages past 30 days past due (DPD).",
      },
      {
        heading: "Shifting from Reactive Chasing to Automated Prevention",
        body: "Emi Shield say pay securereplaces manual chasing with a predictable 3-stage digital lifecycle: polite pre-due on-screen alerts 72 hours before due date, interactive grace-period reminders with an embedded UPI Pay button, and automatic policy-level locking only when the grace window expires.",
      },
      {
        heading: "Why Buyers Pay Faster Without Friction",
        body: "Across 420,000+ enrolled Android smartphones, over 74% of delayed installments clear within 4 hours of the first smart alert or soft lock—without a single phone call from the retailer. Instant 3-second cloud unlock builds mutual trust and preserves long-term customer repeat business.",
      },
    ],
  },
  {
    slug: "45-second-checkout-activation-guide-for-mobile-retailers",
    title: "The 45-Second Checkout Guide: Securing Financed Phones Before Handover",
    category: "Retail Playbook",
    readTime: "4 min read",
    date: "Dec 06, 2026",
    author: "Rohan Malhotra",
    authorRole: "VP Channel Growth",
    excerpt:
      "Step-by-step store SOP for Indian mobile retailers to enroll Samsung, Vivo, Oppo, Xiaomi, and Realme phones without slowing down counter billing.",
    coverTag: "Store SOP",
    metricsHighlight: "< 45s Activation",
    sections: [
      {
        heading: "Speed at the Counter Wins the Sale",
        body: "Weekend rush hours at mobile showrooms leave zero room for 10-minute MDM setups. EMI Shield streamlines provisioning into a 3-step barcode flow so sales promoters can enroll the device while generating the GST invoice.",
      },
      {
        heading: "Three Steps Every Sales Executive Follows",
        body: "Step 1: On the brand-new phone's welcome screen, tap 6 times to open the QR scanner and scan your store's EMI Shield provisioning QR. Step 2: Enter the customer's phone number, IMEI auto-syncs, and pick the EMI plan template (e.g., 6 or 9 months). Step 3: Capture buyer's digital OTP consent and hand over the ready-to-use device.",
      },
      {
        heading: "Protecting Store Margins on Every Brand",
        body: "Whether your showroom finances budget 5G handsets or flagship foldables, uniform policy controls ensure zero gaps across Android 9 through Android 15.",
      },
    ],
  },
  {
    slug: "bulk-key-allocation-blueprint-for-regional-distributors",
    title: "Bulk Key Allocation Blueprint: Scaling 200+ Sub-Dealers Safely",
    category: "Distributor Growth",
    readTime: "6 min read",
    date: "Nov 24, 2026",
    author: "Kavya Subramanian",
    authorRole: "CTO, EMI Shield",
    excerpt:
      "How regional smartphone distributors manage wholesale key inventory, sub-dealer credit limits, and live territory collection analytics from one console.",
    coverTag: "Distribution Scale",
    metricsHighlight: "10x Faster Allocation",
    sections: [
      {
        heading: "Eliminating Key Bottlenecks Across Districts",
        body: "When a sub-dealer runs out of EMI keys on a busy festival evening, a lost sale hurts both the retailer and the distributor. EMI Shield's hierarchical wallet lets distributors transfer 10, 100, or 1,000 keys in two taps—with automated low-stock alerts.",
      },
      {
        heading: "Real-Time Territory Health & Risk Scoring",
        body: "Instead of waiting for month-end spreadsheets, distributors view live collection ratios by town, retailer, and handset brand. High-performing counters qualify for instant key credit, while high-risk pockets trigger stricter grace-period policies.",
      },
      {
        heading: "Full Auditability & GST Compliance",
        body: "Every key movement, activation, and recall is logged with timestamps and GST-ready billing statements, making partner reconciliation effortless.",
      },
    ],
  },
  {
    slug: "android-enterprise-tamper-protection-explained",
    title: "Inside Android Enterprise Tamper Protection: Why Factory Resets Don't Bypass EMI Shield",
    category: "Security Architecture",
    readTime: "5 min read",
    date: "Nov 11, 2026",
    author: "Kavya Subramanian",
    authorRole: "CTO, EMI Shield",
    excerpt:
      "A technical look at Device Owner policies, Factory Reset Protection (FRP), SIM-swap detection, and offline unlock tokens in Safe EMI Locker.",
    coverTag: "Deep Tech",
    metricsHighlight: "99.98% Policy Uptime",
    sections: [
      {
        heading: "Why Legacy Overlay Apps Failed",
        body: "First-generation EMI lockers relied on simple Accessibility overlays that users could uninstall in Safe Mode or clear via settings. Modern smartphone financing requires OS-native enforcement.",
      },
      {
        heading: "Device Owner Mode & Persistent Re-Enrollment",
        body: "EMI Shield provisions as an authorized Android Enterprise Device Owner with restricted developer options, disabled USB debugging during lock, and hardened Factory Reset Protection. Even after an unauthorized reset attempt, the device re-establishes its lock policy on first boot.",
      },
      {
        heading: "Offline Resilience When Data Is Turned Off",
        body: "What if a borrower disables Wi-Fi and mobile data before the due date? Emi Shield say pay securemaintains an encrypted local policy schedule inside secure storage—triggering the lock precisely on schedule even without internet access, and accepting cryptographic offline unlock codes when paid in cash at the store.",
      },
    ],
  },
  {
    slug: "transparent-emi-locking-building-trust-with-smartphone-buyers",
    title: "Transparent EMI Locking: How Ethical UX Improves Repayment & Repeat Sales",
    category: "Customer Trust",
    readTime: "4 min read",
    date: "Oct 29, 2026",
    author: "Meera Nair",
    authorRole: "Head of Compliance & Trust",
    excerpt:
      "Great recovery tech respects the borrower. Learn how clear consent, emergency calling access, and polite pre-due alerts build customer loyalty.",
    coverTag: "Ethical Fintech",
    metricsHighlight: "4.8/5 Partner CSAT",
    sections: [
      {
        heading: "Clarity at Purchase Eliminates Disputes",
        body: "Customer friction almost always stems from surprises. EMI Shield mandates clear OTP/screen consent at checkout explaining due dates, reminder schedules, and exact unbinding upon final payment.",
      },
      {
        heading: "Emergency Safeguards Built Into Every Lock State",
        body: "Even when an overdue device is restricted, buyers can always dial national emergency numbers, call their retailer's support desk, and complete instant UPI settlement right from the lock screen.",
      },
      {
        heading: "Automatic NOC & Permanent Release",
        body: "The moment the final installment clears, Emi Shield say pay secureautomatically uninstalls its management policy and delivers a digital closure confirmation—turning a first-time EMI buyer into a lifelong showroom customer.",
      },
    ],
  },
];

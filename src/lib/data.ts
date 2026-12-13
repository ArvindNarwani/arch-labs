export const brand = {
  name: "Arch Labs",
  tagline: "Connect. Create. Conquer.",
  owner: "Arvind Narwani",
  role: "Founder & Lead Engineer",
  email: "arvindnarwani.pk@gmail.com",
  phone: "+92 330 6725758",
  whatsapp: "https://wa.me/923306725758?text=" + encodeURIComponent("Hi Arch Labs, I\u2019d like to discuss a project."),
  booking: "https://cal.com/arvind-narwani-dkh9xq/30min",
  location: "Karachi, Pakistan • Working worldwide",
  domain: "arch-labs.studio",
  formspreeEndpoint: "https://formspree.io/f/xzegekpl",
  socials: {
    github: "https://github.com/ArvindNarwani",
    linkedin: "https://www.linkedin.com/in/arvind-narwani-058878267/",
    twitter: "https://twitter.com/ArvindNarwani",
  },
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

export const stats = [
  { value: "3", suffix: "", label: "Core specialties" },
  { value: "100", suffix: "%", label: "Mobile-first builds" },
  { value: "E2E", suffix: "", label: "Idea to launch" },
  { value: "24h", suffix: "", label: "Response commitment" },
];

export const services = [
  {
    id: "build",
    pillar: "Build",
    number: "01",
    title: "Full-Stack Web Development",
    description:
      "End-to-end websites and web applications engineered for speed, security, and scale. From company sites to custom portals and dashboards — built to perform.",
    points: [
      "Custom web apps, portals & dashboards",
      "WordPress & WooCommerce engineering",
      "REST APIs & third-party integrations",
      "High-performance, mobile-first builds",
    ],
  },
  {
    id: "grow",
    pillar: "Grow",
    number: "02",
    title: "SEO & Performance Growth",
    description:
      "Technical SEO and performance optimization that turns your site into a growth engine. We fix what's slow, surface what matters, and make you findable.",
    points: [
      "Technical SEO audits & fixes",
      "Core Web Vitals & speed optimization",
      "On-page SEO & content structure",
      "Analytics & measurable reporting",
    ],
  },
  {
    id: "train",
    pillar: "Train",
    number: "03",
    title: "Data Annotation for AI",
    description:
      "Precise, quality-controlled data labeling that trains smarter AI models. Structured workflows, multi-pass QA, and confidentiality you can trust.",
    points: [
      "Image, text & document annotation",
      "Multi-pass QA & accuracy targets",
      "Secure handling & NDA-ready process",
      "Scalable throughput for ML teams",
    ],
  },
];

export const projects = [
  {
    slug: "lifeinno",
    name: "LifeInno.pk",
    category: "E-Commerce / Build",
    description:
      "A Pakistan-based e-commerce brand for home & kitchen essentials \u2014 structured catalog, clear categories, and a conversion-focused shopping experience with COD and WhatsApp support.",
    tags: ["WordPress", "WooCommerce", "E-Commerce", "Pakistan"],
    outcome: "Live store \u2022 Pakistan",
    href: "https://lifeinno.pk/",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600&auto=format&fit=crop",
    challenge:
      "LifeInno needed a trustworthy online storefront to sell home and kitchen products across Pakistan. The store had to make browsing easy, build confidence, and support local buying habits like cash-on-delivery and WhatsApp inquiries.",
    solution: [
      "Built a clean WordPress/WooCommerce storefront with clear category structure (kitchen organizers, wall decor, home decor, Islamic wall art, household essentials).",
      "Designed product and collection pages for easy browsing on mobile and desktop.",
      "Added trust and conversion essentials: COD messaging, delivery/returns policies, contact options, and WhatsApp support.",
      "Set up the core store flow \u2014 product catalog, cart, wishlist/account, and customer support touchpoints.",
    ],
    results: [
      "Live e-commerce store serving customers across Pakistan.",
      "Clear category-led shopping experience for a growing product catalog.",
      "Local-trust checkout flow with Cash on Delivery and WhatsApp support.",
    ],
  },
  {
    slug: "ai-data-annotation",
    name: "AI Data Annotation",
    category: "Data Annotation / Train",
    description:
      "Structured image and text annotation for an AI team \u2014 clear guidelines, multi-pass QA, and secure handling from pilot to delivery.",
    tags: ["Image Annotation", "Text Annotation", "Multi-pass QA", "NDA-ready"],
    outcome: "Pilot to production",
    href: "",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1600&auto=format&fit=crop",
    challenge:
      "The client needed consistent labeled data for model training, but early labels were inconsistent and edge cases were undefined. The data was sensitive and had to stay in a controlled workspace.",
    solution: [
      "Wrote annotation guidelines with the client: label definitions, edge cases, and examples of correct and incorrect work.",
      "Ran a small pilot batch and measured agreement before scaling, so disagreements surfaced while they were cheap to fix.",
      "Used multi-pass QA: annotators label, a second pass reviews, and disagreements go to a reviewer with a written resolution.",
      "Kept data in private project storage with restricted access, an NDA, and deletion on request at the end.",
      "Delivered structured datasets with an accuracy summary and an error breakdown by label and edge case.",
    ],
    results: [
      "A repeatable guideline and QA process the client can keep using.",
      "Measured agreement before scaling, not after.",
      "Confidential handling from pilot through delivery.",
    ],
  },
  {
    slug: "performance-seo-overhaul",
    name: "Performance & SEO Overhaul",
    category: "SEO / Grow",
    description:
      "A technical audit and optimization pass focused on speed, structure, and search readiness \u2014 the foundations that help pages rank and convert.",
    tags: ["Core Web Vitals", "Technical SEO", "Analytics"],
    outcome: "Speed & visibility lift",
    href: "",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
    challenge:
      "The site needed to load faster, be easier for search engines to understand, and give users a smoother path to action.",
    solution: [
      "Ran a technical SEO and performance audit to identify blockers.",
      "Improved page structure, metadata, and indexing signals.",
      "Optimized loading behavior and Core Web Vitals fundamentals.",
      "Set up a clearer measurement baseline for ongoing improvements.",
    ],
    results: [
      "Faster, smoother page experience.",
      "Cleaner technical foundation for search visibility.",
      "Clear priorities for continued growth.",
    ],
  },
];

export const process = [
  {
    step: "01",
    title: "Discover",
    text: "We learn your goals, audience, and constraints. Clear scope, clear success metrics.",
    duration: "1–2 weeks",
    ourActions: [
      "Workshop your goals, audience, constraints, and existing assets.",
      "Audit what exists: site, analytics, content, and technical setup.",
      "Define scope, success metrics, risks, and the shape of the engagement.",
      "Deliver a written proposal with timeline, responsibilities, and cost.",
    ],
    clientActions: [
      "Share goals, access, existing content, and any hard constraints.",
      "Nominate one decision-maker for the project.",
      "Review and approve the scope, success metrics, and proposal.",
    ],
    deliverables: [
      "Discovery brief and scope",
      "Success metrics and measurement plan",
      "Proposal, timeline, and cost",
      "Risk and dependency list",
    ],
  },
  {
    step: "02",
    title: "Design & Plan",
    text: "Architecture, UX, and a concrete plan — so what we build is exactly what you need.",
    duration: "1–3 weeks",
    ourActions: [
      "Turn the brief into sitemap, user flows, and wireframes.",
      "Set the visual direction and design the key templates.",
      "Choose the architecture, data model, and integrations.",
      "Write the build plan, test plan, and performance budget.",
    ],
    clientActions: [
      "Review wireframes and designs; give consolidated feedback.",
      "Provide brand assets, copy, and content before build starts.",
      "Confirm priorities and approve the plan.",
    ],
    deliverables: [
      "Sitemap and user flows",
      "Wireframes and key designs",
      "Architecture and data model",
      "Build plan, test plan, and schedule",
    ],
  },
  {
    step: "03",
    title: "Build & Execute",
    text: "Clean engineering with modern stacks. Fast iterations, visible progress every week.",
    duration: "3–8 weeks",
    ourActions: [
      "Set up the repository, environments, and deployment pipeline.",
      "Build in weekly increments with a demo every week.",
      "Integrate content, forms, analytics, and third-party services.",
      "Keep performance, accessibility, and security in the build, not bolted on.",
    ],
    clientActions: [
      "Attend the weekly demo and give feedback within two business days.",
      "Provide content, images, and approvals as scheduled.",
      "Flag scope changes early so they can be priced and planned.",
    ],
    deliverables: [
      "Working staging build",
      "Weekly demos and progress notes",
      "Integrated CMS, forms, and analytics",
      "Content loaded and reviewed",
    ],
  },
  {
    step: "04",
    title: "Review & QA",
    text: "Performance, security, and quality checks. Nothing ships until it's solid.",
    duration: "1–2 weeks",
    ourActions: [
      "Run functional, cross-browser, and device checks.",
      "Test accessibility, performance, security, and edge cases.",
      "Fix defects and prepare the release candidate.",
      "Support your UAT and record sign-off.",
    ],
    clientActions: [
      "Test the staging build against real scenarios.",
      "Report issues in one consolidated list.",
      "Sign off the release candidate.",
    ],
    deliverables: [
      "Test report and defect log",
      "Accessibility and performance results",
      "Release candidate",
      "UAT sign-off",
    ],
  },
  {
    step: "05",
    title: "Launch & Support",
    text: "Smooth deployment, handover, and support — so you keep growing after launch.",
    duration: "1 week + 30 days",
    ourActions: [
      "Deploy to production, configure DNS, HTTPS, and monitoring.",
      "Set up backups, alerts, and the support runbook.",
      "Train your team and hand over documentation and credentials.",
      "Provide 30 days of post-launch support and a final report.",
    ],
    clientActions: [
      "Approve the launch and the content freeze.",
      "Attend training and nominate an internal owner.",
      "Take ownership of accounts, billing, and credentials.",
    ],
    deliverables: [
      "Live product",
      "Monitoring, backups, and runbook",
      "Training, documentation, and credentials",
      "30-day support and final report",
    ],
  },
];

export const testimonials = [
  {
    quote:
      "You work directly with the engineer building your product. Clear communication, fast iterations, and no layers of account managers.",
    name: "Direct access",
    role: "Founder-led delivery",
  },
  {
    quote:
      "We care about speed, clarity, and details that make a product feel real — from performance to the final polish.",
    name: "Quality over noise",
    role: "Performance-first builds",
  },
  {
    quote:
      "Honest scope, transparent progress, and a clean handover. We build things you can actually own and grow.",
    name: "Built to last",
    role: "Long-term mindset",
  },
];

export const faqs = [
  {
    q: "What services does Arch Labs offer?",
    a: "We specialize in three pillars: Build (full-stack web development, web apps, WordPress/WooCommerce), Grow (technical SEO and performance optimization), and Train (data annotation for AI/ML teams).",
  },
  {
    q: "How do we start a project?",
    a: "Send us a message with your goal. We'll schedule a quick discovery call, define scope and timeline, then get to work with transparent updates throughout.",
  },
  {
    q: "Do you work with clients worldwide?",
    a: "Yes. We're based in Karachi, Pakistan and work with clients globally. We keep communication clear and async-friendly across time zones.",
  },
  {
    q: "What makes Arch Labs different?",
    a: "You work directly with engineers who care about outcomes — not just deliverables. We focus on speed, quality, and measurable results, with honest communication at every step.",
  },
];

export type Solution = {
  slug: string;
  name: string;
  service: "build" | "grow" | "train";
  serviceLabel: string;
  outcome: string;
  description: string;
  idealFor: string;
  includes: string[];
  timeline: string;
  pricing: string;
  faqs: { q: string; a: string }[];
};

export const solutions: Solution[] = [
  {
    slug: "website-launch",
    name: "Website Launch",
    service: "build",
    serviceLabel: "Web Development",
    outcome: "A credible site that turns visitors into inquiries.",
    description:
      "A fast, well-structured marketing site with the pages you need to sell, built on a stack you can grow.",
    idealFor: "Small businesses and studios that need a professional web presence.",
    includes: [
      "Discovery, sitemap, and content structure",
      "Custom design for 5–7 pages",
      "Responsive build with CMS-ready content",
      "Contact and quote forms with spam protection",
      "SEO basics: metadata, sitemap, robots, schema",
      "Analytics setup and 30 days of support",
    ],
    timeline: "3–5 weeks",
    pricing: "From $1,500",
    faqs: [
      {
        q: "Can I edit the content myself?",
        a: "Yes. Content is structured so it can be managed from a CMS. In v1 we can wire a simple editor or manage updates for you.",
      },
      {
        q: "Do you write the copy?",
        a: "We structure and edit copy, and can write it as an add-on. You always approve the final text.",
      },
      {
        q: "What do you need from me?",
        a: "Brand assets, access to your domain, and one decision-maker for approvals.",
      },
    ],
  },
  {
    slug: "web-app-mvp",
    name: "Web App MVP",
    service: "build",
    serviceLabel: "Web Development",
    outcome: "A working product you can put in front of users.",
    description:
      "A focused MVP with the smallest feature set that proves the idea: accounts, core workflow, and a clean foundation.",
    idealFor: "Founders and teams validating a product idea.",
    includes: [
      "Product scoping and user flows",
      "Design system and key screens",
      "Authentication, roles, and database",
      "Core feature build and API integrations",
      "Staging, production deploy, and monitoring",
      "Handover docs and 30 days of support",
    ],
    timeline: "6–10 weeks",
    pricing: "From $5,000",
    faqs: [
      {
        q: "What is not included?",
        a: "Payments, complex integrations, and native mobile apps are scoped separately. We will tell you before you commit.",
      },
      {
        q: "Who owns the code?",
        a: "You do. Source code, accounts, and documentation are handed over at launch.",
      },
      {
        q: "Can you keep working after the MVP?",
        a: "Yes. We offer ongoing support and planned iterations after launch.",
      },
    ],
  },
  {
    slug: "technical-seo-audit",
    name: "Technical SEO Audit",
    service: "grow",
    serviceLabel: "SEO & Performance",
    outcome: "Know exactly what is blocking growth.",
    description:
      "A hands-on audit of crawlability, indexation, speed, and structure, with a prioritized fix list.",
    idealFor: "Sites with traffic potential but unclear technical problems.",
    includes: [
      "Full crawl and indexation review",
      "Core Web Vitals and performance analysis",
      "Metadata, headings, and internal linking review",
      "Schema and search-console diagnostics",
      "Prioritized fix backlog with effort/impact",
      "90-minute walkthrough of the findings",
    ],
    timeline: "1–2 weeks",
    pricing: "From $600",
    faqs: [
      {
        q: "Do you implement the fixes?",
        a: "Yes, as an add-on. The audit is standalone if you have a developer.",
      },
      {
        q: "How do you measure impact?",
        a: "We baseline Search Console and analytics before changes, then compare after.",
      },
      {
        q: "Is this useful for a small site?",
        a: "Yes. Small sites often have a few high-impact issues that are cheap to fix.",
      },
    ],
  },
  {
    slug: "seo-growth-sprint",
    name: "SEO Growth Sprint",
    service: "grow",
    serviceLabel: "SEO & Performance",
    outcome: "Compound organic traffic, measured monthly.",
    description:
      "A 3-month sprint covering the fundamentals that compound: technical health, on-page, content plan, and reporting.",
    idealFor: "Businesses that want steady organic growth, not vanity metrics.",
    includes: [
      "Keyword map tied to service pages",
      "On-page optimization for priority pages",
      "Content plan and briefs",
      "Internal linking and schema improvements",
      "Monthly measurement and reporting",
      "90-day growth roadmap",
    ],
    timeline: "3 months",
    pricing: "From $1,200 / month",
    faqs: [
      {
        q: "How fast will I see results?",
        a: "Technical fixes can show in weeks. Rankings and traffic usually take 3–6 months.",
      },
      {
        q: "Do you guarantee rankings?",
        a: "No. Anyone who guarantees a position is guessing. We commit to the work and report the evidence.",
      },
      {
        q: "Who writes the content?",
        a: "We can write it or work with your writer using our briefs.",
      },
    ],
  },
  {
    slug: "annotation-pilot",
    name: "Annotation Pilot",
    service: "train",
    serviceLabel: "Data Annotation",
    outcome: "Quality evidence before you scale.",
    description:
      "A small, controlled pilot on one data type so you can judge accuracy, communication, and fit.",
    idealFor: "AI teams that need consistent labels and a trustworthy partner.",
    includes: [
      "Annotation guidelines review",
      "One data type and one task type",
      "Multi-pass QA",
      "Accuracy report with error analysis",
      "Secure workspace and NDA",
      "Scale-up plan and pricing",
    ],
    timeline: "1–2 weeks",
    pricing: "From $800",
    faqs: [
      {
        q: "What data types do you handle?",
        a: "Image, text, and document annotation in the pilot. Video and audio are scoped case by case.",
      },
      {
        q: "How is accuracy measured?",
        a: "Against an agreed sample reviewed by a second annotator, with disagreements analyzed.",
      },
      {
        q: "Is my data secure?",
        a: "Yes. Private storage, restricted access, and deletion on request. We sign NDAs.",
      },
    ],
  },
  {
    slug: "managed-annotation",
    name: "Managed Annotation Team",
    service: "train",
    serviceLabel: "Data Annotation",
    outcome: "Consistent labels at scale.",
    description:
      "A dedicated annotation workflow with QA, throughput commitments, and weekly reporting.",
    idealFor: "Teams with recurring annotation volume and quality requirements.",
    includes: [
      "Dedicated annotators and reviewer",
      "Guideline maintenance and calibration",
      "Multi-pass QA and accuracy targets",
      "Secure project workspace",
      "Weekly throughput and quality reports",
      "Flexible scale up or down",
    ],
    timeline: "Monthly",
    pricing: "Custom quote",
    faqs: [
      {
        q: "How is pricing calculated?",
        a: "By task volume, complexity, and QA level. We quote after a short scoping call.",
      },
      {
        q: "Can you work in our tools?",
        a: "Often yes. Tell us the tool in the first call and we will confirm.",
      },
      {
        q: "How do you handle confidentiality?",
        a: "NDA, restricted workspace, access control, and deletion on request. See the Security page.",
      },
    ],
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  category: string;
  tags: string[];
  sections: { title?: string; body?: string[]; bullets?: string[] }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "five-step-process",
    title: "Why we deliver in five steps",
    excerpt:
      "A clear process is not bureaucracy. It is how scope stays honest and quality survives the deadline.",
    date: "2026-12-12",
    readingTime: "4 min",
    category: "Process",
    tags: ["Process", "Delivery"],
    sections: [
      {
        body: [
          "Most project pain comes from ambiguity, not from missing talent. When scope, ownership, and success metrics are vague, every decision becomes a negotiation.",
          "Our five-step process exists to remove that ambiguity. Each step has an owner, an output, and a gate.",
        ],
      },
      {
        title: "The five steps",
        bullets: [
          "Discover: agree on goals, audience, constraints, and success metrics.",
          "Design & Plan: decide architecture, experience, and scope before code.",
          "Build & Execute: ship in weekly increments with visible progress.",
          "Review & QA: test performance, security, accessibility, and edge cases.",
          "Launch & Support: deploy calmly, hand over cleanly, support after launch.",
        ],
      },
      {
        title: "What it changes",
        body: [
          "You always know what happens next and what you get. Changes are priced, not absorbed silently. And nothing ships without a release candidate you have signed off.",
          "If a project skips these steps, it usually pays for them later.",
        ],
      },
    ],
  },
  {
    slug: "core-web-vitals-plain-english",
    title: "Core Web Vitals, in plain English",
    excerpt:
      "LCP, INP, and CLS measure what users feel: does it load, does it respond, and does it stay still?",
    date: "2026-12-10",
    readingTime: "5 min",
    category: "SEO",
    tags: ["SEO", "Performance"],
    sections: [
      {
        body: [
          "Core Web Vitals are three numbers Google uses to describe how a page feels to a real person. They are not abstract scores; each maps to a frustration.",
        ],
      },
      {
        title: "LCP — Largest Contentful Paint",
        body: [
          "How long until the main content appears. A slow LCP feels like the site is broken. Target: 2.5 seconds or less.",
          "Common fixes: compress and size images, preload the hero asset, cut render-blocking scripts, and serve from a CDN.",
        ],
      },
      {
        title: "INP — Interaction to Next Paint",
        body: [
          "How quickly the page responds when you click or type. Target: 200 milliseconds or less.",
          "Common fixes: break up long JavaScript tasks, defer heavy widgets, and avoid re-rendering large trees on every keystroke.",
        ],
      },
      {
        title: "CLS — Cumulative Layout Shift",
        body: [
          "How much the layout jumps while loading. Target: 0.1 or less.",
          "Common fixes: set width and height on images, reserve space for embeds and ads, and avoid injecting banners above content.",
        ],
      },
      {
        title: "Measure, then fix",
        body: [
          "Use PageSpeed Insights for lab and field data, then fix the biggest offender first. A performance budget in CI keeps the gains from slipping away.",
        ],
      },
    ],
  },
  {
    slug: "choosing-annotation-team",
    title: "What to check before hiring an annotation team",
    excerpt:
      "Accuracy claims are cheap. Ask for the QA process, the error analysis, and the security model.",
    date: "2026-12-08",
    readingTime: "5 min",
    category: "Data Annotation",
    tags: ["Data Annotation", "AI"],
    sections: [
      {
        body: [
          "Every annotation vendor says they are accurate. The useful question is: how do they know?",
        ],
      },
      {
        title: "1. The QA process",
        bullets: [
          "Are labels reviewed by a second person?",
          "Is there a calibration set and a target accuracy?",
          "How are disagreements resolved?",
        ],
      },
      {
        title: "2. Error analysis, not just a score",
        body: [
          "A single accuracy number hides the failure modes that matter. Ask for an error breakdown by class, edge case, and annotator.",
        ],
      },
      {
        title: "3. Security and confidentiality",
        bullets: [
          "NDA and written data-handling terms",
          "Private storage with restricted access",
          "Retention period and deletion on request",
          "No reuse of your data for other clients",
        ],
      },
      {
        title: "4. A pilot before scale",
        body: [
          "Run a small pilot on real data. Judge quality, communication speed, and whether the team asks good questions. Scale only after that.",
        ],
      },
    ],
  },
];






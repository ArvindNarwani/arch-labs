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
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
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
    slug: "style-by-sajda",
    name: "Style By Sajda",
    category: "E-Commerce / Build",
    description:
      "A production e-commerce store with product management, checkout integration, and a polished shopping experience built on WordPress & WooCommerce.",
    tags: ["WordPress", "WooCommerce", "Elementor"],
    outcome: "Live production store",
    href: "",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop",
    challenge:
      "The brand needed a professional online store that looked credible, made products easy to browse, and handled real customer orders smoothly.",
    solution: [
      "Built a WordPress/WooCommerce store with a polished, mobile-friendly shopping experience.",
      "Structured products and categories for simple browsing and management.",
      "Configured checkout and core store flows so orders could be handled reliably.",
      "Delivered a handover-ready setup the owner could manage day to day.",
    ],
    results: [
      "Live production store ready for real customer orders.",
      "Professional brand presence with a smooth shopping flow.",
      "Easy product management through WooCommerce.",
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





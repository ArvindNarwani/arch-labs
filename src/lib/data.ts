export const brand = {
  name: "Arch Labs",
  tagline: "Connect. Create. Conquer.",
  owner: "Arvind Narwani",
  role: "Founder & Lead Engineer",
  email: "arvindnarwani.pk@gmail.com",
  phone: "+92 330 6725758",
  whatsapp: "https://wa.me/923306725758?text=" + encodeURIComponent("Hi Arch Labs, I\u2019d like to discuss a project."),
  booking:
    "mailto:arvindnarwani.pk@gmail.com?subject=" +
    encodeURIComponent("Book a call with Arch Labs") +
    "&body=" +
    encodeURIComponent(
      "Hi Arvind,\n\nI\u2019d like to book a call to discuss a project.\n\nName:\nCompany:\nProject / goal:\nPreferred time (and timezone):\n"
    ),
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
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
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
    name: "Style By Sajda",
    category: "E-Commerce / Build",
    description:
      "A production e-commerce store with product management, checkout integration, and a polished shopping experience built on WordPress & WooCommerce.",
    tags: ["WordPress", "WooCommerce", "Elementor"],
    outcome: "Live production store",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop",
  },
  {
    name: "Custom Business Platform",
    category: "Web App / Build",
    description:
      "A custom CMS-driven platform with role-based access, RESTful APIs, and third-party integrations — engineered for real business operations.",
    tags: ["Next.js", "REST API", "MySQL"],
    outcome: "End-to-end delivery",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop",
  },
  {
    name: "Performance & SEO Overhaul",
    category: "SEO / Grow",
    description:
      "A full technical audit and optimization pass — faster load times, clean structure, and search-ready pages that actually convert.",
    tags: ["Core Web Vitals", "Technical SEO", "Analytics"],
    outcome: "Speed & visibility lift",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
  },
];

export const process = [
  {
    step: "01",
    title: "Discover",
    text: "We learn your goals, audience, and constraints. Clear scope, clear success metrics.",
  },
  {
    step: "02",
    title: "Design & Plan",
    text: "Architecture, UX, and a concrete plan — so what we build is exactly what you need.",
  },
  {
    step: "03",
    title: "Build & Execute",
    text: "Clean engineering with modern stacks. Fast iterations, visible progress every week.",
  },
  {
    step: "04",
    title: "Review & QA",
    text: "Performance, security, and quality checks. Nothing ships until it's solid.",
  },
  {
    step: "05",
    title: "Launch & Support",
    text: "Smooth deployment, handover, and support — so you keep growing after launch.",
  },
];

export const testimonials = [
  {
    quote:
      "Arvind delivered exactly what we needed — a fast, professional store that just works. Communication was clear from day one.",
    name: "E-Commerce Client",
    role: "Founder, Style By Sajda",
  },
  {
    quote:
      "The attention to performance and detail stood out. Our site loads faster and finally feels like a real product.",
    name: "Business Client",
    role: "Operations Lead",
  },
  {
    quote:
      "Reliable, technical, and easy to work with. He treats the project like his own.",
    name: "Startup Client",
    role: "Product Founder",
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





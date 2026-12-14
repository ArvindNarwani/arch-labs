import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import { getFaqs } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Arch Labs. Tell us what you're building and we'll reply within 24 hours with a clear next step. Based in Karachi, working worldwide.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Arch Labs",
    description:
      "Tell us what you're building. We'll reply within 24 hours with a clear next step.",
    url: "https://arch-labs.studio/contact",
  },
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Arch Labs",
  url: "https://arch-labs.studio/contact",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://arch-labs.studio" },
      { "@type": "ListItem", position: 2, name: "Contact", item: "https://arch-labs.studio/contact" },
    ],
  },
};

export default async function ContactPage() {
  const faqs = await getFaqs();
  return (
    <main className="min-h-screen bg-[#07080a]">
      <JsonLd data={contactSchema} />
      <Navbar />
      <h1 className="sr-only">Contact Arch Labs</h1>
      <div className="pt-16 sm:pt-20">
        <Contact faqs={faqs} />
      </div>
      <Footer />
    </main>
  );
}

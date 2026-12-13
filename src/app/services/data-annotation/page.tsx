import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceDetail from "@/components/ServiceDetail";

export const metadata: Metadata = {
  title: "Data Annotation for AI",
  description:
    "High-quality, quality-controlled annotation for ML teams — with structured workflows, clear guidelines, and confidentiality you can trust.",
  alternates: { canonical: "/services/data-annotation" },
};

export default async function Page() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          {await ServiceDetail({ slug: "data-annotation" })}
        </div>
      </section>
      <Footer />
    </main>
  );
}

import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceDetail from "@/components/ServiceDetail";

export const metadata: Metadata = {
  title: "SEO & Performance",
  description:
    "We fix what’s slow, strengthen what’s weak, and structure your site so search engines and real customers can understand it.",
  alternates: { canonical: "/services/seo" },
};

export default async function Page() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          {await ServiceDetail({ slug: "seo" })}
        </div>
      </section>
      <Footer />
    </main>
  );
}

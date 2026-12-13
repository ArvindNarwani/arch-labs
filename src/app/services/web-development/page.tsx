import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceDetail from "@/components/ServiceDetail";

export const metadata: Metadata = {
  title: "Web Development",
  description:
    "From company websites to custom web apps and portals, we engineer products that load fast, feel premium, and scale with your business.",
  alternates: { canonical: "/services/web-development" },
};

export default async function Page() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          {await ServiceDetail({ slug: "web-development" })}
        </div>
      </section>
      <Footer />
    </main>
  );
}

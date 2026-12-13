import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { getFaqs, getServices, getTestimonials } from "@/lib/cms";

export default async function Home() {
  const [services, testimonials, faqs] = await Promise.all([
    getServices(),
    getTestimonials(),
    getFaqs(),
  ]);

  return (
    <main className="relative min-h-screen bg-[#07080a]">
      <Navbar />
      <Hero />
      <Marquee />
      <Services items={services} />
      <Work />
      <Process />
      <About />
      <Testimonials items={testimonials} />
      <Contact faqs={faqs} />
      <Footer />
    </main>
  );
}

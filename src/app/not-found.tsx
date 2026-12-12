import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <Navbar />
      <section className="pt-32 pb-24 sm:pt-40">
        <div className="container-shell max-w-[760px] text-center">
          <p className="label mb-6 justify-center before:hidden">
            <span className="inline-block h-px w-8 bg-[var(--accent)]" />
            404
            <span className="inline-block h-px w-8 bg-[var(--accent)]" />
          </p>
          <h1 className="headline text-[clamp(2.6rem,7vw,5rem)] text-white">
            This page
            <br />
            <span className="text-white/35">went off-grid.</span>
          </h1>
          <p className="body-lg mx-auto mt-6 max-w-[520px]">
            The page you’re looking for doesn’t exist or has moved. Let’s get you back on track.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/" className="btn-primary">Back to home</Link>
            <Link href="/#contact" className="btn-outline">Start a project</Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

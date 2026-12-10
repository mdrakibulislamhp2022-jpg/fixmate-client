import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
        <div className="max-w-lg text-center">
          <p className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-8xl font-extrabold text-transparent">404</p>
          <h1 className="mt-4 text-2xl font-bold">This page took a day off</h1>
          <p className="mt-2 opacity-70">
            The page you are looking for does not exist or may have moved. Let us get you back on track.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-primary">Back to home</Link>
            <Link href="/services" className="btn btn-outline">Browse services</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

import Link from "next/link";
import { FaMagnifyingGlass, FaCircleCheck, FaPaperPlane, FaWrench, FaCreditCard, FaShieldHalved, FaUserCheck, FaArrowRight } from "react-icons/fa6";
import ServiceCard from "@/components/ServiceCard";
import SectionHeading from "@/components/SectionHeading";
import { categories } from "@/lib/categories";
import { categoryIcons } from "@/lib/categoryIcons";
import { API_URL } from "@/lib/api";

async function getFeatured() {
  try {
    const res = await fetch(`${API_URL}/api/services?limit=6`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return data.services || [];
  } catch {
    return [];
  }
}

const steps = [
  { icon: FaMagnifyingGlass, title: "Find a Service", text: "Browse approved repair services and pick the technician that fits your need." },
  { icon: FaPaperPlane, title: "Send a Request", text: "Describe the problem, choose a date and send your repair request." },
  { icon: FaWrench, title: "Technician Fixes It", text: "Track the job from accepted to in progress to completed." },
  { icon: FaCreditCard, title: "Pay After Completion", text: "Pay securely online only when the work is delivered." },
];

const trust = [
  { icon: FaUserCheck, title: "Verified technicians", text: "Every service is reviewed and approved by our admin team." },
  { icon: FaShieldHalved, title: "Pay after service", text: "No advance payment. You pay only when the job is completed." },
  { icon: FaCircleCheck, title: "Track every step", text: "Requested, accepted, in progress, completed. Always know the status." },
];

const stats = [
  { value: "500+", label: "Verified technicians" },
  { value: "12k+", label: "Jobs completed" },
  { value: "100%", label: "Pay after service" },
  { value: "4.8/5", label: "Average rating" },
];

export default async function HomePage() {
  const services = await getFeatured();

  return (
    <>
      <section className="bg-gradient-to-br from-primary/10 via-base-100 to-secondary/10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="badge badge-secondary badge-soft mb-4">Pay only after the job is done</span>
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Broken Device? Get It Fixed by <span className="text-primary">Verified Technicians</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg opacity-80">
              Book trusted technicians for your phone, laptop and home appliances. Track every step of the repair and pay only after the work is delivered.
            </p>
            <form action="/services" className="mt-8 flex max-w-xl items-center gap-2 rounded-xl border border-base-300 bg-base-100 p-2 shadow-sm">
              <input name="search" placeholder="Search e.g. iPhone screen, AC servicing" className="input input-ghost flex-1 focus:outline-none" />
              <button type="submit" className="btn btn-primary"><FaMagnifyingGlass /> Search</button>
            </form>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <span className="flex items-center gap-2"><FaCircleCheck className="text-success" /> Verified technicians</span>
              <span className="flex items-center gap-2"><FaCircleCheck className="text-success" /> Live job tracking</span>
              <span className="flex items-center gap-2"><FaCircleCheck className="text-success" /> Secure Stripe payment</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md pb-10">
            <div className="grid grid-cols-3 gap-4">
              {categories.slice(0, 6).map((c) => {
                const Icon = categoryIcons[c];
                return (
                  <div key={c} className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-base-300 bg-base-100 p-3 text-center shadow-sm">
                    <Icon size={28} className="text-primary" />
                    <span className="text-xs font-medium">{c}</span>
                  </div>
                );
              })}
            </div>
            <div className="absolute bottom-0 right-0 w-64 rounded-2xl border border-base-300 bg-base-100 p-4 shadow-xl">
              <p className="text-xs opacity-60">Repair status</p>
              <p className="font-semibold">iPhone Screen Replacement</p>
              <div className="mt-2 flex items-center gap-2">
                <span className="badge badge-warning badge-soft">In Progress</span>
                <span className="text-xs opacity-60">by Karim Hossain</span>
              </div>
              <progress className="progress progress-primary mt-3 w-full" value="65" max="100"></progress>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeading title="Featured Services" subtitle="The latest repair services from verified technicians." />
        {services.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-base-300 p-12 text-center">
            <p className="text-lg font-semibold">No services available right now</p>
            <p className="mt-1 text-sm opacity-70">Please check back soon.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s._id} service={s} />
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <Link href="/services" className="btn btn-outline btn-primary">Browse all services <FaArrowRight /></Link>
        </div>
      </section>

      <section className="bg-base-200">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <SectionHeading title="How FixMate Works" subtitle="Four simple steps from a broken device to a happy fix." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.title} className="relative rounded-2xl border border-base-300 bg-base-100 p-6 text-center">
                <span className="absolute -top-3 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-content">{i + 1}</span>
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <s.icon size={24} />
                </div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm opacity-70">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeading title="Popular Categories" subtitle="Pick a category to see matching repair services." />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {categories.map((c) => {
            const Icon = categoryIcons[c];
            return (
              <Link
                key={c}
                href={`/services?category=${encodeURIComponent(c)}`}
                className="flex flex-col items-center gap-3 rounded-2xl border border-base-300 bg-base-100 p-5 text-center transition hover:-translate-y-1 hover:border-primary hover:shadow-md"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon size={22} /></span>
                <span className="text-sm font-medium">{c}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-base-200">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Why people choose FixMate</h2>
            <p className="mt-3 opacity-70">Finding a trustworthy technician should not be a gamble. FixMate makes every repair clear and safe.</p>
            <ul className="mt-8 space-y-5">
              {trust.map((t) => (
                <li key={t.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary/20 text-secondary"><t.icon size={20} /></span>
                  <div>
                    <h3 className="font-semibold">{t.title}</h3>
                    <p className="text-sm opacity-70">{t.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-neutral p-6 text-center text-neutral-content">
                <p className="text-3xl font-extrabold text-secondary">{s.value}</p>
                <p className="mt-1 text-sm opacity-80">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-primary p-10 text-center text-primary-content md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Are you a skilled technician?</h2>
            <p className="mt-2 opacity-90">List your repair services on FixMate and reach customers who need you.</p>
          </div>
          <Link href="/sign-up" className="btn btn-secondary btn-lg">Join as a Technician</Link>
        </div>
      </section>
    </>
  );
}

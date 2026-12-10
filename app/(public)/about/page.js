import Link from "next/link";
import { FaShieldHalved, FaBolt, FaHandshake, FaUsers, FaScrewdriverWrench, FaLocationDot } from "react-icons/fa6";

export const metadata = { title: "About - FixMate" };

const values = [
  { icon: FaShieldHalved, title: "Trust first", text: "Every service is reviewed by our team before it goes live, so you only see technicians we are comfortable recommending." },
  { icon: FaBolt, title: "Fast and simple", text: "Pick a service, tell us what is wrong and choose a time. Technicians reply from their own dashboard." },
  { icon: FaHandshake, title: "Fair payments", text: "You pay only after the job is completed, and the final amount is shown before you confirm." },
];

const steps = [
  "Browse approved repair services and compare prices.",
  "Send a repair request with your address and preferred date.",
  "The technician accepts, visits and completes the job.",
  "Pay securely online once the work is done.",
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-primary to-neutral text-primary-content">
        <div className="mx-auto max-w-5xl px-4 py-20 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest opacity-80">About FixMate</p>
          <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">Repairs, without the runaround</h1>
          <p className="mx-auto mt-4 max-w-2xl opacity-90">
            FixMate connects people with trusted local technicians for phones, laptops and home appliances, with clear prices and a simple way to pay.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/services" className="btn btn-secondary">Find a technician</Link>
            <Link href="/sign-up" className="btn btn-outline border-white text-white hover:bg-white hover:text-primary">Join as a technician</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <v.icon size={20} />
              </span>
              <h2 className="mt-4 text-lg font-bold">{v.title}</h2>
              <p className="mt-2 text-sm opacity-75">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-base-200">
        <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">How it works</h2>
            <ol className="mt-6 space-y-4">
              {steps.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary font-bold text-secondary-content">{i + 1}</span>
                  <p className="pt-1 text-sm">{s}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: FaUsers, label: "Customers and technicians", value: "Growing daily" },
              { icon: FaScrewdriverWrench, label: "Repair categories", value: "7+" },
              { icon: FaLocationDot, label: "Home visit or workshop", value: "Your choice" },
              { icon: FaShieldHalved, label: "Reviewed services", value: "100%" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-base-300 bg-base-100 p-5 text-center shadow-sm">
                <s.icon className="mx-auto text-primary" size={22} />
                <p className="mt-3 text-xl font-bold">{s.value}</p>
                <p className="mt-1 text-xs opacity-70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="text-3xl font-bold">Ready to get something fixed?</h2>
        <p className="mt-2 opacity-70">Create a free account and send your first repair request in minutes.</p>
        <Link href="/services" className="btn btn-primary mt-6">Browse services</Link>
      </section>
    </div>
  );
}

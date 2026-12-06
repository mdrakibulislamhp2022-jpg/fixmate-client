import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import ServiceFilters from "@/components/ServiceFilters";
import { API_URL } from "@/lib/api";
export const metadata = { title: "Browse Services | FixMate" };
const KEYS = ["search", "category", "serviceMode", "sort"];
async function getServices(sp) {
  const params = new URLSearchParams();
  [...KEYS, "page"].forEach((k) => {
    if (sp[k]) params.set(k, sp[k]);
  });
  params.set("limit", "12");
  try {
    const res = await fetch(`${API_URL}/api/services?${params}`, { cache: "no-store" });
    if (!res.ok) throw new Error("failed");
    return await res.json();
  } catch {
    return { services: [], total: 0, page: 1, totalPages: 0 };
  }
}
export default async function ServicesPage({ searchParams }) {
  const sp = await searchParams;
  const current = {};
  KEYS.forEach((k) => {
    current[k] = sp[k] ? String(sp[k]) : "";
  });
  const page = Number(sp.page) || 1;
  const { services, total, totalPages } = await getServices({ ...current, page });
  const pageHref = (n) => {
    const params = new URLSearchParams();
    KEYS.forEach((k) => {
      if (current[k]) params.set(k, current[k]);
    });
    params.set("page", n);
    return `/services?${params}`;
  };
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold md:text-4xl">Browse Repair Services</h1>
        <p className="mt-2 opacity-70">Find verified technicians for your device or home appliance.</p>
      </div>
      <ServiceFilters key={JSON.stringify(current)} current={current} />
      <p className="mb-4 mt-6 text-sm opacity-70">
        {total} {total === 1 ? "service" : "services"} found
      </p>
      {services.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-base-300 p-14 text-center">
          <p className="text-xl font-semibold">No services match your search</p>
          <p className="mt-2 text-sm opacity-70">Try a different keyword or clear the filters.</p>
          <Link href="/services" className="btn btn-primary mt-6">Clear filters</Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s) => (
            <ServiceCard key={s._id} service={s} />
          ))}
        </div>
      )}
      {totalPages > 1 && (
        <div className="mt-10 flex justify-center">
          <div className="join">
            {page > 1 ? (
              <Link href={pageHref(page - 1)} className="btn join-item">Previous</Link>
            ) : (
              <button className="btn join-item" disabled>Previous</button>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <Link key={n} href={pageHref(n)} className={`btn join-item ${n === page ? "btn-primary" : ""}`}>
                {n}
              </Link>
            ))}
            {page < totalPages ? (
              <Link href={pageHref(page + 1)} className="btn join-item">Next</Link>
            ) : (
              <button className="btn join-item" disabled>Next</button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

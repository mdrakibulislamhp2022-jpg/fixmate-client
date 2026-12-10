import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaClock, FaLocationDot, FaHouse, FaStore } from "react-icons/fa6";
import RequestRepair from "@/components/RequestRepair";
import { API_URL } from "@/lib/api";

async function getService(id) {
  const res = await fetch(`${API_URL}/api/services/${id}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to load service");
  return res.json();
}

export default async function ServiceDetailsPage({ params }) {
  const { id } = await params;
  const service = await getService(id);
  if (!service) notFound();

  const tech = service.technician;
  const ModeIcon = service.serviceMode === "Home Visit" ? FaHouse : FaStore;
  const info = [
    { icon: FaClock, label: "Estimated duration", value: service.estimatedDuration },
    { icon: ModeIcon, label: "Service mode", value: service.serviceMode },
    { icon: FaLocationDot, label: "Service area", value: service.serviceArea },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <Link href="/services" className="btn btn-ghost btn-sm mb-6">
        <FaArrowLeft /> Back to services
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <img src={service.image} alt={service.title} className="h-72 w-full rounded-2xl object-cover md:h-96" />
          <div>
            <span className="badge badge-primary badge-soft">{service.category}</span>
            <h1 className="mt-3 text-3xl font-bold md:text-4xl">{service.title}</h1>
            <p className="mt-4 whitespace-pre-line leading-relaxed opacity-80">{service.description}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {info.map((item) => (
              <div key={item.label} className="rounded-2xl border border-base-300 bg-base-100 p-4">
                <item.icon className="text-primary" />
                <p className="mt-2 text-xs opacity-60">{item.label}</p>
                <p className="font-semibold">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
            <p className="text-sm opacity-70">Starting from</p>
            <p className="text-4xl font-extrabold text-primary">Tk {service.basePrice}</p>
            <p className="mb-5 mt-1 text-xs opacity-60">You pay only after the job is completed.</p>
            <RequestRepair serviceId={String(service._id)} serviceTitle={service.title} />
          </div>

          <div className="rounded-2xl border border-base-300 bg-base-100 p-6">
            <h2 className="mb-4 font-semibold">About the technician</h2>
            <div className="flex items-center gap-4">
              {tech.image ? (
                <img src={tech.image} alt={tech.name} className="h-14 w-14 rounded-full object-cover" />
              ) : (
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-xl font-semibold text-primary-content">
                  {tech.name?.[0]?.toUpperCase()}
                </span>
              )}
              <div>
                <p className="font-semibold">{tech.name}</p>
                <p className="flex items-center gap-1 text-sm opacity-70"><FaLocationDot size={12} /> {tech.area}</p>
              </div>
            </div>
            {tech.bio && <p className="mt-4 text-sm opacity-80">{tech.bio}</p>}
          </div>
        </aside>
      </div>
    </section>
  );
}


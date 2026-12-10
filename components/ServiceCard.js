import Link from "next/link";
import { FaLocationDot, FaHouse, FaStore } from "react-icons/fa6";
export default function ServiceCard({ service }) {
  const { _id, image, title, category, serviceMode, serviceArea, basePrice, technicianName } = service;
  const ModeIcon = serviceMode === "Home Visit" ? FaHouse : FaStore;
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <img src={image} alt={title} className="h-48 w-full object-cover" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="badge badge-primary badge-soft">{category}</span>
          <span className="flex items-center gap-1 text-xs opacity-70"><ModeIcon /> {serviceMode}</span>
        </div>
        <h3 className="line-clamp-2 min-h-14 text-lg font-semibold leading-snug">{title}</h3>
        <p className="flex items-center gap-1 text-sm opacity-70">
          <FaLocationDot className="shrink-0" /> <span className="truncate">{serviceArea}</span>
        </p>
        <p className="text-sm">by <span className="font-medium">{technicianName}</span></p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <p>
            <span className="text-xs opacity-70">Starting from</span><br />
            <span className="text-xl font-bold text-primary">Tk {basePrice}</span>
          </p>
          <Link href={`/services/${_id}`} className="btn btn-primary btn-sm">View Details</Link>
        </div>
      </div>
    </article>
  );
}


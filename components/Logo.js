import Link from "next/link";
import { FaWrench } from "react-icons/fa6";
export default function Logo({ light = false }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-content">
        <FaWrench size={16} />
      </span>
      <span className={`text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-base-content"}`}>
        Fix<span className="text-secondary">Mate</span>
      </span>
    </Link>
  );
}

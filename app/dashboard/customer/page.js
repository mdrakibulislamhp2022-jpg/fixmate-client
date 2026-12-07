"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FaClipboardList, FaScrewdriverWrench, FaCircleCheck } from "react-icons/fa6";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/apiClient";
import StatsCard from "@/components/StatsCard";
import { StatusBadge } from "@/components/Badges";

const ACTIVE = ["requested", "accepted", "in-progress"];
const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export default function CustomerOverviewPage() {
  const { data: session } = authClient.useSession();
  const [bookings, setBookings] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/api/bookings/my")
      .then(setBookings)
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return <div className="rounded-2xl border border-error/30 bg-error/10 p-6 text-error">{error}</div>;
  }

  if (!bookings) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl bg-base-100" />
          ))}
        </div>
        <div className="h-64 animate-pulse rounded-2xl bg-base-100" />
      </div>
    );
  }

  const total = bookings.length;
  const active = bookings.filter((b) => ACTIVE.includes(b.status)).length;
  const completed = bookings.filter((b) => b.status === "completed").length;
  const recent = bookings.slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {session?.user?.name}</h1>
        <p className="text-sm opacity-70">Here is a quick look at your repair requests.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatsCard icon={FaClipboardList} label="Total Requests" value={total} tone="primary" />
        <StatsCard icon={FaScrewdriverWrench} label="Active Jobs" value={active} tone="warning" />
        <StatsCard icon={FaCircleCheck} label="Completed Jobs" value={completed} tone="success" />
      </div>

      <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold">Recent requests</h2>
          <Link href="/dashboard/customer/bookings" className="link link-primary text-sm">View all</Link>
        </div>
        {recent.length === 0 ? (
          <div className="py-10 text-center">
            <p className="font-semibold">No repair requests yet</p>
            <p className="mt-1 text-sm opacity-70">Find a technician and send your first request.</p>
            <Link href="/services" className="btn btn-primary btn-sm mt-4">Browse services</Link>
          </div>
        ) : (
          <ul className="divide-y divide-base-300">
            {recent.map((b) => (
              <li key={b._id} className="flex items-center gap-4 py-3">
                <img src={b.serviceImage} alt="" className="h-12 w-12 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{b.serviceTitle}</p>
                  <p className="truncate text-xs opacity-70">{b.technicianName} - {formatDate(b.preferredDate)}</p>
                </div>
                <StatusBadge status={b.status} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

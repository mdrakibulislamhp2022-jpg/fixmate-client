"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/apiClient";
import { StatusBadge, PaymentBadge } from "@/components/Badges";

const FILTERS = ["all", "requested", "accepted", "in-progress", "completed", "rejected", "cancelled"];
const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    apiFetch("/api/admin/bookings")
      .then(setBookings)
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return <div className="rounded-2xl border border-error/30 bg-error/10 p-6 text-error">{error}</div>;
  }

  if (!bookings) {
    return <div className="h-72 animate-pulse rounded-2xl bg-base-100" />;
  }

  const q = search.trim().toLowerCase();
  const list = bookings.filter(
    (b) =>
      (filter === "all" || b.status === filter) &&
      (!q ||
        (b.serviceTitle || "").toLowerCase().includes(q) ||
        (b.customerName || "").toLowerCase().includes(q) ||
        (b.technicianName || "").toLowerCase().includes(q))
  );

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">All Bookings</h1>
        <p className="text-sm opacity-70">Every repair request on the platform.</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <input
          className="input input-bordered w-full sm:max-w-xs"
          placeholder="Search service, customer or technician"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="select select-bordered" value={filter} onChange={(e) => setFilter(e.target.value)}>
          {FILTERS.map((f) => (
            <option key={f} value={f}>{f === "all" ? "All statuses" : f}</option>
          ))}
        </select>
      </div>

      {list.length === 0 ? (
        <div className="rounded-2xl border border-base-300 bg-base-100 py-16 text-center">
          <p className="text-lg font-semibold">No bookings found</p>
          <p className="mt-1 text-sm opacity-70">Try a different search or status filter.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm">
          <table className="table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Customer</th>
                <th>Technician</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Payment</th>
              </tr>
            </thead>
            <tbody>
              {list.map((b) => (
                <tr key={b._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <img src={b.serviceImage} alt="" className="h-10 w-10 rounded-lg object-cover" />
                      <span className="max-w-[180px] font-medium">{b.serviceTitle}</span>
                    </div>
                  </td>
                  <td>
                    <p>{b.customerName}</p>
                    <p className="text-xs opacity-60">{b.customerEmail}</p>
                  </td>
                  <td>{b.technicianName}</td>
                  <td className="whitespace-nowrap">{formatDate(b.preferredDate)}</td>
                  <td className="whitespace-nowrap font-semibold">Tk {b.finalAmount}</td>
                  <td><StatusBadge status={b.status} /></td>
                  <td><PaymentBadge status={b.paymentStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

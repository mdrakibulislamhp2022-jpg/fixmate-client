"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { apiFetch } from "@/lib/apiClient";
import { StatusBadge, PaymentBadge } from "@/components/Badges";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "requested", label: "Requested" },
  { key: "accepted", label: "Accepted" },
  { key: "in-progress", label: "In Progress" },
  { key: "completed", label: "Completed" },
  { key: "rejected", label: "Rejected" },
  { key: "cancelled", label: "Cancelled" },
];

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

function Actions({ b, onCancel, onPay }) {
  const canCancel = b.status === "requested";
  const canPay = b.status === "completed" && b.paymentStatus !== "paid";
  if (!canCancel && !canPay) return <span className="text-xs opacity-50">-</span>;
  return (
    <div className="flex flex-wrap gap-2">
      {canCancel && (
        <button onClick={() => onCancel(b)} className="btn btn-outline btn-error btn-xs">Cancel</button>
      )}
      {canPay && (
        <button onClick={() => onPay(b)} className="btn btn-primary btn-xs">Pay Now</button>
      )}
    </div>
  );
}

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    apiFetch("/api/bookings/my")
      .then(setBookings)
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const confirmCancel = async () => {
    if (!target) return;
    setBusy(true);
    try {
      await apiFetch(`/api/bookings/${target._id}/cancel`, { method: "PATCH" });
      toast.success("Your request was cancelled");
      setTarget(null);
      load();
    } catch (err) {
      toast.error(err.message || "Could not cancel the request");
      setTarget(null);
      load();
    } finally {
      setBusy(false);
    }
  };

  const pay = async (b) => {
    try {
      const res = await apiFetch("/api/payments/create-checkout-session", {
        method: "POST",
        body: JSON.stringify({ bookingId: b._id }),
      });
      window.location.href = res.url;
    } catch (err) {
      toast.error(err.message || "Could not start payment");
    }
  };

  if (error) {
    return <div className="rounded-2xl border border-error/30 bg-error/10 p-6 text-error">{error}</div>;
  }

  if (!bookings) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-64 animate-pulse rounded-lg bg-base-100" />
        <div className="h-72 animate-pulse rounded-2xl bg-base-100" />
      </div>
    );
  }

  const list = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">My Bookings</h1>
        <p className="text-sm opacity-70">Track every repair request you have sent.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`btn btn-sm ${filter === f.key ? "btn-primary" : "btn-ghost border border-base-300"}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="rounded-2xl border border-base-300 bg-base-100 py-16 text-center">
          <p className="text-lg font-semibold">{bookings.length === 0 ? "No bookings yet" : "Nothing in this status"}</p>
          <p className="mt-1 text-sm opacity-70">
            {bookings.length === 0 ? "Your repair requests will show up here." : "Try another filter above."}
          </p>
          {bookings.length === 0 && (
            <Link href="/services" className="btn btn-primary btn-sm mt-4">Browse services</Link>
          )}
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm md:block">
            <table className="table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Technician</th>
                  <th>Preferred date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {list.map((b) => (
                  <tr key={b._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <img src={b.serviceImage} alt="" className="h-12 w-12 rounded-lg object-cover" />
                        <span className="max-w-[200px] font-medium">{b.serviceTitle}</span>
                      </div>
                    </td>
                    <td>{b.technicianName}</td>
                    <td className="whitespace-nowrap">{formatDate(b.preferredDate)}</td>
                    <td className="whitespace-nowrap">
                      <p className="text-xs opacity-60">Base: Tk {b.basePrice}</p>
                      <p className="font-semibold">Final: Tk {b.finalAmount}</p>
                    </td>
                    <td><StatusBadge status={b.status} /></td>
                    <td><PaymentBadge status={b.paymentStatus} /></td>
                    <td><Actions b={b} onCancel={setTarget} onPay={pay} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 md:hidden">
            {list.map((b) => (
              <div key={b._id} className="rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <img src={b.serviceImage} alt="" className="h-14 w-14 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold leading-snug">{b.serviceTitle}</p>
                    <p className="text-xs opacity-70">{b.technicianName}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <StatusBadge status={b.status} />
                  <PaymentBadge status={b.paymentStatus} />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-xs opacity-60">Preferred date</p>
                    <p>{formatDate(b.preferredDate)}</p>
                  </div>
                  <div>
                    <p className="text-xs opacity-60">Final amount</p>
                    <p className="font-semibold">Tk {b.finalAmount}</p>
                  </div>
                </div>
                <div className="mt-3">
                  <Actions b={b} onCancel={setTarget} onPay={pay} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {target && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-base-100 p-6 shadow-xl">
            <h3 className="text-lg font-bold">Cancel this request?</h3>
            <p className="mt-2 text-sm opacity-80">
              Your request for <span className="font-semibold">{target.serviceTitle}</span> will be cancelled.
              This cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button className="btn btn-ghost" disabled={busy} onClick={() => setTarget(null)}>Keep it</button>
              <button className="btn btn-error" disabled={busy} onClick={confirmCancel}>
                {busy ? <span className="loading loading-spinner loading-sm" /> : "Yes, cancel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


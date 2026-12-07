"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { FaPhone, FaLocationDot, FaCalendarDay } from "react-icons/fa6";
import { apiFetch } from "@/lib/apiClient";
import { StatusBadge, PaymentBadge } from "@/components/Badges";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "requested", label: "New" },
  { key: "accepted", label: "Accepted" },
  { key: "in-progress", label: "In Progress" },
  { key: "completed", label: "Completed" },
  { key: "rejected", label: "Rejected" },
  { key: "cancelled", label: "Cancelled" },
];

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

const ACTIONS = {
  requested: [
    { to: "accepted", label: "Accept", cls: "btn-success" },
    { to: "rejected", label: "Reject", cls: "btn-outline btn-error" },
  ],
  accepted: [{ to: "in-progress", label: "Start Work", cls: "btn-warning" }],
  "in-progress": [{ to: "completed", label: "Complete", cls: "btn-primary" }],
};

const TEXT = {
  accepted: "Accept this repair request?",
  rejected: "Reject this repair request? The customer will see it as rejected.",
  "in-progress": "Mark this job as started?",
  completed: "Enter the final amount to charge the customer.",
};

export default function TechnicianRequestsPage() {
  const [bookings, setBookings] = useState(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [modal, setModal] = useState(null);
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    apiFetch("/api/technician/bookings")
      .then(setBookings)
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openModal = (booking, action) => {
    setModal({ booking, action });
    setAmount(String(booking.finalAmount ?? booking.basePrice ?? ""));
  };

  const submit = async () => {
    const { booking, action } = modal;
    if (action.to === "completed" && !(Number(amount) > 0)) {
      toast.error("Final amount must be greater than 0");
      return;
    }
    setBusy(true);
    try {
      const body = { status: action.to };
      if (action.to === "completed") body.finalAmount = Number(amount);
      await apiFetch(`/api/technician/bookings/${booking._id}/status`, {
        method: "PATCH",
        body: JSON.stringify(body),
      });
      toast.success(`Request marked as ${action.to}`);
    } catch (err) {
      toast.error(err.message || "Could not update the request");
    } finally {
      setBusy(false);
      setModal(null);
      load();
    }
  };

  if (error) {
    return <div className="rounded-2xl border border-error/30 bg-error/10 p-6 text-error">{error}</div>;
  }

  if (!bookings) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-64 animate-pulse rounded-lg bg-base-100" />
        <div className="grid gap-4 lg:grid-cols-2">
          {[1, 2].map((i) => (
            <div key={i} className="h-56 animate-pulse rounded-2xl bg-base-100" />
          ))}
        </div>
      </div>
    );
  }

  const list = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Repair Requests</h1>
        <p className="text-sm opacity-70">Manage jobs customers have sent to you.</p>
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
          <p className="text-lg font-semibold">{bookings.length === 0 ? "No requests yet" : "Nothing in this status"}</p>
          <p className="mt-1 text-sm opacity-70">
            {bookings.length === 0 ? "New customer requests will appear here." : "Try another filter above."}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {list.map((b) => (
            <div key={b._id} className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <img src={b.serviceImage} alt="" className="h-14 w-14 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold leading-snug">{b.serviceTitle}</p>
                  <p className="text-sm opacity-70">Customer: {b.customerName}</p>
                </div>
                <StatusBadge status={b.status} />
              </div>

              <div className="mt-4 space-y-1.5 text-sm">
                <p className="flex items-center gap-2"><FaPhone className="opacity-60" /> {b.customerPhone}</p>
                <p className="flex items-center gap-2"><FaLocationDot className="opacity-60" /> {b.address}</p>
                <p className="flex items-center gap-2"><FaCalendarDay className="opacity-60" /> {formatDate(b.preferredDate)}</p>
              </div>

              <p className="mt-3 rounded-lg bg-base-200 p-3 text-sm">{b.problemDescription}</p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-semibold">Tk {b.finalAmount}</span>
                  <PaymentBadge status={b.paymentStatus} />
                </div>
                <div className="flex gap-2">
                  {(ACTIONS[b.status] || []).map((a) => (
                    <button key={a.to} onClick={() => openModal(b, a)} className={`btn btn-sm ${a.cls}`}>
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-base-100 p-6 shadow-xl">
            <h3 className="text-lg font-bold">{modal.action.label}</h3>
            <p className="mt-1 text-sm font-medium">{modal.booking.serviceTitle}</p>
            <p className="mt-2 text-sm opacity-80">{TEXT[modal.action.to]}</p>
            {modal.action.to === "completed" && (
              <label className="form-control mt-4 w-full">
                <span className="mb-1 block text-sm font-medium">Final amount (Tk)</span>
                <input
                  type="number"
                  min="1"
                  className="input input-bordered w-full"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </label>
            )}
            <div className="mt-6 flex justify-end gap-2">
              <button className="btn btn-ghost" disabled={busy} onClick={() => setModal(null)}>Back</button>
              <button className={`btn ${modal.action.cls}`} disabled={busy} onClick={submit}>
                {busy ? <span className="loading loading-spinner loading-sm" /> : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/apiClient";

const TABS = [
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
  { key: "all", label: "All" },
];

const approvalStyles = {
  pending: "bg-amber-100 text-amber-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

export default function AdminServicesPage() {
  const [services, setServices] = useState(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("pending");
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    apiFetch("/api/admin/services")
      .then(setServices)
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const submit = async () => {
    setBusy(true);
    try {
      await apiFetch(`/api/admin/services/${target.service._id}/approval`, {
        method: "PATCH",
        body: JSON.stringify({ approvalStatus: target.to }),
      });
      toast.success(`Service ${target.to}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
      setTarget(null);
      load();
    }
  };

  if (error) {
    return <div className="rounded-2xl border border-error/30 bg-error/10 p-6 text-error">{error}</div>;
  }

  if (!services) {
    return <div className="h-72 animate-pulse rounded-2xl bg-base-100" />;
  }

  const list = tab === "all" ? services : services.filter((s) => s.approvalStatus === tab);
  const count = (k) => (k === "all" ? services.length : services.filter((s) => s.approvalStatus === k).length);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Service Approval</h1>
        <p className="text-sm opacity-70">Review services before customers can see them.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`btn btn-sm ${tab === t.key ? "btn-primary" : "btn-ghost border border-base-300"}`}
          >
            {t.label} ({count(t.key)})
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="rounded-2xl border border-base-300 bg-base-100 py-16 text-center">
          <p className="text-lg font-semibold">No services here</p>
          <p className="mt-1 text-sm opacity-70">Nothing matches this filter right now.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {list.map((s) => (
            <div key={s._id} className="flex flex-col gap-4 rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm sm:flex-row sm:items-center">
              <img src={s.image} alt="" className="h-24 w-full rounded-xl object-cover sm:w-32" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold">{s.title}</h3>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${approvalStyles[s.approvalStatus] || ""}`}>
                    {s.approvalStatus}
                  </span>
                </div>
                <p className="text-xs opacity-70">{s.category} - {s.serviceMode} - Tk {s.basePrice}</p>
                <p className="text-xs opacity-70">By {s.technicianName} ({s.technicianEmail})</p>
                <p className="mt-1 line-clamp-2 text-sm">{s.description}</p>
              </div>
              <div className="flex gap-2">
                {s.approvalStatus !== "approved" && (
                  <button onClick={() => setTarget({ service: s, to: "approved" })} className="btn btn-success btn-sm">Approve</button>
                )}
                {s.approvalStatus !== "rejected" && (
                  <button onClick={() => setTarget({ service: s, to: "rejected" })} className="btn btn-outline btn-error btn-sm">Reject</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {target && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-base-100 p-6 shadow-xl">
            <h3 className="text-lg font-bold capitalize">{target.to === "approved" ? "Approve" : "Reject"} this service?</h3>
            <p className="mt-2 text-sm opacity-80">
              <span className="font-semibold">{target.service.title}</span> will be marked as {target.to}.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button className="btn btn-ghost" disabled={busy} onClick={() => setTarget(null)}>Back</button>
              <button className={`btn ${target.to === "approved" ? "btn-success" : "btn-error"}`} disabled={busy} onClick={submit}>
                {busy ? <span className="loading loading-spinner loading-sm" /> : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

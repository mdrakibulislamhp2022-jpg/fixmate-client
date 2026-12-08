"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { FaPen, FaTrash } from "react-icons/fa6";
import { apiFetch } from "@/lib/apiClient";
import ServiceForm from "@/components/ServiceForm";

const approvalStyles = {
  pending: "bg-amber-100 text-amber-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

export default function MyServicesPage() {
  const [services, setServices] = useState(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    apiFetch("/api/technician/services")
      .then(setServices)
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const toggle = async (s) => {
    try {
      await apiFetch(`/api/technician/services/${s._id}`, {
        method: "PATCH",
        body: JSON.stringify({ isAvailable: !s.isAvailable }),
      });
      toast.success(s.isAvailable ? "Service paused" : "Service is available again");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const saveEdit = async (data) => {
    await apiFetch(`/api/technician/services/${editing._id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
    toast.success("Service updated");
    setEditing(null);
    load();
  };

  const confirmDelete = async () => {
    setBusy(true);
    try {
      await apiFetch(`/api/technician/services/${deleting._id}`, { method: "DELETE" });
      toast.success("Service deleted");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
      setDeleting(null);
      load();
    }
  };

  if (error) {
    return <div className="rounded-2xl border border-error/30 bg-error/10 p-6 text-error">{error}</div>;
  }

  if (!services) {
    return (
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-72 animate-pulse rounded-2xl bg-base-100" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">My Services</h1>
          <p className="text-sm opacity-70">Edit, pause or remove the services you offer.</p>
        </div>
        <Link href="/dashboard/technician/add-service" className="btn btn-primary btn-sm">Add service</Link>
      </div>

      {services.length === 0 ? (
        <div className="rounded-2xl border border-base-300 bg-base-100 py-16 text-center">
          <p className="text-lg font-semibold">You have not added any service</p>
          <p className="mt-1 text-sm opacity-70">Add your first service to start receiving requests.</p>
          <Link href="/dashboard/technician/add-service" className="btn btn-primary btn-sm mt-4">Add service</Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((s) => (
            <div key={s._id} className="flex flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm">
              <img src={s.image} alt={s.title} className="h-40 w-full object-cover" />
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold leading-snug">{s.title}</h3>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${approvalStyles[s.approvalStatus] || ""}`}>
                    {s.approvalStatus}
                  </span>
                </div>
                <p className="mt-1 text-xs opacity-70">{s.category} - {s.serviceMode}</p>
                <p className="mt-2 font-bold text-primary">Tk {s.basePrice}</p>

                <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm">
                  <input type="checkbox" className="toggle toggle-success toggle-sm" checked={s.isAvailable} onChange={() => toggle(s)} />
                  {s.isAvailable ? "Available" : "Paused"}
                </label>

                <div className="mt-auto flex gap-2 pt-4">
                  <button onClick={() => setEditing(s)} className="btn btn-outline btn-sm flex-1"><FaPen /> Edit</button>
                  <button onClick={() => setDeleting(s)} className="btn btn-outline btn-error btn-sm flex-1"><FaTrash /> Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-base-100 p-6 shadow-xl">
            <h3 className="mb-4 text-lg font-bold">Edit service</h3>
            <ServiceForm initial={editing} submitLabel="Save changes" onSubmit={saveEdit} onCancel={() => setEditing(null)} />
          </div>
        </div>
      )}

      {deleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-base-100 p-6 shadow-xl">
            <h3 className="text-lg font-bold">Delete this service?</h3>
            <p className="mt-2 text-sm opacity-80">
              <span className="font-semibold">{deleting.title}</span> will be removed permanently.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button className="btn btn-ghost" disabled={busy} onClick={() => setDeleting(null)}>Keep it</button>
              <button className="btn btn-error" disabled={busy} onClick={confirmDelete}>
                {busy ? <span className="loading loading-spinner loading-sm" /> : "Yes, delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

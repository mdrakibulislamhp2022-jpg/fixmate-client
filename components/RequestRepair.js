"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/apiClient";

const emptyForm = { phone: "", address: "", preferredDate: "", problemDescription: "" };

function todayLocal() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

export default function RequestRepair({ serviceId, serviceTitle }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!/^[0-9+\-\s]{7,}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number";
    if (form.address.trim().length < 5) e.address = "Address is required";
    if (!form.preferredDate) e.preferredDate = "Choose a preferred date";
    else if (form.preferredDate < todayLocal()) e.preferredDate = "Date must be today or later";
    if (form.problemDescription.trim().length < 20) e.problemDescription = "Describe the problem in at least 20 characters";
    return e;
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;
    setLoading(true);
    try {
      await apiFetch("/api/bookings", {
        method: "POST",
        body: JSON.stringify({
          serviceId,
          customerPhone: form.phone.trim(),
          address: form.address.trim(),
          preferredDate: form.preferredDate,
          problemDescription: form.problemDescription.trim(),
        }),
      });
      toast.success("Repair request sent!", {
        description: "The technician will review it soon.",
        action: { label: "My Bookings", onClick: () => router.push("/dashboard/customer/bookings") },
      });
      setOpen(false);
      setForm(emptyForm);
      setErrors({});
    } catch (err) {
      toast.error(err.message || "Could not send the request");
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return <button className="btn btn-primary w-full" disabled>Loading...</button>;
  }

  if (!user) {
    return (
      <button
        className="btn btn-primary w-full"
        onClick={() => router.push(`/sign-in?callbackUrl=${encodeURIComponent(`/services/${serviceId}`)}`)}
      >
        Request Repair
      </button>
    );
  }

  if (user.role !== "customer") {
    return (
      <div>
        <button className="btn w-full" disabled>Request Repair</button>
        <p className="mt-2 text-center text-sm opacity-70">Only customers can request a repair.</p>
      </div>
    );
  }

  return (
    <>
      <button className="btn btn-primary w-full" onClick={() => setOpen(true)}>Request Repair</button>
      {open && (
        <div className="modal modal-open">
          <div className="modal-box max-w-lg">
            <h3 className="text-xl font-bold">Request a repair</h3>
            <p className="mt-1 text-sm opacity-70">{serviceTitle}</p>
            <form onSubmit={submit} className="mt-4 space-y-3" noValidate>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">Name</label>
                  <input className="input w-full" value={user.name} readOnly />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">Email</label>
                  <input className="input w-full" value={user.email} readOnly />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Phone</label>
                <input name="phone" value={form.phone} onChange={change} className="input w-full" placeholder="01XXXXXXXXX" />
                {errors.phone && <p className="mt-1 text-sm text-error">{errors.phone}</p>}
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Address</label>
                <input name="address" value={form.address} onChange={change} className="input w-full" placeholder="House, road, area" />
                {errors.address && <p className="mt-1 text-sm text-error">{errors.address}</p>}
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Preferred Date</label>
                <input name="preferredDate" type="date" min={todayLocal()} value={form.preferredDate} onChange={change} className="input w-full" />
                {errors.preferredDate && <p className="mt-1 text-sm text-error">{errors.preferredDate}</p>}
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Problem Description</label>
                <textarea name="problemDescription" rows={4} value={form.problemDescription} onChange={change} className="textarea w-full" placeholder="What is wrong with the device? (at least 20 characters)" />
                <div className="mt-1 flex justify-between text-xs">
                  <span className="text-error">{errors.problemDescription}</span>
                  <span className="opacity-60">{form.problemDescription.trim().length}/20 min</span>
                </div>
              </div>
              <div className="modal-action">
                <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "Sending..." : "Send Request"}
                </button>
              </div>
            </form>
          </div>
          <div className="modal-backdrop" onClick={() => setOpen(false)} />
        </div>
      )}
    </>
  );
}

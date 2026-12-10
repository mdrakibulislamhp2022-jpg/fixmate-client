"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/imgbb";

export default function ProfilePage() {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [form, setForm] = useState({ name: "", phone: "", area: "", bio: "" });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!user) return;
    setForm({
      name: user.name || "",
      phone: user.phone || "",
      area: user.area || "",
      bio: user.bio || "",
    });
    setPreview(user.image || "");
  }, [user?.id]);

  if (!user) return null;

  const isTech = user.role === "technician";
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return toast.error("Name must be at least 2 characters");
    if (form.phone.trim() && form.phone.trim().length < 7) return toast.error("Enter a valid phone number");

    setBusy(true);
    try {
      let image = user.image || "";
      if (file) image = await uploadImage(file);
      const payload = { name: form.name.trim(), image, phone: form.phone.trim() };
      if (isTech) {
        payload.area = form.area.trim();
        payload.bio = form.bio.trim();
      }
      const { error } = await authClient.updateUser(payload);
      if (error) throw new Error(error.message || "Could not update profile");
      setFile(null);
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Update Profile</h1>
        <p className="text-sm opacity-70">Changes show up everywhere right away.</p>
      </div>

      <form onSubmit={submit} className="space-y-5 rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm md:p-6">
        <div className="flex items-center gap-4">
          {preview ? (
            <img src={preview} alt="Profile" className="h-20 w-20 rounded-full object-cover" />
          ) : (
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-2xl font-semibold text-primary-content">
              {form.name?.[0]?.toUpperCase()}
            </span>
          )}
          <label className="block flex-1">
            <span className="mb-1 block text-sm font-medium">Profile photo</span>
            <input type="file" accept="image/*" className="file-input file-input-bordered file-input-sm w-full" onChange={onFile} />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Full name</span>
            <input className="input input-bordered w-full" value={form.name} onChange={set("name")} />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Phone</span>
            <input className="input input-bordered w-full" value={form.phone} onChange={set("phone")} placeholder="01XXXXXXXXX" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Email</span>
            <input className="input input-bordered w-full" value={user.email} disabled />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Role</span>
            <input className="input input-bordered w-full capitalize" value={user.role} disabled />
          </label>
          {isTech && (
            <>
              <label className="block md:col-span-2">
                <span className="mb-1 block text-sm font-medium">Service area</span>
                <input className="input input-bordered w-full" value={form.area} onChange={set("area")} placeholder="e.g. Dhanmondi, Dhaka" />
              </label>
              <label className="block md:col-span-2">
                <span className="mb-1 block text-sm font-medium">About you</span>
                <textarea rows={4} className="textarea textarea-bordered w-full" value={form.bio} onChange={set("bio")} placeholder="Your experience and what customers can expect" />
              </label>
            </>
          )}
        </div>

        <div className="flex justify-end">
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? <span className="loading loading-spinner loading-sm" /> : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

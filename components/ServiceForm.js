"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { uploadImage } from "@/lib/imgbb";

const DEFAULT_CATEGORIES = ["Smartphone", "Laptop & PC", "AC", "Refrigerator", "TV", "Washing Machine", "Electrical"];
const DEFAULT_MODES = ["Home Visit", "Workshop"];

export default function ServiceForm({ initial, submitLabel, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: initial?.title || "",
    category: initial?.category || "",
    serviceMode: initial?.serviceMode || "",
    basePrice: initial?.basePrice ?? "",
    description: initial?.description || "",
    image: initial?.image || "",
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(initial?.image || "");
  const [options, setOptions] = useState({ categories: DEFAULT_CATEGORIES, modes: DEFAULT_MODES });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch(`${(process.env.NEXT_PUBLIC_API_URL || "https://fixmate-server-t7tp.onrender.com")}/api/services?limit=50`)
      .then((r) => r.json())
      .then((data) => {
        const cats = new Set(DEFAULT_CATEGORIES);
        const modes = new Set();
        (data.services || []).forEach((s) => {
          if (s.category) cats.add(s.category);
          if (s.serviceMode) modes.add(s.serviceMode);
        });
        if (initial?.category) cats.add(initial.category);
        if (initial?.serviceMode) modes.add(initial.serviceMode);
        setOptions({
          categories: [...cats],
          modes: modes.size ? [...modes] : DEFAULT_MODES,
        });
      })
      .catch(() => {});
  }, [initial]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3) return toast.error("Title must be at least 3 characters");
    if (!form.category) return toast.error("Please choose a category");
    if (!form.serviceMode) return toast.error("Please choose a service mode");
    if (!(Number(form.basePrice) > 0)) return toast.error("Base price must be greater than 0");
    if (form.description.trim().length < 20) return toast.error("Description must be at least 20 characters");
    if (!file && !form.image.trim()) return toast.error("Please upload an image or paste an image URL");

    setBusy(true);
    try {
      let image = form.image.trim();
      if (file) image = await uploadImage(file);
      await onSubmit({ ...form, basePrice: Number(form.basePrice), image });
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block md:col-span-2">
          <span className="mb-1 block text-sm font-medium">Service title</span>
          <input className="input input-bordered w-full" value={form.title} onChange={set("title")} placeholder="e.g. Laptop screen replacement" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Category</span>
          <select className="select select-bordered w-full" value={form.category} onChange={set("category")}>
            <option value="">Select category</option>
            {options.categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Service mode</span>
          <select className="select select-bordered w-full" value={form.serviceMode} onChange={set("serviceMode")}>
            <option value="">Select mode</option>
            {options.modes.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Base price (Tk)</span>
          <input type="number" min="1" className="input input-bordered w-full" value={form.basePrice} onChange={set("basePrice")} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Upload image</span>
          <input type="file" accept="image/*" className="file-input file-input-bordered w-full" onChange={onFile} />
        </label>
        <label className="block md:col-span-2">
          <span className="mb-1 block text-sm font-medium">Or paste an image URL</span>
          <input
            className="input input-bordered w-full"
            value={form.image}
            onChange={(e) => {
              setForm((f) => ({ ...f, image: e.target.value }));
              if (!file) setPreview(e.target.value);
            }}
            placeholder="https://..."
          />
        </label>
        {preview && (
          <div className="md:col-span-2">
            <img src={preview} alt="Preview" className="h-40 w-full max-w-xs rounded-xl object-cover" />
          </div>
        )}
        <label className="block md:col-span-2">
          <span className="mb-1 block text-sm font-medium">Description</span>
          <textarea rows={4} className="textarea textarea-bordered w-full" value={form.description} onChange={set("description")} placeholder="Describe what you repair, how long it takes and what is included (min 20 characters)" />
        </label>
      </div>
      <div className="flex justify-end gap-2">
        {onCancel && (
          <button type="button" className="btn btn-ghost" disabled={busy} onClick={onCancel}>Cancel</button>
        )}
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? <span className="loading loading-spinner loading-sm" /> : submitLabel}
        </button>
      </div>
    </form>
  );
}


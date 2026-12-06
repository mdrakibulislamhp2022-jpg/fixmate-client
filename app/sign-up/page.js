"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { dashboardPath } from "@/lib/roles";
const roles = [
  { value: "customer", title: "Customer", text: "I want to get my device repaired" },
  { value: "technician", title: "Technician", text: "I offer repair services" },
];
function validate({ name, email, password }) {
  const errors = {};
  if (!name.trim()) errors.name = "Full name is required";
  if (!email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address";
  if (!password) errors.password = "Password is required";
  else if (password.length < 6) errors.password = "Password must be at least 6 characters";
  else if (!/[A-Z]/.test(password)) errors.password = "Password needs at least one uppercase letter";
  else if (!/[a-z]/.test(password)) errors.password = "Password needs at least one lowercase letter";
  return errors;
}
export default function SignUpPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "customer" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (session?.user) router.replace(dashboardPath(session.user.role));
  }, [session, router]);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      role: form.role,
    });
    setLoading(false);
    if (error) {
      toast.error(error.message || "Sign up failed");
      return;
    }
    toast.success("Account created! Welcome to FixMate");
    router.push(dashboardPath(form.role));
    router.refresh();
  };
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="hidden flex-col justify-center bg-primary p-12 text-primary-content lg:flex">
        <h1 className="text-4xl font-bold leading-tight">Broken device?<br />Get it fixed by verified technicians.</h1>
        <p className="mt-4 max-w-md opacity-90">Track every repair step by step and pay only after the job is completed.</p>
      </section>
      <section className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-md space-y-4" noValidate>
          <div>
            <h2 className="text-3xl font-bold">Create your account</h2>
            <p className="mt-1 text-sm opacity-70">Join FixMate in less than a minute.</p>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Full Name</label>
            <input name="name" value={form.name} onChange={change} className="input w-full" placeholder="Your full name" />
            {errors.name && <p className="mt-1 text-sm text-error">{errors.name}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input name="email" type="email" value={form.email} onChange={change} className="input w-full" placeholder="you@example.com" />
            {errors.email && <p className="mt-1 text-sm text-error">{errors.email}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <input name="password" type="password" value={form.password} onChange={change} className="input w-full" placeholder="At least 6 characters" />
            {errors.password && <p className="mt-1 text-sm text-error">{errors.password}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">I am a</label>
            <div className="grid grid-cols-2 gap-3">
              {roles.map((r) => (
                <label key={r.value} className={`cursor-pointer rounded-xl border p-3 transition ${form.role === r.value ? "border-primary bg-primary/10" : "border-base-300"}`}>
                  <input type="radio" name="role" value={r.value} checked={form.role === r.value} onChange={change} className="sr-only" />
                  <span className="block font-semibold">{r.title}</span>
                  <span className="block text-xs opacity-70">{r.text}</span>
                </label>
              ))}
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary w-full">
            {loading ? "Creating account..." : "Sign Up"}
          </button>
          <p className="text-center text-sm">
            Already have an account? <Link href="/sign-in" className="link link-primary">Sign In</Link>
          </p>
        </form>
      </section>
    </main>
  );
}

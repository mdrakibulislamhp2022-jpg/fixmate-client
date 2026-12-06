"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { dashboardPath } from "@/lib/roles";
export default function SignInPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (session?.user) router.replace(dashboardPath(session.user.role));
  }, [session, router]);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    if (!form.email.trim()) found.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) found.email = "Enter a valid email address";
    if (!form.password) found.password = "Password is required";
    setErrors(found);
    if (Object.keys(found).length) return;
    setLoading(true);
    const { error } = await authClient.signIn.email({ email: form.email.trim(), password: form.password });
    setLoading(false);
    if (error) {
      toast.error(error.message || "Invalid email or password");
      return;
    }
    toast.success("Signed in successfully");
    const cb = new URLSearchParams(window.location.search).get("callbackUrl");
    if (cb && cb.startsWith("/") && !cb.startsWith("//")) {
      router.push(cb);
    } else {
      const s = await authClient.getSession();
      router.push(dashboardPath(s?.data?.user?.role));
    }
    router.refresh();
  };
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="hidden flex-col justify-center bg-primary p-12 text-primary-content lg:flex">
        <h1 className="text-4xl font-bold leading-tight">Welcome back to FixMate</h1>
        <p className="mt-4 max-w-md opacity-90">Check the status of your repair jobs or manage your services.</p>
      </section>
      <section className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-md space-y-4" noValidate>
          <div>
            <h2 className="text-3xl font-bold">Sign in</h2>
            <p className="mt-1 text-sm opacity-70">Enter your email and password to continue.</p>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input name="email" type="email" value={form.email} onChange={change} className="input w-full" placeholder="you@example.com" />
            {errors.email && <p className="mt-1 text-sm text-error">{errors.email}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <input name="password" type="password" value={form.password} onChange={change} className="input w-full" placeholder="Your password" />
            {errors.password && <p className="mt-1 text-sm text-error">{errors.password}</p>}
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary w-full">
            {loading ? "Signing in..." : "Sign In"}
          </button>
          <p className="text-center text-sm">
            New to FixMate? <Link href="/sign-up" className="link link-primary">Create an account</Link>
          </p>
        </form>
      </section>
    </main>
  );
}

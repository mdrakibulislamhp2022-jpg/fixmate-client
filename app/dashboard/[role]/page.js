"use client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
export default function TemporaryDashboard() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  if (isPending) return <p className="p-10">Loading...</p>;
  if (!session) return <p className="p-10">Not signed in. <a className="link" href="/sign-in">Sign in</a></p>;
  const signOut = async () => {
    await authClient.signOut();
    toast.success("Signed out");
    router.push("/sign-in");
    router.refresh();
  };
  return (
    <div className="space-y-3 p-10">
      <h1 className="text-2xl font-bold">Temporary dashboard (will be replaced)</h1>
      <p>Name: {session.user.name}</p>
      <p>Email: {session.user.email}</p>
      <p>Role: <b>{session.user.role}</b></p>
      <button className="btn btn-outline" onClick={signOut}>Sign out</button>
    </div>
  );
}

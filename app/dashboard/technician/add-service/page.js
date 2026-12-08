"use client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiFetch } from "@/lib/apiClient";
import ServiceForm from "@/components/ServiceForm";

export default function AddServicePage() {
  const router = useRouter();

  const create = async (data) => {
    await apiFetch("/api/technician/services", { method: "POST", body: JSON.stringify(data) });
    toast.success("Service submitted. It will be visible after admin approval.");
    router.push("/dashboard/technician/my-services");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Add a service</h1>
        <p className="text-sm opacity-70">New services are reviewed by an admin before customers can see them.</p>
      </div>
      <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm md:p-6">
        <ServiceForm submitLabel="Submit service" onSubmit={create} />
      </div>
    </div>
  );
}

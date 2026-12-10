"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FaWrench, FaInbox, FaScrewdriverWrench, FaCircleCheck, FaMoneyBillWave } from "react-icons/fa6";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/apiClient";
import StatsCard from "@/components/StatsCard";
import { MonthlyBarChart, StatusPieChart } from "@/components/Charts";

export default function TechnicianOverviewPage() {
  const { data: session } = authClient.useSession();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/api/technician/stats")
      .then(setStats)
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return <div className="rounded-2xl border border-error/30 bg-error/10 p-6 text-error">{error}</div>;
  }

  if (!stats) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl bg-base-100" />
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="h-80 animate-pulse rounded-2xl bg-base-100" />
          <div className="h-80 animate-pulse rounded-2xl bg-base-100" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {session?.user?.name}</h1>
        <p className="text-sm opacity-70">Your work at a glance.</p>
      </div>

      {stats.pendingRequests > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-info/30 bg-info/10 p-4">
          <p className="text-sm font-medium">
            You have {stats.pendingRequests} new repair request{stats.pendingRequests > 1 ? "s" : ""} waiting for a reply.
          </p>
          <Link href="/dashboard/technician/requests" className="btn btn-primary btn-sm">Review requests</Link>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatsCard icon={FaWrench} label="My Services" value={stats.totalServices} tone="primary" />
        <StatsCard icon={FaInbox} label="Pending Requests" value={stats.pendingRequests} tone="info" />
        <StatsCard icon={FaScrewdriverWrench} label="Active Jobs" value={stats.activeJobs} tone="warning" />
        <StatsCard icon={FaCircleCheck} label="Completed Jobs" value={stats.completedJobs} tone="success" />
        <StatsCard icon={FaMoneyBillWave} label="Total Earnings" value={"Tk " + stats.earnings.toLocaleString()} tone="success" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
          <h2 className="mb-3 font-semibold">Earnings, last 6 months</h2>
          <MonthlyBarChart data={stats.monthlyEarnings} label="Earnings (Tk)" color="#16a34a" />
        </div>
        <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
          <h2 className="mb-3 font-semibold">Requests by status</h2>
          <StatusPieChart data={stats.statusData} />
        </div>
      </div>
    </div>
  );
}

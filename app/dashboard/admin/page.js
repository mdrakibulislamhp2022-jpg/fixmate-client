"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FaUsers, FaScrewdriverWrench, FaListCheck, FaClipboardList, FaCircleCheck, FaMoneyBillWave } from "react-icons/fa6";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/apiClient";
import StatsCard from "@/components/StatsCard";
import { MonthlyBarChart, StatusPieChart } from "@/components/Charts";

export default function AdminOverviewPage() {
  const { data: session } = authClient.useSession();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/api/admin/stats")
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
          {[1, 2, 3, 4, 5, 6].map((i) => (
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
        <p className="text-sm opacity-70">Platform overview.</p>
      </div>

      {stats.pendingServices > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-warning/40 bg-warning/10 p-4">
          <p className="text-sm font-medium">
            {stats.pendingServices} service{stats.pendingServices > 1 ? "s are" : " is"} waiting for your approval.
          </p>
          <Link href="/dashboard/admin/services" className="btn btn-primary btn-sm">Review services</Link>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatsCard icon={FaUsers} label="Total Users" value={stats.totalUsers} tone="primary" />
        <StatsCard icon={FaScrewdriverWrench} label="Technicians" value={stats.technicians} tone="warning" />
        <StatsCard icon={FaListCheck} label="Services" value={stats.totalServices} tone="info" />
        <StatsCard icon={FaClipboardList} label="Total Bookings" value={stats.totalBookings} tone="primary" />
        <StatsCard icon={FaCircleCheck} label="Completed Bookings" value={stats.completedBookings} tone="success" />
        <StatsCard icon={FaMoneyBillWave} label="Total Revenue" value={"Tk " + stats.revenue.toLocaleString()} tone="success" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
          <h2 className="mb-3 font-semibold">Revenue, last 6 months</h2>
          <MonthlyBarChart data={stats.monthlyRevenue} label="Revenue (Tk)" color="#2563eb" />
        </div>
        <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
          <h2 className="mb-3 font-semibold">Bookings by status</h2>
          <StatusPieChart data={stats.statusData} />
        </div>
      </div>
    </div>
  );
}

"use client";
import { useEffect, useState } from "react";
import { FaMoneyBillWave, FaReceipt } from "react-icons/fa6";
import { apiFetch } from "@/lib/apiClient";
import StatsCard from "@/components/StatsCard";

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export default function AdminTransactionsPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/api/admin/payments")
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return <div className="rounded-2xl border border-error/30 bg-error/10 p-6 text-error">{error}</div>;
  }

  if (!data) {
    return <div className="h-72 animate-pulse rounded-2xl bg-base-100" />;
  }

  const { payments, total } = data;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Transactions</h1>
        <p className="text-sm opacity-70">All payments received through Stripe.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <StatsCard icon={FaReceipt} label="Transactions" value={payments.length} tone="primary" />
        <StatsCard icon={FaMoneyBillWave} label="Total revenue" value={"Tk " + total.toLocaleString()} tone="success" />
      </div>

      {payments.length === 0 ? (
        <div className="rounded-2xl border border-base-300 bg-base-100 py-16 text-center">
          <p className="text-lg font-semibold">No transactions yet</p>
          <p className="mt-1 text-sm opacity-70">Payments will appear here once customers pay.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm">
          <table className="table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Customer</th>
                <th>Technician</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Transaction</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p._id}>
                  <td className="font-medium">{p.serviceTitle}</td>
                  <td>
                    <p>{p.customerName}</p>
                    <p className="text-xs opacity-60">{p.customerEmail}</p>
                  </td>
                  <td>{p.technicianName}</td>
                  <td className="whitespace-nowrap font-semibold">{String(p.currency).toUpperCase()} {p.amount}</td>
                  <td className="whitespace-nowrap">{formatDate(p.createdAt)}</td>
                  <td className="max-w-[160px] truncate text-xs">{p.paymentIntentId || p.sessionId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

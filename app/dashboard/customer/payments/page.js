"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FaMoneyBillWave, FaReceipt } from "react-icons/fa6";
import { apiFetch } from "@/lib/apiClient";
import StatsCard from "@/components/StatsCard";

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export default function PaymentHistoryPage() {
  const [payments, setPayments] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/api/payments/my")
      .then(setPayments)
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return <div className="rounded-2xl border border-error/30 bg-error/10 p-6 text-error">{error}</div>;
  }

  if (!payments) {
    return <div className="h-72 animate-pulse rounded-2xl bg-base-100" />;
  }

  const total = payments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Payment History</h1>
        <p className="text-sm opacity-70">Every payment you have made through FixMate.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <StatsCard icon={FaReceipt} label="Payments made" value={payments.length} tone="primary" />
        <StatsCard icon={FaMoneyBillWave} label="Total paid" value={total.toLocaleString()} tone="success" />
      </div>

      {payments.length === 0 ? (
        <div className="rounded-2xl border border-base-300 bg-base-100 py-16 text-center">
          <p className="text-lg font-semibold">No payments yet</p>
          <p className="mt-1 text-sm opacity-70">Once a repair is completed you can pay from My Bookings.</p>
          <Link href="/dashboard/customer/bookings" className="btn btn-primary btn-sm mt-4">Go to My Bookings</Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm">
          <table className="table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Technician</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Transaction</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p._id}>
                  <td className="font-medium">{p.serviceTitle}</td>
                  <td>{p.technicianName}</td>
                  <td className="whitespace-nowrap font-semibold">{String(p.currency).toUpperCase()} {p.amount}</td>
                  <td className="whitespace-nowrap">{formatDate(p.createdAt)}</td>
                  <td className="max-w-[160px] truncate text-xs">{p.paymentIntentId || p.sessionId}</td>
                  <td><span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">Paid</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FaCircleCheck, FaCircleXmark } from "react-icons/fa6";
import { apiFetch } from "@/lib/apiClient";

function SuccessInner() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const [state, setState] = useState({ loading: true });
  const called = useRef(false);

  useEffect(() => {
    if (called.current) return;
    called.current = true;
    if (!sessionId) {
      setState({ loading: false, error: "Missing payment session." });
      return;
    }
    apiFetch(`/api/payments/verify?session_id=${encodeURIComponent(sessionId)}`)
      .then((d) => setState({ loading: false, payment: d.payment }))
      .catch((err) => setState({ loading: false, error: err.message }));
  }, [sessionId]);

  if (state.loading) {
    return (
      <div className="flex flex-col items-center gap-3 py-24">
        <span className="loading loading-spinner loading-lg text-primary" />
        <p className="text-sm opacity-70">Confirming your payment...</p>
      </div>
    );
  }

  if (state.error) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-base-300 bg-base-100 p-8 text-center shadow-sm">
        <FaCircleXmark className="mx-auto text-5xl text-error" />
        <h1 className="mt-4 text-xl font-bold">We could not confirm the payment</h1>
        <p className="mt-2 text-sm opacity-70">{state.error}</p>
        <Link href="/dashboard/customer/bookings" className="btn btn-primary mt-6">Back to My Bookings</Link>
      </div>
    );
  }

  const p = state.payment;
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-base-300 bg-base-100 p-8 text-center shadow-sm">
      <FaCircleCheck className="mx-auto text-5xl text-success" />
      <h1 className="mt-4 text-xl font-bold">Payment successful</h1>
      <p className="mt-1 text-sm opacity-70">Thank you! Your technician has been paid.</p>
      <dl className="mt-6 space-y-2 rounded-xl bg-base-200 p-4 text-left text-sm">
        <div className="flex justify-between gap-4"><dt className="opacity-70">Service</dt><dd className="font-medium">{p.serviceTitle}</dd></div>
        <div className="flex justify-between gap-4"><dt className="opacity-70">Amount</dt><dd className="font-semibold">{String(p.currency).toUpperCase()} {p.amount}</dd></div>
        <div className="flex justify-between gap-4"><dt className="opacity-70">Technician</dt><dd>{p.technicianName}</dd></div>
        <div className="flex justify-between gap-4"><dt className="opacity-70">Transaction</dt><dd className="break-all text-xs">{p.paymentIntentId || p.sessionId}</dd></div>
      </dl>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link href="/dashboard/customer/bookings" className="btn btn-primary btn-sm">My Bookings</Link>
        <Link href="/dashboard/customer/payments" className="btn btn-ghost btn-sm border border-base-300">Payment History</Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center"><span className="loading loading-spinner loading-lg text-primary" /></div>}>
      <SuccessInner />
    </Suspense>
  );
}

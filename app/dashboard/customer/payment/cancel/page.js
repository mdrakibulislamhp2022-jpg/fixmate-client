import Link from "next/link";
import { FaCircleExclamation } from "react-icons/fa6";

export default function PaymentCancelPage() {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-base-300 bg-base-100 p-8 text-center shadow-sm">
      <FaCircleExclamation className="mx-auto text-5xl text-warning" />
      <h1 className="mt-4 text-xl font-bold">Payment cancelled</h1>
      <p className="mt-2 text-sm opacity-70">No money was taken. You can pay any time from My Bookings.</p>
      <Link href="/dashboard/customer/bookings" className="btn btn-primary mt-6">Back to My Bookings</Link>
    </div>
  );
}

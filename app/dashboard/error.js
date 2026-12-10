"use client";
import { FaTriangleExclamation } from "react-icons/fa6";

export default function DashboardError({ reset }) {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-base-300 bg-base-100 p-8 text-center shadow-sm">
      <FaTriangleExclamation className="mx-auto text-4xl text-warning" />
      <h2 className="mt-4 text-xl font-bold">This page could not load</h2>
      <p className="mt-2 text-sm opacity-70">Something went wrong while loading your dashboard data.</p>
      <button onClick={() => reset()} className="btn btn-primary mt-6">Try again</button>
    </div>
  );
}

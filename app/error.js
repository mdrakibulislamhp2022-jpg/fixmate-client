"use client";
import Link from "next/link";
import { FaTriangleExclamation } from "react-icons/fa6";

export default function GlobalError({ error, reset }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-base-200 px-4">
      <div className="max-w-md rounded-2xl border border-base-300 bg-base-100 p-8 text-center shadow-sm">
        <FaTriangleExclamation className="mx-auto text-5xl text-warning" />
        <h1 className="mt-4 text-2xl font-bold">Something went wrong</h1>
        <p className="mt-2 text-sm opacity-70">
          An unexpected error happened. You can try again, or go back to the home page.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={() => reset()} className="btn btn-primary">Try again</button>
          <Link href="/" className="btn btn-outline">Go home</Link>
        </div>
      </div>
    </main>
  );
}

"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { categories } from "@/lib/categories";
export default function ServiceFilters({ current }) {
  const router = useRouter();
  const [search, setSearch] = useState(current.search || "");
  const push = (next) => {
    const merged = {
      search,
      category: current.category,
      serviceMode: current.serviceMode,
      sort: current.sort,
      ...next,
    };
    const params = new URLSearchParams();
    Object.entries(merged).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    const query = params.toString();
    router.push(query ? `/services?${query}` : "/services");
  };
  return (
    <div className="space-y-3 rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          push({ search: search.trim() });
        }}
        className="flex gap-2"
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title or category"
          className="input w-full"
        />
        <button type="submit" className="btn btn-primary">
          <FaMagnifyingGlass /> Search
        </button>
      </form>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <select className="select w-full" value={current.category || ""} onChange={(e) => push({ category: e.target.value })}>
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select className="select w-full" value={current.serviceMode || ""} onChange={(e) => push({ serviceMode: e.target.value })}>
          <option value="">All Service Modes</option>
          <option value="Home Visit">Home Visit</option>
          <option value="Shop Drop-off">Shop Drop-off</option>
        </select>
        <select className="select w-full" value={current.sort || ""} onChange={(e) => push({ sort: e.target.value })}>
          <option value="">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
        <button type="button" className="btn btn-ghost" onClick={() => router.push("/services")}>
          Clear filters
        </button>
      </div>
    </div>
  );
}

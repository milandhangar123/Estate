"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { properties } from "../data/properties";
import Badge from "../components/Badge";
import { SkeletonCard } from "../components/Skeleton";

export default function SearchPage() {
  const [filters, setFilters] = useState({
    location: "",
    type: "",
    bedrooms: "",
  });

  const [loading, setLoading] = useState(false);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (
        filters.location &&
        !p.location.toLowerCase().includes(filters.location.toLowerCase())
      ) {
        return false;
      }
      if (filters.type && p.type !== filters.type) {
        return false;
      }
      if (filters.bedrooms && p.bedrooms !== parseInt(filters.bedrooms)) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const handleReset = () => {
    setFilters({ location: "", type: "", bedrooms: "" });
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 md:px-6">
      <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-8">
        Search Properties
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <input
          type="text"
          placeholder="Location"
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          className="p-3 border dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
        />

        <select
          value={filters.type}
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          className="p-3 border dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
        >
          <option value="">All Types</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Studio">Studio</option>
          <option value="Penthouse">Penthouse</option>
        </select>

        <select
          value={filters.bedrooms}
          onChange={(e) => setFilters({ ...filters, bedrooms: e.target.value })}
          className="p-3 border dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
        >
          <option value="">All Bedrooms</option>
          <option value="1">1 BHK</option>
          <option value="2">2 BHK</option>
          <option value="3">3 BHK</option>
          <option value="4">4+ BHK</option>
        </select>

        <button
          onClick={handleReset}
          className="p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition"
        >
          Reset Filters
        </button>
      </div>

      <div className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-6">
        {filtered.length} Properties Found
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          : filtered.length > 0
            ? filtered.map((p) => (
                <Link key={p.id} href={`/property/${p.id}`} className="group">
                  <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition relative overflow-hidden">
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        className="object-cover group-hover:scale-110 transition duration-300"
                      />
                      <Badge
                        type={Math.random() > 0.5 ? "HOT" : "NEW"}
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                        {p.title}
                      </h3>
                      <p className="text-indigo-600 dark:text-indigo-400 font-bold text-lg">
                        ₹ {p.price}
                      </p>
                      <p className="text-slate-600 dark:text-slate-400">
                        {p.location}
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                        {p.bedrooms} BHK • {p.area}
                      </p>
                    </div>
                  </div>
                </Link>
              ))
            : (
                <div className="col-span-full text-center py-10">
                  <p className="text-slate-600 dark:text-slate-400">
                    No properties found. Try adjusting your filters.
                  </p>
                </div>
              )}
      </div>
    </div>
  );
}
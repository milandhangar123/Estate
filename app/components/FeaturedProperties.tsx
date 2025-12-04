// app/components/FeaturedProperties.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { properties } from "../data/properties";
import Badge from "./Badge";
import { motion } from "framer-motion";

export default function FeaturedProperties() {
  const featured = properties.slice(0, 6);

  return (
    <section className="max-w-7xl mx-auto py-20 px-4 md:px-6">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
        <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">
          Featured Properties
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-12">
          Discover our handpicked premium properties
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featured.map((property, idx) => (
          <motion.div
            key={property.id}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Link href={`/property/${property.id}`} className="group">
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full">
                {/* Image */}
                <div className="relative h-56 overflow-hidden bg-slate-200 dark:bg-slate-700">
                  {property.image && property.image.trim() ? (
                    <Image
                      src={property.image}
                      alt={property.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-700 flex items-center justify-center">
                      <span className="text-slate-500 dark:text-slate-400">
                        No Image
                      </span>
                    </div>
                  )}
                  <Badge type={property.badge || "NEW"} />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition line-clamp-2 mb-2">
                    {property.title}
                  </h3>

                  <p className="text-indigo-600 dark:text-indigo-400 font-bold text-lg mb-2">
                    ₹ {property.price.toLocaleString()}
                  </p>

                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-1">
                    📍 {property.location}
                  </p>

                  <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <span>🛏️ {property.bedrooms} BHK</span>
                    <span>📐 {property.area}</span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center mt-12">
        <Link
          href="/search"
          className="inline-block bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold transition"
        >
          View All Properties →
        </Link>
      </div>
    </section>
  );
}

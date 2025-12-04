"use client";

import Image from "next/image";
import { properties } from "../../data/properties";
import Badge from "../../components/Badge";
import { motion } from "framer-motion";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PropertyDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const property = properties.find((p) => p.id === parseInt(id));

  if (!property) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-4">
          Property not found
        </h1>
        <Link
          href="/search"
          className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
        >
          Back to Search
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 md:px-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="relative h-96 w-full rounded-2xl overflow-hidden mb-8">
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover"
          />
          <Badge type={Math.random() > 0.5 ? "HOT" : "NEW"} />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">
            {property.title}
          </h1>
          <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-4">
            ₹ {property.price}
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
            {property.location}
          </p>

          <div className="grid grid-cols-3 gap-4 mb-8 bg-slate-100 dark:bg-slate-800 p-6 rounded-xl">
            <div>
              <p className="text-slate-500 dark:text-slate-400">Bedrooms</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                {property.bedrooms}
              </p>
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400">Type</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                {property.type}
              </p>
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400">Area</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                {property.area}
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
            Description
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            {property.description}
          </p>

          <div className="mt-8">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
              Location Map
            </h2>
            <iframe
              width="100%"
              height="400"
              frameBorder="0"
              src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${encodeURIComponent(
                property.location
              )}`}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-xl"
              title="Property Location"
            />
          </div>
        </div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl h-fit"
        >
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">
            Contact Agent
          </h3>
          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold mb-4 transition">
            📞 Call Agent
          </button>
          <button className="w-full bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 py-3 rounded-xl font-semibold transition">
            💬 Send Message
          </button>
          <button className="w-full mt-3 border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 py-2 rounded-xl font-semibold hover:bg-indigo-50 dark:hover:bg-slate-700 transition">
            ❤️ Save Property
          </button>
        </motion.div>
      </div>
    </div>
  );
}
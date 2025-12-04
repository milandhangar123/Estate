"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="relative bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-900 dark:to-purple-900 py-16 md:py-24 overflow-hidden">
      {/* Background Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 dark:bg-purple-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500 dark:bg-indigo-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="relative max-w-4xl mx-auto px-4 md:px-6 text-center z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Start Your Real Estate Journey?
        </h2>
        <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
          Join thousands of satisfied buyers, sellers, and agents on EstateHub.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/list-property"
            className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-slate-100 transition"
          >
            List Your Property
          </Link>
          <Link
            href="/become-agent"
            className="px-8 py-3 bg-indigo-700 dark:bg-indigo-800 text-white font-semibold rounded-lg hover:bg-indigo-800 dark:hover:bg-indigo-700 transition border border-white/20"
          >
            Become an Agent
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
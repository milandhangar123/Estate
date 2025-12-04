"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-indigo-600 to-indigo-800 dark:from-indigo-900 dark:to-black text-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Find Your Dream Property
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 mb-8">
            Discover thousands of properties from verified sellers and agents
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link
              href="/search"
              className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition"
            >
              Search Properties
            </Link>
            <Link
              href="/list-property"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition"
            >
              List Your Property
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

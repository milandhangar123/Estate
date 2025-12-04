"use client";

import { motion } from "framer-motion";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  message: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya Singh",
    role: "Buyer",
    message:
      "Found my dream home in just 2 weeks! Amazing platform and great support from the team.",
    rating: 5,
  },
  {
    id: 2,
    name: "Vikram Patel",
    role: "Seller",
    message:
      "Sold my property for a great price. The process was smooth and transparent throughout.",
    rating: 5,
  },
  {
    id: 3,
    name: "Neha Gupta",
    role: "Real Estate Agent",
    message:
      "EstateHub has been instrumental in growing my real estate business exponentially. Highly recommended!",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="max-w-7xl mx-auto py-20 px-4 md:px-6 bg-slate-50 dark:bg-slate-900 rounded-3xl my-12">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
        <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4 text-center">
          What Our Users Say
        </h2>
        <p className="text-center text-slate-600 dark:text-slate-400 mb-12">
          Real reviews from real customers
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, idx) => (
          <motion.div
            key={testimonial.id}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: idx * 0.2 }}
            className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition"
          >
            {/* Rating */}
            <div className="text-yellow-400 text-xl mb-4">
              {"⭐".repeat(testimonial.rating)}
            </div>

            {/* Message */}
            <p className="text-slate-600 dark:text-slate-300 italic mb-6 leading-relaxed">
              "{testimonial.message}"
            </p>

            {/* Author */}
            <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
              <p className="font-bold text-slate-800 dark:text-slate-100">
                {testimonial.name}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {testimonial.role}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
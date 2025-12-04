"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8"
      >
        <h2 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          Create an Account
        </h2>

        {/* Name */}
        <label className="text-slate-600 font-medium">Full Name</label>
        <input
          type="text"
          className="w-full mt-2 mb-4 p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500"
          placeholder="Enter your name"
        />

        {/* Email */}
        <label className="text-slate-600 font-medium">Email Address</label>
        <input
          type="email"
          className="w-full mt-2 mb-4 p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500"
          placeholder="Enter your email"
        />

        {/* Password */}
        <label className="text-slate-600 font-medium">Password</label>
        <input
          type="password"
          className="w-full mt-2 mb-4 p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500"
          placeholder="Create a password"
        />

        {/* Signup Button */}
        <button className="w-full bg-indigo-600 text-white p-3 mt-4 rounded-xl font-semibold hover:bg-indigo-700">
          Sign Up
        </button>

        {/* Redirect */}
        <p className="text-center mt-4 text-slate-600">
          Already have an account?{" "}
          <Link href="/login" className="text-indigo-600 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

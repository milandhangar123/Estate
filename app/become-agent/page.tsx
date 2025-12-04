"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function BecomeAgentPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    experience: "",
    license: "",
    agency: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // eslint-disable-next-line no-alert
      alert("Application submitted successfully!");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-3xl mx-auto py-16 px-4 md:px-6"
    >
      <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-8">
        Become an EstateHub Agent
      </h1>

      <div className="flex justify-between mb-8">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`flex-1 h-2 mx-1 rounded ${
              s <= step
                ? "bg-indigo-600 dark:bg-indigo-500"
                : "bg-slate-300 dark:bg-slate-700"
            }`}
          />
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg"
      >
        {step === 1 && (
          <>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
              Personal Information
            </h2>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full p-3 border dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 border dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full p-3 border dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
            />
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
              Professional Details
            </h2>
            <select
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              required
              className="w-full p-3 border dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
            >
              <option value="">Years of Experience</option>
              <option>Less than 1 year</option>
              <option>1-3 years</option>
              <option>3-5 years</option>
              <option>5+ years</option>
            </select>
            <input
              type="text"
              name="license"
              placeholder="License Number"
              value={formData.license}
              onChange={handleChange}
              required
              className="w-full p-3 border dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
            />
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
              Agency Information
            </h2>
            <input
              type="text"
              name="agency"
              placeholder="Agency Name (if any)"
              value={formData.agency}
              onChange={handleChange}
              className="w-full p-3 border dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
            />
            <div className="bg-indigo-50 dark:bg-slate-700 p-4 rounded-lg">
              <p className="text-slate-700 dark:text-slate-300">
                By clicking submit, you agree to our terms & conditions.
              </p>
            </div>
          </>
        )}

        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="px-6 py-2 bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg font-semibold disabled:opacity-50"
          >
            Back
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition"
          >
            {step === 3 ? "Submit Application" : "Next"}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
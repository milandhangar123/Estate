  "use client";

  import { motion } from "framer-motion";
  import Image from "next/image";
  import { agents } from "../data/agents";

  export default function Agents() {
    return (
      <section className="max-w-7xl mx-auto py-20 px-4 md:px-6">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
          <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">
            Top Agents
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-12">
            Meet our experienced and trusted real estate agents
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {agents.map((agent, idx) => (
            <motion.div
              key={agent.id}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              {/* Agent Image */}
              <div className="relative h-48 w-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                {agent.image && agent.image.trim() ? (
                  <Image
                    src={agent.image}
                    alt={agent.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-400 to-purple-500">
                    <span className="text-4xl text-white font-bold">
                      {agent.name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              {/* Agent Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-1">
                  {agent.name}
                </h3>
                <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm mb-3">
                  {agent.specialization}
                </p>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                  {agent.properties} Properties Sold
                </p>
                <div className="flex items-center gap-1 mb-4">
                  <span className="text-yellow-400">★</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-100">
                    {agent.rating}
                  </span>
                  <span className="text-slate-600 dark:text-slate-400 text-sm">
                    ({agent.reviews} reviews)
                  </span>
                </div>

                <button className="w-full bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white py-2 rounded-lg font-semibold transition">
                  Contact Agent
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    );
  }

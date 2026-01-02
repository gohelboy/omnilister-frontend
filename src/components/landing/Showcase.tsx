"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock, Zap } from "lucide-react";

export function Showcase() {
  const stats = [
    { icon: Zap, value: "2 min", label: "Average conversion time" },
    { icon: CheckCircle2, value: "99.8%", label: "Match accuracy" },
    { icon: Clock, value: "24/7", label: "Background processing" },
  ];

  return (
    <section
      id="showcase"
      className="py-32 px-4 bg-gradient-to-b from-white to-stone-50 relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-50 rounded-full blur-3xl opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black text-stone-900 mb-4">
            Simple & Powerful
          </h2>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Three simple steps to transform your playlists
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            {
              number: "01",
              title: "Paste Your Link",
              description:
                "Copy your Spotify playlist URL and paste it into our converter.",
              color: "from-blue-500 to-cyan-500",
            },
            {
              number: "02",
              title: "Smart Matching",
              description:
                "Our AI finds the best YouTube matches for each track automatically.",
              color: "from-purple-500 to-pink-500",
            },
            {
              number: "03",
              title: "Get Your Playlist",
              description:
                "Your new YouTube playlist is ready in minutes, not hours.",
              color: "from-orange-500 to-red-500",
            },
          ].map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="p-8 rounded-2xl bg-white border border-stone-200 hover:border-stone-300 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div
                  className={`text-6xl font-black bg-gradient-to-br ${step.color} bg-clip-text text-transparent mb-4`}
                >
                  {step.number}
                </div>
                <h3 className="text-2xl font-bold text-stone-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center">
                <div className="inline-flex p-4 rounded-2xl bg-stone-100 mb-4">
                  <Icon className="w-6 h-6 text-stone-700" />
                </div>
                <div className="text-3xl font-black text-stone-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-stone-600">{stat.label}</div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

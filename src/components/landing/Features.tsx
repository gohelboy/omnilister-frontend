"use client";

import { BarChart3, Lock, Target, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const features = [
  {
    icon: Target,
    title: "Smart Matching",
    description:
      "AI-powered matching finds official music videos and audio tracks automatically.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Process hundreds of tracks in minutes. Background processing means you can close your browser.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: BarChart3,
    title: "Real-time Progress",
    description:
      "Watch your playlist build in real-time with detailed progress tracking.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Lock,
    title: "Secure & Private",
    description:
      "Your data stays private. We only access what's needed to create playlists.",
    color: "from-green-500 to-emerald-500",
  },
];

export function Features() {
  const [_hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="features"
      className="py-32 px-4 bg-gradient-to-b from-stone-50 to-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-stone-50/30 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
            Why Choose Omnilister?
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Everything you need to migrate your playlists seamlessly
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative p-8 rounded-2xl border border-stone-200 bg-white hover:border-stone-300 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                {/* Gradient background on hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}
                />

                {/* Icon */}
                <div className="relative mb-4">
                  <div
                    className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} bg-opacity-10`}
                  >
                    <Icon
                      className={`w-6 h-6 bg-gradient-to-br ${feature.color} bg-clip-text text-transparent`}
                    />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-stone-900 mb-2 group-hover:text-stone-950 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover indicator */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-stone-300 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 grid grid-cols-3 gap-8 text-center"
        >
          {[
            { value: "1000+", label: "Tracks per playlist" },
            { value: "< 5 min", label: "Average processing" },
            { value: "99.9%", label: "Match accuracy" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl md:text-4xl font-bold text-stone-900 mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-stone-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { GoogleSignInButton } from "@/components/ui/GoogleSignInButton";
import { motion } from "framer-motion";
import { ArrowRight, Music2, Youtube } from "lucide-react";
import { useState } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-stone-950"
      onMouseMove={handleMouseMove}
      role="presentation"
    >
      {/* Dynamic gradient background */}
      <div
        className="absolute inset-0 opacity-20 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59, 130, 246, 0.25) 0%, transparent 50%)`,
        }}
      />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 pt-40 text-center">
        {/* Animated badge */}
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-8"
        >
          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
          <span className="text-sm font-medium text-stone-400">
            Trusted by music lovers worldwide
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.div
          {...fadeInUp}
          transition={{ ...fadeInUp.transition as any, delay: 0.1 }}
          className="mb-6"
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-4 leading-tight tracking-tight">
            Convert playlists
          </h1>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-4 leading-tight tracking-tight">
            <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Spotify</span> to <span className="bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent">YouTube</span>
          </h1>
        </motion.div>

        {/* Subheadline */}
        <motion.p
          {...fadeInUp}
          transition={{ ...fadeInUp.transition as any, delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl text-stone-400 mb-10 max-w-2xl mx-auto font-normal leading-relaxed"
        >
          The fastest way to convert your playlists.
          <br />
          <span className="text-stone-500">
            No manual work. No hassle. Just results.
          </span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          {...fadeInUp}
          transition={{ ...fadeInUp.transition as any, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-20"
        >
          <GoogleSignInButton
            size="lg"
            className="group relative overflow-hidden bg-white text-stone-900 hover:bg-stone-50 min-w-[200px] sm:min-w-[220px] h-12 sm:h-14 text-sm sm:text-base font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              Start Converting
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
            </span>
          </GoogleSignInButton>

           
        </motion.div>

        {/* Visual indicators */}
        <motion.div
          {...fadeInUp}
          transition={{ ...fadeInUp.transition as any, delay: 0.4 }}
          className="flex items-center justify-center gap-8 sm:gap-12 text-stone-500"
        >
          <div className="flex items-center gap-2.5">
            <Music2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
            <span className="text-xs sm:text-sm font-medium">Spotify</span>
          </div>
          <div className="w-px h-6 sm:h-8 bg-stone-700" />
          <div className="flex items-center gap-2.5">
            <Youtube className="w-4 h-4 sm:w-5 sm:h-5 text-red-400" />
            <span className="text-xs sm:text-sm font-medium">YouTube</span>
          </div>
        </motion.div>
      </div>
 
    </section>
  );
}

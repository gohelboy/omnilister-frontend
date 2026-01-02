"use client";

import { motion } from "framer-motion";

export function LandingFooter() {
  return (
    <footer className="border-t border-stone-200 bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-stone-900 text-white flex items-center justify-center font-black">
                O
              </div>
              <span className="text-xl font-black text-stone-900">
                Omnilister
              </span>
            </div>
            <p className="text-sm text-stone-600 leading-relaxed max-w-md">
              The fastest way to convert Spotify playlists to YouTube. No manual
              work. No hassle. Just results.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-bold text-stone-900 mb-4 uppercase tracking-wider">
              Product
            </h3>
            <ul className="space-y-3 text-sm text-stone-600">
              <li>
                <motion.a
                  href="#showcase"
                  className="hover:text-stone-900 transition-colors block"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  How It Works
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#how-it-works"
                  className="hover:text-stone-900 transition-colors block"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  Getting Started
                </motion.a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-bold text-stone-900 mb-4 uppercase tracking-wider">
              Company
            </h3>
            <ul className="space-y-3 text-sm text-stone-600">
              <li>
                <motion.a
                  href="#"
                  className="hover:text-stone-900 transition-colors block"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  About
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  className="hover:text-stone-900 transition-colors block"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  Privacy Policy
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  className="hover:text-stone-900 transition-colors block"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  Terms of Service
                </motion.a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-stone-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-stone-500">
            © {new Date().getFullYear()} Omnilister. All rights reserved.
          </p>
          <p className="text-sm text-stone-500">
            Made with <span className="text-red-500">♥</span> for music lovers
          </p>
        </div>
      </div>
    </footer>
  );
}

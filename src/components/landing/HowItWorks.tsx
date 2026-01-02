"use client";

import { SignInButton } from "@clerk/nextjs";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Sign In",
      description:
        "Create an account or sign in with your existing credentials.",
    },
    {
      number: "2",
      title: "Connect YouTube",
      description:
        "Authorize Omnilister to create playlists on your YouTube account.",
    },
    {
      number: "3",
      title: "Paste Playlist URL",
      description:
        "Copy your Spotify playlist URL and paste it into the import form.",
    },
    {
      number: "4",
      title: "Start Import",
      description:
        "Click 'Start Import' and watch as we match and add tracks to YouTube.",
    },
    {
      number: "5",
      title: "Track Progress",
      description:
        "Monitor real-time progress and see which tracks were successfully imported.",
    },
    {
      number: "6",
      title: "Enjoy",
      description:
        "Find your new playlist on YouTube under 'Library' → 'Playlists'.",
    },
  ];

  return (
    <section id="how-it-works" className="py-32 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Get started in just a few simple steps
          </p>
        </motion.div>
        <div className="space-y-8">
          {steps.map((step) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Number(step.number) * 0.1 }}
              className="flex gap-6 items-start p-6 bg-white border border-stone-200 rounded-xl hover:border-stone-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-stone-900 text-white rounded-xl flex items-center justify-center font-bold text-lg">
                {step.number}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-stone-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-stone-600 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-16"
        >
          <SignInButton mode="modal">
            <Button size="lg" className="rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
              Get Started Now
            </Button>
          </SignInButton>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { UserButton, useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { GoogleSignInButton } from "@/components/ui/GoogleSignInButton";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

interface LandingHeaderProps {
  onOpenDrawer?: () => void;
}

export function LandingHeader({ onOpenDrawer }: LandingHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const { isSignedIn, isLoaded } = useUser();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/95 backdrop-blur-xl shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-3"
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg transition-colors ${
              scrolled
                ? "bg-stone-900 text-white"
                : "bg-white/10 backdrop-blur-sm text-white border border-white/20"
            }`}
          >
            O
          </div>
          <span
            className={`text-xl font-black transition-colors ${
              scrolled ? "text-stone-900" : "text-white"
            }`}
          >
            Omnilister
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center gap-3"
        >
          {isLoaded && isSignedIn && onOpenDrawer && (
            <Button
              variant={scrolled ? "outline" : "ghost"}
              size="sm"
              onClick={onOpenDrawer}
              className={
                scrolled
                  ? "gap-2 border-stone-200"
                  : "gap-2 text-white border-white/20"
              }
            >
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Imports</span>
            </Button>
          )}
          {isLoaded && isSignedIn ? (
            <UserButton
              appearance={{
                elements: {
                  avatarBox: scrolled
                    ? "w-9 h-9 border-2 border-stone-200"
                    : "w-9 h-9 border-2 border-white/30",
                },
              }}
            />
          ) : (
            <GoogleSignInButton
              size="sm"
              variant={scrolled ? "default" : "outline"}
              className={
                scrolled
                  ? "rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
                  : "bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 rounded-lg transition-all duration-300"
              }
            >
              Sign In
            </GoogleSignInButton>
          )}
        </motion.div>
      </div>
    </motion.header>
  );
}

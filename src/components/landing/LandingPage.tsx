"use client";

import { ImportForm } from "@/components/imports/ImportForm";
import { ImportList } from "@/components/imports/ImportList";
import { ImportProgress } from "@/components/imports/ImportProgress";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/Drawer";
import { useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, FileText, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Hero } from "./Hero";
import { LandingFooter } from "./LandingFooter";
import { LandingHeader } from "./LandingHeader";
import { Showcase } from "./Showcase";

const ACTIVE_IMPORT_KEY = "omnilister_active_import_id";

export function LandingPage() {
  const { isSignedIn, isLoaded } = useUser();
  const searchParams = useSearchParams();
  const [youtubeConnected, setYoutubeConnected] = useState(false);
  const [youtubeError, setYoutubeError] = useState(false);
  const [activeImportId, setActiveImportId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showImportList, setShowImportList] = useState(true);

  // Restore active import ID from localStorage on mount
  useEffect(() => {
    if (isLoaded && isSignedIn) {
      const savedImportId = localStorage.getItem(ACTIVE_IMPORT_KEY);
      if (savedImportId) {
        setActiveImportId(savedImportId);
      }
    }
  }, [isLoaded, isSignedIn]);

  // Open drawer when a new import is created
  useEffect(() => {
    if (activeImportId) {
      setIsDrawerOpen(true);
      setShowImportList(false); // Show details directly for new imports
    }
  }, [activeImportId]);

  const handleSelectImport = (importId: string) => {
    setActiveImportId(importId);
    setShowImportList(false);
    setIsDrawerOpen(true);
  };

  const handleBackToList = () => {
    setShowImportList(true);
    setActiveImportId(null);
  };

  // Save active import ID to localStorage whenever it changes
  useEffect(() => {
    if (activeImportId) {
      localStorage.setItem(ACTIVE_IMPORT_KEY, activeImportId);
    } else {
      localStorage.removeItem(ACTIVE_IMPORT_KEY);
    }
  }, [activeImportId]);

  useEffect(() => {
    const youtubeStatus = searchParams.get("youtube_connected");
    const youtubeErr = searchParams.get("youtube_error");

    if (youtubeStatus === "true") {
      setYoutubeConnected(true);
      const timeout = setTimeout(() => setYoutubeConnected(false), 5000);
      return () => clearTimeout(timeout);
    }
    if (youtubeErr === "true") {
      setYoutubeError(true);
      const timeout = setTimeout(() => setYoutubeError(false), 5000);
      return () => clearTimeout(timeout);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <LandingHeader
        onOpenDrawer={() => {
          setIsDrawerOpen(true);
          setShowImportList(true);
        }}
      />
      <main className="flex-1">
        {/* Show Hero only when not signed in */}
        {!isLoaded || !isSignedIn ? <Hero /> : null}

        {/* Show app functionality when signed in */}
        {isLoaded && isSignedIn ? (
          <div className="bg-black min-h-screen flex items-center py-8 sm:py-12 px-4 sm:px-6">
            <div className="max-w-2xl w-full mx-auto space-y-4 sm:space-y-6">
              {youtubeConnected && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 px-4 sm:px-5 py-3 sm:py-4 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200/80 shadow-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                  <p className="text-sm font-semibold text-green-900">
                    YouTube account connected successfully!
                  </p>
                </motion.div>
              )}

              {youtubeError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 px-4 sm:px-5 py-3 sm:py-4 rounded-xl bg-gradient-to-r from-red-50 to-rose-50 border border-red-200/80 shadow-sm"
                >
                  <div className="w-5 h-5 rounded-full bg-red-500 shrink-0" />
                  <p className="text-sm font-semibold text-red-900">
                    Failed to connect YouTube account. Please try again.
                  </p>
                </motion.div>
              )}

              <Card className="border-stone-200/60 shadow-lg bg-white">
                <div className="px-0 py-0">
                  <ImportForm onImportCreated={setActiveImportId} />
                </div>
              </Card>
            </div>
          </div>
        ) : null}

        {/* Always show Showcase section */}
        <Showcase />
      </main>
      <LandingFooter />

      {/* Import Progress Drawer */}
      <Drawer
        open={isDrawerOpen}
        onOpenChange={(open) => {
          setIsDrawerOpen(open);
          if (!open) {
            setShowImportList(true);
          }
        }}
        direction="right"
      >
        <DrawerContent className="max-h-screen sm:max-w-lg">
          <DrawerHeader className="border-b border-stone-200">
            {showImportList && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBackToList}
                className="absolute left-4 top-4 h-8 w-8 p-0 sm:left-6"
              >
                <span className="sr-only">Back to list</span>
              </Button>
            )}
            <DrawerTitle className="flex items-center justify-between">
              <div className="text-lg font-semibold text-stone-900">
                {showImportList ? "Recent Imports" : "Import Progress"}
              </div>
              <div>
                {showImportList ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsDrawerOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowImportList(true)}
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </DrawerTitle>
          </DrawerHeader>
          <div className="flex-1 overflow-y-auto" style={{ userSelect: 'text' } as React.CSSProperties}>
            {showImportList ? (
              <div className="p-4 sm:p-6">
                <ImportList onSelectImport={handleSelectImport} />
              </div>
            ) : activeImportId ? (
              <ImportProgress
                importId={activeImportId}
                onClose={() => setIsDrawerOpen(false)}
              />
            ) : null}
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

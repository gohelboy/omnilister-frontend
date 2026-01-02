"use client";

import { useUser } from "@clerk/nextjs";
import { LandingPage } from "@/components/landing/LandingPage";
import { LoadingSpinner } from "@/components/layout/LoadingSpinner";

export default function Home() {
  const { isLoaded } = useUser();

  // Show loading state while Clerk is loading
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <LoadingSpinner size="md" text="Loading..." />
      </div>
    );
  }

  // LandingPage component handles both signed-in and signed-out states
  return <LandingPage />;
}

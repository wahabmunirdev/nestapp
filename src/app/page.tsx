"use client";

import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { Preview } from "@/components/landing/Preview";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "next-themes";
import { useEffect } from "react";

export default function Home() {
  const { user } = useAuth();
  const { setTheme, theme } = useTheme();

  // Force light theme for non-logged-in users on landing page
  useEffect(() => {
    if (!user) {
      // Store current theme so we can restore it if user logs in
      const storedTheme = localStorage.getItem("theme");
      if (storedTheme !== "light") {
        setTheme("light");
      }
    }
  }, [user, setTheme]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <Features />
        <Preview />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export function Hero() {
  const { language } = useLanguage();

  const content = {
    en: {
      badge: "Smart Daily Organizer",
      title1: "Nest your tasks,",
      title2: "free your mind",
      subtitle: "TaskNest simplifies daily productivity with clarity and creativity. Organize, prioritize, and accomplish more with less stress.",
      getStarted: "Get Started Free",
      viewDemo: "View Demo",
      trusted: "Trusted by productive people worldwide",
      activeUsers: "Active Users",
      tasksCompleted: "Tasks Completed",
      userRating: "User Rating",
    },
    ar: {
      badge: "منظم يومي ذكي",
      title1: "نظّم مهامك،",
      title2: "حرر عقلك",
      subtitle: "تاسكنست يبسط الإنتاجية اليومية بوضوح وإبداع. نظم، رتب الأولويات، وأنجز المزيد بأقل توتر.",
      getStarted: "ابدأ مجاناً",
      viewDemo: "عرض تجريبي",
      trusted: "موثوق به من قبل الأشخاص المنتجين حول العالم",
      activeUsers: "مستخدم نشط",
      tasksCompleted: "مهمة مكتملة",
      userRating: "تقييم المستخدم",
    },
  };

  const t = content[language];

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Decorative glass orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-80 h-80 bg-primary/8 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-primary/6 rounded-full blur-3xl animate-pulse-soft" />
      </div>

      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Animated Logo */}
          <div className="mb-8 opacity-0 animate-fade-in" style={{ animationDelay: "0s" }}>
            <Image 
              src="/logo-icon.svg" 
              alt="TaskNest" 
              width={80}
              height={80}
              className="w-20 h-20 mx-auto drop-shadow-lg"
            />
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass-card text-sm font-medium opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-foreground">{t.badge}</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight opacity-0 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            {t.title1}{" "}
            <span className="text-gradient">{t.title2}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            {t.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <Link href="/auth">
              <Button variant="hero" size="xl" className="shadow-lg hover:shadow-xl">
                {t.getStarted}
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="glass" size="xl">
                {t.viewDemo}
              </Button>
            </Link>
          </div>

          {/* Social proof - Glass cards */}
          <div className="mt-20 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
            <p className="text-sm text-muted-foreground mb-6">{t.trusted}</p>
            <div className="inline-flex items-center gap-6 md:gap-10 px-8 py-5 rounded-2xl glass-card">
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-foreground">10K+</p>
                <p className="text-xs md:text-sm text-muted-foreground">{t.activeUsers}</p>
              </div>
              <div className="h-10 w-px bg-border/50" />
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-foreground">500K+</p>
                <p className="text-xs md:text-sm text-muted-foreground">{t.tasksCompleted}</p>
              </div>
              <div className="h-10 w-px bg-border/50" />
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-primary">4.9</p>
                <p className="text-xs md:text-sm text-muted-foreground">{t.userRating}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

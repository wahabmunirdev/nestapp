"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X, Languages } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();

  const aboutLabel = language === "ar" ? "عن التطبيق" : "About";
  const contactLabel = language === "ar" ? "اتصل بنا" : "Contact";
  const loginLabel = language === "ar" ? "تسجيل الدخول" : "Log In";
  const signupLabel = language === "ar" ? "إنشاء حساب" : "Sign Up";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="container px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo-horizontal.svg" alt="TaskNest" width={120} height={32} className="h-8 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">
              {aboutLabel}
            </Link>
            <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">
              {contactLabel}
            </Link>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === "en" ? "ar" : "en")}
              className="gap-2"
            >
              <Languages className="w-4 h-4" />
              {language === "en" ? "عربي" : "EN"}
            </Button>
            <Link href="/auth">
              <Button variant="ghost" className="text-sm">{loginLabel}</Button>
            </Link>
            <Link href="/auth">
              <Button variant="default" className="text-sm">{signupLabel}</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-muted/50 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border/50 animate-fade-in">
            <div className="flex flex-col gap-4">
              {/* Language Toggle for Mobile */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLanguage(language === "en" ? "ar" : "en")}
                className="justify-start gap-2"
              >
                <Languages className="w-4 h-4" />
                {language === "en" ? "العربية" : "English"}
              </Button>
              <Link 
                href="/about" 
                className="text-muted-foreground hover:text-foreground transition-colors py-2 text-sm font-medium"
                onClick={() => setIsOpen(false)}
              >
                {aboutLabel}
              </Link>
              <Link 
                href="/contact" 
                className="text-muted-foreground hover:text-foreground transition-colors py-2 text-sm font-medium"
                onClick={() => setIsOpen(false)}
              >
                {contactLabel}
              </Link>
              <div className="flex gap-3 pt-4 border-t border-border/50">
                <Link href="/auth" className="flex-1" onClick={() => setIsOpen(false)}>
                  <Button variant="ghost" className="w-full text-sm">{loginLabel}</Button>
                </Link>
                <Link href="/auth" className="flex-1" onClick={() => setIsOpen(false)}>
                  <Button className="w-full text-sm">{signupLabel}</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Github, Languages } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

export default function Auth() {
  const router = useRouter();
  const { signIn, signUp, loading: authLoading } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Validation
    if (!formData.email || !formData.password) {
      toast.error("Please fill in all required fields");
      setLoading(false);
      return;
    }

    if (!isLogin && formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    try {
      if (isLogin) {
        const { error } = await signIn(formData.email, formData.password);
        if (error) {
          toast.error(error.message || "Failed to sign in");
          setLoading(false);
          return;
        }
        toast.success("Welcome back!");
        router.push("/dashboard");
      } else {
        if (!formData.name) {
          toast.error("Please enter your name");
          setLoading(false);
          return;
        }
        const { error } = await signUp(formData.email, formData.password, formData.name);
        if (error) {
          toast.error(error.message || "Failed to create account");
          setLoading(false);
          return;
        }
        toast.success("Account created! Please check your email to confirm.");
        setIsLogin(true);
      }
    } catch (err) {
      toast.error("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Language Toggle & Logo */}
          <div className="text-center mb-6">
            <div className="flex justify-end mb-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLanguage(language === "en" ? "ar" : "en")}
                className="gap-2"
              >
                <Languages className="w-4 h-4" />
                {language === "en" ? "عربي" : "English"}
              </Button>
            </div>
            <Link href="/">
              <Image src="/logo-vertical.svg" alt="TaskNest" width={56} height={56} className="h-14 w-auto mx-auto mb-3" />
            </Link>
            <h1 className="text-xl font-bold mb-1">
              {isLogin ? t.auth.welcomeBack : t.auth.createAccount}
            </h1>
            <p className="text-sm text-muted-foreground">
              {isLogin
                ? t.auth.signInToContinue
                : t.auth.startOrganizing}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {!isLogin && (
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder={t.auth.fullName}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-10 pr-3 py-2.5 bg-muted/50 rounded-lg border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all text-sm"
                />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="email"
                placeholder={t.auth.email}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-10 pr-3 py-2.5 bg-muted/50 rounded-lg border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all text-sm"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder={t.auth.password}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-10 pr-10 py-2.5 bg-muted/50 rounded-lg border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {!isLogin && (
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder={t.auth.confirmPassword}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full pl-10 pr-3 py-2.5 bg-muted/50 rounded-lg border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all text-sm"
                />
              </div>
            )}

            {isLogin && (
              <div className="text-right">
                <button type="button" className="text-xs text-primary hover:underline">
                  {t.auth.forgotPassword}
                </button>
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading || authLoading}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  {isLogin ? t.auth.signingIn : t.auth.creatingAccount}
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  {isLogin ? t.nav.signIn : t.auth.createAccount}
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-3 text-muted-foreground text-[10px]">{t.auth.orContinueWith}</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" className="w-full" type="button" disabled>
              <svg className="w-4 h-4 mr-1.5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </Button>
            <Button variant="outline" size="sm" className="w-full" type="button" disabled>
              <Github className="w-4 h-4 mr-1.5" />
              GitHub
            </Button>
          </div>
          <p className="text-center text-[10px] text-muted-foreground mt-2">{t.auth.socialLoginSoon}</p>

          {/* Toggle */}
          <p className="text-center mt-5 text-sm text-muted-foreground">
            {isLogin ? t.auth.noAccount : t.auth.haveAccount}{" "}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary font-medium hover:underline"
            >
              {isLogin ? t.nav.signUp : t.nav.signIn}
            </button>
          </p>
        </div>
      </div>

      {/* Right Panel - Visual */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-secondary via-secondary/95 to-secondary/90 items-center justify-center p-12 relative overflow-hidden">
        {/* Glass Orbs */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-48 h-48 rounded-full bg-accent/20 blur-3xl" />
        </div>

        <div className="relative text-center text-white">
          <h2 className="text-4xl font-bold mb-4 text-white">
            {language === "ar" ? (
              <>نظّم مهامك،<br />حرر عقلك</>
            ) : (
              <>Nest your tasks,<br />free your mind</>
            )}
          </h2>
          <p className="text-lg text-white/80 max-w-md mx-auto">
            {language === "ar" 
              ? "انضم إلى آلاف المستخدمين الذين ينظمون مهامهم اليومية بوضوح وإبداع."
              : "Join thousands of users who organize their daily tasks with clarity and creativity."}
          </p>

          {/* Feature highlights */}
          <div className="mt-12 space-y-4">
            {(language === "ar" ? [
              "التقاط سريع للمهام مع تصنيفات ذكية",
              "تنظيم بصري جميل",
              "تذكيرات ذكية وإشعارات",
            ] : [
              "Quick task capture with smart categories",
              "Beautiful visual organization",
              "Smart reminders & notifications",
            ]).map((feature, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl text-left border border-white/10"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm text-white">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

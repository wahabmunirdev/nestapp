"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User, Bell, Globe, Moon, Sun, Save, Loader2, LogOut } from "lucide-react";
import { toast } from "sonner";
import { useTheme } from "next-themes";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { createClient } from "@/lib/supabase/client";

export default function Settings() {
  const { user, signOut, loading: authLoading } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [saving, setSaving] = useState(false);
  
  // Form state
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [notifications, setNotifications] = useState(true);
  const [browserNotifications, setBrowserNotifications] = useState(true);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem("tasknest_email_notifications");
    if (savedEmail !== null) setNotifications(JSON.parse(savedEmail));
    
    const savedBrowser = localStorage.getItem("tasknest_browser_notifications");
    if (savedBrowser !== null) setBrowserNotifications(JSON.parse(savedBrowser));
  }, []);

  const handleNotificationToggle = () => {
    const newValue = !notifications;
    setNotifications(newValue);
    localStorage.setItem("tasknest_email_notifications", JSON.stringify(newValue));
  };

  const handleBrowserToggle = () => {
    const newValue = !browserNotifications;
    setBrowserNotifications(newValue);
    localStorage.setItem("tasknest_browser_notifications", JSON.stringify(newValue));
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  // Load user data when user becomes available
  useEffect(() => {
    if (user && !initialized) {
      setDisplayName(user.user_metadata?.full_name || user.email?.split("@")[0] || "");
      setEmail(user.email || "");
      setInitialized(true);
    }
  }, [user, initialized]);

  const handleSave = async () => {
    if (!user) {
      toast.error("No user logged in");
      return;
    }
    
    setSaving(true);
    try {
      const supabase = createClient();
      
      // Update user metadata in auth
      const { error: authError } = await supabase.auth.updateUser({
        data: { full_name: displayName }
      });
      
      if (authError) {
        console.error("Auth error:", authError);
        throw authError;
      }

      // Try to update user_profiles table (might not exist or have RLS issues)
      try {
        await supabase
          .from("user_profiles")
          .upsert({
            id: user.id,
            full_name: displayName,
            language: language,
          });
      } catch (profileErr) {
        // Ignore profile errors - table might not be set up
        console.log("Profile update skipped:", profileErr);
      }

      toast.success(language === "ar" ? "تم حفظ الإعدادات بنجاح!" : "Settings saved successfully!");
    } catch (error) {
      console.error("Error saving settings:", error);
      toast.error(language === "ar" ? "فشل حفظ الإعدادات" : "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    toast.success(language === "ar" ? "تم تسجيل الخروج بنجاح" : "Signed out successfully");
  };

  if (!mounted) {
    return null;
  }

  if (authLoading && !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            {language === "ar" ? "يرجى تسجيل الدخول للوصول إلى الإعدادات" : "Please sign in to access settings"}
          </p>
          <Link href="/auth">
            <Button>Sign In</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Translations
  const labels = {
    en: {
      settings: "Settings",
      account: "Account",
      displayName: "Display Name",
      email: "Email",
      notifications: "Notifications",
      pushNotifications: "Email Reminders",
      pushDesc: "Receive email reminders for your tasks",
      appearance: "Appearance",
      light: "Light",
      dark: "Dark",
      language: "Language",
      english: "English",
      arabic: "العربية",
      saveChanges: "Save Changes",
      signOut: "Sign Out",
      saving: "Saving...",
    },
    ar: {
      settings: "الإعدادات",
      account: "الحساب",
      displayName: "الاسم المعروض",
      email: "البريد الإلكتروني",
      notifications: "الإشعارات",
      pushNotifications: "تذكيرات البريد",
      pushDesc: "تلقي تذكيرات لمهامك عبر البريد",
      appearance: "المظهر",
      light: "فاتح",
      dark: "داكن",
      language: "اللغة",
      english: "English",
      arabic: "العربية",
      saveChanges: "حفظ التغييرات",
      signOut: "تسجيل الخروج",
      saving: "جاري الحفظ...",
    },
  };

  const l = labels[language];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <h1 className="text-xl font-bold">{l.settings}</h1>
            </div>
            <Button variant="ghost" onClick={handleSignOut} className="text-destructive hover:text-destructive">
              <LogOut className="w-4 h-4 mr-2" />
              {l.signOut}
            </Button>
          </div>
        </div>
      </header>

      <main className="container px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Account Section */}
          <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <User className="w-4 h-4 text-primary" />
              </div>
              <h2 className="text-lg font-semibold">{l.account}</h2>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-1.5">{l.displayName}</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3 py-2 bg-muted rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">{l.email}</label>
                <input
                  type="email"
                  value={email}
                  disabled
                  className="w-full px-3 py-2 bg-muted rounded-lg border-0 text-sm text-muted-foreground cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                <Bell className="w-4 h-4" />
              </div>
              <h2 className="text-lg font-semibold">{l.notifications}</h2>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">{l.pushNotifications}</p>
                <p className="text-xs text-muted-foreground">{l.pushDesc}</p>
              </div>
              <button
                onClick={handleNotificationToggle}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  notifications ? "bg-primary" : "bg-muted"
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 rounded-full bg-primary-foreground transition-transform ${
                    notifications ? "left-5" : "left-0.5"
                  }`}
                />
              </button>
            </div>
            
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
              <div>
                <p className="font-medium text-sm">{language === 'ar' ? "إشعارات المتصفح" : "Browser Notifications"}</p>
                <p className="text-xs text-muted-foreground">{language === 'ar' ? "تنبيهات منبثقة على الشاشة" : "Pop-up alerts on your screen"}</p>
              </div>
              <button
                onClick={handleBrowserToggle}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  browserNotifications ? "bg-primary" : "bg-muted"
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 rounded-full bg-primary-foreground transition-transform ${
                    browserNotifications ? "left-5" : "left-0.5"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Appearance & Language Row */}
          <div className="grid grid-cols-2 gap-4">
            {/* Appearance Section */}
            <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-nest-personal/10 flex items-center justify-center">
                  {resolvedTheme === "light" ? (
                    <Sun className="w-3.5 h-3.5 text-nest-personal" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 text-nest-personal" />
                  )}
                </div>
                <h2 className="text-sm font-semibold">{l.appearance}</h2>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setTheme("light")}
                  className={`flex-1 p-2 rounded-lg border-2 transition-colors ${
                    resolvedTheme === "light"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <Sun className="w-4 h-4 mx-auto mb-0.5" />
                  <p className="text-xs font-medium">{l.light}</p>
                </button>
                <button
                  onClick={() => setTheme("dark")}
                  className={`flex-1 p-2 rounded-lg border-2 transition-colors ${
                    resolvedTheme === "dark"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <Moon className="w-4 h-4 mx-auto mb-0.5" />
                  <p className="text-xs font-medium">{l.dark}</p>
                </button>
              </div>
            </div>

            {/* Language Section */}
            <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-done/10 flex items-center justify-center">
                  <Globe className="w-3.5 h-3.5 text-done" />
                </div>
                <h2 className="text-sm font-semibold">{l.language}</h2>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setLanguage("en")}
                  className={`flex-1 p-2 rounded-lg border-2 transition-colors ${
                    language === "en"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <p className="text-sm mb-0.5">🇺🇸</p>
                  <p className="text-xs font-medium">{l.english}</p>
                </button>
                <button
                  onClick={() => setLanguage("ar")}
                  className={`flex-1 p-2 rounded-lg border-2 transition-colors ${
                    language === "ar"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <p className="text-sm mb-0.5">🇸🇦</p>
                  <p className="text-xs font-medium">{l.arabic}</p>
                </button>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-center">
            <Button onClick={handleSave} size="default" className="px-8" disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {l.saving}
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {l.saveChanges}
                </>
              )}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

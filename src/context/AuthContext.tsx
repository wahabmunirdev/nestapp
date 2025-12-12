"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { User, Session } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [supabase] = useState(() => createClient());
  const router = useRouter();

  useEffect(() => {
    // Initialize auth state
    const initializeAuth = async () => {
      try {
        // Wrap checks in a timeout to prevent infinite hanging
        const checkAuth = async () => {
          // Prioritize getUser() (Server/Cookie check) as it's more reliable than getSession() (Local Storage)
          // in this environment and avoids hangs if local storage is problematic.
          const { data: { user } } = await supabase.auth.getUser();
          
          if (user) {
            setUser(user);
            // Optimistically try to populate session in background, but don't block loading state
            supabase.auth.getSession().then(({ data }) => {
              if (data.session) setSession(data.session);
            });
          } else {
            // If server says no user, try local session as last resort or clear state
            const { data: { session } } = await supabase.auth.getSession();
            if (session) {
              setSession(session);
              setUser(session.user);
            } else {
              setUser(null);
              setSession(null);
            }
          }
        };

        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error("Auth timeout")), 5000)
        );

        await Promise.race([checkAuth(), timeoutPromise]);
      } catch (error) {
        // Silently handle timeout/error to avoid console noise, just finish loading
        console.warn("Auth initialization finished with potential timeout.");
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);

        // Create user profile on sign up
        if (event === "SIGNED_IN" && session?.user) {
          const { data: profile } = await supabase
            .from("user_profiles")
            .select("id")
            .eq("id", session.user.id)
            .single();

          if (!profile) {
            await supabase.from("user_profiles").insert({
              id: session.user.id,
              full_name: session.user.user_metadata?.full_name || "",
              language: "en",
            });

            // Create default categories for new users
            await supabase.from("categories").insert([
              { user_id: session.user.id, name: "Work", color: "#6366f1", icon: "briefcase" },
              { user_id: session.user.id, name: "Personal", color: "#ec4899", icon: "user" },
              { user_id: session.user.id, name: "Health", color: "#22c55e", icon: "heart" },
              { user_id: session.user.id, name: "Creative", color: "#f59e0b", icon: "palette" },
            ]);
          }
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [supabase]);

  const signUp = async (email: string, password: string, fullName: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });
    return { error };
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { error };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    router.push("/auth");
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

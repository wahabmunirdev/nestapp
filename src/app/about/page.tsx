import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Target, Heart, Zap } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto">
            {/* Hero */}
            <div className="text-center mb-16">
              <div className="mb-6">
                <Image src="/logo-icon.svg" alt="TaskNest" width={64} height={64} className="w-16 h-16 mx-auto" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                About <span className="text-gradient">TaskNest</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                TaskNest simplifies daily productivity with clarity and creativity.
              </p>
            </div>

            {/* Mission */}
            <div className="glass-card rounded-xl p-5 md:p-6 mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-lg font-bold">Our Mission</h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We believe that productivity shouldn't be complicated. TaskNest was built 
                to help you organize your daily tasks with clarity and creativity, 
                freeing your mind to focus on what truly matters.
              </p>
            </div>

            {/* Values */}
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="glass-card float-card rounded-xl p-4">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-pending/20 to-pending/5 flex items-center justify-center mb-3">
                  <Heart className="w-4 h-4 text-pending" />
                </div>
                <h3 className="text-base font-semibold mb-1.5">Simplicity First</h3>
                <p className="text-sm text-muted-foreground">
                  We strip away the unnecessary complexity to give you a clean, 
                  focused experience.
                </p>
              </div>

              <div className="glass-card float-card rounded-xl p-4">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-done/20 to-done/5 flex items-center justify-center mb-3">
                  <Zap className="w-4 h-4 text-done" />
                </div>
                <h3 className="text-base font-semibold mb-1.5">Built for Speed</h3>
                <p className="text-sm text-muted-foreground">
                  Quick capture, instant organization. TaskNest gets out of your way.
                </p>
              </div>
            </div>

            {/* Story */}
            <div className="glass-card rounded-xl p-5">
              <h2 className="text-lg font-bold mb-3">Our Story</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                TaskNest was born from a simple frustration: most task management 
                tools are either too simple or too complex.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The "nest" metaphor came from the idea of having a safe, organized 
                space for all your tasks—a home where everything has its place.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

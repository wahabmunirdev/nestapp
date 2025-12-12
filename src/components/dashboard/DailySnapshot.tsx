"use client";

import { Task } from "./TaskCard";
import { TrendingUp, CheckCircle2, Clock, AlertTriangle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface DailySnapshotProps {
  tasks: Task[];
}

export function DailySnapshot({ tasks }: DailySnapshotProps) {
  const { t } = useLanguage();
  const completedTasks = tasks.filter((t) => t.done).length;
  const totalTasks = tasks.length;
  const urgentTasks = tasks.filter((t) => t.priority === "urgent" && !t.done).length;
  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  // Calculate overdue tasks (date past OR time passed today)
  const now = new Date();
  const today = now.toLocaleDateString("en-CA");
  const currentTime = now.toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit" });
  
  const overdueCount = tasks.filter((t) => {
    if (t.done || !t.dueDate) return false;
    if (t.dueDate < today) return true;
    if (t.dueDate === today && t.dueTime && t.dueTime.substring(0, 5) < currentTime) return true;
    return false;
  }).length;
  
  // Remaining = incomplete tasks that are NOT overdue
  const remainingTasks = totalTasks - completedTasks - overdueCount;

  return (
    <div className="bg-card rounded-2xl border border-border shadow-nest p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold">{t.snapshot.dailySnapshot}</h3>
          <p className="text-sm text-muted-foreground">{progress}%</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-warm rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-3 rounded-xl bg-done/10">
          <div className="flex items-center justify-center mb-2">
            <CheckCircle2 className="w-5 h-5 text-done" />
          </div>
          <p className="text-2xl font-bold text-done">{completedTasks}</p>
          <p className="text-xs text-muted-foreground">{t.snapshot.completed}</p>
        </div>

        <div className="text-center p-3 rounded-xl bg-pending/10">
          <div className="flex items-center justify-center mb-2">
            <Clock className="w-5 h-5 text-pending" />
          </div>
          <p className="text-2xl font-bold text-pending">{remainingTasks}</p>
          <p className="text-xs text-muted-foreground">{t.snapshot.remaining}</p>
        </div>

        <div className="text-center p-3 rounded-xl bg-urgent/10">
          <div className="flex items-center justify-center mb-2">
            <AlertTriangle className="w-5 h-5 text-urgent" />
          </div>
          <p className="text-2xl font-bold text-urgent">{urgentTasks}</p>
          <p className="text-xs text-muted-foreground">{t.snapshot.urgent}</p>
        </div>
      </div>
    </div>
  );
}

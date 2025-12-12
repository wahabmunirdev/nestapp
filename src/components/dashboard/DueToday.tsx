"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Task } from "./TaskCard";
import { Clock, AlertTriangle, Calendar, X } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

interface DueTodayProps {
  tasks: Task[];
}

const DISMISSED_STORAGE_KEY = "tasknest_dismissed_notifications";

export function DueToday({ tasks }: DueTodayProps) {
  const { language } = useLanguage();
  const [dismissed, setDismissed] = useState<string[]>([]);
  
  // Load dismissed IDs from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(DISMISSED_STORAGE_KEY);
    if (saved) {
      try {
        setDismissed(JSON.parse(saved));
      } catch {
        // Ignore parsing errors
      }
    }
  }, []);
  
  // Handler to dismiss a task and persist to localStorage
  const handleDismiss = (taskId: string) => {
    const updated = [...dismissed, taskId];
    setDismissed(updated);
    localStorage.setItem(DISMISSED_STORAGE_KEY, JSON.stringify(updated));
  };
  
  const now = new Date();
  const today = now.toLocaleDateString("en-CA");
  const currentTime = now.toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit" });
  
  // Helper to check if a task is overdue (by date OR by time today)
  const isOverdue = (task: Task) => {
    if (!task.dueDate) return false;
    // Past date = overdue
    if (task.dueDate < today) return true;
    // Today but time has passed = overdue
    if (task.dueDate === today && task.dueTime && task.dueTime.substring(0, 5) < currentTime) return true;
    return false;
  };
  
  // Filter tasks due today (not yet overdue)
  const dueTodayTasks = tasks.filter((task) => {
    if (dismissed.includes(task.id)) return false;
    if (!task.dueDate || task.done) return false;
    if (isOverdue(task)) return false; // Exclude overdue tasks
    return task.dueDate === today;
  });
  
  // Filter overdue tasks (past date OR past time today)
  const overdueTasks = tasks.filter((task) => {
    if (dismissed.includes(task.id)) return false;
    if (!task.dueDate || task.done) return false;
    return isOverdue(task);
  });

  const labels = {
    en: {
      dueToday: "Due Today",
      overdue: "Overdue",
      noDueToday: "No tasks due today",
      tasksOverdue: "tasks overdue",
      taskOverdue: "task overdue",
      dueAt: "Due at",
    },
    ar: {
      dueToday: "مستحق اليوم",
      overdue: "متأخر",
      noDueToday: "لا توجد مهام مستحقة اليوم",
      tasksOverdue: "مهام متأخرة",
      taskOverdue: "مهمة متأخرة",
      dueAt: "مستحق في",
    },
  };

  const l = labels[language];

  // Don't render if no due today or overdue tasks
  if (dueTodayTasks.length === 0 && overdueTasks.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4 mb-6">
      {/* Overdue Tasks */}
      {overdueTasks.length > 0 && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl bg-destructive/20 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-destructive" />
            </div>
            <div>
              <h3 className="font-semibold text-destructive">{l.overdue}</h3>
              <p className="text-xs text-destructive/70">
                {overdueTasks.length} {overdueTasks.length === 1 ? l.taskOverdue : l.tasksOverdue}
              </p>
            </div>
          </div>
          <div className="space-y-2">
            {overdueTasks.slice(0, 3).map((task) => (
              <div key={task.id} className="relative group">
                <Link
                  href={`/task/${task.id}`}
                  className="flex items-center gap-3 p-3 bg-background/50 rounded-xl hover:bg-background/80 transition-colors pr-10"
                >
                  <div className={`w-2 h-2 rounded-full ${
                    task.priority === "urgent" ? "bg-urgent" : 
                    task.priority === "pending" ? "bg-pending" : "bg-done"
                  }`} />
                  <span className="flex-1 text-sm font-medium truncate">{task.title}</span>
                  <span className="text-xs text-destructive">
                    {new Date(task.dueDate!).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </Link>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleDismiss(task.id);
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-destructive/10 rounded-lg text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Due Today */}
      {dueTodayTasks.length > 0 && (
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
              <Calendar className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-primary">{l.dueToday}</h3>
              <p className="text-xs text-muted-foreground">
                {dueTodayTasks.length} {language === "ar" ? "مهام" : "tasks"}
              </p>
            </div>
          </div>
          <div className="space-y-2">
            {dueTodayTasks.map((task) => (
              <div key={task.id} className="relative group">
                <Link
                  href={`/task/${task.id}`}
                  className="flex items-center gap-3 p-3 bg-background/50 rounded-xl hover:bg-background/80 transition-colors pr-10"
                >
                  <div className={`w-2 h-2 rounded-full ${
                    task.priority === "urgent" ? "bg-urgent" : 
                    task.priority === "pending" ? "bg-pending" : "bg-done"
                  }`} />
                  <span className="flex-1 text-sm font-medium truncate">{task.title}</span>
                  {task.dueTime && (
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {task.dueTime}
                    </span>
                  )}
                </Link>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleDismiss(task.id);
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-primary/10 rounded-lg text-muted-foreground hover:text-primary opacity-0 group-hover:opacity-100 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

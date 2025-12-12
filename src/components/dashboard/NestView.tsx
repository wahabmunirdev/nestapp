"use client";

import { Task } from "./TaskCard";
import { Briefcase, User, Heart, Palette } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface NestViewProps {
  tasks: Task[];
}

export function NestView({ tasks }: NestViewProps) {
  const { t, language } = useLanguage();

  const nests = [
    { key: "work", name: t.nests.work, icon: Briefcase, color: "bg-nest-work", lightColor: "bg-nest-work/10" },
    { key: "personal", name: t.nests.personal, icon: User, color: "bg-nest-personal", lightColor: "bg-nest-personal/10" },
    { key: "health", name: t.nests.health, icon: Heart, color: "bg-nest-health", lightColor: "bg-nest-health/10" },
    { key: "creative", name: t.nests.creative, icon: Palette, color: "bg-nest-creative", lightColor: "bg-nest-creative/10" },
  ];

  // Map English nest names for filtering (since tasks use English names)
  const nestKeyToEnglish: Record<string, string> = {
    work: "Work",
    personal: "Personal", 
    health: "Health",
    creative: "Creative",
  };

  // Time-based overdue check
  const now = new Date();
  const today = now.toLocaleDateString("en-CA");
  const currentTime = now.toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit" });
  
  const isOverdue = (task: Task) => {
    if (!task.dueDate) return false;
    if (task.dueDate < today) return true;
    if (task.dueDate === today && task.dueTime && task.dueTime.substring(0, 5) < currentTime) return true;
    return false;
  };

  const getTasksForNest = (nestKey: string) => {
    return tasks.filter((task) => 
      task.nest === nestKeyToEnglish[nestKey] && 
      !task.done && 
      !isOverdue(task) // Exclude overdue tasks
    );
  };

  const taskLabel = language === "ar" ? "مهمة" : "task";
  const tasksLabel = language === "ar" ? "مهام" : "tasks";
  const noTasksLabel = language === "ar" ? "لا توجد مهام" : "No tasks";
  const moreLabel = language === "ar" ? "المزيد" : "more";

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {nests.map((nest, index) => {
        const nestTasks = getTasksForNest(nest.key);
        const Icon = nest.icon;

        return (
          <div
            key={nest.key}
            className={`p-5 rounded-2xl ${nest.lightColor} border border-border/50 hover:border-border transition-colors animate-fade-in`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 rounded-xl ${nest.color} flex items-center justify-center`}>
                <Icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold">{nest.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {nestTasks.length} {nestTasks.length === 1 ? taskLabel : tasksLabel}
                </p>
              </div>
            </div>

            {nestTasks.length > 0 ? (
              <ul className="space-y-2">
                {nestTasks.slice(0, 3).map((task) => (
                  <li
                    key={task.id}
                    className="text-sm truncate text-foreground/80"
                  >
                    • {task.title}
                  </li>
                ))}
                {nestTasks.length > 3 && (
                  <li className="text-sm text-muted-foreground">
                    +{nestTasks.length - 3} {moreLabel}
                  </li>
                )}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground italic">{noTasksLabel}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

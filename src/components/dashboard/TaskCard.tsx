"use client";

import Link from "next/link";
import { Check, Clock, AlertCircle, Trash2, Paperclip, ChevronRight, Play, Circle } from "lucide-react";

export interface Task {
  id: string;
  title: string;
  description?: string;
  nest: string;
  priority: string;
  status?: string;
  done: boolean;
  createdAt: Date;
  dueDate?: string;
  dueTime?: string;
  attachments?: { name: string; type: string; size: string }[];
}

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const priorityStyles = {
  urgent: "border-l-urgent bg-urgent/5",
  pending: "border-l-pending bg-pending/5",
  normal: "border-l-done bg-done/5",
};

const nestColors: Record<string, string> = {
  Work: "bg-nest-work/10 text-nest-work",
  Personal: "bg-nest-personal/10 text-nest-personal",
  Health: "bg-nest-health/10 text-nest-health",
  Creative: "bg-nest-creative/10 text-nest-creative",
};

const statusConfig = {
  pending: { icon: Circle, color: "text-muted-foreground", bg: "bg-muted" },
  in_progress: { icon: Play, color: "text-pending", bg: "bg-pending/10" },
  completed: { icon: Check, color: "text-done", bg: "bg-done/10" },
};

export function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  const status = task.status || (task.done ? "completed" : "pending");
  const StatusIcon = statusConfig[status as keyof typeof statusConfig]?.icon || Circle;
  const statusStyle = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;

  return (
    <div
      className={`group flex items-center gap-4 p-4 rounded-xl border-l-4 transition-all duration-300 hover:shadow-sm ${
        priorityStyles[task.priority as keyof typeof priorityStyles] || priorityStyles.normal
      } ${task.done ? "opacity-60" : ""}`}
    >
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onToggle(task.id);
        }}
        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
          task.done
            ? "bg-done border-done"
            : "border-border hover:border-primary"
        }`}
      >
        {task.done && <Check className="w-4 h-4 text-done-foreground" />}
      </button>

      <Link href={`/task/${task.id}`} className="flex-1 min-w-0 flex items-center gap-4">
        <div className="flex-1 min-w-0">
          <p
            className={`font-medium truncate ${
              task.done ? "line-through text-muted-foreground" : ""
            }`}
          >
            {task.title}
          </p>
          {task.description && (
            <p className="text-sm text-muted-foreground truncate mt-0.5">
              {task.description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Status Badge */}
          {status === "in_progress" && (
            <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.color}`}>
              <StatusIcon className="w-3 h-3" />
              In Progress
            </span>
          )}

          {task.attachments && task.attachments.length > 0 && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Paperclip className="w-3.5 h-3.5" />
              {task.attachments.length}
            </span>
          )}

          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              nestColors[task.nest] || nestColors.Work
            }`}
          >
            {task.nest}
          </span>

          {task.priority === "urgent" && !task.done && (
            <AlertCircle className="w-5 h-5 text-urgent" />
          )}
          {task.priority === "pending" && !task.done && (
            <Clock className="w-5 h-5 text-pending" />
          )}

          <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </Link>

      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onDelete(task.id);
        }}
        className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}

"use client";

import { useEffect, useState, useRef } from "react";
import { toast } from "sonner";
import { Task } from "@/types/database";

export function useNotifications(tasks: Task[], userEmail?: string | null) {
  const [permission, setPermission] = useState<NotificationPermission>("default");
  // Track notified task IDs to prevent duplicate alerts (and emails) within same session
  const notifiedTasks = useRef<Set<string>>(new Set());

  useEffect(() => {
    if ("Notification" in window) {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    if (!("Notification" in window)) {
      toast.error("This browser does not support desktop notifications");
      return;
    }

    const result = await Notification.requestPermission();
    setPermission(result);

    if (result === "granted") {
      toast.success("Notifications enabled!");
      new Notification("TaskNest", {
        body: "You will now receive reminders for your tasks.",
        icon: "/logo-icon.svg",
      });
    }
  };

  const sendEmailReminder = async (task: Task, dueTime: string) => {
    if (!userEmail) return;

    try {
      await fetch("/api/send-reminder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: userEmail,
          taskTitle: task.title,
          dueTime: dueTime
        }),
      });
    } catch (error) {
      console.error("Failed to send email reminder:", error);
    }
  };

  // Check for due tasks every minute
  useEffect(() => {
    if (permission !== "granted" || tasks.length === 0) return;

    const checkDueTasks = () => {
      const emailEnabled = JSON.parse(localStorage.getItem("tasknest_email_notifications") ?? "true");
      const browserEnabled = JSON.parse(localStorage.getItem("tasknest_browser_notifications") ?? "true");
      
      const now = new Date();
      // Adjust for local date string matching behavior if needed, generally YYYY-MM-DD
      const currentDate = now.toLocaleDateString("en-CA"); // YYYY-MM-DD local
      const currentTime = now.toLocaleTimeString("en-US", { 
        hour12: false, 
        hour: "2-digit", 
        minute: "2-digit" 
      });

      tasks.forEach((task) => {
        if (task.completed || !task.due_date) return;

        // Unique ID for this specific due instance (Task ID + Date + Time)
        const notificationId = `${task.id}-${task.due_date}-${task.due_time || '9am'}`;
        const overdueId = `${task.id}-overdue-${task.due_date}`;

        // 1. Overdue Check (Instant)
        const isPastDate = task.due_date < currentDate;
        const isPastTimeToday = task.due_date === currentDate && task.due_time && task.due_time.substring(0, 5) < currentTime;
        
        if ((isPastDate || isPastTimeToday) && !notifiedTasks.current.has(overdueId)) {
           // Notify Overdue
           if (browserEnabled) sendNotification(task, "is OVERDUE!");
           notifiedTasks.current.add(overdueId);
           if (emailEnabled) {
             sendEmailReminder(task, "OVERDUE (Missed Deadline)");
           }
        }
        
        // If it was overdue (past date or past time today), STOP here regardless of whether we just notified or already notified
        if (isPastDate || isPastTimeToday) return;

        if (notifiedTasks.current.has(notificationId)) return;

        // Check if due date is today (Standard Reminders)
        if (task.due_date === currentDate) {
          // 2. Morning Reminder (9 AM) - For ALL tasks due today
          if (now.getHours() === 9 && now.getMinutes() === 0) {
            const timeString = task.due_time ? `at ${task.due_time}` : "";
            if (browserEnabled) sendNotification(task, `is due today ${timeString}`);
            
            // Unique ID for morning reminder
            const morningId = `${task.id}-${task.due_date}-morning`;
            if (!notifiedTasks.current.has(morningId)) {
               notifiedTasks.current.add(morningId);
               if (emailEnabled) {
                 sendEmailReminder(task, `Today ${timeString}`);
               }
            }
          }
          
          // 3. Exact Time Reminder (Only if time is set)
          if (task.due_time && task.due_time.startsWith(currentTime)) {
            if (browserEnabled) sendNotification(task, "is due now!");
            
            // Unique ID for exact time
             const exactId = `${task.id}-${task.due_date}-${task.due_time}`;
             if (!notifiedTasks.current.has(exactId)) {
                notifiedTasks.current.add(exactId);
                if (emailEnabled) {
                  sendEmailReminder(task, currentTime);
                }
             }
          }
        }
      });
    };

    // Check immediately and then every minute
    checkDueTasks(); 
    const interval = setInterval(checkDueTasks, 60000);

    return () => clearInterval(interval);
  }, [tasks, permission, userEmail]);

  const sendNotification = (task: Task, message: string) => {
    new Notification(`TaskNest: ${task.title}`, {
      body: `${task.title} ${message}`,
      icon: "/logo-icon.svg",
      tag: task.id, 
    });
  };

  return { permission, requestPermission };
}

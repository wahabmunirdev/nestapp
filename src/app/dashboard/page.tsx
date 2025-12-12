"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { QuickAddBar } from "@/components/dashboard/QuickAddBar";
import { TaskCard } from "@/components/dashboard/TaskCard";
import { NestView } from "@/components/dashboard/NestView";
import { DailySnapshot } from "@/components/dashboard/DailySnapshot";
import { DueToday } from "@/components/dashboard/DueToday";
import { AddTaskModal } from "@/components/dashboard/AddTaskModal";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/LanguageToggle";
import { Home, Settings, LogOut, LayoutGrid, List, Plus, Loader2, Trash2, Bell, Mail } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask, useCategories } from "@/hooks/use-tasks";
import { useNotifications } from "@/hooks/use-notifications";
import { Task as TaskType } from "@/types/database";

// Map database task to component task format
function mapTask(dbTask: TaskType) {
  return {
    id: dbTask.id,
    title: dbTask.title,
    description: dbTask.description || undefined,
    nest: dbTask.category?.name || "Uncategorized",
    priority: dbTask.priority,
    status: dbTask.status || "pending",
    done: dbTask.completed,
    createdAt: new Date(dbTask.created_at),
    dueDate: dbTask.due_date || undefined,
    dueTime: dbTask.due_time || undefined,
    attachments: dbTask.attachments?.map(a => ({
      name: a.file_name,
      type: a.file_name.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? "image" : "document",
      size: a.file_size || "Unknown",
    })),
  };
}

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const { t, language } = useLanguage();
  const { data: tasks = [], isLoading: tasksLoading } = useTasks();
  const { data: categories = [] } = useCategories();
  const { permission, requestPermission } = useNotifications(tasks, user?.email);
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();
  
  const [viewMode, setViewMode] = useState<"list" | "nest">("list");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ show: boolean; taskId: string | null; taskTitle: string }>({
    show: false,
    taskId: null,
    taskTitle: "",
  });
  const [isDeleting, setIsDeleting] = useState(false);

  const today = new Date().toLocaleDateString(language === "ar" ? "ar-SA" : "en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleAddTask = async (newTask: { title: string; nest: string; priority: string }) => {
    // Find category by name
    const category = categories.find(c => c.name === newTask.nest);
    
    try {
      await createTask.mutateAsync({
        title: newTask.title,
        category_id: category?.id,
        priority: newTask.priority as "urgent" | "pending" | "normal",
      });
      toast.success("Task added successfully!");
    } catch {
      toast.error("Failed to add task");
    }
  };

  const handleAddFullTask = async (newTask: {
    title: string;
    description: string;
    nest: string;
    priority: string;
    dueDate: string;
    dueTime: string;
    attachments: { name: string; type: string; size: string }[];
  }) => {
    const category = categories.find(c => c.name === newTask.nest);
    
    try {
      await createTask.mutateAsync({
        title: newTask.title,
        description: newTask.description,
        category_id: category?.id,
        priority: newTask.priority as "urgent" | "pending" | "normal",
        due_date: newTask.dueDate || undefined,
        due_time: newTask.dueTime || undefined,
      });
      toast.success("Task created successfully!");
    } catch {
      toast.error("Failed to create task");
    }
  };

  const handleToggleTask = async (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    
    try {
      await updateTask.mutateAsync({
        id,
        completed: !task.completed,
      });
      if (!task.completed) {
        toast.success("Great job! Task completed.");
      }
    } catch {
      toast.error("Failed to update task");
    }
  };

  const handleDeleteTask = async (id: string) => {
    // Find the task to show its title in the confirmation
    const task = mappedTasks.find(t => t.id === id);
    setDeleteConfirm({ show: true, taskId: id, taskTitle: task?.title || "this task" });
  };

  const confirmDelete = async () => {
    if (!deleteConfirm.taskId) return;
    setIsDeleting(true);
    try {
      await deleteTask.mutateAsync(deleteConfirm.taskId);
      toast.success("Task deleted.");
      setDeleteConfirm({ show: false, taskId: null, taskTitle: "" });
    } catch {
      toast.error("Failed to delete task");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    toast.success("Signed out successfully");
  };

  // Map tasks for components
  const mappedTasks = tasks.map(mapTask);
  
  // Filter out overdue tasks from active list (they show in DueToday component)
  const now = new Date();
  const currentDate = now.toLocaleDateString("en-CA");
  const currentTime = now.toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit" });

  const activeTasks = mappedTasks.filter((t) => {
    if (t.done) return false;
    // Keep tasks with no due date
    if (!t.dueDate) return true;
    // Remove if date is past
    if (t.dueDate < currentDate) return false;
    // Remove if date is today AND time is past
    if (t.dueDate === currentDate && t.dueTime && t.dueTime < currentTime) return false;
    
    return true;
  });
  
  const completedTasks = mappedTasks.filter((t) => t.done);

  if (tasksLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">Loading your tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass-nav">
        <div className="container px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo-horizontal.svg" alt="TaskNest" width={120} height={32} className="h-8 w-auto" />
            </Link>

            <div className="flex items-center gap-1">
              {/* Enable Notifications Button (if default) */}
              {permission === "default" && (
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={requestPermission}
                  className="rounded-xl"
                  title="Enable Notifications"
                >
                  <Bell className="w-5 h-5 text-primary" />
                </Button>
              )}
              <LanguageToggle />
              <Link href="/">
                <Button variant="ghost" size="icon" className="rounded-xl">
                  <Home className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/settings">
                <Button variant="ghost" size="icon" className="rounded-xl">
                  <Settings className="w-5 h-5" />
                </Button>
              </Link>
              <Button variant="ghost" size="icon" className="rounded-xl" onClick={handleSignOut}>
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-1">
                {new Date().getHours() < 12 ? t.dashboard.goodMorning : new Date().getHours() < 18 ? t.dashboard.goodAfternoon : t.dashboard.goodEvening}
                {user?.user_metadata?.full_name ? `, ${user.user_metadata.full_name.split(" ")[0]}` : ""}! ☀️
              </h1>
              <p className="text-muted-foreground">{today}</p>
            </div>

            <div className="flex items-center gap-3">
              {/* Create Task Button */}
              <Button onClick={() => setIsModalOpen(true)} className="shadow-apple">
                <Plus className="w-4 h-4 mr-2" />
                {t.dashboard.newTask}
              </Button>

              {/* View Toggle */}
              <div className="flex items-center gap-1 p-1 glass-card rounded-xl">
                <button
                  onClick={() => setViewMode("list")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                    viewMode === "list"
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <List className="w-4 h-4" />
                  {t.dashboard.list}
                </button>
                <button
                  onClick={() => setViewMode("nest")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                    viewMode === "nest"
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                  {t.dashboard.nests}
                </button>
              </div>
            </div>
          </div>

          {/* Quick Add */}
          <div className="mb-8">
            <QuickAddBar onAddTask={handleAddTask} />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Task Area */}
            <div className="lg:col-span-2 space-y-6">
              {/* Due Today / Overdue Section */}
              <DueToday tasks={mappedTasks} />

              {viewMode === "list" ? (
                <>
                  {/* Active Tasks */}
                  <div>
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      {t.dashboard.activeTasks} 
                      <span className="text-sm font-normal text-muted-foreground">({activeTasks.length})</span>
                    </h2>
                    <div className="space-y-3">
                      {activeTasks.length > 0 ? (
                        activeTasks.map((task) => (
                          <TaskCard
                            key={task.id}
                            task={task}
                            onToggle={handleToggleTask}
                            onDelete={handleDeleteTask}
                          />
                        ))
                      ) : (
                        <div className="text-center py-16 glass-card rounded-2xl">
                          <p className="text-lg mb-2">{t.dashboard.allCaughtUp}</p>
                          <p className="text-sm text-muted-foreground">{t.dashboard.addNewTask}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Completed Tasks */}
                  {completedTasks.length > 0 && (
                    <div>
                      <h2 className="text-lg font-semibold mb-4 text-muted-foreground flex items-center gap-2">
                        {t.dashboard.completed} 
                        <span className="text-sm font-normal">({completedTasks.length})</span>
                      </h2>
                      <div className="space-y-3">
                        {completedTasks.map((task) => (
                          <TaskCard
                            key={task.id}
                            task={task}
                            onToggle={handleToggleTask}
                            onDelete={handleDeleteTask}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <NestView tasks={mappedTasks} />
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <DailySnapshot tasks={mappedTasks} />
            </div>
          </div>
        </div>
      </main>

      {/* Add Task Modal */}
      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddTask={handleAddFullTask}
      />

      {/* Delete Confirmation Dialog */}
      {deleteConfirm.show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => !isDeleting && setDeleteConfirm({ show: false, taskId: null, taskTitle: "" })}
          />
          {/* Dialog */}
          <div className="relative bg-background rounded-2xl p-6 shadow-2xl max-w-md w-full mx-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Delete Task?</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Are you sure you want to delete <span className="font-medium text-foreground">"{deleteConfirm.taskTitle}"</span>? This action cannot be undone.
              </p>
              <div className="flex gap-3 justify-center">
                <Button
                  variant="outline"
                  onClick={() => setDeleteConfirm({ show: false, taskId: null, taskTitle: "" })}
                  disabled={isDeleting}
                  className="min-w-[100px]"
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={confirmDelete}
                  disabled={isDeleting}
                  className="min-w-[100px]"
                >
                  {isDeleting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    'Delete'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

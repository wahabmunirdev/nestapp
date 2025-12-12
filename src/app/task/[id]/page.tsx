"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Calendar,
  Tag,
  Flag,
  Paperclip,
  Trash2,
  Save,
  Edit3,
  Clock,
  FileText,
  Image,
  File,
  X,
  Plus,
  Loader2,
  Download,
  Play,
  CheckCircle2,
  Circle,
} from "lucide-react";
import { toast } from "sonner";
import { useTask, useUpdateTask, useDeleteTask, useCategories, useUploadAttachment, useDeleteAttachment, getAttachmentUrl } from "@/hooks/use-tasks";
import { useLanguage } from "@/context/LanguageContext";
import { TaskStatus } from "@/types/database";

const priorities = [
  { value: "urgent", label: "Urgent", color: "bg-urgent" },
  { value: "pending", label: "Medium", color: "bg-pending" },
  { value: "normal", label: "Normal", color: "bg-done" },
];

const statuses = [
  { value: "pending", label: "Pending", icon: Circle, color: "text-muted-foreground" },
  { value: "in_progress", label: "In Progress", icon: Play, color: "text-pending" },
  { value: "completed", label: "Completed", icon: CheckCircle2, color: "text-done" },
];

export default function TaskDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { data: task, isLoading, error } = useTask(resolvedParams.id);
  const { data: categories = [] } = useCategories();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();
  const uploadAttachment = useUploadAttachment();
  const deleteAttachment = useDeleteAttachment();
  const { t, language } = useLanguage();
  
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category_id: "",
    priority: "normal",
    status: "pending" as TaskStatus,
    due_date: "",
    due_time: "",
  });

  // Update form data when task loads
  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || "",
        category_id: task.category_id || "",
        priority: task.priority,
        status: task.status || "pending",
        due_date: task.due_date || "",
        due_time: task.due_time || "",
      });
    }
  }, [task]);

  const handleSave = async () => {
    try {
      await updateTask.mutateAsync({
        id: resolvedParams.id,
        title: formData.title,
        description: formData.description || undefined,
        category_id: formData.category_id || undefined,
        priority: formData.priority as "urgent" | "pending" | "normal",
        status: formData.status,
        due_date: formData.due_date || undefined,
        due_time: formData.due_time || undefined,
      });
      setIsEditing(false);
      toast.success("Task updated successfully!");
    } catch {
      toast.error("Failed to update task");
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteTask.mutateAsync(resolvedParams.id);
      toast.success("Task deleted");
      router.push("/dashboard");
    } catch {
      toast.error("Failed to delete task");
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  const handleStatusChange = async (newStatus: TaskStatus) => {
    try {
      await updateTask.mutateAsync({
        id: resolvedParams.id,
        status: newStatus,
      });
      setFormData({ ...formData, status: newStatus });
      toast.success(`Task marked as ${newStatus.replace("_", " ")}`);
    } catch {
      toast.error("Failed to update status");
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      for (const file of Array.from(files)) {
        try {
          await uploadAttachment.mutateAsync({ taskId: resolvedParams.id, file });
          toast.success(`${file.name} uploaded`);
        } catch {
          toast.error(`Failed to upload ${file.name}`);
        }
      }
    }
  };

  const handleRemoveAttachment = async (attachmentId: string) => {
    try {
      await deleteAttachment.mutateAsync(attachmentId);
      toast.success("Attachment removed");
    } catch {
      toast.error("Failed to remove attachment");
    }
  };

  const handleDownloadAttachment = async (attachmentId: string) => {
    try {
      const { url, fileName } = await getAttachmentUrl(attachmentId);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.target = "_blank";
      a.click();
    } catch {
      toast.error("Failed to download file");
    }
  };

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split(".").pop()?.toLowerCase();
    const imageExts = ["jpg", "jpeg", "png", "gif", "webp", "svg"];
    if (ext && imageExts.includes(ext)) {
      return <Image className="w-5 h-5 text-accent" />;
    }
    if (ext === "pdf") {
      return <FileText className="w-5 h-5 text-red-500" />;
    }
    return <File className="w-5 h-5 text-muted-foreground" />;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Task not found</h1>
          <Link href="/dashboard">
            <Button>Back to Dashboard</Button>
          </Link>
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
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="icon" className="rounded-xl">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <h1 className="text-lg font-semibold">{t.tasks.taskDetails}</h1>
            </div>

            <div className="flex items-center gap-2">
              {isEditing ? (
                <>
                  <Button variant="ghost" onClick={() => setIsEditing(false)}>
                    {t.common.cancel}
                  </Button>
                  <Button onClick={handleSave} disabled={updateTask.isPending}>
                    {updateTask.isPending ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4 mr-2" />
                    )}
                    {t.common.save}
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" size="icon" onClick={() => setIsEditing(true)}>
                    <Edit3 className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive" onClick={() => setShowDeleteConfirm(true)}>
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="container px-4 py-8">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Title & Status */}
          <div className="glass-card-strong rounded-2xl p-6 shadow-apple">
            <div className="flex items-start gap-4">
              <div className="flex-1">
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full text-2xl font-bold bg-transparent border-b-2 border-primary/30 focus:border-primary focus:outline-none pb-2"
                  />
                ) : (
                  <h2 className={`text-2xl font-bold ${task.completed ? "line-through text-muted-foreground" : ""}`}>
                    {task.title}
                  </h2>
                )}
                <p className="text-sm text-muted-foreground mt-2">
                  {t.tasks.createdOn} {new Date(task.created_at).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                </p>
              </div>
            </div>

            {/* Status Display/Edit */}
            <div className="mt-6 pt-4 border-t border-border/50">
              <p className="text-sm font-medium mb-3">{t.tasks.status}</p>
              {isEditing ? (
                <div className="flex flex-wrap gap-2">
                  {statuses.map((status) => {
                    const Icon = status.icon;
                    const isActive = formData.status === status.value;
                    return (
                      <button
                        key={status.value}
                        onClick={() => setFormData({ ...formData, status: status.value as TaskStatus })}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted hover:bg-muted/80 text-muted-foreground"
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${isActive ? "" : status.color}`} />
                        {status.label}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  {(() => {
                    const currentStatus = statuses.find(s => s.value === (task.status || 'pending'));
                    const Icon = currentStatus?.icon || Circle;
                    return (
                      <span className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${
                        task.status === 'completed' ? 'bg-done/10 text-done' :
                        task.status === 'in_progress' ? 'bg-pending/10 text-pending' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        <Icon className="w-4 h-4" />
                        {currentStatus?.label || 'Pending'}
                      </span>
                    );
                  })()}
                </div>
              )}
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Category */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Tag className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium">{t.tasks.category}</span>
              </div>
              {isEditing ? (
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setFormData({ ...formData, category_id: cat.id })}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                        formData.category_id === cat.id
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted hover:bg-muted/80"
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              ) : (
                <span className="px-4 py-2 rounded-xl bg-primary/10 text-primary font-medium">
                  {task.category?.name || t.tasks.uncategorized}
                </span>
              )}
            </div>

            {/* Priority */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-urgent/10 flex items-center justify-center">
                  <Flag className="w-5 h-5 text-urgent" />
                </div>
                <span className="font-medium">{t.tasks.priority}</span>
              </div>
              {isEditing ? (
                <div className="flex flex-wrap gap-2">
                  {priorities.map((priority) => (
                    <button
                      key={priority.value}
                      onClick={() => setFormData({ ...formData, priority: priority.value })}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 ${
                        formData.priority === priority.value
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted hover:bg-muted/80"
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${priority.color}`} />
                      {priority.label}
                    </button>
                  ))}
                </div>
              ) : (
                <span className={`px-4 py-2 rounded-xl font-medium flex items-center gap-2 w-fit ${
                  task.priority === "urgent" ? "bg-urgent/10 text-urgent" :
                  task.priority === "pending" ? "bg-pending/10 text-pending" :
                  "bg-done/10 text-done"
                }`}>
                  <span className={`w-2 h-2 rounded-full ${
                    priorities.find(p => p.value === task.priority)?.color
                  }`} />
                  {priorities.find(p => p.value === task.priority)?.label}
                </span>
              )}
            </div>

            {/* Due Date */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-accent-foreground" />
                </div>
                <span className="font-medium">{t.tasks.dueDate}</span>
              </div>
              {isEditing ? (
                <input
                  type="date"
                  value={formData.due_date}
                  onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                  className="px-4 py-2 rounded-xl bg-muted border-0 focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              ) : (
                <span className="text-foreground">
                  {task.due_date ? new Date(task.due_date).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  }) : t.tasks.noDueDate}
                </span>
              )}
            </div>

            {/* Due Time */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-nest-personal/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-nest-personal" />
                </div>
                <span className="font-medium">{t.tasks.dueTime}</span>
              </div>
              {isEditing ? (
                <input
                  type="time"
                  value={formData.due_time}
                  onChange={(e) => setFormData({ ...formData, due_time: e.target.value })}
                  className="px-4 py-2 rounded-xl bg-muted border-0 focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              ) : (
                <span className="text-foreground">{task.due_time || t.tasks.noTimeSet}</span>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-secondary" />
              </div>
              <span className="font-medium">{t.tasks.description}</span>
            </div>
            {isEditing ? (
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 bg-muted rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                placeholder={t.tasks.noDescription}
              />
            ) : (
              <p className="text-muted-foreground leading-relaxed">
                {task.description || t.tasks.noDescription}
              </p>
            )}
          </div>

          {/* Attachments */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-nest-health/10 flex items-center justify-center">
                  <Paperclip className="w-5 h-5 text-nest-health" />
                </div>
                <span className="font-medium">{t.tasks.attachments} ({task.attachments?.length || 0})</span>
              </div>
              {isEditing && (
                <label className="cursor-pointer">
                  <input
                    type="file"
                    multiple
                    className="hidden"
                    onChange={handleFileUpload}
                    disabled={uploadAttachment.isPending}
                  />
                  <Button variant="outline" size="sm" className="pointer-events-none" disabled={uploadAttachment.isPending}>
                    {uploadAttachment.isPending ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Plus className="w-4 h-4 mr-2" />
                    )}
                    {t.tasks.addFile}
                  </Button>
                </label>
              )}
            </div>

            {task.attachments && task.attachments.length > 0 ? (
              <div className="space-y-2">
                {task.attachments.map((attachment) => (
                  <div
                    key={attachment.id}
                    className="flex items-center gap-3 p-3 bg-muted rounded-xl group"
                  >
                    {getFileIcon(attachment.file_name)}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{attachment.file_name}</p>
                      <p className="text-xs text-muted-foreground">{attachment.file_size}</p>
                    </div>
                    <button
                      onClick={() => handleDownloadAttachment(attachment.id)}
                      className="p-2 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    {isEditing && (
                      <button
                        onClick={() => handleRemoveAttachment(attachment.id)}
                        className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">
                {t.tasks.noAttachments}
              </p>
            )}
          </div>
        </div>
      </main>

      {/* Delete Confirmation Dialog */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => !isDeleting && setShowDeleteConfirm(false)}
          />
          {/* Dialog */}
          <div className="relative bg-background rounded-2xl p-6 shadow-2xl max-w-md w-full mx-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{t.deleteConfirm.title}</h3>
              <p className="text-muted-foreground text-sm mb-6">
                {t.deleteConfirm.message}? {t.deleteConfirm.cannotUndo}
              </p>
              <div className="flex gap-3 justify-center">
                <Button
                  variant="outline"
                  onClick={() => setShowDeleteConfirm(false)}
                  disabled={isDeleting}
                  className="min-w-[100px]"
                >
                  {t.common.cancel}
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="min-w-[100px]"
                >
                  {isDeleting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      {t.deleteConfirm.deleting}
                    </>
                  ) : (
                    t.common.delete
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

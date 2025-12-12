"use client";

import { useState, useRef } from "react";
import { X, Tag, Flag, Calendar, Clock, FileText, Paperclip, Plus, Image, File } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useLanguage } from "@/context/LanguageContext";

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (task: {
    title: string;
    description: string;
    nest: string;
    priority: string;
    dueDate: string;
    dueTime: string;
    attachments: { name: string; type: string; size: string }[];
  }) => void;
}

interface Attachment {
  id: string;
  name: string;
  type: string;
  size: string;
}

export function AddTaskModal({ isOpen, onClose, onAddTask }: AddTaskModalProps) {
  const { t, language } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    nest: "Work",
    priority: "normal",
    dueDate: "",
    dueTime: "",
  });
  const [attachments, setAttachments] = useState<Attachment[]>([]);

  // Translated nest options
  const nests = [
    { value: "Work", label: t.nests.work },
    { value: "Personal", label: t.nests.personal },
    { value: "Health", label: t.nests.health },
    { value: "Creative", label: t.nests.creative },
  ];

  // Translated priority options
  const priorities = [
    { value: "urgent", label: t.tasks.urgent, color: "bg-urgent" },
    { value: "pending", label: t.tasks.medium, color: "bg-pending" },
    { value: "normal", label: t.tasks.normal, color: "bg-done" },
  ];

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newAttachments: Attachment[] = Array.from(files).map((file, idx) => ({
        id: Date.now().toString() + idx,
        name: file.name,
        type: file.type.startsWith("image/") ? "image" : "document",
        size: formatFileSize(file.size),
      }));
      setAttachments([...attachments, ...newAttachments]);
    }
  };

  const removeAttachment = (id: string) => {
    setAttachments(attachments.filter((a) => a.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error(language === "ar" ? "الرجاء إدخال عنوان المهمة" : "Please enter a task title");
      return;
    }

    onAddTask({
      ...formData,
      attachments: attachments.map((a) => ({ name: a.name, type: a.type, size: a.size })),
    });

    // Reset form
    setFormData({
      title: "",
      description: "",
      nest: "Work",
      priority: "normal",
      dueDate: "",
      dueTime: "",
    });
    setAttachments([]);
    onClose();
    toast.success(t.tasks.taskUpdated);
  };

  if (!isOpen) return null;

  const createTaskLabel = language === "ar" ? "إنشاء مهمة جديدة" : "Create New Task";
  const taskTitleLabel = language === "ar" ? "عنوان المهمة *" : "Task Title *";
  const taskTitlePlaceholder = language === "ar" ? "ما الذي يجب القيام به؟" : "What needs to be done?";
  const descriptionPlaceholder = language === "ar" ? "أضف المزيد من التفاصيل حول هذه المهمة..." : "Add more details about this task...";
  const uploadLabel = language === "ar" ? "انقر لرفع الملفات أو اسحب وأفلت" : "Click to upload files or drag and drop";
  const fileTypesLabel = language === "ar" ? "PDF، صور، مستندات حتى 10 ميجابايت" : "PDF, Images, Documents up to 10MB";
  const createButtonLabel = language === "ar" ? "إنشاء المهمة" : "Create Task";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-secondary/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card-strong rounded-2xl shadow-apple-lg animate-scale-in">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between p-6 border-b border-border/50 bg-card/80 backdrop-blur-md rounded-t-2xl">
          <h2 className="text-xl font-bold">{createTaskLabel}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-2">{taskTitleLabel}</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder={taskTitlePlaceholder}
              className="w-full px-4 py-3 bg-muted rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/30"
              autoFocus
            />
          </div>

          {/* Description */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <FileText className="w-4 h-4" />
              {t.tasks.description}
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder={descriptionPlaceholder}
              rows={3}
              className="w-full px-4 py-3 bg-muted rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
            />
          </div>

          {/* Category & Priority */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Nest Selection */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-2">
                <Tag className="w-4 h-4" />
                {t.tasks.category}
              </label>
              <div className="flex flex-wrap gap-2">
                {nests.map((nest) => (
                  <button
                    key={nest.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, nest: nest.value })}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                      formData.nest === nest.value
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted hover:bg-muted/80 text-muted-foreground"
                    }`}
                  >
                    {nest.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Priority Selection */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-2">
                <Flag className="w-4 h-4" />
                {t.tasks.priority}
              </label>
              <div className="flex flex-wrap gap-2">
                {priorities.map((priority) => (
                  <button
                    key={priority.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, priority: priority.value })}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 ${
                      formData.priority === priority.value
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted hover:bg-muted/80 text-muted-foreground"
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${priority.color}`} />
                    {priority.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Due Date & Time */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-2">
                <Calendar className="w-4 h-4" />
                {t.tasks.dueDate}
              </label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="w-full px-4 py-3 bg-muted rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-2">
                <Clock className="w-4 h-4" />
                {t.tasks.dueTime}
              </label>
              <input
                type="time"
                value={formData.dueTime}
                onChange={(e) => setFormData({ ...formData, dueTime: e.target.value })}
                className="w-full px-4 py-3 bg-muted rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>

          {/* Attachments */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <Paperclip className="w-4 h-4" />
              {t.tasks.attachments}
            </label>
            
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={handleFileUpload}
            />

            {attachments.length > 0 && (
              <div className="mb-3 space-y-2">
                {attachments.map((attachment) => (
                  <div
                    key={attachment.id}
                    className="flex items-center gap-3 p-3 bg-muted rounded-xl group"
                  >
                    {attachment.type === "image" ? (
                      <Image className="w-5 h-5 text-accent" />
                    ) : (
                      <File className="w-5 h-5 text-primary" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate text-sm">{attachment.name}</p>
                      <p className="text-xs text-muted-foreground">{attachment.size}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeAttachment(attachment.id)}
                      className="p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full p-4 border-2 border-dashed border-border rounded-xl text-center hover:border-primary/50 hover:bg-primary/5 transition-colors"
            >
              <Plus className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                {uploadLabel}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {fileTypesLabel}
              </p>
            </button>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-border/50">
            <Button type="button" variant="ghost" onClick={onClose}>
              {t.common.cancel}
            </Button>
            <Button type="submit">
              <Plus className="w-4 h-4 mr-2" />
              {createButtonLabel}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Plus, Tag, Calendar, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";

interface QuickAddBarProps {
  onAddTask: (task: { title: string; nest: string; priority: string }) => void;
}

const nests = ["Work", "Personal", "Health", "Creative"];
const priorities = [
  { value: "urgent", label: "Urgent", color: "bg-urgent" },
  { value: "pending", label: "Medium", color: "bg-pending" },
  { value: "normal", label: "Normal", color: "bg-done" },
];

export function QuickAddBar({ onAddTask }: QuickAddBarProps) {
  const [title, setTitle] = useState("");
  const [selectedNest, setSelectedNest] = useState("Work");
  const [selectedPriority, setSelectedPriority] = useState("normal");
  const [showOptions, setShowOptions] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAddTask({ title: title.trim(), nest: selectedNest, priority: selectedPriority });
      setTitle("");
      setShowOptions(false);
    }
  };

  return (
    <div className="bg-card rounded-2xl border border-border shadow-nest p-4">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onFocus={() => setShowOptions(true)}
              placeholder="Add a new task..."
              className="w-full px-4 py-3 bg-muted rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground"
            />
          </div>
          <Button type="submit" disabled={!title.trim()}>
            <Plus className="w-5 h-5" />
            Add
          </Button>
        </div>

        {showOptions && (
          <div className="mt-4 pt-4 border-t border-border flex flex-wrap items-center gap-4 animate-fade-in">
            {/* Nest Selection */}
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-muted-foreground" />
              <div className="flex gap-1">
                {nests.map((nest) => (
                  <button
                    key={nest}
                    type="button"
                    onClick={() => setSelectedNest(nest)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      selectedNest === nest
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted hover:bg-muted/80 text-muted-foreground"
                    }`}
                  >
                    {nest}
                  </button>
                ))}
              </div>
            </div>

            {/* Priority Selection */}
            <div className="flex items-center gap-2">
              <Flag className="w-4 h-4 text-muted-foreground" />
              <div className="flex gap-1">
                {priorities.map((priority) => (
                  <button
                    key={priority.value}
                    type="button"
                    onClick={() => setSelectedPriority(priority.value)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                      selectedPriority === priority.value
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
        )}
      </form>
    </div>
  );
}

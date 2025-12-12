import { Check, Clock, AlertCircle, Plus } from "lucide-react";

const mockTasks = [
  { id: 1, title: "Review quarterly report", nest: "Work", priority: "urgent", done: false },
  { id: 2, title: "Morning yoga session", nest: "Health", priority: "normal", done: true },
  { id: 3, title: "Call mom for birthday", nest: "Personal", priority: "normal", done: false },
  { id: 4, title: "Design new logo concepts", nest: "Creative", priority: "pending", done: false },
];

const priorityStyles = {
  urgent: "border-l-urgent bg-urgent/5",
  pending: "border-l-pending bg-pending/5",
  normal: "border-l-done bg-done/5",
};

const nestColors = {
  Work: "bg-nest-work/10 text-nest-work",
  Personal: "bg-nest-personal/10 text-nest-personal",
  Health: "bg-nest-health/10 text-nest-health",
  Creative: "bg-nest-creative/10 text-nest-creative",
};

export function Preview() {
  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />
      
      <div className="container px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            See TaskNest <span className="text-gradient">in action</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A clean, intuitive interface that makes task management a breeze.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Mock Dashboard Preview - Glass Card */}
          <div className="glass-card-strong rounded-3xl shadow-apple-lg overflow-hidden">
            {/* Header */}
            <div className="px-6 py-5 border-b border-border/30 flex items-center justify-between bg-gradient-to-r from-card/50 to-transparent">
              <div>
                <h3 className="font-semibold text-lg text-foreground">Today's Tasks</h3>
                <p className="text-sm text-muted-foreground">Wednesday, December 11</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-all duration-300 shadow-sm hover:shadow-md active:scale-[0.98]">
                <Plus className="w-4 h-4" />
                Quick Add
              </button>
            </div>

            {/* Task List */}
            <div className="p-6 space-y-3">
              {mockTasks.map((task, index) => (
                <div
                  key={task.id}
                  className={`flex items-center gap-4 p-4 rounded-xl border-l-4 transition-all duration-300 hover:shadow-apple backdrop-blur-sm ${priorityStyles[task.priority as keyof typeof priorityStyles]} ${task.done ? "opacity-60" : ""}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <button className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${task.done ? "bg-done border-done" : "border-border hover:border-primary hover:scale-110"}`}>
                    {task.done && <Check className="w-4 h-4 text-done-foreground" />}
                  </button>
                  <div className="flex-1">
                    <p className={`font-medium ${task.done ? "line-through text-muted-foreground" : "text-foreground"}`}>
                      {task.title}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${nestColors[task.nest as keyof typeof nestColors]}`}>
                    {task.nest}
                  </span>
                  {task.priority === "urgent" && !task.done && (
                    <AlertCircle className="w-5 h-5 text-urgent animate-pulse-soft" />
                  )}
                  {task.priority === "pending" && !task.done && (
                    <Clock className="w-5 h-5 text-pending" />
                  )}
                </div>
              ))}
            </div>

            {/* Daily Snapshot */}
            <div className="px-6 py-4 border-t border-border/30 bg-muted/20 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-done shadow-sm" />
                    <span className="text-sm text-muted-foreground">1 completed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-pending shadow-sm" />
                    <span className="text-sm text-muted-foreground">3 remaining</span>
                  </div>
                </div>
                <span className="text-sm font-semibold text-primary">25% done</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Zap, FolderKanban, Bell, Palette, FileText, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Quick Add Tasks",
    description: "One-click input for tasks with optional tags like work, personal, or urgent.",
    gradient: "from-primary/20 to-primary/5",
    iconColor: "text-primary",
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    description: "Never miss a deadline with intelligent notifications for tasks and recurring items.",
    gradient: "from-pending/20 to-pending/5",
    iconColor: "text-pending",
  },
  {
    icon: FolderKanban,
    title: "Visual Nest View",
    description: "Tasks grouped into beautiful 'nests' shown as cards for easy organization.",
    gradient: "from-nest-work/20 to-nest-work/5",
    iconColor: "text-nest-work",
  },
  {
    icon: Palette,
    title: "Priority Highlighting",
    description: "Color-coded urgency levels help you focus on what matters most.",
    gradient: "from-urgent/20 to-urgent/5",
    iconColor: "text-urgent",
  },
  {
    icon: FileText,
    title: "Notes & Attachments",
    description: "Add detailed notes or upload files to keep everything in one place.",
    gradient: "from-nest-personal/20 to-nest-personal/5",
    iconColor: "text-nest-personal",
  },
  {
    icon: BarChart3,
    title: "Daily Snapshot",
    description: "Auto-generated summary of your day's tasks to keep you on track.",
    gradient: "from-done/20 to-done/5",
    iconColor: "text-done",
  },
];

export function Features() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/3 rounded-full blur-3xl" />

      <div className="container px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything you need to{" "}
            <span className="text-gradient">stay organized</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful features designed to boost your productivity without the complexity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl glass-card float-card opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-7 h-7 ${feature.iconColor}`} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

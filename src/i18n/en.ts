export const en = {
  // Common
  common: {
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    close: "Close",
    loading: "Loading...",
    error: "Error",
    success: "Success",
  },

  // Navigation
  nav: {
    home: "Home",
    dashboard: "Dashboard",
    settings: "Settings",
    signOut: "Sign Out",
    signIn: "Sign In",
    signUp: "Sign Up",
  },

  // Auth
  auth: {
    welcomeBack: "Welcome back",
    createAccount: "Create your account",
    signInToContinue: "Sign in to continue to your dashboard",
    startOrganizing: "Start organizing your tasks today",
    fullName: "Full name",
    email: "Email address",
    password: "Password",
    confirmPassword: "Confirm password",
    forgotPassword: "Forgot password?",
    signingIn: "Signing in...",
    creatingAccount: "Creating account...",
    noAccount: "Don't have an account?",
    haveAccount: "Already have an account?",
    orContinueWith: "Or continue with",
    socialLoginSoon: "Social login coming soon",
  },

  // Dashboard
  dashboard: {
    goodMorning: "Good morning",
    goodAfternoon: "Good afternoon",
    goodEvening: "Good evening",
    newTask: "New Task",
    list: "List",
    nests: "Nests",
    activeTasks: "Active Tasks",
    completed: "Completed",
    allCaughtUp: "All caught up! 🎉",
    addNewTask: "Add a new task to get started.",
    quickAddPlaceholder: "Add a task... (⌘ + Enter)",
  },

  // Tasks
  tasks: {
    taskDetails: "Task Details",
    title: "Title",
    description: "Description",
    noDescription: "No description added.",
    category: "Category",
    uncategorized: "Uncategorized",
    priority: "Priority",
    urgent: "Urgent",
    medium: "Medium",
    normal: "Normal",
    status: "Status",
    pending: "Pending",
    inProgress: "In Progress",
    dueDate: "Due Date",
    noDueDate: "No due date",
    dueTime: "Due Time",
    noTimeSet: "No time set",
    attachments: "Attachments",
    addFile: "Add File",
    noAttachments: "No attachments yet. Click 'Add File' to attach documents.",
    createdOn: "Created on",
    taskUpdated: "Task updated successfully!",
    taskDeleted: "Task deleted.",
    taskCompleted: "Great job! Task completed.",
  },

  // Delete Confirmation
  deleteConfirm: {
    title: "Delete Task?",
    message: "Are you sure you want to delete",
    cannotUndo: "This action cannot be undone.",
    deleting: "Deleting...",
  },

  // Categories (Nests)
  nests: {
    work: "Work",
    personal: "Personal",
    health: "Health",
    creative: "Creative",
  },

  // Daily Snapshot
  snapshot: {
    dailySnapshot: "Daily Snapshot",
    completed: "Completed",
    remaining: "Remaining",
    urgent: "Urgent",
  },

  // Settings
  settings: {
    title: "Settings",
    profile: "Profile",
    language: "Language",
    theme: "Theme",
    notifications: "Notifications",
  },

  // Landing Page
  landing: {
    tagline: "Nest your tasks, free your mind",
    subtitle: "Join thousands of users who organize their daily tasks with clarity and creativity.",
    getStarted: "Get Started",
    features: "Features",
  },
};

export type TranslationKeys = typeof en;

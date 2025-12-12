import { TranslationKeys } from "./en";

export const ar: TranslationKeys = {
  // Common
  common: {
    save: "حفظ",
    cancel: "إلغاء",
    delete: "حذف",
    edit: "تعديل",
    close: "إغلاق",
    loading: "جاري التحميل...",
    error: "خطأ",
    success: "نجاح",
  },

  // Navigation
  nav: {
    home: "الرئيسية",
    dashboard: "لوحة التحكم",
    settings: "الإعدادات",
    signOut: "تسجيل الخروج",
    signIn: "تسجيل الدخول",
    signUp: "إنشاء حساب",
  },

  // Auth
  auth: {
    welcomeBack: "مرحباً بعودتك",
    createAccount: "إنشاء حسابك",
    signInToContinue: "سجّل الدخول للمتابعة إلى لوحة التحكم",
    startOrganizing: "ابدأ بتنظيم مهامك اليوم",
    fullName: "الاسم الكامل",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    confirmPassword: "تأكيد كلمة المرور",
    forgotPassword: "نسيت كلمة المرور؟",
    signingIn: "جاري تسجيل الدخول...",
    creatingAccount: "جاري إنشاء الحساب...",
    noAccount: "ليس لديك حساب؟",
    haveAccount: "لديك حساب بالفعل؟",
    orContinueWith: "أو تابع باستخدام",
    socialLoginSoon: "تسجيل الدخول الاجتماعي قريباً",
  },

  // Dashboard
  dashboard: {
    goodMorning: "صباح الخير",
    goodAfternoon: "مساء الخير",
    goodEvening: "مساء الخير",
    newTask: "مهمة جديدة",
    list: "قائمة",
    nests: "التصنيفات",
    activeTasks: "المهام النشطة",
    completed: "المكتملة",
    allCaughtUp: "أنت متقدم! 🎉",
    addNewTask: "أضف مهمة جديدة للبدء.",
    quickAddPlaceholder: "أضف مهمة... (⌘ + Enter)",
  },

  // Tasks
  tasks: {
    taskDetails: "تفاصيل المهمة",
    title: "العنوان",
    description: "الوصف",
    noDescription: "لا يوجد وصف مضاف.",
    category: "التصنيف",
    uncategorized: "غير مصنف",
    priority: "الأولوية",
    urgent: "عاجل",
    medium: "متوسط",
    normal: "عادي",
    status: "الحالة",
    pending: "قيد الانتظار",
    inProgress: "قيد التنفيذ",
    dueDate: "تاريخ الاستحقاق",
    noDueDate: "لا يوجد تاريخ استحقاق",
    dueTime: "وقت الاستحقاق",
    noTimeSet: "لم يتم تحديد الوقت",
    attachments: "المرفقات",
    addFile: "إضافة ملف",
    noAttachments: "لا توجد مرفقات حتى الآن. انقر على 'إضافة ملف' لإرفاق مستندات.",
    createdOn: "تم الإنشاء في",
    taskUpdated: "تم تحديث المهمة بنجاح!",
    taskDeleted: "تم حذف المهمة.",
    taskCompleted: "عمل رائع! تم إكمال المهمة.",
  },

  // Delete Confirmation
  deleteConfirm: {
    title: "حذف المهمة؟",
    message: "هل أنت متأكد من حذف",
    cannotUndo: "لا يمكن التراجع عن هذا الإجراء.",
    deleting: "جاري الحذف...",
  },

  // Categories (Nests)
  nests: {
    work: "العمل",
    personal: "شخصي",
    health: "الصحة",
    creative: "إبداعي",
  },

  // Daily Snapshot
  snapshot: {
    dailySnapshot: "ملخص اليوم",
    completed: "مكتملة",
    remaining: "متبقية",
    urgent: "عاجلة",
  },

  // Settings
  settings: {
    title: "الإعدادات",
    profile: "الملف الشخصي",
    language: "اللغة",
    theme: "المظهر",
    notifications: "الإشعارات",
  },

  // Landing Page
  landing: {
    tagline: "نظّم مهامك، حرر عقلك",
    subtitle: "انضم إلى آلاف المستخدمين الذين ينظمون مهامهم اليومية بوضوح وإبداع.",
    getStarted: "ابدأ الآن",
    features: "المميزات",
  },
};

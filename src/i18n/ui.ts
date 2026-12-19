export const languages = {
  ar: 'العربية',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'ar';

export const ui = {
  ar: {
    nav: {
      about: 'نبذة',
      experience: 'الخبرة',
      projects: 'المشاريع',
      expertise: 'التخصصات',
      help: 'كيف أساعدك',
      contact: 'تواصل',
    },
    scroll: 'مرر للأسفل',
    viewCaseStudy: 'عرض دراسة الحالة',
    viewAllProjects: 'عرض كل المشاريع',
    backToProjects: 'الرجوع إلى المشاريع',
    challenge: 'التحدي',
    role: 'دوري ومساهمتي',
    methodology: 'المنهجية',
    outcome: 'المخرجات',
    status: 'حالة المشروع',
    gallery: 'معرض الصور',
    lessons: 'الدروس المستفادة',
    noProjectsTitle: 'المشاريع قيد المراجعة',
    noProjectsBody: 'دراسات الحالة قيد الإعداد حاليًا وستُنشر هنا قريبًا بعد مراجعتها.',
    form: {
      name: 'الاسم',
      project: 'اسم المشروع',
      field: 'مجال المشروع',
      email: 'البريد الإلكتروني',
      inquiryType: 'نوع الاستفسار',
      message: 'الرسالة',
      send: 'إرسال',
      sending: 'جارٍ الإرسال...',
      success: 'تم إرسال رسالتك بنجاح، سأعود إليك قريبًا.',
      error: 'تعذّر إرسال الرسالة الآن. يرجى المحاولة لاحقًا أو التواصل عبر البريد الإلكتروني مباشرة.',
      notConfigured: 'نموذج التواصل غير مُفعّل بعد. يرجى التواصل عبر البريد الإلكتروني.',
    },
    footer: {
      rights: 'جميع الحقوق محفوظة',
    },
    langSwitch: 'English',
  },
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      expertise: 'Expertise',
      help: 'How I Help',
      contact: 'Contact',
    },
    scroll: 'Scroll down',
    viewCaseStudy: 'View case study',
    viewAllProjects: 'View all projects',
    backToProjects: 'Back to projects',
    challenge: 'The Challenge',
    role: 'My Role & Contribution',
    methodology: 'Methodology',
    outcome: 'Outcome',
    status: 'Project Status',
    gallery: 'Gallery',
    lessons: 'Lessons Learned',
    noProjectsTitle: 'Projects in review',
    noProjectsBody: 'Case studies are currently being prepared and will be published here soon.',
    form: {
      name: 'Name',
      project: 'Project name',
      field: 'Project field',
      email: 'Email',
      inquiryType: 'Inquiry type',
      message: 'Message',
      send: 'Send',
      sending: 'Sending...',
      success: "Your message was sent — I'll get back to you soon.",
      error: "Couldn't send the message right now. Please try again later or email me directly.",
      notConfigured: 'The contact form is not active yet. Please reach out by email.',
    },
    footer: {
      rights: 'All rights reserved',
    },
    langSwitch: 'العربية',
  },
} as const;

export function getLangFromUrl(url: URL): Lang {
  const [, firstSegment] = url.pathname.split('/');
  if (firstSegment in languages) return firstSegment as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return ui[lang];
}

export function localizedPath(lang: Lang, path: string): string {
  // path should start with '/'
  if (lang === defaultLang) return path;
  return `/${lang}${path}`;
}

/** Given the current pathname, return the equivalent path in the other language. */
export function getAltLangPath(pathname: string, currentLang: Lang): string {
  const basePath = currentLang === 'en' ? pathname.replace(/^\/en/, '') || '/' : pathname;
  const otherLang: Lang = currentLang === 'ar' ? 'en' : 'ar';
  return localizedPath(otherLang, basePath || '/');
}

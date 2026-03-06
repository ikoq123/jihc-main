/**
 * Navigation configuration for JIHC College website.
 * Hierarchical mega-menu structure with i18n labels.
 * In future, this can be loaded from Google Sheets "Navigation" tab.
 */

export interface NavItem {
  id: string;
  label: { en: string; ru: string; kk: string };
  href: string;
  children?: NavItem[];
  icon?: string;
}

export const navigationConfig: NavItem[] = [
  {
    id: "home",
    label: { en: "Home", ru: "Главная", kk: "Басты бет" },
    href: "/",
  },
  {
    id: "college",
    label: { en: "College", ru: "Колледж", kk: "Колледж" },
    href: "/college/about",
    children: [
      {
        id: "college-about",
        label: { en: "About College", ru: "О колледже", kk: "Колледж туралы" },
        href: "/college/about",
      },
      {
        id: "college-history",
        label: { en: "History", ru: "История", kk: "Тарих" },
        href: "/college/history",
      },
      {
        id: "college-leadership",
        label: { en: "Leadership", ru: "Руководство", kk: "Басшылық" },
        href: "/college/leadership",
      },
      {
        id: "college-accreditation",
        label: { en: "Accreditation", ru: "Аккредитация", kk: "Аккредитация" },
        href: "/college/accreditation",
      },
      {
        id: "college-contacts",
        label: { en: "Contacts", ru: "Контакты", kk: "Байланыс" },
        href: "/college/contacts",
      },
    ],
  },
  {
    id: "admissions",
    label: { en: "Admissions", ru: "Поступление", kk: "Түсу" },
    href: "/admissions",
    children: [
      {
        id: "admissions-overview",
        label: { en: "Overview", ru: "Обзор", kk: "Шолу" },
        href: "/admissions",
      },
      {
        id: "admissions-requirements",
        label: { en: "Requirements", ru: "Требования", kk: "Талаптар" },
        href: "/admissions/requirements",
      },
      {
        id: "admissions-exams",
        label: { en: "Entrance Exams", ru: "Вступительные экзамены", kk: "Қабылдау емтихандары" },
        href: "/admissions/exams",
      },
      {
        id: "admissions-fees",
        label: { en: "Tuition & Fees", ru: "Стоимость обучения", kk: "Оқу ақысы" },
        href: "/admissions/fees",
      },
      {
        id: "admissions-faq",
        label: { en: "FAQ", ru: "Частые вопросы", kk: "Жиі қойылатын сұрақтар" },
        href: "/admissions/faq",
      },
    ],
  },
  {
    id: "specialties",
    label: { en: "Programs", ru: "Специальности", kk: "Мамандықтар" },
    href: "/specialties",
    children: [
      {
        id: "specialties-all",
        label: { en: "All Programs", ru: "Все специальности", kk: "Барлық мамандықтар" },
        href: "/specialties",
      },
    ],
  },
  {
    id: "infrastructure",
    label: { en: "Campus", ru: "Инфраструктура", kk: "Инфрақұрылым" },
    href: "/infrastructure",
    children: [
      {
        id: "infrastructure-all",
        label: { en: "Campus Overview", ru: "Обзор кампуса", kk: "Кампусты шолу" },
        href: "/infrastructure",
      },
    ],
  },
  {
    id: "students",
    label: { en: "Students", ru: "Студентам", kk: "Студенттерге" },
    href: "/students",
    children: [
      {
        id: "students-portal",
        label: { en: "Student Portal", ru: "Портал студента", kk: "Студент порталы" },
        href: "/students",
      },
      {
        id: "students-schedule",
        label: { en: "Class Schedule", ru: "Расписание занятий", kk: "Сабақ кестесі" },
        href: "/students/schedule",
      },
      {
        id: "students-library",
        label: { en: "Digital Library", ru: "Электронная библиотека", kk: "Электронды кітапхана" },
        href: "/students/library",
      },
      {
        id: "students-clubs",
        label: { en: "Clubs & Organizations", ru: "Клубы и организации", kk: "Клубтар мен ұйымдар" },
        href: "/students/clubs",
      },
    ],
  },
  {
    id: "parents",
    label: { en: "Parents", ru: "Родителям", kk: "Ата-аналарға" },
    href: "/parents",
    children: [
      {
        id: "parents-info",
        label: { en: "Parent Info", ru: "Информация для родителей", kk: "Ата-аналарға ақпарат" },
        href: "/parents",
      },
      {
        id: "parents-faq",
        label: { en: "FAQ for Parents", ru: "Частые вопросы", kk: "Жиі сұрақтар" },
        href: "/parents/faq",
      },
    ],
  },
  {
    id: "employers",
    label: { en: "Employers", ru: "Работодателям", kk: "Жұмыс берушілерге" },
    href: "/employers",
    children: [
      {
        id: "employers-info",
        label: { en: "Partnership", ru: "Сотрудничество", kk: "Серіктестік" },
        href: "/employers",
      },
      {
        id: "employers-vacancies",
        label: { en: "Job Postings", ru: "Вакансии", kk: "Бос орындар" },
        href: "/employers/vacancies",
      },
    ],
  },
  {
    id: "alumni",
    label: { en: "Alumni", ru: "Выпускникам", kk: "Түлектерге" },
    href: "/alumni",
    children: [
      {
        id: "alumni-network",
        label: { en: "Alumni Network", ru: "Сообщество выпускников", kk: "Түлектер қоғамдастығы" },
        href: "/alumni",
      },
      {
        id: "alumni-stories",
        label: { en: "Success Stories", ru: "Истории успеха", kk: "Табыс тарихы" },
        href: "/alumni/success-stories",
      },
    ],
  },
  {
    id: "calendar",
    label: { en: "Calendar", ru: "Календарь", kk: "Күнтізбе" },
    href: "/calendar",
  },
];

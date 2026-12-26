export type NavigationItem = {
  label: string;
  href: string;
  icon?: string;
};

export const navigation: NavigationItem[] = [
  {
    label: "Главная",
    href: "/",
  },
  {
    label: "О центре",
    href: "/about",
  },
  {
    label: "Направления",
    href: "/directions",
  },
  {
    label: "Материалы",
    href: "/materials",
  },
  {
    label: "Контакты",
    href: "/contacts",
  },
];

export const directionLinks: NavigationItem[] = [
  {
    label: "Все направления",
    href: "/directions",
    icon: "tabler:layout-grid",
  },
  {
    label: "Зависимости",
    href: "/directions/addictions",
    icon: "tabler:unlink",
  },
  {
    label: "Игровая зависимость",
    href: "/directions/addictions/gambling",
    icon: "tabler:cards",
  },
  {
    label: "Созависимость",
    href: "/directions/codependency",
    icon: "tabler:heart-handshake",
  },
];

export const aboutLinks: NavigationItem[] = [
  {
    label: "Наш подход",
    href: "/about#approach",
  },
  {
    label: "Первичный разбор",
    href: "/about#diagnostics",
  },
  {
    label: "Команда",
    href: "/about#team",
  },
];

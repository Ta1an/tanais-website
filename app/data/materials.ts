import type { Material, MaterialFilter, MaterialType } from "~/types/material";

export const materials: Material[] = [];

export const materialFilters: {
  value: MaterialFilter;
  label: string;
  icon: string;
}[] = [
  {
    value: "all",
    label: "Все",
    icon: "tabler:layout-grid",
  },
  {
    value: "article",
    label: "Статьи",
    icon: "tabler:file-text",
  },
  {
    value: "video",
    label: "Видео",
    icon: "tabler:player-play",
  },
  {
    value: "test",
    label: "Тесты",
    icon: "tabler:clipboard-check",
  },
  {
    value: "guide",
    label: "Практики",
    icon: "tabler:route",
  },
];

export const materialTypes: Record<
  MaterialType,
  {
    label: string;
    icon: string;
    action: string;
  }
> = {
  article: {
    label: "Статья",
    icon: "tabler:file-text",
    action: "Читать",
  },
  video: {
    label: "Видео",
    icon: "tabler:player-play",
    action: "Смотреть",
  },
  test: {
    label: "Тест",
    icon: "tabler:clipboard-check",
    action: "Пройти",
  },
  guide: {
    label: "Практика",
    icon: "tabler:route",
    action: "Открыть",
  },
};

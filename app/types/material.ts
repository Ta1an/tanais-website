export type MaterialType =
  | "test"
  | "video"
  | "article"
  | "guide";

export type Material = {
  title: string;
  description: string;
  type: MaterialType;
  category: string;
  icon: string;
  to: string;

  meta?: string;
  featured?: boolean;

  image?: {
    src: string;
    alt?: string;
  };
};

export type MaterialFilter = "all" | MaterialType;
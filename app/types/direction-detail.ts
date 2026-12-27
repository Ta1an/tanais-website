export type Button = {
  text: string;
  to?: string;
  icon?: string;
};

export type InfoItem = {
  icon: string;
  title: string;
  text: string;
};

export type StepItem = InfoItem & {
  number: string;
};

export type SectionCopy = {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
};

export type HeroCalloutPosition =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

export type HeroCallout = {
  label: string;
  text: string;
  position: HeroCalloutPosition;
};

export type HeroConfig = {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  icon: string;

  primaryButton?: Button;
  secondaryButton?: Button;
  callouts?: HeroCallout[];

  // New optional configuration
  visual?: "cycle" | "relationships" | "icon";

  image?: {
    src: string;
    alt?: string;
  };
};

export type CardsSection = SectionCopy & {
  items: InfoItem[];
};

export type StepsSection = SectionCopy & {
  items: StepItem[];
};

export type HighlightConfig = {
  icon: string;
  title: string;
  accent?: string;
  text: string;
};

export type RelatedConfig = {
  eyebrow: string;
  title: string;
  accent?: string;
  text: string;
  to: string;
  linkText: string;
};

export type CtaConfig = {
  title: string;
  gradientTitle: string;
  text: string;
  primaryButton?: Button;
  secondaryButton?: Button;
};

export type DirectionDetailProps = {
  hero: HeroConfig;

  situations: CardsSection;
  cycle?: StepsSection;
  mechanisms: CardsSection;
  work: StepsSection;

  highlight?: HighlightConfig;
  related?: RelatedConfig;

  cta: CtaConfig;
};

/**
 * Контракт данных Landing KIT (schemaVersion "2.0").
 *
 * Лендинг собирается из блоков библиотеки Landing page KIT:
 * каждый тип блока — отдельный компонент, вариант внутри типа
 * выбирается полем `variant`. Тексты и состав блоков задаются
 * только в `landings-kit/<slug>/page.json`, код при этом не меняется.
 */
export type KitTheme = "kit-default";

export interface KitCta {
  label: string;
  href: string;
  /** brand — фирменный фиолетовый, white — белая кнопка, blue — голубая (тёмные баннеры) */
  variant?: "brand" | "white" | "blue";
}

export interface HeaderBlock {
  type: "header";
  /** portal — только логотип, landing — логотип + кнопка */
  variant: "portal" | "landing";
  logo: string;
  logoAlt: string;
  button?: KitCta;
}

export interface HeroChip {
  text: string;
  /** позиция на десктопе, % от ширины/высоты героя */
  x: number;
  y: number;
}

export interface HeroPanelCard {
  title: string;
  text: string;
  image?: string;
  imageAlt?: string;
}

export interface HeroModule {
  label: string;
  title: string;
  image?: string;
  imageAlt?: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface HeroBlock {
  type: "hero";
  /** centered — текст по центру, split — текст и медиа в две колонки,
   *  panel — текст по центру + панель карточек, course — инфо-карточка + программа */
  variant: "centered" | "split" | "panel" | "course";
  theme?: "light" | "dark";
  /** шапка поверх фона (логотип + кнопка), необязательна */
  header?: { logo: string; logoAlt: string; buttonLabel?: string; buttonHref?: string };
  badges?: string[];
  /** заголовок; \n — ручной перенос строки */
  title: string;
  subtitle?: string;
  cta?: KitCta;
  secondaryCta?: KitCta;
  /** плашки с датами/условиями под подзаголовком (кампанийный герой) */
  meta?: string[];
  /** фоновое изображение на всю ширину */
  background?: string;
  backgroundAlt?: string;
  /** картинка: сбоку (split) или мокап по центру внизу (panel) */
  media?: string;
  mediaAlt?: string;
  mediaPosition?: "left" | "right";
  /** всплывающие плашки-чипсы поверх фона/медиа */
  chips?: HeroChip[];
  /** карточки нижней панели (вариант panel) */
  panelCards?: HeroPanelCard[];
  /** вариант course: заголовок списка «Курс поможет:» и пункты */
  bulletsTitle?: string;
  bullets?: string[];
  programTitle?: string;
  modules?: HeroModule[];
}

export type CardVariant = "image" | "feature" | "text" | "compact" | "bullets";

export interface CardGridCard {
  title?: string;
  text?: string;
  image?: string;
  imageAlt?: string;
  bullets?: string[];
  /** иконка буллетов (SVG в public/kit/assets), по умолчанию — галочка */
  bulletsIcon?: string;
  cta?: KitCta;
}

export interface CardGridBlock {
  type: "cardGrid";
  /** заголовок необязателен: часть сеток в KIT идёт без заголовка */
  title?: string;
  subtitle?: string;
  align?: "center" | "left";
  columns?: 1 | 2 | 3 | 4 | 5 | 6;
  cardVariant?: CardVariant;
  /** асимметрия: первая карточка во всю ширину строки (1 + 2) */
  firstWide?: boolean;
  background?: "white" | "secondary";
  cards: CardGridCard[];
  cta?: KitCta;
}

export interface ReviewsBlock {
  type: "reviews";
  title: string;
  items: {
    quote: string;
    name: string;
    post: string;
    avatar?: string;
    /** выделенная карточка (фирменный градиент) */
    highlight?: boolean;
  }[];
}

export interface FeatureTabsBlock {
  type: "featureTabs";
  title: string;
  /** true — блок на светло-фиолетовой панели (Tabs with background) */
  onPanel?: boolean;
  tabs: { title: string; text: string; image?: string; imageAlt?: string }[];
  cta?: KitCta;
}

export interface StepsListBlock {
  type: "stepsList";
  title: string;
  items: string[];
  cta?: KitCta;
}

export interface FeatureCardBlock {
  type: "featureCard";
  /** bullets — текст с галочками, stats — строки статистики, scenarios — два списка сценариев */
  variant: "bullets" | "stats" | "scenarios";
  title: string;
  subtitle?: string;
  cardTitle?: string;
  text?: string;
  bullets?: string[];
  stats?: string[];
  scenarioIntro?: string;
  scenarioColumns?: string[][];
  scenarioLink?: KitCta;
  media?: string;
  mediaAlt?: string;
  mediaPosition?: "left" | "right";
  cta?: KitCta;
}

export interface StepsBlock {
  type: "steps";
  title: string;
  steps: { title: string; text: string; chips?: string[] }[];
  footnote?: { text: string; linkLabel?: string; linkHref?: string };
  cta?: KitCta;
}

export interface FaqBlock {
  type: "faq";
  title: string;
  items: { question: string; answer: string }[];
  /** боковая иллюстрация (варианты Decorated) */
  illustration?: string;
  tone?: "white" | "tertiary";
  /** wide — контент 1360px, narrow — контейнер 1200px */
  width?: "narrow" | "wide";
}

export interface BannerBlock {
  type: "banner";
  title: string;
  text?: string;
  cta?: KitCta;
  /** фоновое изображение баннера целиком (графика + фон) */
  background?: string;
  backgroundAlt?: string;
  /** contain — для прозрачных слоёв графики поверх фона секции */
  backgroundFit?: "cover" | "contain";
  theme?: "light" | "dark";
  align?: "center" | "left";
}

export interface LeadFormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select";
  required?: boolean;
  placeholder?: string;
  options?: string[];
}

export interface LeadFormBlock {
  type: "leadForm";
  title: string;
  text?: string;
  background?: string;
  backgroundAlt?: string;
  fields: LeadFormField[];
  submitLabel: string;
  /** куда отправлять форму; по умолчанию /api/sendsay */
  submitUrl?: string;
  consents: { text: string; href: string }[];
}

export interface StatsBlock {
  type: "stats";
  items: { value: string; label: string }[];
}

export interface FooterBlock {
  type: "footer";
  variant: "portal" | "landing";
  logo: string;
  logoAlt: string;
  supportTitle?: string;
  supportLinks?: { label: string; href: string }[];
  socialTitle?: string;
  socials?: { label: string; href: string; icon: string }[];
  registryNote?: string[];
  legalLinks?: { label: string; href: string }[];
  copyright: string;
}

export type KitBlock =
  | HeaderBlock
  | HeroBlock
  | CardGridBlock
  | ReviewsBlock
  | FeatureTabsBlock
  | StepsListBlock
  | FeatureCardBlock
  | StepsBlock
  | FaqBlock
  | BannerBlock
  | LeadFormBlock
  | StatsBlock
  | FooterBlock;

export interface KitLandingPageSpec {
  schemaVersion: "2.0";
  meta: {
    slug: string;
    title: string;
    description: string;
    theme: KitTheme;
    noIndex?: boolean;
  };
  blocks: KitBlock[];
}

/** Лимиты символов/элементов (защита от переполнения блоков). */
export const KIT_LIMITS = {
  slugPattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  metaTitleMax: 120,
  metaDescriptionMax: 240,
  ctaLabelMaxChars: 40,
  header: { logoAltMaxChars: 80 },
  hero: {
    titleMaxChars: 220,
    subtitleMaxChars: 320,
    badgeMaxChars: 48,
    badgesMaxCount: 4,
    metaMaxChars: 48,
    metaMaxCount: 4,
    chipsMaxCount: 6,
    panelCardsMaxCount: 4,
    bulletsMaxCount: 6,
    modulesMaxCount: 6,
  },
  cardGrid: {
    titleMaxChars: 140,
    subtitleMaxChars: 240,
    cardsMaxCount: 12,
    cardTitleMaxChars: 90,
    cardTextMaxChars: 400,
    cardBulletsMaxCount: 6,
  },
  reviews: { itemsMaxCount: 12, quoteMaxChars: 600, nameMaxChars: 90, postMaxChars: 260 },
  featureTabs: { tabsMaxCount: 6, tabTitleMaxChars: 90, tabTextMaxChars: 400 },
  stepsList: { itemsMaxCount: 8, itemMaxChars: 240 },
  featureCard: {
    titleMaxChars: 140,
    cardTitleMaxChars: 160,
    textMaxChars: 400,
    bulletsMaxCount: 6,
    statsMaxCount: 6,
    scenarioItemsMaxCount: 8,
  },
  steps: { stepsMaxCount: 6, stepTitleMaxChars: 120, stepTextMaxChars: 320, chipsMaxCount: 6 },
  faq: { itemsMaxCount: 12, questionMaxChars: 160, answerMaxChars: 600 },
  banner: { titleMaxChars: 200, textMaxChars: 400 },
  leadForm: { titleMaxChars: 200, textMaxChars: 400, fieldsMaxCount: 6, labelMaxChars: 120 },
  stats: { itemsMaxCount: 6, valueMaxChars: 24, labelMaxChars: 90 },
  footer: { linkLabelMaxChars: 90, copyrightMaxChars: 90 },
} as const;

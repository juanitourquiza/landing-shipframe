export type Lang = 'en' | 'es';

export interface NavContent {
  links: { id: string; label: string }[];
  /** Labels for the guide pages (quickstart, agents, compare) shown in header navigation. */
  pages: { quickstart: string; agents: string; compare: string };
  skipToContent: string;
  home: string;
  primaryNavigation: string;
  mobileNavigation: string;
  toggleMenu: string;
  switchLanguageTo: string;
  installTabsLabel: string;
  github: string;
  githubAriaLabel: string;
  install: string;
  themeLight: string;
  themeDark: string;
}

export interface HeroContent {
  badge: string;
  titleLead: string;
  titleHighlight: string;
  titleTail: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
  copy: string;
  copied: string;
  runsWith: string;
  metrics: { value: string; label: string }[];
}

export interface RealRunContent {
  title: string;
  subtitle: string;
  playerLabel: string;
  stepsLabel: string;
  steps: string[];
  issueLabel: string;
  prLabel: string;
  repoLabel: string;
}

export interface DemoContent {
  eyebrow: string;
  real: RealRunContent;
  title: string;
  subtitle: string;
  playerLabel: string;
  transcriptLabel: string;
  transcriptNotice: string;
  transcript: string[];
  simulationTitle: string;
  simulationSubtitle: string;
  simulationPlayerLabel: string;
  simulationCaptionLabel: string;
  simulationTranscriptLabel: string;
  simulationTranscript: string[];
}

export interface Step {
  title: string;
  desc: string;
}

export interface ArchitectureContent {
  title: string;
  subtitle: string;
  alt: string;
  points: string[];
}

export interface LifecycleContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  steps: Step[];
  architecture: ArchitectureContent;
}

export interface ProblemContent {
  eyebrow: string;
  title: string;
  lead: string;
  before: { title: string; points: string[] };
  after: { title: string; points: string[] };
}

export interface FeatureGroup {
  icon: string;
  title: string;
  desc: string;
  items: string[];
}

export interface FeaturesContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  groups: FeatureGroup[];
}

export interface InstallTab {
  id: string;
  label: string;
  code: string;
}

export interface InstallContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  tabs: InstallTab[];
  copy: string;
  copied: string;
  targetsTitle: string;
  targetsHead: { tool: string; skills: string; orchestration: string };
  targets: { tool: string; skills: string; orchestration: string }[];
  trackers: string;
  guidesLead: string;
  note: string;
  reviewGuide: {
    title: string;
    intro: string;
    toggle: string;
    readmeLabel: string;
    steps: (Step & { code?: string })[];
  };
}

export interface ProofContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  commandsTitle: string;
  commands: { title: string; desc: string }[];
  useCasesTitle: string;
  useCases: { title: string; desc: string }[];
  disclaimer: string;
}

export interface AudienceContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: { icon: string; title: string; desc: string }[];
}

export interface FaqContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: { q: string; a: string; links?: { label: string; href: string }[] }[];
}

export interface CtaContent {
  title: string;
  subtitle: string;
  primary: string;
  secondary: string;
  plugin: string;
}

export interface FooterContent {
  tagline: string;
  madeBy: string;
  madeByName: string;
  contact: string;
  columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[];
  rights: string;
  license: string;
}

export interface SeoContent {
  title: string;
  description: string;
  keywords: string;
  ogAlt: string;
}

export interface GuideLink {
  label: string;
  href: string;
}

/** Shared shape of the localized guide pages (quickstart, agents, compare). */
export interface GuidePageContent {
  seo: SeoContent;
  eyebrow: string;
  title: string;
  subtitle: string;
  /** Closing "next steps" block linking to the other guides and the repository. */
  next: { title: string; links: GuideLink[]; repo: string };
}

export interface QuickstartContent extends GuidePageContent {
  duration: string;
  steps: (Step & { code?: string; hint?: string })[];
  promptsTitle: string;
  promptsIntro: string;
  prompts: { prompt: string; skill: string; expect: string }[];
  promptExpectLabel: string;
  promptSkillLabel: string;
  trackersTitle: string;
  trackersDesc: string;
  updateTitle: string;
  updateDesc: string;
  updateCode: string;
}

export interface AgentHost {
  id: string;
  name: string;
  summary: string;
  code: string;
  usage: string;
  docs?: GuideLink;
}

export interface AgentsContent extends GuidePageContent {
  hostsTitle: string;
  installLabel: string;
  usageLabel: string;
  hosts: AgentHost[];
  agentsMd: {
    title: string;
    desc: string;
    code: string;
    tools: string[];
    toolsLabel: string;
    note: string;
  };
  allTitle: string;
  allDesc: string;
  allCode: string;
}

export interface CompareContent extends GuidePageContent {
  intro: string;
  tableCaption: string;
  aspectLabel: string;
  tools: { name: string; href?: string }[];
  rows: { aspect: string; values: string[] }[];
  fitTitle: string;
  fit: Step[];
  disclaimer: string;
}

export interface PagesContent {
  copy: string;
  copied: string;
  quickstart: QuickstartContent;
  agents: AgentsContent;
  compare: CompareContent;
}

export interface Content {
  seo: SeoContent;
  pages: PagesContent;
  nav: NavContent;
  hero: HeroContent;
  demo: DemoContent;
  lifecycle: LifecycleContent;
  problem: ProblemContent;
  features: FeaturesContent;
  install: InstallContent;
  proof: ProofContent;
  audience: AudienceContent;
  faq: FaqContent;
  cta: CtaContent;
  footer: FooterContent;
}

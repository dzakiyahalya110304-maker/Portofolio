export type AccentColorKey = 'ochre' | 'cobalt' | 'cinnabar' | 'emerald';

export type ImageFitMode = 'cover' | 'contain';

export interface SocialLinks {
  email: string;
  phone: string;
  linkedin: string;
  website: string;
  github: string;
  instagram: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  scoreLabel: string;
}

export interface ProfileInfo {
  brandName: string;
  fullName: string;
  role: string;
  tagline: string;
  location: string;
  relocationNote: string;
  heroKicker: string;
  headline: string;
  bio: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  heroImage: string;
  heroImageCaption: string;
  heroImageFit: ImageFitMode;
  ctaLabel: string;
  socials: SocialLinks;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  context: string;
}

export interface ExperienceItem {
  id: string;
  kind: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  bullets: string[];
  tags: string[];
  photoUrl: string;
  photoCaption: string;
}

export type FallbackKind = 'bigquery' | 'stata' | 'googlesites' | 'eviews' | 'generic';

export interface ProjectItem {
  id: string;
  badge: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  bullets: string[];
  tools: string[];
  imageUrl: string;
  imageFit: ImageFitMode;
  fallbackKind?: FallbackKind;
  fileHint: string;
  liveUrl: string;
  featured: boolean;
}

export interface GalleryPhotoItem {
  id: string;
  title: string;
  category: string;
  date: string;
  caption: string;
  imageUrl: string;
  imageFit: ImageFitMode;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface SkillHighlight {
  badge: string;
  title: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  year: string;
  issuer: string;
  description: string;
}

export interface ThemeSettings {
  mode: 'light' | 'dark';
  accent: AccentColorKey;
}

export interface PortfolioData {
  profile: ProfileInfo;
  stats: StatItem[];
  education: EducationItem[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  gallery: GalleryPhotoItem[];
  skillGroups: SkillGroup[];
  skillHighlight: SkillHighlight;
  certifications: CertificationItem[];
  theme: ThemeSettings;
}

export type EditorTab =
  | 'profile'
  | 'about'
  | 'experience'
  | 'projects'
  | 'gallery'
  | 'skills'
  | 'theme';

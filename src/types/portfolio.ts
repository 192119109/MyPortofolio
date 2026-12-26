export interface LocalizedText {
  en: string;
  jp: string;
}

export interface DownloadLink {
  label: LocalizedText;
  href: string;
  filename: string;
  gradient: string;
}

export interface ProfileData {
  welcome: LocalizedText;
  available: LocalizedText;
  name: LocalizedText;
  role: LocalizedText;
  bio: LocalizedText;
  avatar: string;
  phone: string;
  phoneHref: string;
  email: string;
  location: LocalizedText;
  birthInfo: LocalizedText;
  linkedin: string;
  instagram: string;
  downloads: DownloadLink[];
}

export interface WorkResponsibility {
  text: LocalizedText;
  highlight?: boolean;
}

export interface WorkProject {
  title: string;
  desc: LocalizedText;
}

export type AccentColor = "blue" | "indigo" | "rose" | "emerald" | "purple" | "amber";

export interface WorkCompany {
  id: string;
  name: string;
  fullName: string;
  logo: string;
  badge: LocalizedText;
  role: LocalizedText;
  period: LocalizedText;
  durationBadge: LocalizedText;
  accentColor: AccentColor;
  devEnv?: LocalizedText;
  responsibilities?: WorkResponsibility[];
  projects?: WorkProject[];
}

export interface WorkHistoryData {
  sectionTitle: LocalizedText;
  sectionSubtitle: LocalizedText;
  companies: WorkCompany[];
}

export interface EducationHighlight {
  label: LocalizedText;
  detail: LocalizedText;
}

export interface EducationData {
  sectionTitle: LocalizedText;
  university: LocalizedText;
  degree: LocalizedText;
  majorBadge: LocalizedText;
  majorName: LocalizedText;
  period: string;
  highlights: EducationHighlight[];
}

export interface CertificateItem {
  title: LocalizedText;
  issuer: string;
  date: string;
  color: string;
}

export interface SkillItem {
  name: string;
  level: number;
  type: "Advanced" | "Intermediate" | "Basic";
}

export interface LanguageItem {
  name: LocalizedText;
  level: LocalizedText;
  color: "emerald" | "indigo" | "pink" | "blue" | "amber";
}

export interface CreedData {
  title: LocalizedText;
  body: LocalizedText;
}

export interface GalleryItem {
  src: string;
  title: LocalizedText;
  issuer: LocalizedText;
  color: string;
  orientation?: "landscape" | "portrait";
}

export interface GalleryData {
  sectionTitle: LocalizedText;
  sectionSubtitle: LocalizedText;
  items: GalleryItem[];
}

export interface PortfolioData {
  profile: ProfileData;
  workHistory: WorkHistoryData;
  education: EducationData;
  certificates: CertificateItem[];
  skills: SkillItem[];
  languages: LanguageItem[];
  creed: CreedData;
  gallery: GalleryData;
}

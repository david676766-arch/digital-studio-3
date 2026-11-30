import type { StaticImageData } from "next/image";
import heroResidenceDusk from "@/assets/images/hero/residence-dusk.jpg";
import serviceWebImg from "@/assets/images/services/web-design-studio.jpg";
import serviceVideoImg from "@/assets/images/services/video-production.jpg";
import serviceAdsImg from "@/assets/images/services/digital-advertising.jpg";
import serviceBrandImg from "@/assets/images/services/brand-identity.jpg";
import spaceFacadeImg from "@/assets/images/spaces/architecture-night.jpg";
import spaceLivingImg from "@/assets/images/spaces/residence-living.jpg";
import spacePoolImg from "@/assets/images/spaces/resort-pool-night.jpg";
import spaceSuiteImg from "@/assets/images/spaces/suite-bedroom.jpg";
import spaceArchesImg from "@/assets/images/spaces/gallery-arches.jpg";
import studioLoftImg from "@/assets/images/studio/loft-studio.jpg";
import aurelRingImg from "@/assets/images/work/maison-aurel-ring.jpg";
import aurelEarringImg from "@/assets/images/work/maison-aurel-earring.jpg";
import aurelBraceletImg from "@/assets/images/work/maison-aurel-bracelet.jpg";
import aurelChainImg from "@/assets/images/work/maison-aurel-chain.jpg";
import nocturneFlaconImg from "@/assets/images/work/nocturne-flacon.jpg";
import nocturneCityImg from "@/assets/images/work/nocturne-city.jpg";
import nocturneCollectionImg from "@/assets/images/work/nocturne-collection.jpg";
import nocturneElixirImg from "@/assets/images/work/nocturne-elixir.jpg";
import nordFacadeImg from "@/assets/images/work/atelier-nord-facade.jpg";
import nordDrawingImg from "@/assets/images/work/atelier-nord-drawing.jpg";
import nordCurveImg from "@/assets/images/work/atelier-nord-curve.jpg";
import nordVolumeImg from "@/assets/images/work/atelier-nord-volume.jpg";
import lumenProjectorImg from "@/assets/images/work/lumen-films-projector.jpg";
import lumenTimelineImg from "@/assets/images/work/lumen-films-timeline.jpg";
import lumenTheatreImg from "@/assets/images/work/lumen-films-theatre.jpg";
import lumenScreeningImg from "@/assets/images/work/lumen-films-screening.jpg";

/**
 * Central site configuration — contacts, services, photography and concept projects.
 * Every component reads from this file.
 */

export const site = {
  name: "DIGITAL STUDIO",
  /** Real studio contacts (used in the contact section, mobile menu, footer and structured data). */
  contacts: {
    email: "Digitalst@gmail.com",
    emailHref: "mailto:Digitalst@gmail.com",
    telegram: "@davu_li",
    telegramHref: "https://t.me/davu_li",
    phone: "+38097847158",
    phoneHref: "tel:+38097847158",
  },
  /** Social profiles. Only entries with real URLs should be added — they render automatically when present. */
  socials: [] as { label: string; href: string }[],
};

/** Fallback hero video (used only when WebGL is unavailable). */
export const heroVideo = {
  sources: [{ src: "/videos/hero.mp4", type: "video/mp4" }],
};


/** A locally stored photograph (src/assets/images) with its Unsplash source id for reference. */
export type Photo = { img: StaticImageData; unsplashId: string };
const local = (img: StaticImageData, unsplashId: string): Photo => ({ img, unsplashId });

/**
 * All photography is stored locally in src/assets/images (originally from Unsplash, free to use
 * under the Unsplash License). Every key is used in exactly one place on the site — never reuse a photo.
 */
export const photos = {
  // Hero
  heroArchitecture: local(heroResidenceDusk, "1600566753376-12c8ab7fb75b"),
  // Services
  serviceWeb: local(serviceWebImg, "1467232004584-a241de8bcf5d"),
  serviceVideo: local(serviceVideoImg, "1601506521793-dc748fc80b67"),
  serviceAds: local(serviceAdsImg, "1551288049-bebda4e38f71"),
  serviceBrand: local(serviceBrandImg, "1611532736597-de2d4265fba3"),
  // Spaces
  spaceFacade: local(spaceFacadeImg, "1600585154526-990dced4db0d"),
  spaceLiving: local(spaceLivingImg, "1564078516393-cf04bd966897"),
  spacePool: local(spacePoolImg, "1571896349842-33c89424de2d"),
  spaceSuite: local(spaceSuiteImg, "1616594039964-ae9021a400a0"),
  spaceArches: local(spaceArchesImg, "1524230572899-a752b3835840"),
  // About
  about: local(studioLoftImg, "1497366811353-6870744d04b2"),
  // Portfolio — Maison Aurel
  aurelRing: local(aurelRingImg, "1605100804763-247f67b3557e"),
  aurelEarring: local(aurelEarringImg, "1617038220319-276d3cfab638"),
  aurelBracelet: local(aurelBraceletImg, "1573408301185-9146fe634ad0"),
  aurelChain: local(aurelChainImg, "1599643478518-a784e5dc4c8f"),
  // Portfolio — Nocturne
  nocturneFlacon: local(nocturneFlaconImg, "1588405748880-12d1d2a59f75"),
  nocturneCity: local(nocturneCityImg, "1519501025264-65ba15a82390"),
  nocturneCollection: local(nocturneCollectionImg, "1615634260167-c8cdede054de"),
  nocturneElixir: local(nocturneElixirImg, "1579165466741-7f35e4755660"),
  // Portfolio — Atelier Nord
  nordFacade: local(nordFacadeImg, "1487958449943-2429e8be8625"),
  nordDrawing: local(nordDrawingImg, "1503387762-592deb58ef4e"),
  nordCurve: local(nordCurveImg, "1493397212122-2b85dda8106b"),
  nordVolume: local(nordVolumeImg, "1479839672679-a46483c0e7c8"),
  // Portfolio — Lumen Films
  lumenProjector: local(lumenProjectorImg, "1478720568477-152d9b164e26"),
  lumenTimeline: local(lumenTimelineImg, "1574717024653-61fd2cf4d44d"),
  lumenTheatre: local(lumenTheatreImg, "1489599849927-2ee91cede3ba"),
  lumenScreening: local(lumenScreeningImg, "1524712245354-2c4e5e7121c0"),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const SERVICE_IDS = ["web", "video", "ads", "brand"] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

/** SEO-friendly URL slugs of the service pages: /en/services/website-development */
export const SERVICE_SLUGS: Record<ServiceId, string> = {
  web: "website-development",
  video: "video-editing",
  ads: "digital-advertising",
  brand: "brand-identity",
};

export function serviceIdFromSlug(slug: string): ServiceId | null {
  const found = (Object.keys(SERVICE_SLUGS) as ServiceId[]).find((id) => SERVICE_SLUGS[id] === slug);
  return found ?? null;
}

export const servicePhoto: Record<ServiceId, PhotoKey> = {
  web: "serviceWeb",
  video: "serviceVideo",
  ads: "serviceAds",
  brand: "serviceBrand",
};

/** Visual theme of a concept project's fictional website (used by the device mockups). */
export type ConceptTheme = {
  bg: string;
  surface: string;
  fg: string;
  muted: string;
  accent: string;
  serif: boolean;
  /** Brand wordmark shown inside the mockups */
  brand: string;
  /** Short UI labels inside the mockups (part of the fictional site, so not translated) */
  nav: [string, string, string];
  headline: string;
  cta: string;
};

export type ConceptProject = {
  slug: string;
  service: ServiceId;
  services: ServiceId[];
  hero: PhotoKey;
  second: PhotoKey;
  third: PhotoKey;
  fourth: PhotoKey;
  theme: ConceptTheme;
  palette: { name: string; hex: string }[];
  fonts: [string, string];
};

/** Concept projects — always labelled as concepts on the site. Replace with real case studies when available. */
export const PROJECTS: ConceptProject[] = [
  {
    slug: "maison-aurel",
    service: "web",
    services: ["web", "brand"],
    hero: "aurelRing",
    second: "aurelEarring",
    third: "aurelBracelet",
    fourth: "aurelChain",
    theme: {
      bg: "#f3efe7",
      surface: "#e8e1d4",
      fg: "#1b1712",
      muted: "#6f665a",
      accent: "#a8875a",
      serif: true,
      brand: "MAISON AUREL",
      nav: ["Collections", "Bridal", "Maison"],
      headline: "Light, held forever.",
      cta: "Discover",
    },
    palette: [
      { name: "Porcelain", hex: "#F3EFE7" },
      { name: "Ink", hex: "#1B1712" },
      { name: "Antique gold", hex: "#A8875A" },
      { name: "Sand", hex: "#E8E1D4" },
    ],
    fonts: ["Cormorant Garamond", "Manrope"],
  },
  {
    slug: "nocturne",
    service: "ads",
    services: ["ads", "video", "web"],
    hero: "nocturneFlacon",
    second: "nocturneCity",
    third: "nocturneCollection",
    fourth: "nocturneElixir",
    theme: {
      bg: "#0b0a10",
      surface: "#17141f",
      fg: "#f1ecf7",
      muted: "#9a92a8",
      accent: "#c7a46b",
      serif: true,
      brand: "NOCTURNE",
      nav: ["The scent", "Campaign", "Stores"],
      headline: "After midnight, everything glows.",
      cta: "Explore",
    },
    palette: [
      { name: "Midnight", hex: "#0B0A10" },
      { name: "Violet ash", hex: "#17141F" },
      { name: "Lamp gold", hex: "#C7A46B" },
      { name: "Moon", hex: "#F1ECF7" },
    ],
    fonts: ["Cormorant Garamond", "Manrope"],
  },
  {
    slug: "atelier-nord",
    service: "brand",
    services: ["brand", "web"],
    hero: "nordFacade",
    second: "nordDrawing",
    third: "nordCurve",
    fourth: "nordVolume",
    theme: {
      bg: "#eceae5",
      surface: "#dcd9d1",
      fg: "#1e2321",
      muted: "#66706a",
      accent: "#5f7a6a",
      serif: false,
      brand: "ATELIER NORD",
      nav: ["Projects", "Studio", "Contact"],
      headline: "Quiet spaces, built to last.",
      cta: "View projects",
    },
    palette: [
      { name: "Chalk", hex: "#ECEAE5" },
      { name: "Charcoal", hex: "#1E2321" },
      { name: "Sage", hex: "#5F7A6A" },
      { name: "Stone", hex: "#DCD9D1" },
    ],
    fonts: ["Manrope", "Manrope"],
  },
  {
    slug: "lumen-films",
    service: "video",
    services: ["video", "web"],
    hero: "lumenProjector",
    second: "lumenTimeline",
    third: "lumenTheatre",
    fourth: "lumenScreening",
    theme: {
      bg: "#0d0c0b",
      surface: "#1a1816",
      fg: "#f4f1ea",
      muted: "#9b958b",
      accent: "#d1a35a",
      serif: false,
      brand: "LUMEN FILMS",
      nav: ["Showreel", "Films", "Studio"],
      headline: "Stories in motion.",
      cta: "Play reel",
    },
    palette: [
      { name: "Darkroom", hex: "#0D0C0B" },
      { name: "Film grey", hex: "#1A1816" },
      { name: "Tungsten", hex: "#D1A35A" },
      { name: "Paper", hex: "#F4F1EA" },
    ],
    fonts: ["Manrope", "Cormorant Garamond"],
  },
];

export type ProjectSlug = "maison-aurel" | "nocturne" | "atelier-nord" | "lumen-films";

export const NAV_SECTIONS = ["top", "services", "work", "about", "process", "contact"] as const;
export type NavSection = (typeof NAV_SECTIONS)[number];

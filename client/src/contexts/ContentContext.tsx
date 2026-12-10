import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { cmsApi, footerApi, headerApi, homeApi, programmesApi } from '../services/api';
import {
  foundation as defaultFoundation,
  mission as defaultMission,
  values as defaultValues,
  impactStats as defaultImpact,
  programmes as defaultProgrammes,
  galleryStories as defaultGallery,
  reportTypes as defaultReports,
} from '../data/content';
import { defaultHome, type HomeContent } from '../data/homeContent';
import { areas as defaultAreas, type WorkArea } from '../data/work';
import { defaultFooter, type FooterContent } from '../data/footer';

export type HomeHero = {
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  images: string[];
  primaryCtaLabel: string;
  primaryCtaLink: string;
  secondaryCtaLabel: string;
  secondaryCtaLink: string;
};

type SiteData = {
  foundation: typeof defaultFoundation;
  header: { logoUrl: string };
  home: HomeContent;
  home_hero: HomeHero;
  mission: string[];
  values: string[];
  impact: typeof defaultImpact;
  programmes: typeof defaultProgrammes;
  gallery: typeof defaultGallery;
  reports: string[];
  workAreas: WorkArea[];
  footer: FooterContent;
};

function heroFromHome(home: HomeContent): HomeHero {
  const images = home.hero.images.map((image) => image.imageUrl).filter(Boolean);
  return {
    eyebrow: home.hero.eyebrow,
    title: home.hero.title,
    subtitle: home.hero.subtitle,
    description: home.hero.description,
    image: images[0] || '',
    images,
    primaryCtaLabel: home.hero.primaryCtaLabel,
    primaryCtaLink: home.hero.primaryCtaLink,
    secondaryCtaLabel: home.hero.secondaryCtaLabel,
    secondaryCtaLink: home.hero.secondaryCtaLink,
  };
}

const defaults: SiteData = {
  foundation: defaultFoundation,
  header: { logoUrl: '' },
  home: defaultHome,
  home_hero: heroFromHome(defaultHome),
  mission: defaultMission,
  values: defaultValues,
  impact: defaultImpact,
  programmes: defaultProgrammes,
  gallery: defaultGallery,
  reports: defaultReports,
  workAreas: defaultAreas,
  footer: defaultFooter,
};

const LOGO_CACHE_KEY = 'ugta_header_logo';

function cachedLogo() {
  try {
    return localStorage.getItem(LOGO_CACHE_KEY) || '';
  } catch {
    return '';
  }
}

function rememberLogo(logoUrl: string) {
  try {
    if (logoUrl) localStorage.setItem(LOGO_CACHE_KEY, logoUrl);
    else localStorage.removeItem(LOGO_CACHE_KEY);
  } catch {
    // Storage can be unavailable in private browsing.
  }
}

function preloadImage(url: string) {
  return new Promise<void>((resolve) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = url;
  });
}

type SiteContext = SiteData & { ready: boolean };

const ContentContext = createContext<SiteContext>({ ...defaults, ready: false });

export function ContentProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(() => ({
    ...defaults,
    header: { logoUrl: cachedLogo() },
  }));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      cmsApi.getPublicContent().catch(() => null),
      homeApi.getPublic().catch(() => null),
      headerApi.getPublic().catch(() => null),
      programmesApi.getPublic().catch(() => null),
      footerApi.getPublic().catch(() => null),
    ])
      .then(async ([payload, home, header, programmes, footer]) => {
        const page = home || defaults.home;
        const logoUrl = header?.logoUrl || '';
        if (!cancelled && logoUrl) setData((current) => ({ ...current, header: { logoUrl } }));
        if (logoUrl) await preloadImage(logoUrl);
        rememberLogo(logoUrl);
        if (cancelled) return;
        setData({
          foundation:
            (payload?.foundation as SiteData['foundation']) || defaults.foundation,
          header: { logoUrl },
          home: page,
          home_hero: heroFromHome(page),
          mission: (payload?.mission as string[]) || defaults.mission,
          values: (payload?.values as string[]) || defaults.values,
          impact: (payload?.impact as SiteData['impact']) || defaults.impact,
          programmes:
            (payload?.programmes as SiteData['programmes']) || defaults.programmes,
          gallery: (payload?.gallery as SiteData['gallery']) || defaults.gallery,
          reports: (payload?.reports as string[]) || defaults.reports,
          workAreas: programmes?.areas?.length ? programmes.areas : defaults.workAreas,
          footer: footer || defaults.footer,
        });
        setReady(true);
      })
      .catch(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(() => ({ ...data, ready }), [data, ready]);
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useSiteContent() {
  return useContext(ContentContext);
}

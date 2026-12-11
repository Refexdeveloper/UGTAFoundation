import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { aboutApi, cmsApi, contactPageApi, donateApi, footerApi, headerApi, homeApi, impactPageApi, legalApi, programmesApi, reportsApi } from '../services/api';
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
import { defaultAbout, type AboutContent } from '../data/aboutContent';
import { defaultImpactPage, type ImpactPageContent } from '../data/impactContent';
import { defaultReportPage, type ReportPageContent } from '../data/reportContent';
import { defaultContactPage, type ContactPageContent } from '../data/contactContent';
import { defaultDonatePage, type DonatePageContent } from '../data/donateContent';
import { defaultPrivacyPage, defaultTermsPage, type LegalPageContent } from '../data/legalContent';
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
  about: AboutContent;
  impactPage: ImpactPageContent;
  reportPage: ReportPageContent;
  contactPage: ContactPageContent;
  donatePage: DonatePageContent;
  privacyPage: LegalPageContent;
  termsPage: LegalPageContent;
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
  about: defaultAbout,
  impactPage: defaultImpactPage,
  reportPage: defaultReportPage,
  contactPage: defaultContactPage,
  donatePage: defaultDonatePage,
  privacyPage: defaultPrivacyPage,
  termsPage: defaultTermsPage,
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

function applyTabIcon(logoUrl: string) {
  const existing = document.querySelector('link[rel="icon"]');
  const link = document.createElement('link');
  link.rel = 'icon';
  if (!logoUrl) {
    link.type = 'image/svg+xml';
    link.href = '/favicon.svg';
  } else {
    const ext = logoUrl.split('?')[0].split('.').pop()?.toLowerCase() || '';
    const types: Record<string, string> = {
      svg: 'image/svg+xml',
      png: 'image/png',
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      webp: 'image/webp',
      ico: 'image/x-icon',
      gif: 'image/gif',
    };
    if (types[ext]) link.type = types[ext];
    link.href = logoUrl;
  }
  if (existing) existing.replaceWith(link);
  else document.head.appendChild(link);
}

function preloadImage(url: string) {
  return new Promise<void>((resolve) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = url;
  });
}

type SiteContext = SiteData & {
  ready: boolean;
  setHeaderLogo: (logoUrl: string) => void;
};

const ContentContext = createContext<SiteContext>({
  ...defaults,
  ready: false,
  setHeaderLogo: () => {},
});

export function ContentProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(() => ({
    ...defaults,
    header: { logoUrl: cachedLogo() },
  }));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    applyTabIcon(data.header.logoUrl);
  }, [data.header.logoUrl]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      cmsApi.getPublicContent().catch(() => null),
      homeApi.getPublic().catch(() => null),
      aboutApi.getPublic().catch(() => null),
      impactPageApi.getPublic().catch(() => null),
      reportsApi.getPublic().catch(() => null),
      contactPageApi.getPublic().catch(() => null),
      donateApi.getPublic().catch(() => null),
      legalApi.getPublic('privacy').catch(() => null),
      legalApi.getPublic('terms').catch(() => null),
      headerApi.getPublic().catch(() => null),
      programmesApi.getPublic().catch(() => null),
      footerApi.getPublic().catch(() => null),
    ])
      .then(async ([payload, home, about, impactPage, reportPage, contactPage, donatePage, privacyPage, termsPage, header, programmes, footer]) => {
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
          home: {
            ...page,
            sdgs: page.sdgs?.items?.length ? page.sdgs : defaultHome.sdgs,
          },
          home_hero: heroFromHome(page),
          about: about || defaults.about,
          impactPage: impactPage || defaults.impactPage,
          reportPage: reportPage?.documents?.length ? reportPage : defaults.reportPage,
          contactPage: contactPage?.details?.items?.length ? contactPage : defaults.contactPage,
          donatePage: donatePage?.support?.items?.length ? donatePage : defaults.donatePage,
          privacyPage: privacyPage?.paragraphs?.length ? privacyPage : defaults.privacyPage,
          termsPage: termsPage?.paragraphs?.length ? termsPage : defaults.termsPage,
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

  const setHeaderLogo = useCallback((logoUrl: string) => {
    rememberLogo(logoUrl);
    setData((current) => ({ ...current, header: { logoUrl } }));
  }, []);

  const value = useMemo(() => ({ ...data, ready, setHeaderLogo }), [data, ready, setHeaderLogo]);
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useSiteContent() {
  return useContext(ContentContext);
}

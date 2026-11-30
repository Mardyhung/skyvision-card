export type WorkMode = "photo" | "line";

export type CatalogItem = {
  id: number | string;
  slug: string;
  title: string;
  subtitle?: string;
  category?: string;
  tags?: string[];
  image?: string;
};

export type Work = CatalogItem & { mode: WorkMode };

export type SocialLink = { label: string; url: string };

export type Settings = {
  profile: {
    name: string;
    handle: string;
    nickname: string;
    lineQr: string;
    lineUrl: string;
    title: string;
    line: string;
    phone: string;
    phoneDisplay: string;
    email: string;
    website: string;
    since: number;
    motto: string;
  };
  awards: { count: number; items: { year: string; text: string }[] };
  social: SocialLink[];
  works: Work[];
  og: { title: string; description: string; layout: string; firm: string; tags: string };
  updatedAt: string;
};

export type Catalog = { syncedAt: string; source: string; items: CatalogItem[] };

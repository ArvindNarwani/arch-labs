import { cache } from "react";
import {
  blogPosts as fallbackPosts,
  faqs as fallbackFaqs,
  projects as fallbackProjects,
  solutions as fallbackSolutions,
  testimonials as fallbackTestimonials,
  type BlogPost,
  type Solution,
} from "@/lib/data";
import { createPublicClient } from "@/lib/supabase/public";

type BlogMeta = {
  category: string | null;
  tags: string[] | null;
  reading_time: string | null;
};

export type BlogRow = {
  slug: string;
  title: string;
  excerpt: string | null;
  body: { sections?: BlogPost["sections"] } | null;
  published_at: string | null;
  created_at?: string | null;
  blog_posts: BlogMeta | BlogMeta[] | null;
};

function metaOf(row: BlogRow): BlogMeta | null {
  const meta = row.blog_posts;
  if (!meta) return null;
  return Array.isArray(meta) ? (meta[0] ?? null) : meta;
}

export function toBlogPost(row: BlogRow): BlogPost {
  const meta = metaOf(row);
  const date = row.published_at ?? row.created_at ?? null;
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt ?? "",
    date: date ? date.slice(0, 10) : new Date().toISOString().slice(0, 10),
    readingTime: meta?.reading_time ?? "3 min",
    category: meta?.category ?? "Notes",
    tags: meta?.tags ?? [],
    sections: row.body?.sections ?? [],
  };
}

/**
 * Published blog posts from Supabase, falling back to the local content only
 * when the CMS is unavailable. An empty database is a valid (empty) result.
 */
export const getBlogPosts = cache(async (): Promise<BlogPost[]> => {
  const supabase = createPublicClient();
  if (!supabase) return fallbackPosts;

  try {
    const { data, error } = await supabase
      .from("content_items")
      .select("slug,title,excerpt,body,published_at,created_at,blog_posts(category,tags,reading_time)")
      .eq("type", "blog_post")
      .eq("status", "published")
      .eq("noindex", false)
      .order("published_at", { ascending: false });

    if (error || !data) return fallbackPosts;

    return (data as unknown as BlogRow[]).map(toBlogPost);
  } catch {
    return fallbackPosts;
  }
});

export const getBlogPost = cache(
  async (slug: string): Promise<BlogPost | undefined> => {
    const posts = await getBlogPosts();
    return posts.find((post) => post.slug === slug);
  },
);

export type CmsService = {
  id: string;
  slug: string;
  title: string;
  pillar: string;
  summary: string;
  deliverables: string[];
  whoFor: string[];
  pricingModel: string | null;
  body: {
    headline?: string;
    label?: string;
    quoteService?: string;
    steps?: string[];
    faqs?: { q: string; a: string }[];
  } | null;
};

export const getServices = cache(async (): Promise<CmsService[]> => {
  const supabase = createPublicClient();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from("content_items")
      .select("id,slug,title,excerpt,body,services(pillar,summary,deliverables,who_for,pricing_model)")
      .eq("type", "service")
      .eq("status", "published")
      .order("sort_order", { ascending: true });

    if (error || !data) return [];

    return (data as unknown as {
      id: string;
      slug: string;
      title: string;
      excerpt: string | null;
      body: CmsService["body"];
      services:
        | { pillar: string; summary: string | null; deliverables: string[] | null; who_for: string[] | null; pricing_model: string | null }
        | { pillar: string; summary: string | null; deliverables: string[] | null; who_for: string[] | null; pricing_model: string | null }[]
        | null;
    }[]).map((row) => {
      const meta = Array.isArray(row.services) ? row.services[0] : row.services;
      return {
        id: row.id,
        slug: row.slug,
        title: row.title,
        pillar: meta?.pillar ?? "",
        summary: meta?.summary ?? row.excerpt ?? "",
        deliverables: meta?.deliverables ?? [],
        whoFor: meta?.who_for ?? [],
        pricingModel: meta?.pricing_model ?? null,
        body: row.body ?? null,
      };
    });
  } catch {
    return [];
  }
});

const SERVICE_KEY: Record<string, { key: Solution["service"]; label: string }> = {
  "web-development": { key: "build", label: "Web Development" },
  seo: { key: "grow", label: "SEO & Performance" },
  "data-annotation": { key: "train", label: "Data Annotation" },
};

type SolutionRow = {
  slug: string;
  title: string;
  excerpt: string | null;
  body: { idealFor?: string; faqs?: { q: string; a: string }[] } | null;
  solutions:
    | {
        outcome: string | null;
        inclusions: string[] | null;
        timeline: string | null;
        pricing_model: string | null;
        starting_price: number | null;
        currency: string | null;
        service_id: string | null;
      }
    | {
        outcome: string | null;
        inclusions: string[] | null;
        timeline: string | null;
        pricing_model: string | null;
        starting_price: number | null;
        currency: string | null;
        service_id: string | null;
      }[]
    | null;
};

export const getSolutions = cache(async (): Promise<Solution[]> => {
  const supabase = createPublicClient();
  if (!supabase) return fallbackSolutions;

  try {
    const [servicesResult, solutionsResult] = await Promise.all([
      getServices(),
      supabase
        .from("content_items")
        .select("slug,title,excerpt,body,solutions(outcome,inclusions,timeline,pricing_model,starting_price,currency,service_id)")
        .eq("type", "solution")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
    ]);

    const { data, error } = solutionsResult;
    if (error || !data) return fallbackSolutions;

    const slugById = new Map(servicesResult.map((service) => [service.id, service.slug]));

    return (data as unknown as SolutionRow[]).map((row) => {
      const meta = Array.isArray(row.solutions) ? row.solutions[0] : row.solutions;
      const serviceSlug = meta?.service_id ? slugById.get(meta.service_id) : undefined;
      const mapped = serviceSlug ? SERVICE_KEY[serviceSlug] : undefined;
      return {
        slug: row.slug,
        name: row.title,
        service: mapped?.key ?? "build",
        serviceLabel: mapped?.label ?? "Web Development",
        outcome: meta?.outcome ?? "",
        description: row.excerpt ?? "",
        idealFor: row.body?.idealFor ?? "",
        includes: meta?.inclusions ?? [],
        timeline: meta?.timeline ?? "",
        pricing: meta?.pricing_model ?? "Custom quote",
        faqs: row.body?.faqs ?? [],
      };
    });
  } catch {
    return fallbackSolutions;
  }
});

export type CmsTestimonial = { quote: string; name: string; role: string };

type TestimonialRow = {
  title: string;
  testimonials:
    | { quote: string | null; person_name: string | null; person_role: string | null }
    | { quote: string | null; person_name: string | null; person_role: string | null }[]
    | null;
};

export const getTestimonials = cache(async (): Promise<CmsTestimonial[]> => {
  const supabase = createPublicClient();
  if (!supabase) return fallbackTestimonials;

  try {
    const { data, error } = await supabase
      .from("content_items")
      .select("title,testimonials(quote,person_name,person_role)")
      .eq("type", "testimonial")
      .eq("status", "published")
      .order("sort_order", { ascending: true });

    if (error || !data) return fallbackTestimonials;

    return (data as unknown as TestimonialRow[])
      .map((row) => {
        const meta = Array.isArray(row.testimonials) ? row.testimonials[0] : row.testimonials;
        return {
          quote: meta?.quote ?? "",
          name: meta?.person_name ?? row.title,
          role: meta?.person_role ?? "",
        };
      })
      .filter((item) => item.quote);
  } catch {
    return fallbackTestimonials;
  }
});

export type CmsFaq = { q: string; a: string };

type FaqRow = {
  title: string;
  faqs:
    | { question: string | null; answer: string | null }
    | { question: string | null; answer: string | null }[]
    | null;
};

export const getFaqs = cache(async (): Promise<CmsFaq[]> => {
  const supabase = createPublicClient();
  if (!supabase) return fallbackFaqs;

  try {
    const { data, error } = await supabase
      .from("content_items")
      .select("title,faqs(question,answer)")
      .eq("type", "faq")
      .eq("status", "published")
      .order("sort_order", { ascending: true });

    if (error || !data) return fallbackFaqs;

    return (data as unknown as FaqRow[])
      .map((row) => {
        const meta = Array.isArray(row.faqs) ? row.faqs[0] : row.faqs;
        return {
          q: meta?.question ?? row.title,
          a: meta?.answer ?? "",
        };
      })
      .filter((item) => item.a);
  } catch {
    return fallbackFaqs;
  }
});

export type CmsProject = (typeof fallbackProjects)[number];

type WorkRow = {
  slug: string;
  title: string;
  excerpt: string | null;
  case_studies:
    | {
        client_name: string | null;
        anonymized: boolean | null;
        challenge: string | null;
        solution: unknown;
        results: unknown;
        tools: string[] | null;
        category: string | null;
        outcome: string | null;
        live_url: string | null;
        hero_image_url: string | null;
      }
    | {
        client_name: string | null;
        anonymized: boolean | null;
        challenge: string | null;
        solution: unknown;
        results: unknown;
        tools: string[] | null;
        category: string | null;
        outcome: string | null;
        live_url: string | null;
        hero_image_url: string | null;
      }[]
    | null;
};

function toStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
}

export const getCaseStudies = cache(async (): Promise<CmsProject[]> => {
  const supabase = createPublicClient();
  if (!supabase) return fallbackProjects;

  try {
    const { data, error } = await supabase
      .from("content_items")
      .select("slug,title,excerpt,case_studies(client_name,anonymized,challenge,solution,results,tools,category,outcome,live_url,hero_image_url)")
      .eq("type", "case_study")
      .eq("status", "published")
      .order("sort_order", { ascending: true });

    if (error || !data) return fallbackProjects;

    return (data as unknown as WorkRow[]).map((row) => {
      const meta = Array.isArray(row.case_studies) ? row.case_studies[0] : row.case_studies;
      const named = meta?.client_name && !meta?.anonymized ? meta.client_name : "Confidential client";
      return {
        slug: row.slug,
        name: named,
        category: meta?.category ?? "",
        description: row.excerpt ?? "",
        tags: meta?.tools ?? [],
        outcome: meta?.outcome ?? "",
        href: meta?.live_url ?? "",
        image: meta?.hero_image_url ?? "",
        challenge: meta?.challenge ?? "",
        solution: toStringArray(meta?.solution),
        results: toStringArray(meta?.results),
      };
    });
  } catch {
    return fallbackProjects;
  }
});

import "server-only";

import {
  cmsContentTypes,
  type CmsContentEntry,
  type CmsContentResponse,
  type CmsContentType,
} from "@/lib/cms/types";

const CMS_CONTENT_TAG = "cms-content";

// Public-safe review fixture for a separate, unpublished CMS draft. Preview only.
const emergencePreview: CmsContentEntry = {
  id: "preview-project-emergence", type: "PROJECT", slug: "project-emergence", title: "Project Emergence",
  summary: "Investigating biological intelligence, from sensory information to perception and action.",
  publicPath: "/work/project-emergence", featured: true, version: 0, publishedAt: null, updatedAt: "2026-12-22T00:00:00Z", relationships: [],
  data: {
    hero: { eyebrow: "Preview · Biological intelligence", description: "An ongoing educational investigation of biological intelligence. An interactive psychology unessay is the first case, not the limit of the project." },
    details: { status: "Exploring", stage: "v0.1 educational prototype", centralQuestion: "How do biological systems transform sensory information into perception and action?", repositoryUrl: "https://github.com/nirajchaurasiya/Project_Emergence_v0.1_Cinematic_Final", liveUrl: "https://projectemergencev1.vercel.app/" },
    sections: [
      {id: "scope", heading: "What I am investigating", body: "How do biological systems turn sensory information into meaningful perception, memory, decisions, and action?"},
      {id: "sensory", heading: "Experiment 01 — The snake encounter", body: "Follow a hypothetical visual encounter through the eye, retina, and neural activity, using simplified illustrations."},
      {id: "action", heading: "From signals to action", body: "Explore perception, memory, threat evaluation, decisions and motor control. These processes interact and do not follow a universally fixed sequence."},
      {id: "limits", heading: "What the prototype represents", body: "This is an educational exploration, not measured neural activity or a human-subjects experiment. Diagrams and sequences are simplified."},
      {id: "next", heading: "What I am investigating next", body: "Explore further cases, separating established mechanisms from open questions about biological intelligence."}
    ], tags: ["Psychology", "Biological intelligence", "Perception", "Neural systems"]
  }
};
function getEmergencePreview(type?: CmsContentType) {
  return process.env.VERCEL_ENV === "preview" && (!type || type === "PROJECT") ? emergencePreview : null;
}


function getCmsConfiguration() {
  const apiUrl =
    process.env.CMS_CONTENT_API_URL?.trim();

  const apiKey =
    process.env.CMS_CONTENT_API_KEY?.trim();

  if (!apiUrl) {
    throw new Error(
      "CMS_CONTENT_API_URL is not configured.",
    );
  }

  if (!apiKey) {
    throw new Error(
      "CMS_CONTENT_API_KEY is not configured.",
    );
  }

  return {
    apiUrl,
    apiKey,
  };
}

function createCmsTags(
  type?: CmsContentType,
  slug?: string,
) {
  const tags = [
    CMS_CONTENT_TAG,
  ];

  if (type) {
    tags.push(
      `cms-type:${type}`,
    );
  }

  if (type && slug) {
    tags.push(
      `cms-entry:${type}:${slug}`,
    );
  }

  return tags;
}

function normalizeSlug(
  value: string,
) {
  return value
    .trim()
    .toLowerCase();
}

function validateContentResponse(
  value: unknown,
): asserts value is CmsContentResponse {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    throw new Error(
      "The CMS returned an invalid response.",
    );
  }

  const entries =
    Reflect.get(value, "entries");

  if (!Array.isArray(entries)) {
    throw new Error(
      "The CMS response does not contain an entries array.",
    );
  }
}

async function requestCmsContent({
  type,
  slug,
}: {
  type?: CmsContentType;
  slug?: string;
} = {}): Promise<CmsContentResponse> {
  const {
    apiUrl,
    apiKey,
  } = getCmsConfiguration();

  const url =
    new URL(apiUrl);

  if (type) {
    url.searchParams.set(
      "type",
      type,
    );
  }

  if (slug) {
    url.searchParams.set(
      "slug",
      normalizeSlug(slug),
    );
  }

  const response = await fetch(
    url,
    {
      method: "GET",

      headers: {
        "x-api-key": apiKey,
        Accept: "application/json",
      },

      next: {
        revalidate: process.env.VERCEL_ENV === "preview" && type === "PAGE" && slug === "about" ? 0 : 60 * 60,

        tags:
          createCmsTags(
            type,
            slug,
          ),
      },
    },
  );

  if (!response.ok) {
    const body =
      await response
        .text()
        .catch(() => "");

    throw new Error(
      [
        "The public CMS request failed.",
        `Status: ${response.status}`,
        body
          ? `Response: ${body.slice(0, 500)}`
          : "",
      ]
        .filter(Boolean)
        .join(" "),
    );
  }

  const body: unknown =
    await response.json();

  validateContentResponse(body);

  return body;
}

export async function getPublishedContent(
  type?: CmsContentType,
): Promise<CmsContentEntry[]> {
  if (
    type &&
    !cmsContentTypes.includes(
      type as (typeof cmsContentTypes)[number],
    )
  ) {
    throw new Error(
      `Unsupported CMS content type: ${type}`,
    );
  }

  const response =
    await requestCmsContent({
      type,
    });

  const preview = getEmergencePreview(type);
  return preview && !response.entries.some((entry) => entry.type === "PROJECT" && entry.slug === preview.slug) ? [...response.entries, preview] : response.entries;
}

export async function getPublishedEntry(
  type: CmsContentType,
  slug: string,
): Promise<CmsContentEntry | null> {
  const normalizedSlug =
    normalizeSlug(slug);

  const response =
    await requestCmsContent({
      type,
      slug: normalizedSlug,
    });

  return (
    response.entries.find(
      (entry) =>
        entry.type === type &&
        entry.slug === normalizedSlug,
    ) ?? (normalizedSlug === "project-emergence" ? getEmergencePreview(type) : null)
  );
}

export async function getFeaturedContent(
  type?: CmsContentType,
): Promise<CmsContentEntry[]> {
  const entries =
    await getPublishedContent(type);

  return entries.filter(
    (entry) => entry.featured,
  );
}

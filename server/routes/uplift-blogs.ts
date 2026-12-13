import type { RequestHandler } from "express";
import sanitizeHtml from "sanitize-html";
import type {
  UpliftBlog,
  UpliftBlogDetailResponse,
  UpliftBlogListResponse,
} from "@shared/uplift";
import { BLOG_POSTS } from "../../shared/blog-posts.js";

const UPLIFT_API_BASE_URL = "https://api.upliftai.co/api/public/v1";
const CACHE_CONTROL = "public, s-maxage=300, stale-while-revalidate=600";

// Articles hidden from the site (Quickoo does not currently offer wedding / vintage cars).
// Keep in step with HIDDEN_BLOG_SLUGS in api/sitemap.ts and the redirects in vercel.json.
export const HIDDEN_BLOG_SLUGS = new Set([
  "london-wedding-car-hire-guide",
  "vintage-wedding-car-planning-wedding-transport",
]);

const sanitizeArticleHtml = (html: string | undefined) =>
  sanitizeHtml(html ?? "", {
    allowedTags: [
      "p", "br", "hr", "h2", "h3", "h4", "h5", "h6", "strong", "b",
      "em", "i", "u", "s", "a", "ul", "ol", "li", "blockquote", "figure",
      "figcaption", "img", "table", "thead", "tbody", "tr", "th", "td",
      "pre", "code", "span", "div",
    ],
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      "*": ["id"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
    transformTags: {
      a: (_tagName, attribs) => ({
        tagName: "a",
        attribs: {
          ...attribs,
          rel: "noopener noreferrer",
        },
      }),
      img: (_tagName, attribs) => ({
        tagName: "img",
        attribs: {
          ...attribs,
          loading: "lazy",
        },
      }),
    },
  });

// Images from the blog CMS that Quickoo has replaced with its own photo.
// Applied to every field (featured image, article body, structured data).
const IMAGE_OVERRIDES: Record<string, string> = {
  // corporate-travel-chauffeur-arrangement-guide: car door was missing
  "https://uplift-ai-images.b-cdn.net/blog-pipeline-v2/4af62287-bd24-470b-a7f0-ff92cd1142eb/3ff66477-3021-44d7-b650-b3c324f05806.png":
    "https://www.quickoo.co.uk/blog-images/corporate-travel-airport-s-class.webp",
};

const applyImageOverrides = (blog: UpliftBlog): UpliftBlog => {
  let json = JSON.stringify(blog);
  let changed = false;
  for (const [from, to] of Object.entries(IMAGE_OVERRIDES)) {
    if (json.includes(from)) {
      json = json.split(from).join(to);
      changed = true;
    }
  }
  return changed ? (JSON.parse(json) as UpliftBlog) : blog;
};

const cleanBlog = (rawBlog: UpliftBlog): UpliftBlog => {
  const blog = applyImageOverrides(rawBlog);
  return {
  ...blog,
  content: sanitizeArticleHtml(blog.content),
  bodyContent: sanitizeArticleHtml(blog.bodyContent || blog.content),
  };
};

const cleanBlogSummary = (rawBlog: UpliftBlog): UpliftBlog => {
  const blog = applyImageOverrides(rawBlog);
  const { content, bodyContent, structuredData, analytics, ...summary } = blog;
  const existingReadingTime = blog.customFields?.readingTime;
  const plainText = (bodyContent || content || "").replace(/<[^>]*>/g, " ");
  const wordCount = plainText.trim().split(/\s+/).filter(Boolean).length;

  return {
    ...summary,
    customFields: {
      ...blog.customFields,
      readingTime: typeof existingReadingTime === "string" && existingReadingTime.trim()
        ? existingReadingTime
        : `${Math.max(1, Math.ceil(wordCount / 220))} min read`,
    },
  };
};

const getToken = () => process.env.UPLIFTAI_API_TOKEN?.trim();

async function requestUplift<T>(path: string): Promise<{ status: number; body: T }> {
  const token = getToken();
  if (!token) {
    throw new Error("UPLIFTAI_API_TOKEN is not configured");
  }

  const response = await fetch(`${UPLIFT_API_BASE_URL}${path}`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    signal: AbortSignal.timeout(10_000),
  });

  const body = (await response.json()) as T;
  return { status: response.status, body };
}

const sendIntegrationError = (res: Parameters<RequestHandler>[1], error: unknown) => {
  console.error("UpliftAI blog request failed", error);
  const message = error instanceof Error && error.message.includes("not configured")
    ? "Blog integration is not configured"
    : "The blog service is temporarily unavailable";
  res.status(503).json({ success: false, error: message });
};

// Articles saved in the site (shared/blog-posts.ts) are the main source, so the
// blog keeps working after the UpliftAI subscription ends. While an UpliftAI
// token is still configured, any newer article published there is merged in.
const localBlogs = (): UpliftBlog[] =>
  BLOG_POSTS.filter((blog) => !HIDDEN_BLOG_SLUGS.has(blog.slug));

const blogDate = (blog: UpliftBlog) => String(blog.publishDate || blog.createdAt || "");

async function fetchUpliftOnlyBlogs(): Promise<UpliftBlog[]> {
  if (!getToken()) return [];
  try {
    const { status, body } = await requestUplift<UpliftBlogListResponse | { success: false }>(
      "/blogs?page=1&limit=100",
    );
    if (status !== 200 || !body.success) return [];
    const known = new Set(BLOG_POSTS.map((blog) => blog.slug));
    return body.data.blogs.filter(
      (blog) => !known.has(blog.slug) && !HIDDEN_BLOG_SLUGS.has(blog.slug),
    );
  } catch (error) {
    console.error("UpliftAI blog list failed; serving saved articles only", error);
    return [];
  }
}

// Response bodies built from the saved articles only; also used by the
// build-time pre-render (client/entry-server.tsx).
export const buildBlogListResponse = (
  page: number,
  limit: number,
  extra: UpliftBlog[] = [],
): UpliftBlogListResponse => {
  const all = [...localBlogs(), ...extra].sort((a, b) => blogDate(b).localeCompare(blogDate(a)));
  const total = all.length;
  return {
    success: true,
    data: {
      blogs: all.slice((page - 1) * limit, page * limit).map(cleanBlogSummary),
      pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
    },
  };
};

export const buildSavedBlogResponse = (slug: string): UpliftBlogDetailResponse | null => {
  const saved = localBlogs().find((blog) => blog.slug === slug);
  return saved ? { success: true, data: { blog: cleanBlog(saved) } } : null;
};

export const savedBlogSlugs = () => localBlogs().map((blog) => blog.slug);

export const listUpliftBlogs: RequestHandler = async (req, res) => {
  const requestedPage = Number.parseInt(String(req.query.page ?? "1"), 10);
  const requestedLimit = Number.parseInt(String(req.query.limit ?? "9"), 10);
  const page = Number.isFinite(requestedPage) ? Math.max(1, requestedPage) : 1;
  const limit = Number.isFinite(requestedLimit)
    ? Math.min(100, Math.max(1, requestedLimit))
    : 9;

  const body = buildBlogListResponse(page, limit, await fetchUpliftOnlyBlogs());
  res.setHeader("Cache-Control", CACHE_CONTROL);
  res.json(body);
};

export const getUpliftBlog: RequestHandler = async (req, res) => {
  const slug = String(req.params.slug ?? "").trim();
  if (!slug || slug.length > 200) {
    res.status(400).json({ success: false, error: "A valid blog slug is required" });
    return;
  }
  if (HIDDEN_BLOG_SLUGS.has(slug)) {
    res.status(404).json({ success: false, error: "Blog article not found" });
    return;
  }

  const saved = buildSavedBlogResponse(slug);
  if (saved) {
    res.setHeader("Cache-Control", CACHE_CONTROL);
    res.json(saved);
    return;
  }

  try {
    const { status, body } = await requestUplift<UpliftBlogDetailResponse | { success: false; error?: string }>(
      `/blog/${encodeURIComponent(slug)}`,
    );

    if (status !== 200 || !body.success) {
      res.status(status === 404 ? 404 : status >= 400 && status < 500 ? status : 502).json({
        success: false,
        error: status === 404 ? "Blog article not found" : "Unable to load this blog article",
      });
      return;
    }

    res.setHeader("Cache-Control", CACHE_CONTROL);
    res.json({
      ...body,
      data: { blog: cleanBlog(body.data.blog) },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message.includes("not configured")) {
      res.status(404).json({ success: false, error: "Blog article not found" });
      return;
    }
    sendIntegrationError(res, error);
  }
};

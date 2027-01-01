type MatterParsed = {
  data: Record<string, unknown>;
  content: string;
};

type MatterFn = (input: string) => MatterParsed;

let cachedMatter: MatterFn | null = null;

async function getMatter(): Promise<MatterFn> {
  if (cachedMatter) return cachedMatter;

  // Some gray-matter dependencies assume Buffer exists in the browser.
  if (typeof window !== "undefined" && !(window as any).Buffer) {
    const { Buffer } = await import("buffer");
    (window as any).Buffer = Buffer;
  }

  const module = await import("gray-matter");
  const matter = ((module as any).default ?? module) as MatterFn;
  cachedMatter = matter;
  return matter;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  description: string;
  content: string;
  canonical?: string;
}

type MarkdownImport = () => Promise<string>;

const markdownFiles = import.meta.glob("../posts/*.md", {
  query: "?raw",
  import: "default",
}) as Record<string, MarkdownImport>;

const loadersBySlug: Record<string, MarkdownImport> = Object.fromEntries(
  Object.entries(markdownFiles).map(([path, loader]) => {
    const slug = path.split("/").pop()?.replace(/\.md$/, "") ?? "";
    return [slug, loader];
  }),
);

const postsBySlug = new Map<string, BlogPost>();
let allPosts: BlogPost[] | null = null;

/** Already loaded posts, for rendering without a loading state. */
export const getCachedPost = (slug: string) => postsBySlug.get(slug) ?? null;
export const getCachedPosts = () => allPosts ?? [];

async function parsePost(slug: string, raw: string): Promise<BlogPost> {
  const matter = await getMatter();
  const parsed = matter(raw);

  const title =
    typeof parsed.data["title"] === "string"
      ? parsed.data["title"]
      : "Untitled";
  const date =
    typeof parsed.data["date"] === "string" ? parsed.data["date"] : "No date";
  const description =
    typeof parsed.data["description"] === "string"
      ? parsed.data["description"]
      : title;
  const canonical =
    typeof parsed.data["canonical"] === "string"
      ? parsed.data["canonical"]
      : undefined;

  return {
    slug,
    title,
    date,
    description,
    // The page already shows the title as its <h1>.
    content: parsed.content.replace(/^\s*# .*\r?\n/, ""),
    canonical,
  };
}

export async function loadAllPosts(): Promise<BlogPost[]> {
  const loadedPosts = await Promise.all(
    Object.entries(loadersBySlug).map(async ([slug, loader]) => {
      const raw = await loader();
      return parsePost(slug, raw);
    }),
  );

  // Newest first; dates are ISO strings.
  allPosts = loadedPosts.sort((a, b) => b.date.localeCompare(a.date));
  return allPosts;
}

export async function loadPostBySlug(slug: string): Promise<BlogPost | null> {
  const cached = postsBySlug.get(slug);
  if (cached) return cached;

  const loader = loadersBySlug[slug];
  if (!loader) return null;

  const post = await parsePost(slug, await loader());
  postsBySlug.set(slug, post);
  return post;
}

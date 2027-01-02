// Runs after `vite build`. Writes one HTML file per page with its own head tags
// and readable text, plus sitemap.xml. React replaces the text when it starts.
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const readJson = async (file) =>
  JSON.parse(await readFile(path.join(root, file), "utf8"));

const site = await readJson("src/seo/site.json");
const resume = await readJson("src/seo/resume.json");
const template = await readFile(path.join(dist, "index.html"), "utf8");

const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

async function loadPosts() {
  const dir = path.join(root, "src/posts");
  const files = (await readdir(dir)).filter((file) => file.endsWith(".md"));
  const posts = await Promise.all(
    files.map(async (file) => {
      const { data, content } = matter(
        await readFile(path.join(dir, file), "utf8"),
      );
      for (const key of ["title", "date", "description"]) {
        if (typeof data[key] !== "string") {
          throw new Error(`${file}: "${key}" must be a quoted string`);
        }
      }
      return {
        ...data,
        slug: file.replace(/\.md$/, ""),
        content: content.replace(/^\s*# .*\r?\n/, ""),
      };
    }),
  );
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

function renderPage({ url, title, description, type, jsonLd, body }) {
  // data-rh lets react-helmet-async replace these tags instead of duplicating them.
  const meta = (attr, name, content) =>
    `<meta data-rh="true" ${attr}="${name}" content="${escapeHtml(content)}" />`;
  const head = [
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    meta("name", "description", description),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    meta("property", "og:type", type),
    meta("property", "og:url", url),
    `<script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      ...jsonLd,
    }).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");

  const replaceOnce = (html, search, replacement) => {
    if (html.split(search).length !== 2) {
      throw new Error(`Expected exactly one ${search} in dist/index.html`);
    }
    return html.replace(search, () => replacement);
  };

  let html = template.replace(
    /<title>.*?<\/title>/s,
    () => `<title>${escapeHtml(title)}</title>`,
  );
  html = replaceOnce(html, "</head>", `  ${head}\n  </head>`);
  return replaceOnce(
    html,
    '<div id="root"></div>',
    `<div id="root">${renderToStaticMarkup(body)}</div>`,
  );
}

const pageClass = "min-h-screen bg-yellow px-4 py-10 sm:px-6 lg:px-8";
const cardClass = "rounded-sm border border-gray-dark bg-white p-6 shadow-card";

// Render the real home page component, so its HTML always matches the site.
async function homeBody() {
  const vite = await createServer({
    root,
    appType: "custom",
    logLevel: "error",
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    // Its CommonJS build has no named exports in Node, so let Vite load the ESM one.
    ssr: { noExternal: ["react-helmet-async"] },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const { prerenderHome } = await vite.ssrLoadModule(
      "/src/prerenderHome.tsx",
    );
    return await prerenderHome();
  } finally {
    await vite.close();
  }
}

const blogBody = (posts) =>
  h(
    "section",
    { className: pageClass },
    h(
      "div",
      { className: "mx-auto max-w-5xl space-y-6" },
      h("h1", { className: "text-center text-xl font-medium" }, "Blog"),
      ...posts.map((post) =>
        h(
          "article",
          { key: post.slug, className: cardClass },
          h(
            "h2",
            { className: "mb-2 text-2xl font-semibold text-gray-dark" },
            h("a", { href: `/blog/${post.slug}` }, post.title),
          ),
          h("p", null, post.date),
        ),
      ),
    ),
  );

const postBody = (post) =>
  h(
    "div",
    { className: pageClass },
    h(
      "div",
      { className: "mx-auto w-full max-w-5xl" },
      h("a", { href: "/blog" }, "Back to blog"),
      h(
        "article",
        { className: cardClass },
        h(
          "h1",
          { className: "mb-2 text-3xl font-bold text-gray-dark" },
          post.title,
        ),
        h("p", null, post.date),
        h(
          "div",
          { className: "space-y-4 text-gray-dark" },
          h(Markdown, { remarkPlugins: [remarkGfm] }, post.content),
        ),
      ),
    ),
  );

const resumeBody = () =>
  h(
    "div",
    { className: pageClass },
    h(
      "div",
      { className: "mx-auto w-full max-w-5xl" },
      h("a", { href: "/" }, "Home"),
      " ",
      h("a", { href: resume.pdf }, "Download PDF"),
      h(
        "article",
        { className: cardClass },
        h(
          "h1",
          { className: "mb-2 text-3xl font-bold text-gray-dark" },
          resume.name,
        ),
        h("p", null, resume.location),
        h(
          "ul",
          null,
          ...resume.links.map(({ label, url }) =>
            h("li", { key: url }, h("a", { href: url }, label)),
          ),
        ),
        h("h2", null, "Professional Summary"),
        h("p", null, resume.summary),
        ...resume.sections.flatMap((section) => [
          h("h2", { key: section.title }, section.title),
          ...section.items.map((item) =>
            h(
              "section",
              { key: item.title },
              h(
                "h3",
                null,
                item.url ? h("a", { href: item.url }, item.title) : item.title,
              ),
              h(
                "p",
                null,
                [item.subtitle, item.period, item.note]
                  .filter(Boolean)
                  .join(" | "),
              ),
              item.points.length > 0 &&
                h(
                  "ul",
                  null,
                  ...item.points.map((point) => h("li", { key: point }, point)),
                ),
            ),
          ),
        ]),
        h("h2", null, "Technical Skills"),
        h(
          "ul",
          null,
          ...resume.skills.map((skill) =>
            h("li", { key: skill.title }, `${skill.title}: ${skill.text}`),
          ),
        ),
      ),
    ),
  );

const posts = await loadPosts();
const homeUrl = `${site.baseUrl}/`;
const resumeUrl = `${site.baseUrl}/resume`;
const blogUrl = `${site.baseUrl}/blog`;
const author = {
  "@type": "Person",
  "@id": site.person["@id"],
  name: site.author,
  url: homeUrl,
};

const pages = [
  {
    file: "index.html",
    url: homeUrl,
    ...site.home,
    type: "website",
    jsonLd: {
      "@graph": [
        {
          "@type": "WebSite",
          name: site.author,
          url: homeUrl,
          publisher: { "@id": site.person["@id"] },
        },
        site.person,
      ],
    },
    body: await homeBody(),
  },
  {
    file: "blog.html",
    url: blogUrl,
    ...site.blog,
    type: "website",
    lastmod: posts[0]?.updated ?? posts[0]?.date,
    jsonLd: { "@type": "Blog", name: site.blog.title, url: blogUrl, author },
    body: blogBody(posts),
  },
  {
    file: "resume.html",
    url: resumeUrl,
    ...site.resume,
    type: "website",
    jsonLd: {
      "@type": "ProfilePage",
      url: resumeUrl,
      name: site.resume.title,
      mainEntity: site.person,
    },
    body: resumeBody(),
  },
  ...posts.map((post) => {
    const ownUrl = `${blogUrl}/${post.slug}`;
    return {
      file: `blog/${post.slug}.html`,
      url: post.canonical ?? ownUrl,
      external: Boolean(post.canonical) && post.canonical !== ownUrl,
      title: `${post.title} | ${site.author}`,
      description: post.description,
      type: "article",
      lastmod: post.updated ?? post.date,
      jsonLd: {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        mainEntityOfPage: ownUrl,
        image: `${site.baseUrl}/og-image.png`,
        author,
      },
      body: postBody(post),
    };
  }),
];

await mkdir(path.join(dist, "blog"), { recursive: true });
for (const page of pages) {
  await writeFile(path.join(dist, page.file), renderPage(page));
}

const sitemap = pages
  .filter((page) => !page.external)
  .map(
    ({ url, lastmod }) =>
      `  <url>\n    <loc>${escapeHtml(url)}</loc>\n` +
      (lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : "") +
      "  </url>\n",
  )
  .join("");
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}</urlset>\n`,
);
console.log(`Prerendered ${pages.length} pages and sitemap.xml`);

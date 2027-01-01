import { Helmet } from "react-helmet-async";
import { useCanonical } from "@/hooks";
import site from "./site.json";

type SeoProps = {
  title: string;
  description: string;
  /** Path on this site ("/blog") or a full canonical URL. */
  canonical: string;
  type?: "website" | "article";
};

/** Head tags for one page. scripts/prerender.mjs writes the same tags into the built HTML. */
export default function Seo({
  title,
  description,
  canonical,
  type = "website",
}: SeoProps) {
  useCanonical(canonical);
  const url = /^https?:\/\//i.test(canonical)
    ? canonical
    : `${site.baseUrl}${canonical}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
    </Helmet>
  );
}

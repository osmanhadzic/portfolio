import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { getCachedPosts, loadAllPosts, type BlogPost } from "@/blog/loadPosts";

/** "2026-12-26" -> "Dec 26, 2026" or "26. 12. 2026." */
function formatDate(date: string, language: string) {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) return date;
  if (language === "bos") return `${day}. ${month}. ${year}.`;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

const LatestPosts = () => {
  const { t, i18n } = useTranslation();
  const [posts, setPosts] = useState<BlogPost[]>(getCachedPosts);

  useEffect(() => {
    void loadAllPosts().then(setPosts);
  }, []);

  return (
    <section
      id="blog"
      className="mx-auto max-w-[1120px] scroll-mt-4 px-6 py-[72px]"
    >
      <h2 className="mb-6 text-[34px] font-bold leading-[1.2]">
        {t("posts.title")}
      </h2>
      {/* Full page loads, so articles open at the top. */}
      {posts.slice(0, 3).map((post) => (
        <a
          key={post.slug}
          href={`/blog/${post.slug}`}
          className="flex flex-wrap items-baseline gap-x-8 gap-y-1 border-t border-ink py-[18px]"
        >
          <span
            lang="en"
            className="min-w-0 flex-[1_1_420px] text-xl font-semibold leading-[1.35]"
          >
            {post.title}
          </span>
          <time dateTime={post.date} className="text-[15px] text-soft">
            {formatDate(post.date, i18n.language)}
          </time>
        </a>
      ))}
      <a
        href="/blog"
        className="mt-4 inline-block py-2.5 font-semibold underline underline-offset-4"
      >
        {t("posts.all")}
      </a>
    </section>
  );
};

export default LatestPosts;

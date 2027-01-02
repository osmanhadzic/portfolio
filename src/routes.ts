import { loadAllPosts, loadPostBySlug } from "@/blog/loadPosts";
import { lazyWithPreload } from "@/utils/lazyWithPreload";

export const BlogIndexPage = lazyWithPreload(
  () => import("@/pages/BlogIndexPage"),
);
export const BlogPostPage = lazyWithPreload(
  () => import("@/pages/BlogPostPage"),
);

export const ResumePage = lazyWithPreload(() => import("@/pages/ResumePage"));

/**
 * Load what the first page needs before React replaces the prerendered HTML,
 * so visitors don't see the text disappear and come back.
 */
export async function preloadRoute(pathname: string): Promise<void> {
  const path = pathname.replace(/\/+$/, "");

  if (path === "") {
    await loadAllPosts();
  } else if (path === "/blog") {
    await Promise.all([BlogIndexPage.preload(), loadAllPosts()]);
  } else if (path === "/resume") {
    await ResumePage.preload();
  } else if (path.startsWith("/blog/")) {
    const slug = decodeURIComponent(path.slice("/blog/".length));
    await Promise.all([BlogPostPage.preload(), loadPostBySlug(slug)]);
  }
}

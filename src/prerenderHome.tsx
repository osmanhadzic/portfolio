import { HelmetProvider } from "react-helmet-async";
import { loadAllPosts } from "@/blog/loadPosts";
import i18n from "@/i18n/config";
import HomePage from "@/pages/HomePage";
import { ThemeProvider } from "@/providers";

/** The real home page in English, for scripts/prerender.mjs. Not used in the browser. */
export async function prerenderHome() {
  await i18n.changeLanguage("en");
  await loadAllPosts();

  return (
    <HelmetProvider context={{}}>
      <ThemeProvider>
        <HomePage />
      </ThemeProvider>
    </HelmetProvider>
  );
}

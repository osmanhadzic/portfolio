import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import LatestPosts from "@/components/sections/LatestPosts";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Seo from "@/seo/Seo";
import site from "@/seo/site.json";

export default function HomePage() {
  const { i18n } = useTranslation();

  // React replaces the prerendered HTML, so go to the linked section again.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div
      lang={i18n.language === "bos" ? "bs" : "en"}
      className="home bg-card text-[17px] lining-nums leading-[1.6] text-ink"
    >
      <Seo
        title={site.home.title}
        description={site.home.description}
        canonical="/"
      />
      <Header />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <LatestPosts />
        <Contact />
      </main>
      <footer className="bg-page">
        <p className="mx-auto max-w-[1120px] px-6 pb-8 pt-14 text-[15px]">
          © {new Date().getFullYear()} {site.author}
        </p>
      </footer>
    </div>
  );
}

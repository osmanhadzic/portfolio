import { lazy, Suspense } from "react";
import LazyOnVisible from "@/components/LazyOnVisible";
import GithubLink from "@/components/sections/GithubLink";
import BlogLink from "@/components/sections/BlogLink";
import Header from "@/components/sections/Header";
import AboutMe from "@/components/sections/AboutMe";
import Projects from "@/components/sections/Projects";
import Seo from "@/seo/Seo";
import site from "@/seo/site.json";

const Resume = lazy(() => import("@/components/sections/Resume"));
const Experience = lazy(() => import("@/components/sections/Experience"));
const Skills = lazy(() => import("@/components/sections/Skills"));
const Footer = lazy(() => import("@/components/sections/Footer"));

export default function HomePage() {
  return (
    <main>
      <Seo
        title={site.home.title}
        description={site.home.description}
        canonical="/"
      />
      <GithubLink />
      <BlogLink />
      <Header />
      <AboutMe />
      <Projects />
      <LazyOnVisible placeholder={<div style={{ minHeight: 300 }} />}>
        <Suspense fallback={null}>
          <Resume />
        </Suspense>
      </LazyOnVisible>
      <LazyOnVisible placeholder={<div style={{ minHeight: 400 }} />}>
        <Suspense fallback={null}>
          <Experience />
        </Suspense>
      </LazyOnVisible>
      <LazyOnVisible placeholder={<div style={{ minHeight: 350 }} />}>
        <Suspense fallback={null}>
          <Skills />
        </Suspense>
      </LazyOnVisible>
      <LazyOnVisible placeholder={<div style={{ minHeight: 200 }} />}>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </LazyOnVisible>
    </main>
  );
}

import "./i18n/config";
import { Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "@/pages/HomePage";
import useGtagPageView from "@/hooks/useGtagPageView";
import { BlogIndexPage, BlogPostPage, ResumePage } from "@/routes";

function App() {
  useGtagPageView();
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/blog"
        element={
          <Suspense fallback={null}>
            <BlogIndexPage />
          </Suspense>
        }
      />
      <Route
        path="/blog/:slug"
        element={
          <Suspense fallback={null}>
            <BlogPostPage />
          </Suspense>
        }
      />
      <Route
        path="/resume"
        element={
          <Suspense fallback={null}>
            <ResumePage />
          </Suspense>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

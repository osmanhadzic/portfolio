import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

function hasAnalyticsConsent() {
  try {
    return localStorage.getItem("cookiesAccepted") === "true";
  } catch {
    return false;
  }
}

/**
 * Sends page_view on client-side navigation. It never loads Analytics itself:
 * index.html does that after consent, and gtag "config" then reports the page
 * that is open at that moment, so the first page is skipped here.
 */
export default function useGtagPageView() {
  const { pathname, search } = useLocation();
  const path = pathname + search;
  const lastPath = useRef(path);

  useEffect(() => {
    if (lastPath.current === path) return;
    lastPath.current = path;

    if (!hasAnalyticsConsent() || typeof window.gtag !== "function") return;

    window.gtag("event", "page_view", {
      page_path: path,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [path]);
}

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  DEFAULT_DESC,
  PAGE_META,
  SITE_URL,
  fullTitle,
  normalisePath,
} from "./pageMeta";

// Title, description and canonical come from src/pageMeta.js, keyed by route,
// so the browser and the static HTML from scripts/postbuild.js always agree.
export default function usePageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = normalisePath(pathname);
    const meta = PAGE_META[path] || {};
    document.title = fullTitle(meta.title);
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", meta.description || DEFAULT_DESC);

    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", `${SITE_URL}${path}`);
  }, [pathname]);
}

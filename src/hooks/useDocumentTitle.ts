import { useEffect } from "react";

/** Sets the document title (SEO) for the current page. */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

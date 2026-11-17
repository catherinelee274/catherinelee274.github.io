"use client";

import { useEffect } from "react";

/** Scrolls the element with the given id into view once the page has mounted. */
export function ScrollToSection({ id }: { id: string }) {
  useEffect(() => {
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, [id]);

  return null;
}

"use client";

import { useEffect, useState } from "react";

const OBSERVER_OPTIONS: IntersectionObserverInit = {
  rootMargin: "-40% 0px -59% 0px",
  threshold: 0,
};

export function useActiveSection(ids: readonly string[], enabled: boolean): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === "undefined") return;
    const visible = new Set<string>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      setActive(ids.find((id) => visible.has(id)) ?? null);
    }, OBSERVER_OPTIONS);

    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [ids, enabled]);

  return enabled ? active : null;
}

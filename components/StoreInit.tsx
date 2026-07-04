"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";

/** Kicks off progress hydration once on mount. Renders nothing. */
export function StoreInit() {
  const init = useStore((s) => s.init);
  useEffect(() => {
    void init();
  }, [init]);
  return null;
}

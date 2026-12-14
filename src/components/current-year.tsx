"use client";

import { useEffect, useState } from "react";

/** Renders the current year in the visitor's browser, so it never goes stale. */
export function CurrentYear({ fallback }: { fallback: number }) {
  const [year, setYear] = useState(fallback);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}

"use client";

import { ANALYTICS_ORIGIN, cleanVisit } from "@/lib/analytics";
import Script from "next/script";

if (typeof window !== "undefined") Object.assign(window, { cleanVisit });

export function Analytics() {
  return (
    <Script
      src={`${ANALYTICS_ORIGIN}/script.js`}
      data-website-id="9a8411ad-b1eb-4127-adca-bf851533089b"
      data-domains="readledger.app"
      data-exclude-search="true"
      data-before-send="cleanVisit"
    />
  );
}

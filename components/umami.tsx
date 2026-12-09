import Script from "next/script";

/**
 * Umami Cloud analytics. data-domains means only the production domain is
 * counted: Umami's script ignores hits from localhost and Vercel previews.
 *
 * Umami records utm_* query parameters on its own: share links like
 * https://jlroberts.me/?utm_source=linkedin&utm_medium=social
 * and they show up under Acquisition → UTM.
 */
// Website IDs are public (they ship in the page). The env var can override it.
const websiteId =
  process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ?? "e7eb227a-d2b1-48e5-af4c-51db30f9ac00";
const domains =
  process.env.NEXT_PUBLIC_UMAMI_DOMAINS ?? "jlroberts.me,www.jlroberts.me";

export default function Umami() {
  if (!websiteId) return null;
  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id={websiteId}
      data-domains={domains}
      strategy="afterInteractive"
    />
  );
}

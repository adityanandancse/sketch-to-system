// Homepage JSON-LD @graph. Person-level facts are authoritative and kept here;
// project nodes are derived from the works shown on the site.
// Note: no ERP production URL is ever emitted (work 01 has no public link).

import { site, works } from "@/content/site";

const url = site.url;
const personId = `${url}/#person`;
const orgId = "https://aditeraction.com/#organization";

// Skills Aditya Nandan is known for (kept in sync with the site's stack).
const knowsAbout = [
  "React",
  "TypeScript",
  "Next.js",
  "TanStack Start",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Cloudflare Workers",
  "Node.js",
  "ERP systems",
  "Full-stack development",
];

// Public profiles. TODO: add further verified profiles (e.g. X, Threads) here.
const sameAs = [
  "https://www.linkedin.com/in/theadityanandan",
  "https://github.com/adityanandancse",
  "https://leetcode.com/u/Adityanandancse",
  "https://aditeraction.com/about",
];

const description =
  "Aditya Nandan is a full-stack software engineer in Noida, India, building ERP systems, B2B catalogues and web platforms with React, TypeScript, Supabase and Cloudflare Workers. Founder of Aditeraction.";

// Shopify storefronts read as creative works; everything else is an app.
const creativeWorkNos = new Set(["04"]);

const projectNodes = works.map((work) => {
  const workUrl = work.url ?? work.links?.[0]?.href;
  const isApp = !creativeWorkNos.has(work.no);
  return {
    "@type": isApp ? "SoftwareApplication" : "CreativeWork",
    "@id": `${url}/#work-${work.no}`,
    name: work.title,
    description: work.summary,
    author: { "@id": personId },
    ...(isApp ? { applicationCategory: "BusinessApplication" } : {}),
    ...(workUrl ? { url: workUrl } : {}),
  };
});

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: "Aditya Nandan",
      jobTitle: "Full-Stack Software Engineer",
      url: `${url}/`,
      image: {
        "@type": "ImageObject",
        url: `${url}/images/portrait.svg`,
        caption: "Aditya Nandan",
      },
      description,
      email: "mailto:cse.adityanandan@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Noida",
        addressCountry: "IN",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Maharishi University of Information Technology",
      },
      worksFor: { "@type": "Organization", name: "Good Omen Ventures" },
      founder: { "@id": orgId },
      knowsAbout,
      sameAs,
    },
    {
      "@type": "Organization",
      "@id": orgId,
      name: "Aditeraction",
      url: "https://aditeraction.com",
      foundingDate: "2019",
      founder: { "@id": personId },
    },
    {
      "@type": "WebSite",
      "@id": `${url}/#website`,
      name: "Aditya Nandan",
      url: `${url}/`,
      inLanguage: "en-IN",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${url}/#profilepage`,
      url: `${url}/`,
      name: "Aditya Nandan — Full-Stack Software Engineer",
      isPartOf: { "@id": `${url}/#website` },
      about: { "@id": personId },
      mainEntity: { "@id": personId },
      dateModified: site.lastModified,
    },
    ...projectNodes,
  ],
};

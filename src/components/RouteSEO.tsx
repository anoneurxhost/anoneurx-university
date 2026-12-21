import { useLocation, matchPath } from "react-router-dom";
import SEO from "./SEO";
import { canonicalUrl } from "@/lib/site";

/**
 * Site-wide SEO injector. Mounted once in PublicLayout, it looks up the current
 * pathname in the map below and injects a unique <SEO /> with title,
 * description, canonical, OG, Twitter and JSON-LD for that route.
 *
 * Pages that already render their own <SEO /> component simply override this
 * via react-helmet-async's dedupe on <title> / <meta name|property>.
 */

type Entry = {
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: object | object[];
  /** Overrides the canonical/og:url path (used by /share/* aliases). */
  canonicalPath?: string;
  noindex?: boolean;
};


const SITE = "https://anoneurx.com";

/** Course titles/descriptions mirror the program cards on /university. */
const UNIVERSITY_PROGRAMS = [
  {
    title: "Artificial Intelligence",
    description:
      "Deep learning, natural language processing, computer vision and intelligent systems. Course material covers model training and evaluation.",
  },
  {
    title: "Robotics & Automation",
    description:
      "Kinematics, control and autonomous systems. Course material covers simulation and hardware integration.",
  },
  {
    title: "Space Technology",
    description:
      "Satellite systems, orbital mechanics and aerospace engineering. Course material covers ground segment design.",
  },
  {
    title: "Distributed Systems",
    description:
      "Consensus, smart contracts and peer-to-peer architectures. Course material covers protocol design and analysis.",
  },
];

const BREADCRUMB = (items: { name: string; item: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: canonicalUrl(it.item),
  })),
});

const humanize = (s?: string) =>
  (s || "")
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

// Exact-path map. For dynamic routes we fall back to pattern matching below.
const map: Record<string, Entry> = {
  "/university": {
    title: "Anoneurx University | Courses, Faculty & Programs",
    description: "Anoneurx University — degree programmes, certificates and short courses for the next generation of engineers.",
    jsonLd: [
      ...UNIVERSITY_PROGRAMS.map((program) => ({
        "@context": "https://schema.org",
        "@type": "Course",
        name: program.title,
        description: program.description,
        url: canonicalUrl("/university"),
        inLanguage: "en",
        provider: {
          "@type": "EducationalOrganization",
          name: "Anoneurx University",
          url: canonicalUrl("/university"),
        },
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          category: "Free",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: canonicalUrl("/university"),
        },
      })),
      BREADCRUMB([{ name: "University", item: "/university" }]),
    ],
  },
  "/courses": { title: "Courses — Anoneurx University", description: "Every course from Anoneurx University — engineering, AI, systems, design and more." },
  "/faculty": { title: "Anoneurx University Faculty — Professors & Researchers", description: "Meet the faculty behind Anoneurx University — professors, researchers and educators across every department." },
  "/auth": { title: "Sign in — Anoneurx", description: "Sign in to Anoneurx." },
  "/login": { title: "Log in — Anoneurx", description: "Log in to Anoneurx." },
  "/signup": { title: "Create your Anoneurx account", description: "Create a free Anoneurx account." },
  "/university/contact": { title: "Contact Anoneurx University", description: "Reach Anoneurx University — admissions, faculty, registrar and student services at university@anoneurx.com." },
  "/university/support": { title: "Anoneurx University Support", description: "Help with enrolment, courses, certificates, billing and student accounts at Anoneurx University." },
  "/intern": { title: "Anoneurx Interns — Engineering, Research & Design", description: "Every Anoneurx intern across AI, Robotics, Cyber Security, Data Science and more." },
};

// Pattern-based fallbacks for dynamic routes
const patterns: { pattern: string; build: (params: Record<string, string | undefined>) => Entry }[] = [
  {
    pattern: "/faculty/:department/:name",
    build: (p) => ({
      title: `${humanize(p.name)} — Anoneurx University Faculty (${humanize(p.department)})`,
      description: `Faculty profile of ${humanize(p.name)} — education, position, research areas, publications and office hours at Anoneurx University.`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Person",
          name: humanize(p.name),
          url: canonicalUrl(`/faculty/${p.department}/${p.name}`),
          jobTitle: `Professor, ${humanize(p.department)}`,
          worksFor: { "@type": "Organization", name: "Anoneurx University", url: SITE },
          affiliation: { "@type": "EducationalOrganization", name: "Anoneurx University" },
          alternateName: `${humanize(p.name)} — Anoneurx University`,
          memberOf: { "@type": "Organization", name: `Anoneurx ${humanize(p.department)}` },
        },
        BREADCRUMB([
          { name: "University", item: "/university" },
          { name: "Faculty", item: "/faculty" },
          { name: humanize(p.name), item: `/faculty/${p.department}/${p.name}` },
        ]),
      ],
    }),
  },
  {
    pattern: "/intern/:department/:name",
    build: (p) => ({
      title: `${humanize(p.name)} — Anoneurx ${humanize(p.department)} Intern`,
      description: `Intern profile of ${humanize(p.name)} — bio, internship history, open source contributions, certificates and badges.`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Person",
          name: humanize(p.name),
          url: canonicalUrl(`/intern/${p.department}/${p.name}`),
          jobTitle: `Intern, ${humanize(p.department)}`,
          worksFor: { "@type": "Organization", name: "Anoneurx", url: SITE },
          alternateName: `${humanize(p.name)} — Anoneurx`,
        },
        BREADCRUMB([
          { name: "Interns", item: "/intern" },
          { name: humanize(p.department), item: "/intern" },
          { name: humanize(p.name), item: `/intern/${p.department}/${p.name}` },
        ]),
      ],
    }),
  },
  { pattern: "/courses/:courseId", build: (p) => ({ title: `Course — ${humanize(p.courseId)}`, description: `Details, syllabus and enrolment for the ${p.courseId} course at Anoneurx University.` }) },
  { pattern: "/courses/:courseId/enroll", build: (p) => ({ title: `Enroll — ${humanize(p.courseId)}`, description: `Enroll in the ${p.courseId} course at Anoneurx University.` }) },
];

const NOINDEX_PREFIXES = ["/auth", "/login", "/signup", "/dashboard", "/blacklink/auth", "/blacklink/dashboard", "/share/"];
const isNoindexPath = (p: string) => NOINDEX_PREFIXES.some((x) => p === x || p.startsWith(x));

const RouteSEO = () => {
  const { pathname } = useLocation();
  const noindex = isNoindexPath(pathname);

  const exact = map[pathname];
  if (exact) {
    return <SEO title={exact.title} description={exact.description} path={pathname} image={exact.image} type={exact.type} jsonLd={exact.jsonLd} noindex={noindex || exact.noindex} />;
  }

  for (const p of patterns) {
    const match = matchPath(p.pattern, pathname);
    if (match) {
      const entry = p.build(match.params as Record<string, string | undefined>);
      return <SEO title={entry.title} description={entry.description} path={entry.canonicalPath ?? pathname} image={entry.image} type={entry.type} jsonLd={entry.jsonLd} noindex={noindex || entry.noindex} />;

    }
  }

  // Fallback — still unique per pathname
  return <SEO title={undefined} description={undefined} path={pathname} noindex={noindex} />;
};

export default RouteSEO;
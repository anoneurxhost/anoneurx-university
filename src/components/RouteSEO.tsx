import { useLocation, matchPath } from "react-router-dom";
import SEO from "./SEO";
import { courses, shareImage } from "@/data/courses";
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

/** Describes the university itself to search engines. */
const UNIVERSITY = {
  "@type": "EducationalOrganization",
  name: "Anoneurx University",
  url: canonicalUrl("/university"),
  logo: `${canonicalUrl("/university")}logo.jpeg`,
  parentOrganization: { "@type": "Organization", name: "Anoneurx", url: SITE },
};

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
    description: "Courses in artificial intelligence, robotics, space technology and distributed systems.",
    jsonLd: [
      { "@context": "https://schema.org", ...UNIVERSITY, description: "Courses in artificial intelligence, robotics, space technology and distributed systems." },
      { "@context": "https://schema.org", "@type": "WebSite", name: "Anoneurx University", url: canonicalUrl("/university"), inLanguage: "en" },
    ],
  },
  "/courses": {
    title: "Courses — Anoneurx University",
    description: "Courses in AI, robotics, space technology, blockchain, cybersecurity, data science, cloud, operating systems, quantum computing and programming.",
    image: shareImage("all"),
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Courses at Anoneurx University",
        itemListElement: courses.filter(({ summary }) => summary).map(({ id, title }, i) => ({ "@type": "ListItem", position: i + 1, name: title, url: canonicalUrl(`/courses/${id}`) })),
      },
      BREADCRUMB([{ name: "Home", item: "/university" }, { name: "Courses", item: "/courses" }]),
    ],
  },
  "/faculty": { title: "Anoneurx University Faculty — Professors & Researchers", description: "Meet the faculty behind Anoneurx University — professors, researchers and educators across every department." },
  "/auth": { title: "Sign in — Anoneurx", description: "Sign in to Anoneurx." },
  "/login": { title: "Log in — Anoneurx", description: "Log in to Anoneurx." },
  "/signup": { title: "Create your Anoneurx account", description: "Create a free Anoneurx account." },
  "/university/contact": { title: "Contact Anoneurx University", description: "Reach Anoneurx University — admissions, faculty, registrar and student services at university@anoneurx.com." },
  "/university/support": { title: "Anoneurx University Support", description: "Help with enrolment, courses, certificates, billing and student accounts at Anoneurx University." },
  "/intern": { title: "Anoneurx Interns — Engineering, Research & Design", description: "Every Anoneurx intern across AI, Robotics, Cyber Security, Data Science and more." },
};

/** A course without a summary has no page yet: no share image, and search engines should skip it. */
const courseEntry = (id?: string): Entry => {
  const course = courses.find((item) => item.id === id);
  if (!course?.summary) return { title: course?.title ?? humanize(id), description: "A course at Anoneurx University.", noindex: true };

  const { title, summary, category, level, duration } = course;
  const free = id === "blood-language";
  const description = free
    ? "Learn the Blood programming language: syntax, tested code examples, an exercise in every chapter, a full project and practice problems with solutions."
    : `${summary} ${level} course, ${duration.toLowerCase()}, at Anoneurx University.`;
  return {
    title,
    description,
    image: shareImage(course.id),
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Course",
        name: title,
        description,
        url: canonicalUrl(`/courses/${id}`),
        image: canonicalUrl("/university") + shareImage(course.id).slice(1),
        inLanguage: "en",
        educationalLevel: level,
        about: category,
        provider: UNIVERSITY,
        // Only this course is open now, so only this one is offered.
        ...(free && { isAccessibleForFree: true, offers: { "@type": "Offer", category: "Free", price: "0", priceCurrency: "USD" } }),
      },
      BREADCRUMB([{ name: "Home", item: "/university" }, { name: "Courses", item: "/courses" }, { name: title, item: `/courses/${id}` }]),
    ],
  };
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
  { pattern: "/courses/blood-language/:chapter", build: (p) => ({ title: `Blood: ${humanize(p.chapter)}`, description: "A chapter of the Blood programming language course at Anoneurx University.", image: shareImage("blood-language") }) },
  { pattern: "/courses/:courseId", build: (p) => courseEntry(p.courseId) },
  {
    pattern: "/courses/:courseId/enroll",
    build: (p) => {
      const { title, image } = courseEntry(p.courseId);
      return { title: `Applications — ${title}`, description: `When applications for the ${title} course at Anoneurx University open.`, image };
    },
  },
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
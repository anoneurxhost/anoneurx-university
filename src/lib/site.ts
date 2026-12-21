/**
 * Where every Anoneurx page lives.
 *
 * Pages link to each other with app paths ("/blackwall/features", "/privacy"), whichever site
 * they are on. This file turns an app path into a real address, and back:
 *
 *   /opensource/projects  -> https://opensource.anoneurx.com/projects
 *   /blackwall/features   -> https://blackwall.anoneurx.com/features
 *   /faculty              -> https://university.anoneurx.com/faculty
 *   /privacy              -> https://anoneurx.com/en-us/privacy
 *
 * The same file is used in the website, anoneurx-opensource, anoneurx-university and
 * anoneurx-blackwall repos. Only CURRENT_SITE differs.
 */
export type SiteId = "main" | "opensource" | "university" | "blackwall";

export const CURRENT_SITE = "university" as SiteId;

export const ORIGINS: Record<SiteId, string> = {
  main: "https://anoneurx.com",
  opensource: "https://opensource.anoneurx.com",
  university: "https://university.anoneurx.com",
  blackwall: "https://blackwall.anoneurx.com",
};

/** This site's own address, used for its images and canonical URLs. */
export const SITE = ORIGINS[CURRENT_SITE];

/** The main website keeps every page under this prefix. */
export const LOCALE_PREFIX = "/en-us";

/** Dashboards and the participant portal (repo: anoneurx-dashboard). */
export const DASHBOARDS_URL = "https://dashboards.anoneurx.com";

const under = (path: string, prefix: string) => path === prefix || path.startsWith(`${prefix}/`);

/** Every site has these; they lead to auth.anoneurx.com and come back to the same site. */
const SHARED = ["/auth", "/login", "/signup"];
/** Sections that sit next to /university but keep their own name on university.anoneurx.com. */
const UNIVERSITY_SECTIONS = ["/courses", "/faculty", "/intern"];
/** These look like they belong to a section but stay on the website. */
const MAIN_ONLY = ["/intern/verify"];

const trim = (path: string) => path.replace(/\/+$/, "") || "/";

/** The site an app path belongs to. */
export const siteOf = (appPath: string): SiteId => {
  const path = trim(appPath);
  if (SHARED.includes(path)) return CURRENT_SITE;
  if (MAIN_ONLY.includes(path)) return "main";
  if (under(path, "/opensource")) return "opensource";
  if (under(path, "/blackwall") || path === "/docs/blackwall") return "blackwall";
  if (under(path, "/university") || UNIVERSITY_SECTIONS.some((s) => under(path, s))) return "university";
  return "main";
};

/** App path -> path in the address bar of the site it belongs to. */
export const toUrlPath = (appPath: string): string => {
  const path = trim(appPath);
  const site = siteOf(path);
  if (site === "main") return path === "/" ? `${LOCALE_PREFIX}/` : `${LOCALE_PREFIX}${path}`;
  if (SHARED.includes(path)) return path;
  if (path === "/docs/blackwall") return "/docs";
  return path.startsWith(`/${site}`) ? path.slice(site.length + 1) || "/" : path;
};

/** Path in this site's address bar -> app path. */
export const toAppPath = (urlPath: string): string => {
  const path = trim(urlPath);
  const site = CURRENT_SITE;
  if (site === "main") return under(path, LOCALE_PREFIX) ? path.slice(LOCALE_PREFIX.length) || "/" : path;
  if (SHARED.includes(path)) return path;
  if (site === "blackwall" && path === "/docs") return "/docs/blackwall";
  if (site === "university" && UNIVERSITY_SECTIONS.some((s) => under(path, s))) return path;
  return path === "/" ? `/${site}` : `/${site}${path}`;
};

/** Full public address of an app path, e.g. for canonical URLs. */
export const canonicalUrl = (appPath: string): string => {
  const path = appPath.startsWith("/") ? appPath : `/${appPath}`;
  return `${ORIGINS[siteOf(path)]}${toUrlPath(path)}`;
};

/** True when an app path is a page of this site. */
export const isLocal = (appPath: string): boolean => siteOf(appPath) === CURRENT_SITE;

/** What to put in an <a href>: a plain path on this site, a full address for the others. */
export const siteHref = (appPath: string): string => (isLocal(appPath) ? toUrlPath(appPath) : canonicalUrl(appPath));

/** App path of this site's front page. */
export const HOME_PATH = toAppPath("/");

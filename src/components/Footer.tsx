import { Link } from "react-router-dom";
import { SocialRow } from "@/components/SocialRow";
import { openCookieSettings } from "@/lib/cookieConsent";
import logoImg from "@/assets/logo.jpeg";

const groups = [
  {
    title: "Study",
    links: [
      { name: "Courses", path: "/courses" },
      { name: "Blood course", path: "/courses/blood-language" },
    ],
  },
  {
    title: "People",
    links: [
      { name: "Professors", path: "/faculty" },
      { name: "Interns", path: "/intern" },
    ],
  },
  {
    title: "Our work",
    links: [
      { name: "Research", path: "/research" },
      { name: "Open Source", path: "/opensource" },
    ],
  },
  {
    title: "Help",
    links: [
      { name: "Contact", path: "/university/contact" },
      { name: "Support", path: "/university/support" },
    ],
  },
];

const legal = [
  { name: "Privacy Policy", path: "/privacy" },
  { name: "Terms of Service", path: "/terms" },
  { name: "Cookies", path: "/cookies" },
];

const small = "inline-block py-1 text-sm text-white/70 transition-colors hover:text-white";

const Footer = () => (
  <footer className="relative mt-20 border-t border-white/15 bg-black/40 backdrop-blur-md">
    <div className="mx-auto max-w-[1560px] px-5 sm:px-8">
      <div className="grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
        <div className="space-y-5">
          <Link to="/university" className="flex w-fit items-center gap-3">
            <img src={logoImg} alt="" className="h-10 w-10 object-contain" />
            <span className="text-xl font-semibold text-white">Anoneurx University</span>
          </Link>
          <p className="max-w-[40ch] text-white/75">Courses in artificial intelligence, robotics, space technology and distributed systems.</p>
          <SocialRow />
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
          {groups.map(({ title, links }) => (
            <div key={title} className="space-y-3">
              <h2 className="text-base font-semibold text-white">{title}</h2>
              <ul className="space-y-1">
                {links.map(({ name, path }) => (
                  <li key={path}><Link to={path} className="inline-block py-1 text-white/75 transition-colors hover:text-white">{name}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/15 py-6">
        <p className="text-sm text-white/70">Part of <a href="https://anoneurx.com" className="text-white underline underline-offset-4">Anoneurx</a>. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {legal.map(({ name, path }) => <Link key={path} to={path} className={small}>{name}</Link>)}
          <button type="button" onClick={openCookieSettings} className={small}>Cookie settings</button>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;

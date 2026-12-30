import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  name: string;
  to?: string;
}

/** Shows where a page is on this site, starting at the university's front page. */
const BreadcrumbTrail = ({ items }: { items: Crumb[] }) => (
  <nav aria-label="Breadcrumb">
    <ol className="flex flex-wrap items-center gap-x-2 text-[15px] text-[#bcb9cb]">
      <li><Link to="/university" className="inline-block py-1 hover:text-white">Home</Link></li>
      {items.map(({ name, to }) => (
        <li key={name} className="flex items-center gap-2">
          <ChevronRight className="h-4 w-4" aria-hidden />
          {to ? <Link to={to} className="inline-block py-1 hover:text-white">{name}</Link> : <span aria-current="page" className="text-white">{name}</span>}
        </li>
      ))}
    </ol>
  </nav>
);

export default BreadcrumbTrail;

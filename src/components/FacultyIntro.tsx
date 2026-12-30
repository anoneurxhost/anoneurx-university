import { Link } from "react-router-dom";
import { quietLink } from "@/components/site/Page";
import type { FacultyRecord } from "@/data/faculty";
import { slugify } from "@/lib/utils";

/** A professor's photo, field and research, with a link to the full profile. */
const FacultyIntro = ({ person }: { person: FacultyRecord }) => (
  <article className="grid gap-8 sm:grid-cols-[14rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
    <img src={person.photo} alt={person.name} loading="lazy" className="aspect-square w-full max-w-xs rounded-2xl object-cover" />
    <div className="max-w-3xl space-y-5 self-center">
      <div>
        <h3 className="text-3xl">{person.name}</h3>
        <p className="text-lg text-primary">{person.position}, {person.department}</p>
      </div>
      <p className="text-lg leading-relaxed">Research in {person.researchInterests.slice(0, -1).join(", ")} and {person.researchInterests[person.researchInterests.length - 1]}.</p>
      <Link to={`/faculty/${slugify(person.department)}/${slugify(person.name)}`} className={quietLink}>Read the full profile</Link>
    </div>
  </article>
);

export default FacultyIntro;

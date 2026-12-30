import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Page, { quietLink } from "@/components/site/Page";
import { internProfiles } from "@/data/internProfiles";

const InternList = () => (
  <Page className="space-y-16 pt-14">
    <SEO
      title="Interns"
      description="Meet the Anoneurx interns — the next generation of engineers, researchers and open source contributors."
      path="/intern"
    />
    <header className="space-y-4">
      <h1 className="text-5xl tracking-tight sm:text-6xl">Interns</h1>
      <p className="max-w-[52ch] text-xl leading-relaxed">The people who have trained and worked with Anoneurx, and what they built.</p>
    </header>

    <section aria-label="All interns" className="space-y-16">
      {internProfiles.map((person) => (
        <article key={person.internId} className="grid gap-8 sm:grid-cols-[14rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
          <img src={person.photo} alt={person.name} loading="lazy" className="aspect-square w-full max-w-xs rounded-2xl object-cover" />
          <div className="max-w-3xl space-y-5 self-center">
            <div>
              <h2 className="text-3xl">{person.name}</h2>
              <p className="text-lg text-primary">{person.department}, {person.batch} ({person.status.toLowerCase()})</p>
            </div>
            <p className="text-lg leading-relaxed">{person.bio}</p>
            <p className="text-[#bcb9cb]">{[person.university, person.location].filter(Boolean).join(", ")}</p>
            <Link to={`/intern/${person.internId}`} className={quietLink}>Read the full profile</Link>
          </div>
        </article>
      ))}
    </section>
  </Page>
);

export default InternList;

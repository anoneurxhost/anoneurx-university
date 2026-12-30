import { Navigate, useParams } from "react-router-dom";
import SEO from "@/components/SEO";
import BreadcrumbTrail from "@/components/site/BreadcrumbTrail";
import Page, { Section, primaryButton, quietLink } from "@/components/site/Page";
import { facultyDirectory, type FacultyRecord } from "@/data/faculty";
import { canonicalUrl } from "@/lib/site";
import { slugify } from "@/lib/utils";

const FacultyProfile = () => {
  const { department, name } = useParams<{ department: string; name: string }>();
  const person: FacultyRecord | undefined = facultyDirectory.find(
    (f) => slugify(f.department) === department && slugify(f.name) === name,
  );

  if (!person) {
    return <Navigate to="/faculty" replace />;
  }

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: person.name,
      jobTitle: `${person.position}, ${person.department}`,
      worksFor: { "@type": "Organization", name: "Anoneurx University", url: "https://anoneurx.com" },
      affiliation: { "@type": "EducationalOrganization", name: "Anoneurx University" },
      alternateName: `${person.name} — Anoneurx University`,
      description: person.bio,
      image: person.photo,
      email: person.email,
      url: canonicalUrl(`/faculty/${department}/${name}`),
      alumniOf: person.education?.map((e) => ({ "@type": "EducationalOrganization", name: e.school })),
      sameAs: [person.scholar, person.orcid].filter(Boolean),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "University", item: canonicalUrl("/university") },
        { "@type": "ListItem", position: 2, name: "Faculty", item: canonicalUrl("/faculty") },
        { "@type": "ListItem", position: 3, name: person.name, item: canonicalUrl(`/faculty/${department}/${name}`) },
      ],
    },
  ];

  return (
    <Page className="space-y-16 pt-10">
      <SEO
        title={`${person.name} — Anoneurx University Faculty (${person.department})`}
        description={`${person.name} — ${person.position} in ${person.department} at Anoneurx University. ${person.bio.slice(0, 140)}`}
        path={`/faculty/${department}/${name}`}
        image={person.photo}
        jsonLd={jsonLd}
      />
      <header className="space-y-8">
        <BreadcrumbTrail items={[{ name: "Professors", to: "/faculty" }, { name: person.name }]} />
        <div className="grid gap-8 sm:grid-cols-[14rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
          <img src={person.photo} alt={person.name} className="aspect-square w-full max-w-xs rounded-2xl object-cover" />
          <div className="max-w-3xl space-y-5 self-center">
            <h1 className="text-4xl tracking-tight sm:text-6xl">{person.name}</h1>
            <p className="text-xl text-primary">{person.position}, {person.department}</p>
            <p className="text-lg leading-relaxed">{person.bio}</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              {person.email && <a href={`mailto:${person.email}`} className={primaryButton}>Send an email</a>}
              {person.scholar && <a href={person.scholar} target="_blank" rel="noreferrer" className={quietLink}>Google Scholar</a>}
              {person.orcid && <a href={person.orcid} target="_blank" rel="noreferrer" className={quietLink}>ORCID</a>}
            </div>
          </div>
        </div>
      </header>

      <Section title="Research interests">
        <ul className="grid gap-x-12 gap-y-2 text-lg sm:grid-cols-2">
          {person.researchInterests.map((interest) => <li key={interest}>{interest}</li>)}
        </ul>
      </Section>

      <Section title="Selected publications">
        <ul className="space-y-6">
          {person.publications.map(({ title, venue, year }) => (
            <li key={title}>
              <p className="text-lg font-medium text-white">{title}</p>
              <p className="text-[#bcb9cb]">{venue}, {year}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Education">
        <ul className="space-y-6">
          {person.education.map(({ degree, school, period }) => (
            <li key={degree}>
              <p className="text-lg font-medium text-white">{degree}</p>
              <p className="text-[#bcb9cb]">{school}, {period}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Office">
        <p className="text-lg">{person.office || "By appointment"}</p>
        {person.officeHours && <p className="text-[#bcb9cb]">Office hours: {person.officeHours}</p>}
      </Section>
    </Page>
  );
};

export default FacultyProfile;

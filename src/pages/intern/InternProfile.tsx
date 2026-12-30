import { Navigate, useParams } from "react-router-dom";
import SEO from "@/components/SEO";
import BreadcrumbTrail from "@/components/site/BreadcrumbTrail";
import Page, { Section, primaryButton, quietLink } from "@/components/site/Page";
import { internProfiles } from "@/data/internProfiles";
import { canonicalUrl } from "@/lib/site";
import { slugify } from "@/lib/utils";

const InternProfile = () => {
  const { department, name, internId } = useParams<{
    department?: string;
    name?: string;
    internId?: string;
  }>();

  const person = internId
    ? internProfiles.find((p) => p.internId.toLowerCase() === internId.toLowerCase())
    : internProfiles.find(
        (p) => slugify(p.department) === department && slugify(p.name) === name,
      );

  if (!person) return <Navigate to="/intern" replace />;

  if (!internId) return <Navigate to={`/intern/${person.internId}`} replace />;

  const path = `/intern/${person.internId}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: person.name,
      identifier: person.internId.toUpperCase(),
      jobTitle: `Intern, ${person.department}`,
      worksFor: { "@type": "Organization", name: "Anoneurx", url: "https://anoneurx.com" },
      alternateName: `${person.name} — Anoneurx`,
      description: person.bio,
      image: person.photo,
      email: person.email,
      url: canonicalUrl(path),
      alumniOf: person.university ? { "@type": "EducationalOrganization", name: person.university } : undefined,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Interns", item: canonicalUrl("/intern") },
        { "@type": "ListItem", position: 2, name: person.name, item: canonicalUrl(path) },
      ],
    },
  ];

  const { openSource } = person;

  return (
    <Page className="space-y-16 pt-10">
      <SEO
        title={`${person.name} — Anoneurx ${person.department} Intern`}
        description={`Anoneurx ${person.department} intern ${person.name} (${person.internId.toUpperCase()}). ${person.bio.slice(0, 120)}`}
        path={path}
        image={person.photo}
        jsonLd={jsonLd}
      />
      <header className="space-y-8">
        <BreadcrumbTrail items={[{ name: "Interns", to: "/intern" }, { name: person.name }]} />
        <div className="grid gap-8 sm:grid-cols-[14rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
          <img src={person.photo} alt={person.name} className="aspect-square w-full max-w-xs rounded-2xl object-cover" />
          <div className="max-w-3xl space-y-5 self-center">
            <h1 className="text-4xl tracking-tight sm:text-6xl">{person.name}</h1>
            <p className="text-xl text-primary">{person.department} intern, {person.batch} ({person.status.toLowerCase()})</p>
            <p className="text-lg leading-relaxed">{person.bio}</p>
            <p className="text-[#bcb9cb]">{[person.university, person.location].filter(Boolean).join(", ")}</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              {person.email && <a href={`mailto:${person.email}`} className={primaryButton}>Send an email</a>}
              {person.github && <a href={person.github} target="_blank" rel="noopener noreferrer" className={quietLink}>GitHub</a>}
            </div>
          </div>
        </div>
      </header>

      <Section title="Internship">
        <ul className="space-y-6">
          {person.history.map(({ role, department: team, duration, mentor }) => (
            <li key={role + duration}>
              <p className="text-lg font-medium text-white">{role}</p>
              <p className="text-[#bcb9cb]">{team}, {duration}</p>
              <p className="text-[#bcb9cb]">Mentor: {mentor}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Open source work">
        <dl className="grid gap-x-12 gap-y-5 sm:grid-cols-2">
          {[
            ["Status", openSource.status],
            ["Pull requests", String(openSource.pullRequests)],
            ["Worked on", openSource.collaborations.join(", ")],
            ["Organizations", openSource.organizations.join(", ")],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-[#bcb9cb]">{label}</dt>
              <dd className="text-lg text-white">{value}</dd>
            </div>
          ))}
        </dl>
        <ol className="mt-10 divide-y divide-[#dddce6]/15">
          {openSource.timeline.map(({ date, org, pr, title, url }) => (
            <li key={date + title} className="grid gap-x-6 py-3 sm:grid-cols-[8rem_minmax(0,1fr)]">
              <time dateTime={date} className="tabular-nums text-[#bcb9cb]">{date}</time>
              <span>
                {url ? <a href={url} target="_blank" rel="noopener noreferrer" className={quietLink}>{title}</a> : title}
                <span className="text-[#bcb9cb]"> ({[org, pr].filter((part) => part && part !== "-").join(" ")})</span>
              </span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Certificates and badges">
        <ul className="space-y-4">
          {person.certifications.map(({ title, issuer, date }) => (
            <li key={title + date}>
              <p className="text-lg font-medium text-white">{title}</p>
              <p className="text-[#bcb9cb]">Issued by {issuer}, {date}</p>
            </li>
          ))}
          {person.badges.map((badge) => <li key={badge} className="text-lg">{badge}</li>)}
        </ul>
      </Section>
    </Page>
  );
};

export default InternProfile;

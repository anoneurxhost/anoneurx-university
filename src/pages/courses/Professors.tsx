import FacultyIntro from "@/components/FacultyIntro";
import SEO from "@/components/SEO";
import Page from "@/components/site/Page";
import { facultyDirectory } from "@/data/faculty";

const POSITION_ORDER = ["HOD", "Professor", "Associate Professor", "Assistant Professor", "Lecturer", "Research Fellow"];
const people = [...facultyDirectory].sort((a, b) => POSITION_ORDER.indexOf(a.position) - POSITION_ORDER.indexOf(b.position));

const Professors = () => (
  <Page className="space-y-16 pt-14">
    <SEO title="Faculty" description="Meet the professors and researchers of Anoneurx University." path="/faculty" />
    <header className="space-y-4">
      <h1 className="text-5xl tracking-tight sm:text-6xl">Professors</h1>
      <p className="max-w-[52ch] text-xl leading-relaxed">The people who teach and do research at Anoneurx University.</p>
    </header>
    <section className="space-y-16">
      <h2 className="sr-only">All professors</h2>
      {people.map((person) => <FacultyIntro key={person.name} person={person} />)}
    </section>
  </Page>
);

export default Professors;

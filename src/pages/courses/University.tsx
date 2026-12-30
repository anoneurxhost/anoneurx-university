import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CodeBlock from "@/components/blood/CodeBlock";
import { ChalkDrawing, OrbitDrawing, type DrawingName } from "@/components/ChalkDrawing";
import FacultyIntro from "@/components/FacultyIntro";
import Page, { primaryButton, quietLink } from "@/components/site/Page";
import images from "@/constants/images";
import { courses } from "@/data/courses";
import { facultyDirectory } from "@/data/faculty";
import fizzbuzz from "../../../content/blood/practice/fizzbuzz.blood?raw";

const programmes: { title: string; category: string; drawing: DrawingName; text: string }[] = [
  { title: "Artificial Intelligence", category: "AI", drawing: "network", text: "Deep learning, natural language processing, computer vision and intelligent systems." },
  { title: "Robotics & Automation", category: "Robotics", drawing: "arm", text: "Kinematics, control and autonomous systems, in simulation and on hardware." },
  { title: "Space Technology", category: "Space Tech", drawing: "dish", text: "Satellite systems, orbital mechanics, aerospace engineering and ground stations." },
  { title: "Distributed Systems", category: "Blockchain", drawing: "consensus", text: "Consensus, smart contracts and peer-to-peer networks, from design to analysis." },
];

/** The solution part of the file, without its markers. */
const sample = fizzbuzz.match(/\/\/#solution\n([\s\S]*?)\n\/\/#end/)?.[1] ?? "";

const University = () => (
  <Page className="space-y-28 lg:space-y-36">
    <header className="grid items-center gap-12 pt-14 lg:min-h-[calc(100vh-76px)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16 lg:py-10">
      <div className="space-y-8">
        <h1 className="text-balance text-5xl leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl">Learn how engineered systems really work</h1>
        <p className="max-w-[48ch] text-xl leading-relaxed">
          Anoneurx University teaches artificial intelligence, robotics, space technology and distributed systems, with material written by the teams who build them.
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
          <Link to="/courses" className={primaryButton}>Browse courses <ArrowRight className="h-4 w-4" /></Link>
          <Link to="/courses/blood-language" className={quietLink}>Start the free Blood course</Link>
        </div>
      </div>
      <OrbitDrawing className="mx-auto w-full max-w-md lg:max-h-[calc(100vh-130px)] lg:max-w-none" />
    </header>

    <section className="space-y-12">
      <h2 className="text-4xl sm:text-5xl">Four programmes</h2>
      <div className="grid gap-px overflow-hidden rounded-2xl border border-[#2d2a48] bg-[#2d2a48] md:grid-cols-2">
        {programmes.map(({ title, category, drawing, text }) => (
          <article key={title} className="grid content-start gap-6 bg-[#100e24] p-6 sm:p-9 xl:grid-cols-[15rem_minmax(0,1fr)] xl:gap-9">
            <ChalkDrawing name={drawing} className="w-full max-w-[15rem]" />
            <div className="space-y-4">
              <h3 className="text-2xl">{title}</h3>
              <p>{text}</p>
              <ul className="space-y-1.5">
                {courses.filter((course) => course.category === category && !course.soon).map((course) => (
                  <li key={course.id}><Link to={`/courses/${course.id}`} className="text-primary underline-offset-4 hover:underline">{course.title}</Link></li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <p className="max-w-[60ch] text-lg">
        There are also courses in cybersecurity, data science, cloud, operating systems and quantum computing. <Link to="/courses" className={quietLink}>See all courses</Link>
      </p>
    </section>

    <section className="relative grid items-center gap-10 overflow-hidden rounded-2xl bg-[#170b0e] p-6 sm:p-12 lg:grid-cols-2 lg:gap-16 xl:p-16">
      <img src={images.blood} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="relative space-y-6">
        <h2 className="text-balance text-4xl sm:text-5xl">Learn the Blood programming language</h2>
        <p className="max-w-[50ch] text-lg leading-relaxed">
          A complete course you can start now, free and without an account. Go from your first line to a full program, then test yourself with practice problems and solutions.
        </p>
        <Link to="/courses/blood-language" className="inline-flex items-center gap-2 rounded-lg bg-[#c22a36] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#a3202c]">Open the course <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <div className="relative min-w-0"><CodeBlock files={[{ title: "fizzbuzz.blood", code: sample, lang: "blood" }]} /></div>
    </section>

    <section className="space-y-12">
      <h2 className="text-4xl sm:text-5xl">Faculty</h2>
      {facultyDirectory.map((person) => <FacultyIntro key={person.name} person={person} />)}
    </section>

    <section className="grid gap-8 border-t border-[#dddce6]/25 pt-14 lg:grid-cols-2 lg:gap-16">
      <h2 className="text-balance text-4xl sm:text-5xl">Applying to study with us</h2>
      <div className="space-y-6">
        <p className="max-w-[56ch] text-lg leading-relaxed">
          Applications for taught groups have not opened yet. We will publish the date of the first intake here. Until then, you can read every course outline and take the Blood course.
        </p>
        <Link to="/university/contact" className={quietLink}>Contact the university</Link>
      </div>
    </section>
  </Page>
);

export default University;

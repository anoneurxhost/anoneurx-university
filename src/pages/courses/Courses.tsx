import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import bloodImage from "@/assets/courses/blood-language.svg";
import { ChalkDrawing } from "@/components/ChalkDrawing";
import CourseComparison from "@/components/courses/CourseComparison";
import PageTransition from "@/components/PageTransition";
import { categories, courses, type Course } from "@/data/courses";

const FEATURED = "blood-language";
const MAX_COMPARE = 3;

const CourseCard = ({ course, comparing, full, onCompare }: { course: Course; comparing: boolean; full: boolean; onCompare: () => void }) => (
  <article className={`group relative flex flex-col overflow-hidden rounded-xl border bg-white/[0.035] transition-colors ${comparing ? "border-primary" : "border-[#dddce6]/15"} ${course.soon ? "" : "hover:border-[#dddce6]/50 hover:bg-white/[0.06]"}`}>
    <ChalkDrawing name={course.drawing} className={`mx-auto w-full max-w-[19rem] px-5 pt-6 transition-opacity duration-300 ${course.soon ? "opacity-40" : "opacity-85 group-focus-within:opacity-100 group-hover:opacity-100"}`} />
    <div className="flex flex-1 flex-col gap-2 p-5">
      <h2 className="text-xl leading-snug">
        {/* The link covers the card; the compare button sits above it. */}
        {course.soon ? course.title : <Link to={`/courses/${course.id}`} className="after:absolute after:inset-0">{course.title}</Link>}
      </h2>
      <p className="text-[15px] text-[#bcb9cb]">{course.category}, {course.level.toLowerCase()}</p>
      <p className="text-[15px] text-[#bcb9cb]">{[course.duration.toLowerCase(), course.instructor].filter(Boolean).join(" with ")}</p>
      <div className="mt-auto pt-3">
        {course.soon ? (
          <p className="py-2 text-[15px] font-medium text-primary">Outline not published yet</p>
        ) : (
          <button
            type="button"
            aria-pressed={comparing}
            aria-label={`Compare ${course.title}`}
            disabled={full && !comparing}
            onClick={onCompare}
            className={`relative rounded-lg border px-4 py-2 text-sm font-medium transition-colors disabled:opacity-40 ${comparing ? "border-[#e4e3ea] bg-[#e4e3ea] text-primary-foreground" : "border-[#dddce6]/30 text-white hover:border-white"}`}
          >
            {comparing ? "Added" : "Compare"}
          </button>
        )}
      </div>
    </div>
  </article>
);

const Courses = () => {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  // The subject is in the address, so a filtered list can be shared.
  const asked = params.get("subject");
  const subject = asked && categories.includes(asked) ? asked : "All";
  const choose = (name: string) => setParams(name === "All" ? {} : { subject: name }, { replace: true });

  // On phones the subjects are one scrolling row: keep the chosen one in view.
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const chosen = row.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (row.current && chosen) row.current.scrollLeft = chosen.offsetLeft - (row.current.clientWidth - chosen.offsetWidth) / 2;
  }, [subject]);

  const words = query.trim().toLowerCase();
  const found = courses
    .filter((course) => subject === "All" || course.category === subject)
    .filter((course) => `${course.title} ${course.category} ${course.instructor ?? ""}`.toLowerCase().includes(words))
    .sort((a, b) => Number(a.soon ?? false) - Number(b.soon ?? false));
  const featured = subject === "All" && !words ? courses.find(({ id }) => id === FEATURED) : undefined;
  const list = featured ? found.filter((course) => course !== featured) : found;

  const toggle = (id: string) =>
    setSelected((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : ids.length < MAX_COMPARE ? [...ids, id] : ids));

  return (
    <PageTransition>
      <div className="bl-light mx-auto min-h-screen max-w-[1560px] space-y-10 px-5 pb-24 pt-14 text-[#e3e2ea] sm:px-8 [&_h1]:text-white [&_h2]:text-white">
        <header className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl tracking-tight sm:text-6xl">Courses</h1>
            <p className="max-w-[52ch] text-xl leading-relaxed">Read what each course teaches, compare up to three, and start with one that is complete.</p>
          </div>
          <label className="relative block w-full sm:w-96">
            <span className="sr-only">Search courses</span>
            <Search aria-hidden className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#bcb9cb]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, subject or teacher"
              className="w-full rounded-lg border border-[#dddce6]/30 bg-black/25 py-3.5 pl-12 pr-4 text-base text-white placeholder:text-[#a9a6ba]"
            />
          </label>
        </header>

        <div role="group" aria-label="Subject" ref={row} className="scroll-row -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {["All", ...categories].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === subject}
              onClick={() => choose(name)}
              className={`shrink-0 whitespace-nowrap rounded-lg px-4 py-2.5 text-[15px] font-medium transition-colors ${name === subject ? "bg-[#e4e3ea] text-primary-foreground" : "bg-white/[0.07] text-[#e3e2ea] hover:bg-white/[0.14]"}`}
            >
              {name}
            </button>
          ))}
        </div>

        {featured && (
          <article className="group relative grid overflow-hidden rounded-2xl bg-[#1a0b10] lg:grid-cols-2">
            <div className="space-y-5 self-center p-7 sm:p-12">
              <h2 className="text-balance text-3xl sm:text-4xl"><Link to={`/courses/${featured.id}`} className="after:absolute after:inset-0">{featured.title}</Link></h2>
              <p className="max-w-[46ch] text-lg leading-relaxed">Our first complete course: lessons, tested code, a full project and practice problems. It is free, and you don't need an account.</p>
              <span className="inline-flex items-center gap-2 rounded-lg bg-[#c22a36] px-6 py-3.5 font-semibold text-white transition-colors group-hover:bg-[#a3202c]">Start learning <ArrowRight className="h-4 w-4" /></span>
            </div>
            <img src={bloodImage} alt="" width={800} height={512} className="h-full max-h-80 w-full object-contain lg:max-h-none" />
          </article>
        )}

        <p role="status" className={words || subject !== "All" ? "text-[15px] text-[#bcb9cb]" : "sr-only"}>
          {found.length === 0 ? "No courses match. Try another word or subject." : `${found.length} ${found.length === 1 ? "course" : "courses"}`}
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((course) => (
            <CourseCard key={course.id} course={course} comparing={selected.includes(course.id)} full={selected.length >= MAX_COMPARE} onCompare={() => toggle(course.id)} />
          ))}
        </div>
      </div>

      <CourseComparison courses={courses} selected={selected} onToggle={toggle} onClear={() => setSelected([])} />
    </PageTransition>
  );
};

export default Courses;

import { useEffect, useState } from "react";
import { Link, Navigate, useNavigationType, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import CodeBlock from "@/components/blood/CodeBlock";
import SEO from "@/components/SEO";
import { canonicalUrl } from "@/lib/site";
import { shareImage } from "@/data/courses";
import { BLOOD_REPO, BLOOD_VERSION, bloodCourse, chapters, problems, turns, type Block, type Problem, type Turn } from "@/data/bloodCourse";

const HOME = "/courses/blood-language";
const PRACTICE = { id: "practice", title: "Practice problems", summary: `${problems.length} problems with tests, hints and solutions.` };
const pages = [...chapters.map(({ id, title, summary }) => ({ id, title, summary })), PRACTICE];
const pathOf = (id: string) => `${HOME}/${id}`;

/** The chapters a reader has finished, kept in this browser. */
const DONE_KEY = "blood-course-done";
const readDone = (): string[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(DONE_KEY) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};
const useDone = () => {
  const [done, setDone] = useState(readDone);
  const finish = (id: string) => {
    if (done.includes(id)) return;
    const next = [...done, id];
    setDone(next);
    try {
      localStorage.setItem(DONE_KEY, JSON.stringify(next));
    } catch {
      // Storage is off: progress lasts until the page closes.
    }
  };
  return { done, finish };
};

/** Shows `code` between backticks in a code font. */
const Rich = ({ text }: { text: string }) => (
  <>
    {text.split("`").map((part, i) =>
      i % 2 ? <code key={i} className="rounded bg-[#3a1c24] px-1.5 py-0.5 font-['JetBrains_Mono',monospace] text-[0.86em] text-[#ffd9d3] [font-variant-ligatures:none]">{part}</code> : part,
    )}
  </>
);

type Figure = Extract<Block, { kind: "code" | "table" }>;
type Prose = Exclude<Block, Figure>;
/** Either a figure beside the text that introduces it, or text on its own. */
type Row = { prose: Prose[]; figure?: Figure };

const toRows = (blocks: Block[]): Row[] => {
  const rows: Row[] = [];
  let prose: Prose[] = [];
  const flush = () => {
    if (prose.length) rows.push({ prose });
    prose = [];
  };
  for (const block of blocks) {
    if (block.kind === "code" || block.kind === "table") {
      const last = prose[prose.length - 1];
      const intro = last?.kind === "text" ? [last] : [];
      if (intro.length) prose = prose.slice(0, -1);
      flush();
      rows.push({ prose: intro, figure: block });
    } else prose.push(block);
  }
  flush();
  return rows;
};

const ProseView = ({ block }: { block: Prose }) => {
  if (block.kind === "list") {
    return (
      <ul className="max-w-[68ch] list-disc space-y-2.5 pl-5 text-[17px] leading-relaxed marker:text-[#ff6f64]">
        {block.items.map((item) => <li key={item}><Rich text={item} /></li>)}
      </ul>
    );
  }
  return (
    <p className={`max-w-[68ch] text-[17px] ${block.kind === "note" ? "rounded-xl bg-[#3b2415] px-5 py-4 text-[#ffe3bf]" : ""}`}>
      <Rich text={block.text} />
    </p>
  );
};

const FigureView = ({ figure }: { figure: Figure }) =>
  figure.kind === "code" ? (
    <CodeBlock files={[figure]} />
  ) : (
    <div className="overflow-x-auto rounded-xl border border-[#4a2830] bg-[#0f0608]">
      <table className="w-full text-left text-[15px]">
        <thead className="bg-[#24121a]">
          <tr>{figure.head.map((cell) => <th key={cell} scope="col" className="px-5 py-3 font-medium text-[#e2cfce]">{cell}</th>)}</tr>
        </thead>
        <tbody>
          {figure.rows.map((row) => (
            <tr key={row[0]} className="border-t border-[#331a21]">
              {row.map((cell, i) => <td key={i} className="px-5 py-3 align-top leading-relaxed"><Rich text={cell} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

/** Text on the left, code on the right. The text stays in view while a long example scrolls. */
const Split = ({ side, children }: { side: React.ReactNode; children: React.ReactNode }) => (
  <section className="grid gap-5 xl:grid-cols-[minmax(0,5fr)_minmax(0,9fr)] xl:gap-10">
    <div><div className="space-y-3 xl:sticky xl:top-28">{side}</div></div>
    <div className="min-w-0">{children}</div>
  </section>
);

const ChapterView = ({ blocks }: { blocks: Block[] }) => (
  <>
    {toRows(blocks).map(({ prose, figure }, i) =>
      figure ? (
        <Split key={i} side={<><h2 className="text-xl sm:text-2xl">{figure.title}</h2>{prose.map((block, j) => <ProseView key={j} block={block} />)}</>}>
          <FigureView figure={figure} />
        </Split>
      ) : (
        <section key={i} className="space-y-4">{prose.map((block, j) => <ProseView key={j} block={block} />)}</section>
      ),
    )}
  </>
);

const Hint = ({ text }: { text: string }) => (
  <details>
    <summary className="w-fit cursor-pointer py-1 font-medium text-[#ff9d94] hover:text-white">Show a hint</summary>
    <p className="mt-1 max-w-[68ch]"><Rich text={text} /></p>
  </details>
);

/** The exercise that closes a chapter. */
const TurnView = ({ turn }: { turn: Turn }) => (
  <div className="rounded-2xl border border-[#a3202c] bg-[#25090f] p-5 sm:p-8">
    <Split
      side={
        <>
          <h2 className="text-2xl sm:text-3xl">Your turn</h2>
          <p className="max-w-[68ch] text-[17px]"><Rich text={turn.task} /></p>
          <Hint text={turn.hint} />
        </>
      }
    >
      <CodeBlock files={[{ ...turn.start, lang: "blood" }, { title: "Solution", code: turn.solution, lang: "blood" }]} />
    </Split>
  </div>
);

const LEVEL_COLOR: Record<Problem["level"], string> = { Easy: "text-[#8ed1c6]", Medium: "text-[#f0c987]", Hard: "text-[#ff8b80]" };

const PracticeView = () => (
  <>
    <p className="max-w-[68ch] text-[17px]">
      <Rich text="Make a project with `blood new practice`, paste a problem's tests into `main.blood`, and write code until `blood test` passes. Try each one before you open its solution." />
    </p>
    {problems.map((problem, i) => (
      <Split
        key={problem.id}
        side={
          <>
            <h2 className="text-xl sm:text-2xl">{i + 1}. {problem.title}</h2>
            <p className={`text-sm font-medium ${LEVEL_COLOR[problem.level]}`}>{problem.level}</p>
            <p className="max-w-[68ch] text-[17px]"><Rich text={problem.task} /></p>
            <Hint text={problem.hint} />
          </>
        }
      >
        <CodeBlock files={[{ title: "Tests", code: problem.tests, lang: "blood" }, { title: "Solution", code: problem.solution, lang: "blood" }]} />
      </Split>
    ))}
  </>
);

const Contents = ({ current, done }: { current: string; done: string[] }) => (
  <ol>
    {pages.map(({ id, title }, i) => (
      <li key={id}>
        <Link
          to={pathOf(id)}
          aria-current={id === current ? "page" : undefined}
          className={`flex items-baseline gap-3 rounded-lg px-3 py-2 text-[15px] leading-snug transition-colors ${id === current ? "bg-[#a3202c] font-medium text-white" : "text-[#d9c5c4] hover:bg-[#2c151b] hover:text-white"}`}
        >
          <span className="w-5 shrink-0 text-right tabular-nums opacity-80">
            {done.includes(id) && id !== current ? <Check aria-label="Finished" className="inline h-4 w-4 text-[#8ed1c6]" /> : i + 1}
          </span>
          {title}
        </Link>
      </li>
    ))}
  </ol>
);

const Reader = ({ index, done, finish }: { index: number; done: string[]; finish: (id: string) => void }) => {
  const page = pages[index];
  const previous = pages[index - 1];
  const next = pages[index + 1];
  const chapter = chapters[index];

  return (
    <div className="grid gap-10 lg:grid-cols-[15.5rem_minmax(0,1fr)] xl:gap-14">
      <SEO title={`Blood: ${page.title}`} description={`${page.summary} Chapter ${index + 1} of the Blood programming course.`} path={pathOf(page.id)} image={shareImage("blood-language")} type="article" jsonLd={{
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: `Blood: ${page.title}`,
        description: page.summary,
        url: canonicalUrl(pathOf(page.id)),
        inLanguage: "en",
        learningResourceType: "Lesson",
        educationalLevel: "Beginner",
        isAccessibleForFree: true,
        isPartOf: { "@type": "Course", name: bloodCourse.title, description: bloodCourse.description, url: canonicalUrl(HOME) },
      }} />

      <aside className="hidden lg:block">
        <nav aria-label="Chapters" className="sticky top-[76px] max-h-[calc(100vh-76px)] overflow-y-auto py-8">
          <Link to={HOME} className="mb-4 flex items-center gap-2 px-3 font-semibold text-white hover:text-[#ff9d94]"><ArrowLeft className="h-4 w-4" /> Blood course</Link>
          <Contents current={page.id} done={done} />
        </nav>
      </aside>

      <article className="min-w-0 space-y-14 py-8 lg:py-10">
        <header className="space-y-4">
          <details key={page.id} className="rounded-xl border border-[#4a2830] bg-[#1d0e13] p-2 lg:hidden">
            <summary className="cursor-pointer px-2 py-1.5 font-medium">Chapter {index + 1} of {pages.length}</summary>
            <nav aria-label="Chapters" className="mt-2">
              <Link to={HOME} className="block px-3 py-2 text-[15px] text-[#d9c5c4]">Course overview</Link>
              <Contents current={page.id} done={done} />
            </nav>
          </details>
          <h1 className="text-balance text-4xl sm:text-5xl">{page.title}</h1>
          <p className="text-xl text-[#d9c5c4]">{page.summary}</p>
        </header>

        {chapter ? <ChapterView key={page.id} blocks={chapter.blocks} /> : <PracticeView />}
        {turns[page.id] && <TurnView key={`${page.id}-turn`} turn={turns[page.id]} />}

        <nav aria-label="Next and previous chapter" className="flex flex-wrap items-center justify-between gap-4 border-t border-[#4a2830] pt-8">
          {previous ? (
            <Link to={pathOf(previous.id)} className="flex items-center gap-2 py-3 text-[#d9c5c4] hover:text-white"><ArrowLeft className="h-4 w-4" /> {previous.title}</Link>
          ) : <span />}
          <Link
            to={next ? pathOf(next.id) : HOME}
            onClick={() => finish(page.id)}
            className="flex items-center gap-2 rounded-lg bg-[#c22a36] px-5 py-3 font-medium text-white transition-colors hover:bg-[#a3202c]"
          >
            {next ? <>Next: {next.title} <ArrowRight className="h-4 w-4" /></> : <>Finish the course <Check className="h-4 w-4" /></>}
          </Link>
        </nav>
      </article>
    </div>
  );
};

const Overview = ({ done }: { done: string[] }) => {
  const finished = pages.filter(({ id }) => done.includes(id)).length;
  const next = pages.find(({ id }) => !done.includes(id)) ?? pages[0];

  return (
    <div className="space-y-20 py-10 lg:py-16">
      <header className="grid items-center gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:gap-16">
        <div className="space-y-6">
          <Link to="/courses" className="flex w-fit items-center gap-2 text-[#d9c5c4] hover:text-white"><ArrowLeft className="h-4 w-4" /> All courses</Link>
          <h1 className="text-balance text-4xl sm:text-6xl">Learn the Blood language</h1>
          <p className="max-w-[52ch] text-xl leading-relaxed text-[#e2cfce]">
            Go from your first line to a complete program. Each chapter explains one idea next to code you can copy and run, and ends with an exercise.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to={pathOf(next.id)} className="flex items-center gap-2 rounded-lg bg-[#c22a36] px-6 py-3.5 font-medium text-white transition-colors hover:bg-[#a3202c]">
              {finished === 0 ? "Start chapter 1" : finished === pages.length ? "Read it again" : `Continue: ${next.title}`} <ArrowRight className="h-4 w-4" />
            </Link>
            {finished > 0 && <p className="text-[#d9c5c4]">{finished} of {pages.length} finished</p>}
          </div>
          <p className="text-[15px] text-[#d9c5c4]">
            Free, for beginners. Tested with Blood {BLOOD_VERSION}, an early version that still changes.{" "}
            <a href={BLOOD_REPO} target="_blank" rel="noreferrer" className="text-[#ff9d94] underline underline-offset-4 hover:text-white">Blood on GitHub</a>
          </p>
        </div>
        <div className="min-w-0"><CodeBlock files={[{ title: "main.blood", code: bloodCourse.sample, lang: "blood" }]} /></div>
      </header>

      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl">Chapters</h2>
        <ol className="grid gap-x-16 md:grid-flow-col md:grid-cols-2 md:grid-rows-8">
          {pages.map(({ id, title, summary }, i) => (
            <li key={id} className="border-t border-[#4a2830]">
              <Link to={pathOf(id)} className="group flex gap-5 py-4">
                <span className="w-6 shrink-0 pt-px text-right text-lg tabular-nums text-[#ff8b80]">
                  {done.includes(id) ? <Check aria-label="Finished" className="ml-auto mt-1 h-5 w-5 text-[#8ed1c6]" /> : i + 1}
                </span>
                <span>
                  <span className="block text-lg font-medium text-white group-hover:text-[#ff9d94]">{title}</span>
                  <span className="block text-[15px] text-[#d9c5c4]">{summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};

const BloodCourse = () => {
  const { chapterId } = useParams<{ chapterId: string }>();
  const { done, finish } = useDone();
  const navigation = useNavigationType();
  const index = pages.findIndex(({ id }) => id === chapterId);

  // Start each chapter at the top, but let the back button return to the old position.
  useEffect(() => {
    if (navigation !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
  }, [chapterId, navigation]);

  if (chapterId && index < 0) return <Navigate to={HOME} replace />;

  return (
    <div className="bl-light mx-auto min-h-screen max-w-[1560px] px-5 text-[#f0e4e2] sm:px-8 [&_h1]:text-white [&_h2]:text-white">
      {chapterId ? <Reader index={index} done={done} finish={finish} /> : <Overview done={done} />}
    </div>
  );
};

export default BloodCourse;

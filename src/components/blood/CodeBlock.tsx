import { useState } from "react";
import { Check, Copy } from "lucide-react";

export interface CodeFile {
  title: string;
  code: string;
  lang: "blood" | "sh" | "text";
}

const KEYWORDS = new Set(
  ("all as assert break bundle catch const continue defer else ensures enum errdefer fail fails false fn for fork from if impl in is layer let linear loop " +
    "match move mut namespace needs priv provide pub race requires return scope service struct test trait true try type view where while").split(" "),
);

const TOKEN = /(\/\/.*)|("(?:\\.|\$\{[^}]*\}|[^"\\])*"|'(?:\\.|[^'\\])')|(@\w+)|\b(\d[\d_]*(?:\.\d+)?)\b|\b([A-Za-z_]\w*)\b/g;

/** Splits one line of Blood code into coloured pieces. */
const highlight = (line: string) => {
  const out: React.ReactNode[] = [];
  let at = 0;
  for (const m of line.matchAll(TOKEN)) {
    const [word, comment, string, attribute, number, name] = m;
    const color = comment ? "text-[#a78d8f]"
      : string ? "text-[#f0c987]"
      : attribute ? "text-[#d8aef0]"
      : number ? "text-[#d8aef0]"
      : KEYWORDS.has(name) ? "text-[#ff8b80]"
      : /^([A-Z]|(u|i)(8|16|32|64)$|f(32|64)$|str$|bool$)/.test(name) ? "text-[#8ed1c6]"
      : null;
    if (!color) continue;
    out.push(line.slice(at, m.index), <span key={m.index} className={color}>{word}</span>);
    at = m.index + word.length;
  }
  out.push(line.slice(at));
  return out;
};

/** A code panel. More than one file gives it tabs. */
const CodeBlock = ({ files }: { files: CodeFile[] }) => {
  const [open, setOpen] = useState(0);
  const [copied, setCopied] = useState(false);
  const { title, code, lang } = files[open];
  const lines = code.split("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // The browser refused access to the clipboard; the text can still be selected.
    }
  };

  return (
    <figure className="overflow-hidden rounded-xl border border-[#4a2830] bg-[#0f0608]">
      <figcaption className="flex min-h-11 items-stretch justify-between bg-[#24121a] pl-2 pr-1 text-sm">
        <div className="flex">
          {files.length === 1 ? (
            <span className="self-center px-3 font-medium text-[#e2cfce]">{title}</span>
          ) : files.map((file, i) => (
            <button
              key={file.title}
              type="button"
              aria-pressed={i === open}
              onClick={() => { setOpen(i); setCopied(false); }}
              className={`px-3 font-medium transition-colors ${i === open ? "bg-[#0f0608] text-white" : "text-[#c4adad] hover:text-white"}`}
            >
              {file.title}
            </button>
          ))}
        </div>
        <button type="button" onClick={copy} aria-label={`Copy ${title}`} className="flex items-center gap-1.5 px-3 text-[#c4adad] transition-colors hover:text-white">
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </figcaption>
      <pre tabIndex={0} aria-label={title} className="overflow-x-auto py-4 text-[13px] leading-[1.75] text-[#f4e9e6] [font-variant-ligatures:none]">
        <code className="block w-max min-w-full font-['JetBrains_Mono',monospace]">
          {lines.map((line, i) => (
            <span key={i} className="block pr-6">
              {lang === "blood" && (
                <span aria-hidden className="inline-block w-12 select-none pr-4 text-right text-[#80656a]">{i + 1}</span>
              )}
              <span className={lang === "blood" ? "" : "pl-5"}>{lang === "blood" ? highlight(line) : line}</span>
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
};

export default CodeBlock;

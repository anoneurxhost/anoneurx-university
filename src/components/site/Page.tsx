import type { ReactNode } from "react";
import PageTransition from "@/components/PageTransition";

/** Shared look of the university pages. Text inside takes its colour from here. */
export const primaryButton = "inline-flex items-center gap-2 rounded-lg bg-[#e4e3ea] px-6 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-white";
export const quietLink = "inline-flex items-center gap-2 font-medium text-white underline decoration-white/40 underline-offset-[6px] transition-colors hover:decoration-white";

const Page = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <PageTransition>
    <div className={`bl-light mx-auto max-w-[1560px] px-5 pb-12 text-[#e3e2ea] sm:px-8 [&_h1]:text-white [&_h2]:text-white [&_h3]:text-white ${className}`}>{children}</div>
  </PageTransition>
);

/** A titled part of a page: the heading on the left, its content on the right. */
export const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="grid gap-6 border-t border-[#dddce6]/25 pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
    <h2 className="text-2xl sm:text-3xl">{title}</h2>
    <div className="min-w-0">{children}</div>
  </section>
);

export default Page;

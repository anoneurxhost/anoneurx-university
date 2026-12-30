import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";

/** Copies `text`. The icon turns into a tick, and the label says what happened. */
const CopyButton = ({ text, label, onCopy, className = "" }: { text: string; label: string; onCopy?: () => void; className?: string }) => {
  const [state, setState] = useState<"ready" | "done" | "failed">("ready");

  useEffect(() => {
    if (state === "ready") return;
    const timer = setTimeout(() => setState("ready"), 2200);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
      onCopy?.();
    } catch {
      setState("failed");
    }
  };

  const Icon = state === "done" ? Check : Copy;
  return (
    <motion.button type="button" onClick={copy} whileTap={{ scale: 0.95 }} className={`inline-flex items-center gap-2.5 rounded-lg border border-[#dddce6]/30 px-5 py-3.5 font-medium text-white transition-colors hover:border-white hover:bg-white/[0.06] ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={state} initial={{ scale: 0.4, rotate: -35, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ type: "spring", stiffness: 420, damping: 22 }}>
          <Icon aria-hidden className={`h-[18px] w-[18px] ${state === "done" ? "text-primary" : ""}`} />
        </motion.span>
      </AnimatePresence>
      <span aria-live="polite">{state === "done" ? "Copied" : state === "failed" ? "Select the text to copy it" : label}</span>
    </motion.button>
  );
};

export default CopyButton;

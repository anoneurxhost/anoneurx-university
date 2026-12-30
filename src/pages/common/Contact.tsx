import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion, useAnimationControls } from "framer-motion";
import { Send } from "lucide-react";
import CopyButton from "@/components/contact/CopyButton";
import SignalDish from "@/components/contact/SignalDish";
import BreadcrumbTrail from "@/components/site/BreadcrumbTrail";
import Page, { primaryButton, quietLink } from "@/components/site/Page";
import { MODULE_SUPPORT } from "@/config/moduleSupport";

const { email, responseTime } = MODULE_SUPPORT["university-contact"];

const TOPICS = [
  { id: "admissions", title: "Admissions", text: "Intakes, requirements and scholarships", to: "admissions@anoneurx.com", subject: "Question about admissions" },
  { id: "courses", title: "Courses and accounts", text: "Course material, sign-in and email changes", to: "students@anoneurx.com", subject: "Question about a course" },
  { id: "records", title: "Records and certificates", text: "Transcripts, certificates and letters", to: "registrar@anoneurx.com", subject: "Request for records" },
  { id: "research", title: "Professors and research", text: "Reach a department or a research group", to: email, subject: "Question about research" },
  { id: "other", title: "Something else", text: "We will pass it to the right person", to: email, subject: "Question for the university" },
];

const field = "peer w-full resize-none bg-transparent py-2.5 text-lg text-white placeholder:text-[#a9a6ba] focus:outline-none focus-visible:outline-none";

/** The line under a field. It fills with the logo's colours while you type there. */
const FieldLine = () => (
  <span aria-hidden className="relative block h-0.5 bg-[#dddce6]/25 after:absolute after:inset-0 after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-[#ff4d78] after:via-[#e05bea] after:to-[#8f83ff] after:transition-transform after:duration-500 after:ease-out peer-focus:after:scale-x-100" />
);

/** Text that rolls over when it changes. */
const Rolling = ({ children }: { children: string }) => (
  <span className="relative block overflow-hidden">
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span key={children} className="block break-words" initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}>
        {children}
      </motion.span>
    </AnimatePresence>
  </span>
);

const Contact = () => {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [missing, setMissing] = useState(false);
  const [opened, setOpened] = useState(false);
  const [signals, setSignals] = useState(0);
  const messageBox = useRef<HTMLTextAreaElement>(null);
  const shake = useAnimationControls();

  const transmit = () => setSignals((count) => count + 1);
  const subject = name.trim() ? `${topic.subject}, from ${name.trim()}` : topic.subject;
  const body = [message.trim(), name.trim()].filter(Boolean).join("\n\n");

  const send = (event: FormEvent) => {
    event.preventDefault();
    if (!message.trim()) {
      setMissing(true);
      messageBox.current?.focus();
      shake.start({ x: [0, -7, 6, -4, 2, 0], transition: { duration: 0.35 } });
      return;
    }
    transmit();
    setOpened(true);
    window.location.href = `mailto:${topic.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
  };

  return (
    <MotionConfig reducedMotion="user">
      <Page className="space-y-14 pt-10 lg:space-y-20">
        <header className="space-y-8">
          <BreadcrumbTrail items={[{ name: "Contact" }]} />
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
            <div className="space-y-7">
              <h1 className="text-balance text-5xl leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl">Write to the university</h1>
              <p className="max-w-[46ch] text-xl leading-relaxed">Ask about admissions, courses, records or research. Choose a topic below and your message goes to the right people.</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href={`mailto:${email}`} onClick={transmit} className={`${quietLink} break-all text-xl`}>{email}</a>
                <CopyButton text={email} label="Copy address" onCopy={transmit} />
              </div>
              <p className="text-[#bcb9cb]">We reply {responseTime.toLowerCase()}.</p>
            </div>
            <SignalDish signals={signals} className="mx-auto w-full max-w-sm lg:max-w-xl" />
          </div>
        </header>

        <form onSubmit={send} noValidate className="grid gap-10 border-t border-[#dddce6]/25 pt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <fieldset className="min-w-0">
            <legend className="mb-5 text-2xl font-semibold text-white sm:text-3xl">What is it about?</legend>
            {TOPICS.map((item) => {
              const chosen = item === topic;
              return (
                <label key={item.id} className="group relative block cursor-pointer rounded-xl px-5 py-4 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary">
                  {chosen && <motion.span layoutId="chosen-topic" className="absolute inset-0 rounded-xl border border-[#dddce6]/40 bg-white/[0.08]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <input type="radio" name="topic" value={item.id} checked={chosen} onChange={() => { setTopic(item); setOpened(false); }} className="sr-only" />
                  <span className={`relative block transition-transform duration-300 ${chosen ? "translate-x-1.5" : "group-hover:translate-x-1.5"}`}>
                    <span className="block text-lg font-semibold text-white">{item.title}</span>
                    <span className="block text-[#bcb9cb]">{item.text}</span>
                  </span>
                </label>
              );
            })}
          </fieldset>

          <div className="min-w-0 self-start rounded-2xl border border-[#dddce6]/15 bg-white/[0.04] p-6 transition-colors focus-within:border-[#dddce6]/35 sm:p-9">
            <h2 className="mb-6 text-2xl sm:text-3xl">Your message</h2>
            <dl className="mb-7 grid grid-cols-[4rem_minmax(0,1fr)] gap-x-2 gap-y-2 text-base sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:text-lg">
              <dt className="text-[#bcb9cb]">To</dt>
              <dd className="font-medium text-primary"><Rolling>{topic.to}</Rolling></dd>
              <dt className="text-[#bcb9cb]">Subject</dt>
              <dd className="break-words text-white">{subject}</dd>
            </dl>
            <div className="space-y-6">
              <label className="block">
                <span className="font-medium text-white">Your name <span className="font-normal text-[#bcb9cb]">(optional)</span></span>
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} className={field} />
                <FieldLine />
              </label>
              <motion.div animate={shake}>
                <label className="block">
                  <span className="font-medium text-white">Message</span>
                  <textarea
                    ref={messageBox}
                    value={message}
                    onChange={(e) => { setMessage(e.target.value); setMissing(false); setOpened(false); }}
                    rows={5}
                    maxLength={1500}
                    aria-invalid={missing}
                    aria-describedby="message-help"
                    className={`${field} min-h-[9rem] [field-sizing:content]`}
                  />
                  <FieldLine />
                </label>
                <p id="message-help" className={`mt-2 text-[15px] ${missing ? "text-[#ff9db3]" : "text-[#bcb9cb]"}`}>
                  {missing ? "Write a message first." : message.length > 1300 ? `${1500 - message.length} characters left` : "Tell us which course or document it is about."}
                </p>
              </motion.div>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.button type="submit" whileTap={{ scale: 0.96 }} className={`${primaryButton} group`}>
                Open in your email app
                <Send aria-hidden className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:rotate-12" />
              </motion.button>
              {message.trim() && <CopyButton text={`To: ${topic.to}\nSubject: ${subject}\n\n${body}`} label="Copy message" />}
            </div>
            <p role="status" className="mt-5 text-[15px] text-[#bcb9cb]">
              {opened ? "Press send in your email app. If it didn't open, copy the message instead." : "This page doesn't send or save anything. You send the message from your own email."}
            </p>
          </div>
        </form>

        <nav aria-label="More help" className="flex flex-wrap gap-x-10 gap-y-4 border-t border-[#dddce6]/25 pt-8">
          <Link to="/faculty" className={quietLink}>Find a professor</Link>
          <Link to="/courses" className={quietLink}>See all courses</Link>
          <Link to="/university/support" className={quietLink}>Student support</Link>
        </nav>
      </Page>
    </MotionConfig>
  );
};

export default Contact;

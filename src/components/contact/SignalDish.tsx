import { useEffect, useId, useRef } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { Chalk } from "@/components/ChalkDrawing";

const BOX = { width: 360, height: 260 };
const PIVOT = { x: 120, y: 172 };
/** The angle, from straight up, at which the dish points at the satellite. */
const AT_SATELLITE = 54;
const BEAMS = [
  { d: "M-17 -98A26 26 0 0 1 17 -98", color: "#ff4d78" },
  { d: "M-29 -113A45 45 0 0 1 29 -113", color: "#e05bea" },
  { d: "M-41 -128A64 64 0 0 1 41 -128", color: "#8f83ff" },
];
const ink = { fill: "none", stroke: "#dddce6", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** A dish that follows the mouse. Each time `signals` goes up, it turns to the satellite and transmits. */
const SignalDish = ({ signals, className = "" }: { signals: number; className?: string }) => {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const busyUntil = useRef(0);
  const still = useReducedMotion();
  const angle = useSpring(AT_SATELLITE, { stiffness: 70, damping: 14 });

  useEffect(() => {
    if (still) return;
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !box.current || Date.now() < busyUntil.current) return;
      const { left, top, width, height } = box.current.getBoundingClientRect();
      const x = event.clientX - (left + (PIVOT.x / BOX.width) * width);
      const y = top + (PIVOT.y / BOX.height) * height - event.clientY;
      // Below the ground the dish stays level, on the side of the mouse.
      angle.set(Math.max(-72, Math.min(72, (Math.atan2(x, Math.max(y, 1)) * 180) / Math.PI)));
    };
    window.addEventListener("pointermove", follow, { passive: true });
    return () => window.removeEventListener("pointermove", follow);
  }, [angle, still]);

  useEffect(() => {
    if (!signals) return;
    busyUntil.current = Date.now() + 1800;
    angle.set(AT_SATELLITE);
  }, [signals, angle]);

  const sending = signals > 0 && !still;

  return (
    <div ref={box} aria-hidden className={`relative ${className}`} style={{ aspectRatio: `${BOX.width} / ${BOX.height}` }}>
      <svg viewBox={`0 0 ${BOX.width} ${BOX.height}`} className="absolute inset-0 h-full w-full">
        <Chalk id={id} />
        <g filter={`url(#${id})`} {...ink}>
          <path d="M15 236H345M92 236L120 172L148 236M104 208H136" />
        </g>
        <motion.g
          key={signals}
          initial={false}
          animate={sending ? { scale: [1, 1, 1.14, 1], stroke: ["#dddce6", "#dddce6", "#e05bea", "#dddce6"] } : undefined}
          transition={{ duration: 1.5, times: [0, 0.5, 0.65, 1] }}
          style={{ transformOrigin: "287px 50px" }}
          {...ink}
        >
          <path d="M287 35L302 50L287 65L272 50ZM279.5 42.5L262 25L246 41L264 58ZM294.5 57.5L312 75L328 59L310 42Z" />
        </motion.g>
      </svg>
      <motion.div className="absolute inset-0" style={{ rotate: angle, transformOrigin: `${(PIVOT.x / BOX.width) * 100}% ${(PIVOT.y / BOX.height) * 100}%` }}>
        <svg viewBox={`0 0 ${BOX.width} ${BOX.height}`} className="h-full w-full overflow-visible">
          <Chalk id={`${id}dish`} />
          <g transform={`translate(${PIVOT.x} ${PIVOT.y})`} {...ink}>
            <g filter={`url(#${id}dish)`}>
              <path d="M-52 -30A60 60 0 0 0 52 -30Z" strokeWidth="3.2" fill="#0b0a1d" />
              <path d="M-30 -30L0 -72L30 -30" strokeWidth="1.8" />
              <circle cy="-78" r="6" />
            </g>
            {BEAMS.map(({ d, color }, i) => (
              <motion.path
                key={`${color}${signals}`}
                d={d}
                stroke={color}
                strokeWidth="3"
                initial={false}
                animate={sending ? { opacity: [0.35, 1, 0.2, 1, 0.35] } : { opacity: 0.55 }}
                transition={{ duration: 1.3, delay: 0.15 + i * 0.13 }}
              />
            ))}
          </g>
        </svg>
      </motion.div>
    </div>
  );
};

export default SignalDish;

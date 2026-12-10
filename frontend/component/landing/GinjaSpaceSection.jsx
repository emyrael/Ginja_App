import React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, Gamepad2, HeartHandshake, Mic, Sparkles, Sun } from 'lucide-react';
import { trackDownloadPageClick } from '../../lib/analytics';
import GinjaSpaceChat from './GinjaSpaceChat';
import GinjaSpaceMascot from './GinjaSpaceMascot';
import { GINJA_SPACE_CONTENT as content } from './ginjaSpaceContent';

const PILLAR_ICONS = { vent: Mic, heard: HeartHandshake, day: Sun };
const GREETINGS = ['Hi, I’m Ginja!', 'Rough day? I’m here.', 'Tell me everything.'];

function MascotGreeting() {
  const reduceMotion = useReducedMotion();
  const ref = React.useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (reduceMotion || !inView) return undefined;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % GREETINGS.length), 3200);
    return () => window.clearInterval(id);
  }, [inView, reduceMotion]);

  return (
    <div ref={ref} className="pointer-events-none absolute -top-14 left-1/2 z-10 flex -translate-x-[62%] items-end gap-1 sm:-left-16 sm:top-10 sm:translate-x-0 sm:flex-col sm:items-start">
      <div className="relative h-8 min-w-[8.5rem] sm:order-2 sm:ml-12 sm:-mt-2">
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={reduceMotion ? false : { opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.9 }}
            transition={{ duration: 0.28 }}
            className="absolute left-0 top-0 whitespace-nowrap rounded-2xl rounded-bl-md border border-[#F1DCC6] bg-white px-3 py-1.5 text-xs font-bold text-[#5B321B] shadow-[0_10px_24px_rgba(70,48,30,0.12)]"
          >
            {GREETINGS[index]}
          </motion.span>
        </AnimatePresence>
      </div>
      <GinjaSpaceMascot size={96} floating waving className="drop-shadow-[0_18px_24px_rgba(238,111,23,0.28)] sm:order-1" />
    </div>
  );
}

export default function GinjaSpaceSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="ginja-space" className="relative scroll-mt-20 overflow-hidden px-4 py-16 sm:px-6 sm:py-24" aria-labelledby="ginja-space-heading">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-16 h-64 w-64 rounded-full bg-[#FBA33A]/[0.06] blur-3xl" />
        <div className="absolute -right-20 bottom-16 h-72 w-72 rounded-full bg-[#87B66A]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl rounded-[2rem] border border-[var(--border-color)] bg-[linear-gradient(135deg,var(--surface-soft),var(--surface-primary))] px-5 py-8 shadow-[0_20px_54px_rgba(44,36,28,0.08)] dark:shadow-[0_18px_52px_rgba(10,8,6,0.34)] sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        <div className="grid gap-20 lg:grid-cols-[minmax(0,0.95fr)_minmax(330px,0.72fr)] lg:items-center lg:gap-16">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-[#ED8522]/25 bg-[#FFF1E8] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A26335] shadow-[0_10px_28px_rgba(237,133,34,0.1)] dark:bg-[#4A3325] dark:text-[#F1BE90]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {content.eyebrow}
            </p>

            <h2 id="ginja-space-heading" className="mt-5 max-w-2xl text-balance text-3xl font-semibold leading-tight text-[var(--text-strong)] sm:text-4xl lg:text-5xl">
              {content.headline}
            </h2>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">{content.body}</p>

            <ul className="mt-8 grid grid-cols-3 gap-2 sm:gap-3">
              {content.pillars.map((pillar, index) => {
                const Icon = PILLAR_ICONS[pillar.key];
                return (
                  <motion.li
                    key={pillar.key}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.42, delay: reduceMotion ? 0 : 0.08 + index * 0.08 }}
                    className="rounded-2xl border border-[#EADCCD] bg-[var(--surface-primary)] p-3 shadow-[0_8px_22px_rgba(55,42,30,0.05)] dark:border-white/10 sm:p-4"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#ED8522]/20 bg-[#FFF1E8] text-[#C46722] dark:bg-[#4A3325] dark:text-[#F1BE90]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="mt-3 block text-[13px] font-bold leading-tight text-[var(--text-strong)] sm:text-base">{pillar.title}</span>
                    <span className="mt-1 block text-xs leading-snug text-[var(--text-secondary)] sm:text-sm">{pillar.body}</span>
                  </motion.li>
                );
              })}
            </ul>

            <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)]">
              <Gamepad2 className="h-4 w-4 text-[#ED8522]" aria-hidden="true" />
              {content.extra}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <Link
                href="/download"
                onClick={() => trackDownloadPageClick('ginja_space')}
                className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#ED8522] py-2 pl-2 pr-5 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(237,133,34,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C94B16]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95">
                  <GinjaSpaceMascot size={26} />
                </span>
                {content.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <span className="text-xs font-semibold text-[var(--text-muted)]">{content.pricingNote}</span>
            </div>

            <p className="mt-6 flex max-w-xl gap-2 border-l-2 border-[#87B66A] pl-4 text-xs leading-relaxed text-[var(--text-muted)]">
              <HeartHandshake className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6F9C58]" aria-hidden="true" />
              {content.disclaimer}
            </p>
          </motion.div>

          <div className="relative min-w-0">
            <MascotGreeting />
            <GinjaSpaceChat conversation={content.conversation} today={content.todayDone} />
          </div>
        </div>

      </div>
    </section>
  );
}

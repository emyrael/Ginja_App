import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Clock3, Gamepad2, Mic, MoreHorizontal, Send } from 'lucide-react';
import GinjaSpaceMascot from './GinjaSpaceMascot';

const FINAL_STAGE = 12;
const FADE_STAGE = 13;
const STAGE_DELAYS = [900, 1500, 1700, 1000, 1900, 1500, 2300, 1300, 1000, 1700, 1400, 1900, 3800, 550];

function Bubble({ side = 'ginja', children, className = '' }) {
  const isUser = side === 'user';
  return (
    <motion.li
      initial={{ opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 380, damping: 26 }}
      className={`flex items-end gap-1.5 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser ? <GinjaSpaceMascot size={22} blinking={false} className="mb-0.5" /> : null}
      <div
        className={`max-w-[82%] rounded-[1.1rem] border px-3 py-2.5 text-[10.5px] leading-[1.45] shadow-[0_5px_16px_rgba(46,37,29,0.06)] ${
          isUser
            ? 'rounded-br-[0.35rem] border-[#ED8522]/22 bg-[#ED8522] text-white'
            : 'rounded-bl-[0.35rem] border-[#E9DED1] bg-white text-[#443A31]'
        } ${className}`}
      >
        {children}
      </div>
    </motion.li>
  );
}

function Typing() {
  return (
    <motion.li initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-end gap-1.5">
      <GinjaSpaceMascot size={22} blinking={false} />
      <span className="flex gap-1 rounded-full border border-[#E9DED1] bg-white px-3 py-2 shadow-sm" aria-hidden="true">
        {[0, 1, 2].map((dot) => (
          <motion.span
            key={dot}
            className="h-1.5 w-1.5 rounded-full bg-[#ED8522]"
            animate={{ opacity: [0.35, 1, 0.35], y: [0, -2, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: dot * 0.14 }}
          />
        ))}
      </span>
    </motion.li>
  );
}

function TodayCard({ items }) {
  return (
    <div className="mt-2 overflow-hidden rounded-xl border border-[#E4D6C8] bg-[#FFFDF9]">
      <p className="flex items-center justify-between border-b border-[#E9DED1] bg-[#FFF7ED] px-2.5 py-1.5 text-[8px] font-bold uppercase tracking-[0.12em] text-[#A26335]">
        <span>Today</span>
        <span className="text-[#4F7040]">3 of 4 done</span>
      </p>
      <ul className="space-y-1 p-2">
        {items.map((item) => (
          <li key={item.title} className="flex items-center gap-1.5 text-[9.5px] font-semibold text-[#443A31]">
            {item.done ? (
              <CheckCircle2 className="h-3 w-3 text-[#6F9C58]" aria-hidden="true" />
            ) : (
              <Clock3 className="h-3 w-3 text-[#ED8522]" aria-hidden="true" />
            )}
            <span className={item.done ? 'text-[#8B8176] line-through' : ''}>{item.title}</span>
            {item.time ? <span className="ml-auto text-[8.5px] text-[#8B8176]">{item.time}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Choices({ picked }) {
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      <span className={`rounded-full border px-2.5 py-1 text-[9px] font-bold transition-colors ${picked ? 'border-[#ED8522] bg-[#ED8522] text-white' : 'border-[#E9DED1] bg-[#FAF7F2] text-[#5B321B]'}`}>
        Keep talking
      </span>
      <span className="inline-flex items-center gap-1 rounded-full border border-[#E9DED1] bg-[#FAF7F2] px-2.5 py-1 text-[9px] font-bold text-[#5B321B]">
        <Gamepad2 className="h-3 w-3" aria-hidden="true" />
        Little breather
      </span>
    </div>
  );
}

export default function GinjaSpaceChat({ conversation, today }) {
  const reduceMotion = useReducedMotion();
  const phoneRef = useRef(null);
  const scrollRef = useRef(null);
  const isInView = useInView(phoneRef, { amount: 0.3 });
  const [stage, setStage] = useState(0);
  const s = reduceMotion ? FINAL_STAGE : stage;

  useEffect(() => {
    if (reduceMotion) return undefined;
    if (!isInView) {
      setStage(0);
      return undefined;
    }
    const timeout = window.setTimeout(() => {
      setStage((current) => (current >= FADE_STAGE ? 0 : current + 1));
    }, STAGE_DELAYS[stage]);
    return () => window.clearTimeout(timeout);
  }, [isInView, reduceMotion, stage]);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [reduceMotion, s]);

  const c = conversation;

  return (
    <div ref={phoneRef} className="relative mx-auto w-full max-w-[354px]">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-[2.8rem] border border-[#D8CCBE] bg-[#F3EEE5] p-[5px] shadow-[0_30px_76px_rgba(57,43,31,0.2)]"
      >
        <div className="overflow-hidden rounded-[2.5rem] border border-white/70 bg-[#F8F5EF]">
          <div className="relative flex h-8 items-center justify-between px-6 pt-1 text-[9px] font-bold text-[#322A24]">
            <span>21:14</span>
            <span className="absolute left-1/2 top-0 h-[22px] w-[86px] -translate-x-1/2 rounded-b-[14px] bg-[#171411]" />
            <span className="tracking-[0.08em]">5G&nbsp; ●</span>
          </div>

          <header className="flex items-center gap-2.5 border-b border-[#E5DED3] bg-white/92 px-4 py-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF1E8]">
              <GinjaSpaceMascot size={34} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[12px] font-bold text-[#2F2822]">Ginja Space</span>
              <span className="flex items-center gap-1 text-[9px] font-medium text-[#6F8064]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#87B66A]" />
                Here to listen
              </span>
            </span>
            <MoreHorizontal className="h-4 w-4 text-[#8B8176]" aria-hidden="true" />
          </header>

          <div
            ref={scrollRef}
            className="h-[500px] overflow-y-auto bg-[radial-gradient(circle_at_80%_8%,rgba(237,133,34,0.09),transparent_30%),linear-gradient(180deg,#F8F5EF,#F3EEE6)] px-3 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <p className="mb-3 text-center text-[8px] font-bold uppercase tracking-[0.14em] text-[#9B8F83]">Tonight</p>
            <motion.ol
              className="space-y-2.5"
              aria-hidden="true"
              animate={{ opacity: s === FADE_STAGE ? 0 : 1 }}
              transition={{ duration: 0.42, ease: 'easeInOut' }}
            >
              {s === 0 ? <Typing /> : null}
              {s >= 1 ? <Bubble>{c.greeting}</Bubble> : null}
              {s >= 2 ? <Bubble side="user">{c.vent}</Bubble> : null}
              {s === 3 ? <Typing /> : null}
              {s >= 4 ? <Bubble>{c.reflect}</Bubble> : null}
              {s >= 5 ? <Bubble side="user">{c.worry}</Bubble> : null}
              {s >= 6 ? (
                <Bubble className="w-[82%]">
                  <p>{c.reassure}</p>
                  <TodayCard items={today} />
                  <p className="mt-2">{c.reassureAfter}</p>
                </Bubble>
              ) : null}
              {s >= 7 ? <Bubble side="user">{c.realise}</Bubble> : null}
              {s === 8 ? <Typing /> : null}
              {s >= 9 ? (
                <Bubble>
                  <p>{c.offer}</p>
                  <Choices picked={s >= 10} />
                </Bubble>
              ) : null}
              {s >= 10 ? <Bubble side="user">{c.choice}</Bubble> : null}
              {s >= 11 ? <Bubble>{c.checkIn}</Bubble> : null}
              {s >= 12 ? <Bubble side="user">{c.goodbye}</Bubble> : null}
            </motion.ol>
          </div>

          <div className="flex items-center gap-2 border-t border-[#E5DED3] bg-white px-3 py-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FBEAD9] text-[#C9681E]">
              <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="flex-1 rounded-full border border-[#E2D9CF] bg-[#F8F5F0] px-3 py-2 text-[9px] text-[#9A9086]">Tell Ginja anything…</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F8F5F0] text-[#8B8176]">
              <Mic className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ED8522] text-white">
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </motion.div>

      <p className="sr-only">
        Example Ginja Space chat: Alex vents about a long day and feeling behind. Ginja listens, points out the three things
        already done today, offers to keep talking or take a breather, and gently checks in about the gym later.
      </p>
    </div>
  );
}

import React, { useEffect, useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Ginja, the Ginja Space mascot: a glossy orange speech bubble with a waving hand
 * and a sparkle. Same vector as the app's GinjaMascot, so it stays crisp at any size.
 * The eyes blink every few seconds (sometimes twice); `floating` adds a soft bob
 * and `waving` adds a hand wave. All motion stops for reduced-motion users.
 */
export default function GinjaSpaceMascot({ size = 60, blinking = true, floating = false, waving = false, className = '' }) {
  const reduceMotion = useReducedMotion();
  const uid = useId().replace(/:/g, '');
  const [closed, setClosed] = useState(false);
  const animate = !reduceMotion;

  useEffect(() => {
    if (!blinking || !animate) return undefined;
    const timers = [];
    const later = (fn, ms) => timers.push(window.setTimeout(fn, ms));

    const loop = () => {
      later(() => {
        setClosed(true);
        later(() => setClosed(false), 120);
        if (Math.random() < 0.2) {
          later(() => setClosed(true), 240);
          later(() => setClosed(false), 360);
        }
        loop();
      }, 2600 + Math.random() * 3000);
    };
    loop();

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [animate, blinking]);

  const body = `ginjaBody-${uid}`;
  const limb = `ginjaLimb-${uid}`;
  const eyeStyle = {
    transformBox: 'fill-box',
    transformOrigin: 'center',
    transform: `scaleY(${closed ? 0.1 : 1})`,
    transition: 'transform 90ms ease-out',
  };

  return (
    <motion.div
      className={`relative shrink-0 ${className}`}
      style={{ width: size, height: size }}
      animate={animate && floating ? { y: [0, -size * 0.06, 0], rotate: [0, -2, 0] } : undefined}
      transition={animate && floating ? { duration: 3.6, repeat: Infinity, ease: 'easeInOut' } : undefined}
      aria-hidden="true"
    >
      <svg width={size} height={size} viewBox="0 0 60 60" className="overflow-visible">
        <defs>
          <linearGradient id={body} x1="0.15" y1="0.05" x2="0.85" y2="1">
            <stop offset="0" stopColor="#FFCB52" />
            <stop offset="0.5" stopColor="#FBA33A" />
            <stop offset="1" stopColor="#EE6F17" />
          </linearGradient>
          <linearGradient id={limb} x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#FDB347" />
            <stop offset="1" stopColor="#F07A1E" />
          </linearGradient>
        </defs>

        {/* sparkle + wave lines */}
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          animate={animate && (floating || waving) ? { scale: [1, 1.18, 1], opacity: [1, 0.75, 1] } : undefined}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M51 2.5 L52.3 6 L55.8 7.3 L52.3 8.6 L51 12 L49.7 8.6 L46.2 7.3 L49.7 6 Z" fill="#FFD764" />
        </motion.g>
        <path d="M55.5 13.5 L56 17" stroke="#FFC23D" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M58.5 15.5 L57 18.6" stroke="#FFC23D" strokeWidth="1.6" strokeLinecap="round" />

        {/* waving hand */}
        <motion.path
          d="M47 30 C46 24 47.5 17.5 52 17 C56 16.6 56.6 22 54.6 27 C53.6 29.6 51.8 32 49.5 33 Z"
          fill={`url(#${limb})`}
          style={{ transformBox: 'fill-box', transformOrigin: '30% 95%' }}
          animate={animate && waving ? { rotate: [0, 14, -6, 12, 0, 0] } : undefined}
          transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut' }}
        />

        {/* body with tail */}
        <path
          d="M29 11 C42 10 52 16.5 52 28 C52 39 43.5 45 32 45.5 L21 45.5 C19 48.5 15.5 51 12.5 51.5 C14 49 14.8 46.5 14.6 43.6 C9 40.5 6 35 6 28.5 C6 17.5 16 11.6 29 11 Z"
          fill={`url(#${body})`}
        />
        {/* gloss */}
        <ellipse cx="17" cy="18" rx="6.5" ry="2.8" fill="#FFFFFF" opacity="0.5" transform="rotate(-28 17 18)" />
        {/* little hand at the front */}
        <path d="M5 37 C4 33.5 7 31.5 10.5 32 C14 32.5 15.6 35 14.8 37.4 C14 39.6 10.6 40.4 8 39.8 C6.4 39.4 5.4 38.4 5 37 Z" fill={`url(#${limb})`} />
        {/* eyebrows */}
        <path d="M19 20.5 Q22.5 17.8 26 19.6" stroke="#5B2C10" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M34.5 18.6 Q38 16.8 41 19" stroke="#5B2C10" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        {/* eyes (blink) */}
        <g style={eyeStyle}>
          <ellipse cx="22.6" cy="26.2" rx="3.3" ry="4" fill="#3E1D0B" />
          <circle cx="23.8" cy="24.5" r="1.1" fill="#FFFFFF" />
        </g>
        <g style={eyeStyle}>
          <ellipse cx="37.4" cy="25" rx="3.3" ry="4" fill="#3E1D0B" />
          <circle cx="38.6" cy="23.3" r="1.1" fill="#FFFFFF" />
        </g>
        {/* cheeks */}
        <ellipse cx="17" cy="33" rx="3.8" ry="2.4" fill="#F0605A" opacity="0.42" />
        <ellipse cx="43" cy="31.5" rx="3.8" ry="2.4" fill="#F0605A" opacity="0.42" />
        {/* open smile */}
        <path d="M25.5 31 Q30.5 30 35.5 30.2 Q34.6 37 30.6 37.2 Q26.4 37.3 25.5 31 Z" fill="#7A2B10" />
        <ellipse cx="30.6" cy="35" rx="3" ry="1.7" fill="#E8605A" />
      </svg>
    </motion.div>
  );
}

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import BracketEyebrow from './BracketEyebrow';

// 10 wellness photo cards cycling smoothly around a concentric circular orbit (Right -> Left)
const orbitPhotos = [
  { src: '/images/hero-1.jpg', alt: 'Woman stretching calmly in bright daylight' },
  { src: '/images/hero-2.jpg', alt: 'Smiling woman in blue sports bra with a drink' },
  { src: '/images/hero-3.jpg', alt: 'Woman in light blue jacket and cap outdoors' },
  { src: '/images/hero-4.jpg', alt: 'Woman in grey activewear laughing outdoors' },
  { src: '/images/hero-5.jpg', alt: 'Woman in white top relaxing on sunlit grass' },
  { src: '/images/step-stretch.jpg', alt: 'Woman in lime activewear stretching outdoors' },
  { src: '/images/blog-mindset.jpg', alt: 'Athletic woman stretching in sunny park' },
  { src: '/images/blog-movement.jpg', alt: 'Woman shielding eyes under clear blue sky' },
  { src: '/images/hero-2.jpg', alt: 'Outdoor morning wellness drink' },
  { src: '/images/hero-4.jpg', alt: 'Active outdoor movement' },
];

// Shared mathematical geometry for BOTH the orbiting cards AND the radiating tick-mark semicircle!
const ORBIT_RADIUS = 660; // px distance from pivot center to top of card arm
const TICK_OUTER_R = 452; // px — sits evenly just beneath every card's bottom edge
const TICK_INNER_R = 442; // px — crisp 10px radiating hairline ticks
const CARD_WIDTH = 166;
const CARD_HEIGHT = 192;
const ANGLE_STEP = 18; // degrees between neighboring cards (10 cards * 18° = 180° seamless half-circle)
const TOTAL_SPAN = orbitPhotos.length * ANGLE_STEP; // 180°
const MIN_ANGLE = -TOTAL_SPAN / 2; // -90° (far left exit)
const DEG_PER_SECOND = 3.2; // calm, graceful continuous right -> left glide

// Generate 96 crisp evenly-spaced radiating tick marks around the exact same pivot center
const TICK_COUNT = 97;
const TICK_START_DEG = -64;
const TICK_END_DEG = 64;
const SVG_SIZE = ORBIT_RADIUS * 2;
const SVG_CENTER = ORBIT_RADIUS;

const ticks = Array.from({ length: TICK_COUNT }, (_, i) => {
  const t = i / (TICK_COUNT - 1);
  const angleDeg = TICK_START_DEG + t * (TICK_END_DEG - TICK_START_DEG);
  // 0° = straight up (12 o'clock)
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  const x1 = SVG_CENTER + TICK_INNER_R * Math.cos(rad);
  const y1 = SVG_CENTER + TICK_INNER_R * Math.sin(rad);
  const x2 = SVG_CENTER + TICK_OUTER_R * Math.cos(rad);
  const y2 = SVG_CENTER + TICK_OUTER_R * Math.sin(rad);
  // Smooth bell-curve fade toward both edges
  const opacity = Math.pow(Math.sin(t * Math.PI), 0.75) * 0.65;
  return { x1, y1, x2, y2, opacity };
});

export default function Hero() {
  const cardRefs = useRef([]);
  const pausedRef = useRef(false);

  useEffect(() => {
    let rafId;
    let lastTime = performance.now();
    // Start offset so the center card sits right at 0° (12 o'clock) on load
    let offset = 0;

    const updateCards = () => {
      for (let i = 0; i < orbitPhotos.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        // Place cards evenly across [-90°, +90°), moving steadily right -> left (decreasing angle)
        let angle = (i - 2) * ANGLE_STEP - offset;
        // Seamless wrap modulo 180° inside [-90°, +90°)
        angle = ((((angle - MIN_ANGLE) % TOTAL_SPAN) + TOTAL_SPAN) % TOTAL_SPAN) + MIN_ANGLE;

        // Smooth edge opacity fade for cards entering on the right & exiting on the left
        const absA = Math.abs(angle);
        let opacity = 1;
        if (absA > 42) {
          opacity = Math.max(0, 1 - (absA - 42) / 26);
        } else if (absA > 24) {
          opacity = 0.68 + ((42 - absA) / 18) * 0.32;
        }

        // Exact concentric rotation around the shared circle pivot!
        el.style.transform = `translateX(-50%) rotate(${angle.toFixed(3)}deg)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(100 - absA));
      }
    };

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      if (!pausedRef.current) {
        offset = (offset + DEG_PER_SECOND * dt) % TOTAL_SPAN;
      }
      updateCards();
      rafId = requestAnimationFrame(tick);
    };

    updateCards();
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section className="relative overflow-hidden bg-white pt-24 sm:pt-28 md:pt-36">
      {/* Crisp sky-blue background with fluffy side clouds fading smoothly to pure #FFFFFF */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[720px] overflow-hidden"
      >
        <img
          src="/images/hero-sky.jpg"
          alt=""
          className="h-full w-full scale-105 object-cover object-top"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(162,211,241,0.05) 0%, rgba(214,237,251,0.08) 40%, rgba(255,255,255,0.72) 74%, #ffffff 96%)',
          }}
        />
      </div>

      {/* Centered Hero Copy */}
      <div className="relative z-20 mx-auto max-w-[820px] px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <BracketEyebrow>A BETTER WAY TO WELLNESS</BracketEyebrow>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="solvana-heading mx-auto mt-4 max-w-[700px] text-[36px] text-[#081626] sm:mt-5 sm:text-[54px] md:text-[66px]"
        >
          Feel better in your body.
          <br />
          Clearer in your mind.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mx-auto mt-5 max-w-[440px] text-[13.5px] leading-[1.58] text-[#4c5b6e] sm:text-[14.5px]"
        >
          Personalized wellness guidance to help you create healthier habits,
          understand your needs, and feel more in control of everyday life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
        >
          <a
            href="#wellbeing"
            className="inline-flex items-center justify-center rounded-full bg-[#061423] px-5.5 py-2.5 text-[12px] font-medium text-white transition-colors hover:bg-[#10263f]"
          >
            Explore Wellness
          </a>
          <a
            href="#begin"
            className="inline-flex items-center justify-center rounded-full border border-[#061423]/28 bg-white/45 px-5.5 py-2.5 text-[12px] font-medium text-[#061423] backdrop-blur-[2px] transition-colors hover:border-[#061423]/60 hover:bg-white/80"
          >
            How It Works
          </a>
        </motion.div>
      </div>

      {/* Concentric Orbiting Photo Arc + Aligned Radiating Tick-Mark Semicircle */}
      <div
        className="relative z-10 mx-auto mt-8 h-[230px] w-full overflow-hidden sm:mt-12 sm:h-[290px] md:mt-14 md:h-[340px]"
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
      >
        {/* Scaled wrapper on small viewports so the geometry stays 100% concentric */}
        <div
          className="relative left-1/2 -translate-x-1/2 origin-top scale-[0.62] sm:scale-[0.8] md:scale-[0.9] lg:scale-100"
          style={{ width: SVG_SIZE, height: SVG_SIZE }}
        >
          {/* 1. Radiating tick-mark semicircle SVG anchored at EXACT pivot (ORBIT_RADIUS, ORBIT_RADIUS) */}
          <svg
            aria-hidden="true"
            width={SVG_SIZE}
            height={SVG_SIZE}
            viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
            className="pointer-events-none absolute top-0 left-0"
            fill="none"
          >
            {ticks.map((t, idx) => (
              <line
                key={idx}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke="#8594a6"
                strokeWidth="1.35"
                strokeLinecap="round"
                opacity={t.opacity}
              />
            ))}
          </svg>

          {/* 2. Orbiting photo cards sharing EXACT same pivot (ORBIT_RADIUS from top!) */}
          {orbitPhotos.map((photo, idx) => (
            <div
              key={`${photo.src}-${idx}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="pointer-events-auto absolute top-0 left-1/2 will-change-transform"
              style={{
                width: CARD_WIDTH,
                height: ORBIT_RADIUS,
                transformOrigin: 'bottom center',
                transform: 'translateX(-50%) rotate(0deg)',
              }}
            >
              <div
                className="group overflow-hidden rounded-[20px] bg-[#edf3f8] shadow-[0_14px_34px_-16px_rgba(15,23,42,0.2)] transition-transform duration-300 hover:-translate-y-1.5"
                style={{
                  width: CARD_WIDTH,
                  height: CARD_HEIGHT,
                  marginTop: 0,
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  draggable="false"
                  className="h-full w-full select-none object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Soft left & right atmospheric cloud fade so entering/exiting cards dissolve effortlessly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-24 sm:w-40 md:w-56"
          style={{
            background: 'linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-24 sm:w-40 md:w-56"
          style={{
            background: 'linear-gradient(270deg, #ffffff 0%, rgba(255,255,255,0) 100%)',
          }}
        />
        {/* Clean bottom feather into pure white Approach section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, #ffffff 100%)',
          }}
        />
      </div>
    </section>
  );
}

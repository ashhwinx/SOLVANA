import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  XAxis,
} from 'recharts';
import {
  Footprints,
  ForkKnife,
  Timer,
  Heartbeat,
  Lightning,
  MoonStars,
  DotsThree,
} from '@phosphor-icons/react';
import BracketEyebrow from './BracketEyebrow';
import { activityChartData } from '../data/solvanaData';

function MovementCard({ className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className={`flex flex-col justify-between rounded-[20px] border border-[#eef1f5] bg-[#f8fafc] p-5 ${className}`}
    >
      <div>
        <h3 className="text-[18px] font-medium tracking-[-0.025em] text-[#0c1b2a]">
          Movement
        </h3>
        <p className="mt-1 text-[12px] text-[#64748b]">
          Discover enjoyable ways to stay active.
        </p>
      </div>

      <div className="mt-4 rounded-[14px] border border-[#edf1f5] bg-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#334155]">
            <Footprints size={13} weight="fill" className="text-[#16a34a]" />
            <span>Activity</span>
          </div>
          <span className="text-[9px] text-[#94a3b8]">7D</span>
        </div>

        <div className="mt-2 flex items-baseline gap-1">
          <span className="text-[20px] font-semibold tracking-tight text-[#0c1b2a]">
            10,275
          </span>
          <span className="text-[10px] text-[#94a3b8]">steps</span>
        </div>

        <div className="mt-2 h-[92px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={activityChartData} barCategoryGap="30%">
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 8.5, fill: '#94a3b8' }}
              />
              <Bar dataKey="steps" radius={[5, 5, 5, 5]}>
                {activityChartData.map((entry) => (
                  <Cell
                    key={entry.day}
                    fill={entry.active ? '#4ade80' : '#e2e8f0'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}

function NutritionCard({ className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: 0.05 }}
      className={`flex flex-col justify-between rounded-[20px] border border-[#eef1f5] bg-[#f8fafc] p-5 ${className}`}
    >
      <div>
        <h3 className="text-[18px] font-medium tracking-[-0.025em] text-[#0c1b2a]">
          Nutrition
        </h3>
        <p className="mt-1 text-[12px] text-[#64748b]">
          Support your everyday health.
        </p>
      </div>

      <div className="mt-4 rounded-[14px] border border-[#edf1f5] bg-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#334155]">
            <ForkKnife size={13} weight="fill" className="text-[#0284c7]" />
            <span>Nutrition Summary</span>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {[
            { label: 'Calories', value: '1,680 kcal', color: 'bg-[#22c55e]', w: 'w-[74%]' },
            { label: 'Protein', value: '96 g', color: 'bg-[#38bdf8]', w: 'w-[82%]' },
            { label: 'Carbs', value: '185 g', color: 'bg-[#60a5fa]', w: 'w-[58%]' },
            { label: 'Fat', value: '48 g', color: 'bg-[#818cf8]', w: 'w-[38%]' },
          ].map((row) => (
            <div key={row.label}>
              <div className="mb-1 flex justify-between text-[9.5px]">
                <span className="text-[#64748b]">{row.label}</span>
                <span className="font-semibold text-[#0c1b2a]">{row.value}</span>
              </div>
              <div className="h-[6px] w-full overflow-hidden rounded-full bg-[#f1f5f9]">
                <div className={`h-full rounded-full ${row.color} ${row.w}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function DailyHabitsCard({ className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className={`flex flex-col justify-between rounded-[20px] border border-[#eef1f5] bg-[#f8fafc] p-5 ${className}`}
    >
      <div className="grid grid-cols-12 gap-2.5 sm:gap-3">
        <div className="col-span-8 rounded-[14px] border border-[#edf1f5] bg-white p-3.5 sm:p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#334155] sm:text-[10.5px]">
              <Timer size={13} weight="fill" className="text-[#0284c7]" />
              <span>Walking Time</span>
            </div>
            <DotsThree size={14} weight="bold" className="text-[#cbd5e1]" />
          </div>

          <div className="mt-3 grid grid-cols-3 gap-1.5 sm:gap-2">
            <div>
              <div className="text-[7.5px] text-[#94a3b8] sm:text-[8px]">Time</div>
              <div className="text-[11px] font-semibold text-[#0c1b2a] sm:text-[12.5px]">1h 40m</div>
            </div>
            <div>
              <div className="text-[7.5px] text-[#94a3b8] sm:text-[8px]">Burn</div>
              <div className="text-[11px] font-semibold text-[#0c1b2a] sm:text-[12.5px]">220</div>
            </div>
            <div>
              <div className="text-[7.5px] text-[#94a3b8] sm:text-[8px]">Dist</div>
              <div className="text-[11px] font-semibold text-[#0c1b2a] sm:text-[12.5px]">5 km</div>
            </div>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#f1f5f9]">
            <div className="h-full w-[62%] rounded-full bg-[#38bdf8]" />
          </div>
          <div className="mt-1.5 text-[8px] text-[#64748b] sm:text-[8.5px]">
            <span className="font-semibold text-[#0c1b2a]">Active</span> 7-day streak
          </div>
        </div>

        <div className="col-span-4 rounded-[14px] border border-[#edf1f5] bg-white p-3 sm:p-4">
          <div className="flex items-center gap-1 text-[9.5px] font-medium text-[#334155] sm:text-[10px]">
            <Heartbeat size={12} weight="fill" className="text-[#16a34a]" />
            <span>Pulse</span>
          </div>
          <div className="mt-3 text-[7.5px] text-[#94a3b8] sm:text-[8px]">Avg</div>
          <div className="mt-0.5 text-[18px] font-semibold tracking-tight text-[#0c1b2a] sm:text-[20px]">
            42<span className="ml-0.5 text-[8px] font-normal text-[#94a3b8]">ms</span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#f1f5f9]">
            <div className="h-full w-[76%] rounded-full bg-gradient-to-r from-[#22c55e] to-[#86efac]" />
          </div>
        </div>
      </div>

      <div className="mt-5">
        <h3 className="text-[18px] font-medium tracking-[-0.025em] text-[#0c1b2a]">
          Daily Habits
        </h3>
        <p className="mt-1 text-[12px] text-[#64748b]">
          Small, consistent changes that can make a lasting difference.
        </p>
      </div>
    </motion.div>
  );
}

function EnergyCard({ className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: 0.05 }}
      className={`flex flex-col justify-between rounded-[20px] border border-[#eef1f5] bg-[#f8fafc] p-5 ${className}`}
    >
      <div className="relative h-[142px] overflow-hidden rounded-[14px] bg-[#e8ecef] sm:h-[156px]">
        <img
          src="/images/bento-energy.jpg"
          alt="Athletic runner in lime top"
          className="h-full w-full object-cover object-right"
        />

        <div className="absolute top-1/2 left-3 flex w-[178px] -translate-y-1/2 items-center justify-between rounded-[14px] bg-white/95 px-3.5 py-2.5 shadow-[0_10px_24px_-12px_rgba(15,23,42,0.12)] backdrop-blur-sm sm:left-4 sm:w-[224px] sm:px-4 sm:py-3">
          <div>
            <div className="flex items-center gap-1 text-[10px] font-medium text-[#334155] sm:text-[10.5px]">
              <Lightning size={12} weight="fill" className="text-[#16a34a]" />
              <span>Energy</span>
            </div>
            <div className="mt-1 text-[16px] font-semibold text-[#0c1b2a] sm:text-[17px]">
              45<span className="ml-0.5 text-[9px] font-normal text-[#94a3b8]">%</span>
            </div>
            <div className="text-[8px] text-[#64748b] sm:text-[8.5px]">Midday peak</div>
          </div>
          <div className="relative h-[46px] w-[46px] sm:h-[52px] sm:w-[52px]">
            <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
              <circle cx="32" cy="32" r="24" stroke="#edf2f7" strokeWidth="5.5" fill="none" />
              <circle
                cx="32"
                cy="32"
                r="24"
                stroke="#16a34a"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeDasharray="150.8"
                strokeDashoffset="83"
                fill="none"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <h3 className="text-[18px] font-medium tracking-[-0.025em] text-[#0c1b2a]">
          Energy &amp; Vitality
        </h3>
        <p className="mt-1 text-[12px] text-[#64748b]">
          Learn simple routines to support steady energy throughout your day.
        </p>
      </div>
    </motion.div>
  );
}

export default function WellbeingBento({ onOpenModal }) {
  const swipeRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleScroll = () => {
    const el = swipeRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 1;
    const idx = Math.round(el.scrollLeft / (cardWidth + 14));
    setActiveSlide(Math.max(0, Math.min(3, idx)));
  };

  const scrollToSlide = (idx) => {
    const el = swipeRef.current;
    if (!el) return;
    const child = el.children[idx];
    if (child) {
      el.scrollTo({ left: child.offsetLeft - 20, behavior: 'smooth' });
      setActiveSlide(idx);
    }
  };

  return (
    <section id="wellbeing" className="bg-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-10 md:px-12">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end md:gap-6">
          <div>
            <BracketEyebrow>EXPLORE YOUR WELLBEING</BracketEyebrow>
            <h2 className="solvana-subheading mt-4 text-[30px] text-[#0c1b2a] sm:text-[42px] md:text-[46px]">
              Better health starts with
              <br />
              understanding the whole picture.
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenModal({
                type: 'membership',
                title: 'Explore Your Wellbeing',
                subtitle:
                  'Create your Solvana profile to unlock personalized tracking across sleep, movement, nutrition, and stress.',
              })
            }
            className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#061423] px-5.5 py-2.5 text-[12px] font-medium text-white transition-colors hover:bg-[#10263f]"
          >
            Explore More
          </button>
        </div>

        {/* --- MOBILE COMPACT LAYOUT (Sleep + Mental + Horizontal Swipe Deck of 4 Pillars) --- */}
        <div className="mt-8 space-y-4 lg:hidden">
          {/* Compact Sleep & Recovery */}
          <div className="rounded-[20px] border border-[#eef1f5] bg-[#f8fafc] p-4">
            <h3 className="text-[18px] font-medium tracking-[-0.025em] text-[#0c1b2a]">
              Sleep &amp; Recovery
            </h3>
            <p className="mt-1 text-[12px] text-[#64748b]">
              Build better sleep habits and give your body the rest it needs.
            </p>
            <div className="relative mt-4 h-[215px] overflow-hidden rounded-[14px] bg-[#e2e8f0]">
              <img
                src="/images/bento-sleep.jpg"
                alt="Peaceful young woman sleeping on crisp white pillows"
                className="h-full w-full object-cover"
              />
              <div className="absolute right-3 bottom-3 w-[132px] rounded-[14px] bg-white/95 p-3 shadow-md backdrop-blur-sm">
                <div className="flex items-center justify-center gap-1 text-[10.5px] font-medium text-[#0c1b2a]">
                  <MoonStars size={12} weight="fill" className="text-[#22c55e]" />
                  <span>Sleep</span>
                </div>
                <div className="relative mx-auto mt-1.5 flex h-[78px] w-[78px] items-center justify-center">
                  <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                    <circle cx="60" cy="60" r="46" stroke="#edf2f7" strokeWidth="7" fill="none" />
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      stroke="#4ade80"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray="289"
                      strokeDashoffset="56"
                      fill="none"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-[12.5px] font-semibold tracking-tight text-[#0c1b2a]">
                      8h 54m
                    </span>
                    <span className="text-[7.5px] text-[#16a34a]">Optimal</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Compact Mental Wellbeing */}
          <div className="rounded-[20px] border border-[#eef1f5] bg-[#f8fafc] p-4">
            <h3 className="text-[18px] font-medium tracking-[-0.025em] text-[#0c1b2a]">
              Mental Wellbeing
            </h3>
            <p className="mt-1 text-[12px] text-[#64748b]">
              Create healthier habits for a calmer, clearer mind.
            </p>
            <div className="mt-3.5 rounded-[14px] border border-[#edf1f5] bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-[#0c1b2a]">Health Alert</span>
                <DotsThree size={15} weight="bold" className="text-[#cbd5e1]" />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                <div>
                  <div className="text-[16px] font-semibold text-[#0c1b2a]">92</div>
                  <div className="text-[8.5px] text-[#94a3b8]">High Focus</div>
                </div>
                <div className="text-center">
                  <div className="text-[16px] font-semibold text-[#0c1b2a]">193</div>
                  <div className="text-[8.5px] text-[#94a3b8]">Balanced</div>
                </div>
                <div className="text-right">
                  <div className="text-[16px] font-semibold text-[#0c1b2a]">27</div>
                  <div className="text-[8.5px] text-[#94a3b8]">Low Stress</div>
                </div>
              </div>
              <div className="mt-3 flex h-2 w-full gap-1 overflow-hidden rounded-full bg-[#f1f5f9]">
                <div className="h-full w-[9%] rounded-l-full bg-[#facc15]" />
                <div className="h-full w-[82%] bg-gradient-to-r from-[#22c55e] to-[#4ade80]" />
                <div className="h-full w-[9%] rounded-r-full bg-[#38bdf8]" />
              </div>
            </div>
          </div>

          {/* Horizontal swipeable deck for Movement, Nutrition, Daily Habits, Energy */}
          <div>
            <div
              ref={swipeRef}
              onScroll={handleScroll}
              className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-2"
            >
              <MovementCard className="w-[82vw] max-w-[320px] shrink-0 snap-center" />
              <NutritionCard className="w-[82vw] max-w-[320px] shrink-0 snap-center" />
              <DailyHabitsCard className="w-[82vw] max-w-[320px] shrink-0 snap-center" />
              <EnergyCard className="w-[82vw] max-w-[320px] shrink-0 snap-center" />
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`View pillar ${idx + 1}`}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                    activeSlide === idx ? 'w-5 bg-[#061423]' : 'w-1.5 bg-[#cbd5e1]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* --- DESKTOP EXACT ASYMMETRIC BENTO GRID (unchanged!) --- */}
        <div className="mt-10 hidden gap-4 lg:grid lg:grid-cols-12">
          {/* Sleep & Recovery */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col rounded-[20px] border border-[#eef1f5] bg-[#f8fafc] p-5 lg:col-span-5"
          >
            <h3 className="text-[19px] font-medium tracking-[-0.025em] text-[#0c1b2a]">
              Sleep &amp; Recovery
            </h3>
            <p className="mt-1 text-[12.5px] text-[#64748b]">
              Build better sleep habits and give your body the rest it needs.
            </p>

            <div className="relative mt-5 min-h-[370px] flex-1 overflow-hidden rounded-[16px] bg-[#e2e8f0]">
              <img
                src="/images/bento-sleep.jpg"
                alt="Peaceful young woman sleeping on crisp white pillows"
                className="h-full w-full object-cover"
              />

              <div className="absolute right-3.5 bottom-3.5 w-[172px] rounded-[16px] bg-white/95 p-4 shadow-[0_12px_28px_-12px_rgba(15,23,42,0.14)] backdrop-blur-sm">
                <div className="flex items-center justify-center gap-1.5 text-[11.5px] font-medium text-[#0c1b2a]">
                  <MoonStars size={13} weight="fill" className="text-[#22c55e]" />
                  <span>Sleep</span>
                </div>
                <div className="relative mx-auto mt-2 flex h-[108px] w-[108px] items-center justify-center">
                  <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                    <circle cx="60" cy="60" r="46" stroke="#edf2f7" strokeWidth="6.5" fill="none" />
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      stroke="#4ade80"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                      strokeDasharray="289"
                      strokeDashoffset="56"
                      fill="none"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-[8.5px] text-[#94a3b8]">Total Sleep</span>
                    <span className="text-[16px] font-semibold tracking-tight text-[#0c1b2a]">
                      8h 54m
                    </span>
                    <span className="text-[8.5px] text-[#16a34a]">Optimal</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Stack */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {/* Mental Wellbeing */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="rounded-[20px] border border-[#eef1f5] bg-[#f8fafc] p-5"
            >
              <h3 className="text-[19px] font-medium tracking-[-0.025em] text-[#0c1b2a]">
                Mental Wellbeing
              </h3>
              <p className="mt-1 text-[12.5px] text-[#64748b]">
                Create healthier habits for a calmer, clearer mind.
              </p>

              <div className="mt-4 rounded-[14px] border border-[#edf1f5] bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11.5px] font-medium text-[#0c1b2a]">
                    Health Alert
                  </span>
                  <DotsThree size={16} weight="bold" className="text-[#cbd5e1]" />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-[17px] font-semibold text-[#0c1b2a]">92</div>
                    <div className="text-[9.5px] text-[#94a3b8]">High Focus</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[17px] font-semibold text-[#0c1b2a]">193</div>
                    <div className="text-[9.5px] text-[#94a3b8]">Balanced Days</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[17px] font-semibold text-[#0c1b2a]">27</div>
                    <div className="text-[9.5px] text-[#94a3b8]">Low Stress</div>
                  </div>
                </div>

                <div className="mt-4 flex justify-between text-[8.5px] font-medium text-[#94a3b8]">
                  <span>Minimum</span>
                  <span>Recommended</span>
                </div>
                <div className="mt-1.5 flex h-2.5 w-full gap-1 overflow-hidden rounded-full bg-[#f1f5f9]">
                  <div className="h-full w-[9%] rounded-l-full bg-[#facc15]" />
                  <div className="h-full w-[82%] bg-gradient-to-r from-[#22c55e] to-[#4ade80]" />
                  <div className="h-full w-[9%] rounded-r-full bg-[#38bdf8]" />
                </div>
                <div className="mt-1.5 flex justify-between text-[8px] text-[#94a3b8]">
                  <span>00:00</span>
                  <span>04:00</span>
                  <span>08:00</span>
                  <span>12:00</span>
                  <span>16:00</span>
                  <span>20:00</span>
                  <span>23:59</span>
                </div>
              </div>
            </motion.div>

            <div className="grid flex-1 gap-4 sm:grid-cols-2">
              <MovementCard />
              <NutritionCard />
            </div>
          </div>

          <DailyHabitsCard className="lg:col-span-5" />
          <EnergyCard className="lg:col-span-7" />
        </div>
      </div>
    </section>
  );
}

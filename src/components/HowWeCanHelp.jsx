import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from 'recharts';
import {
  ChartBar,
  Scales,
  Heartbeat,
  ShieldCheck,
  DotsThree,
} from '@phosphor-icons/react';
import BracketEyebrow from './BracketEyebrow';
import { weightChartData } from '../data/solvanaData';

export default function HowWeCanHelp() {
  const scrollRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 1;
    const idx = Math.round(el.scrollLeft / (cardWidth + 16));
    setActiveSlide(Math.max(0, Math.min(2, idx)));
  };

  const scrollToSlide = (idx) => {
    const el = scrollRef.current;
    if (!el) return;
    const child = el.children[idx];
    if (child) {
      el.scrollTo({ left: child.offsetLeft - 20, behavior: 'smooth' });
      setActiveSlide(idx);
    }
  };

  return (
    <section id="help" className="bg-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-10 md:px-12">
        <div className="mx-auto max-w-[580px] text-center">
          <BracketEyebrow>HOW WE CAN HELP</BracketEyebrow>
          <h2 className="solvana-subheading mt-4 text-[30px] text-[#0c1b2a] sm:text-[42px] md:text-[46px]">
            Small changes. Real progress.
          </h2>
          <p className="mx-auto mt-3.5 max-w-[440px] text-[13px] leading-[1.6] text-[#64748b] sm:text-[13.5px]">
            Choose the kind of support that makes sense for you today. There&apos;s
            no perfect starting point, only the one that feels right.
          </p>
        </div>

        {/* Horizontal swipeable deck on mobile, exact 3-col grid on md+ */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="no-scrollbar -mx-5 mt-9 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0"
        >
          {/* Card 1: Wellness Assessment */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex w-[84vw] max-w-[332px] shrink-0 snap-center flex-col rounded-[20px] border border-[#edf1f5] bg-white p-2.5 md:w-auto md:max-w-none md:shrink"
          >
            <div className="glow-mint flex h-[256px] items-center justify-center rounded-[14px] p-4 sm:h-[270px] sm:p-5">
              <div className="w-full max-w-[252px] rounded-[14px] border border-[#edf1f5] bg-white p-4 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.08)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#1e293b]">
                    <ChartBar size={13} weight="fill" className="text-[#16a34a]" />
                    <span>Wellness Score</span>
                  </div>
                  <DotsThree size={15} weight="bold" className="text-[#cbd5e1]" />
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 border-b border-[#f1f5f9] pb-3">
                  <div>
                    <div className="text-[16px] font-semibold tracking-tight text-[#0c1b2a]">
                      87<span className="text-[9.5px] font-normal text-[#94a3b8]">%</span>
                    </div>
                    <div className="text-[8px] text-[#94a3b8]">Consistency</div>
                  </div>
                  <div>
                    <div className="text-[16px] font-semibold tracking-tight text-[#0c1b2a]">
                      87<span className="text-[9.5px] font-normal text-[#94a3b8]">%</span>
                    </div>
                    <div className="text-[8px] text-[#94a3b8]">Daily Routine</div>
                  </div>
                  <div>
                    <div className="text-[16px] font-semibold tracking-tight text-[#0c1b2a]">
                      38.6<span className="text-[9.5px] font-normal text-[#94a3b8]">%</span>
                    </div>
                    <div className="text-[8px] text-[#94a3b8]">Stress Balance</div>
                  </div>
                </div>

                <div className="mt-3 space-y-2.5">
                  {[
                    { label: 'Sleep Quality', val: '82%', color: 'bg-[#f97316]', w: 'w-[82%]' },
                    { label: 'Hydration Level', val: '64%', color: 'bg-[#38bdf8]', w: 'w-[64%]' },
                    { label: 'Active Minutes', val: '78%', color: 'bg-[#2563eb]', w: 'w-[78%]' },
                    { label: 'Mental Clarity', val: '72%', color: 'bg-[#8b5cf6]', w: 'w-[72%]' },
                  ].map((bar) => (
                    <div key={bar.label}>
                      <div className="mb-1 flex justify-between text-[8px] text-[#64748b]">
                        <span>{bar.label}</span>
                        <span className="font-medium text-[#334155]">{bar.val}</span>
                      </div>
                      <div className="h-[5px] w-full overflow-hidden rounded-full bg-[#f1f5f9]">
                        <div className={`h-full rounded-full ${bar.color} ${bar.w}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-3 pt-5 pb-4">
              <h3 className="text-[17px] font-medium tracking-[-0.025em] text-[#0c1b2a]">
                Wellness Assessment
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#64748b]">
                Get a clearer picture of your current lifestyle, habits, and
                wellness priorities.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Personal Guidance */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="flex w-[84vw] max-w-[332px] shrink-0 snap-center flex-col rounded-[20px] border border-[#edf1f5] bg-white p-2.5 md:w-auto md:max-w-none md:shrink"
          >
            <div className="glow-peach flex h-[256px] items-center justify-center rounded-[14px] p-4 sm:h-[270px] sm:p-5">
              <div className="w-full max-w-[252px] rounded-[14px] border border-[#edf1f5] bg-white p-4 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.08)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#1e293b]">
                    <Scales size={13} weight="fill" className="text-[#f97316]" />
                    <span>Body Weight</span>
                  </div>
                  <span className="text-[8.5px] text-[#94a3b8]">Weekly</span>
                </div>

                <div className="mt-3 flex items-end gap-8">
                  <div>
                    <div className="text-[8px] text-[#94a3b8]">Current</div>
                    <div className="text-[17px] font-semibold tracking-tight text-[#0c1b2a]">
                      74<span className="ml-0.5 text-[9.5px] font-normal text-[#94a3b8]">kg</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-[8px] text-[#94a3b8]">Target Goal</div>
                    <div className="text-[17px] font-semibold tracking-tight text-[#0c1b2a]">
                      80<span className="ml-0.5 text-[9.5px] font-normal text-[#94a3b8]">kg</span>
                    </div>
                  </div>
                </div>

                <div className="mt-2 h-[78px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weightChartData} margin={{ top: 6, right: 2, left: 2, bottom: 0 }}>
                      <defs>
                        <linearGradient id="weightFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.22} />
                          <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="day" hide />
                      <Tooltip
                        contentStyle={{
                          borderRadius: 10,
                          border: '1px solid #e2e8f0',
                          fontSize: 11,
                          padding: '4px 8px',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="kg"
                        stroke="#3b82f6"
                        strokeWidth={1.8}
                        fill="url(#weightFill)"
                        dot={{ r: 2, fill: '#3b82f6' }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-2 flex items-center justify-between rounded-xl bg-[#f8fafc] px-2.5 py-2">
                  <div>
                    <div className="text-[8px] text-[#94a3b8]">Daily consistency</div>
                    <div className="text-[9.5px] font-semibold text-[#0c1b2a]">On Track</div>
                  </div>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#22c55e] text-white">
                    <ShieldCheck size={14} weight="fill" />
                  </span>
                </div>
              </div>
            </div>

            <div className="px-3 pt-5 pb-4">
              <h3 className="text-[17px] font-medium tracking-[-0.025em] text-[#0c1b2a]">
                Personal Guidance
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#64748b]">
                Get practical recommendations tailored to your goals, routines,
                and everyday needs.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Ongoing Support */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="flex w-[84vw] max-w-[332px] shrink-0 snap-center flex-col rounded-[20px] border border-[#edf1f5] bg-white p-2.5 md:w-auto md:max-w-none md:shrink"
          >
            <div className="glow-sky flex h-[256px] items-center justify-center rounded-[14px] p-4 sm:h-[270px] sm:p-5">
              <div className="w-full max-w-[252px] rounded-[14px] border border-[#edf1f5] bg-white p-4 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.08)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#1e293b]">
                    <Heartbeat size={13} weight="fill" className="text-[#0284c7]" />
                    <span>Heart Rate &amp; Recovery</span>
                  </div>
                  <DotsThree size={15} weight="bold" className="text-[#cbd5e1]" />
                </div>

                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-[17px] font-semibold tracking-tight text-[#0c1b2a]">
                    80
                  </span>
                  <span className="text-[9px] text-[#94a3b8]">bpm</span>
                  <span className="ml-auto flex items-center gap-2 text-[8px] text-[#64748b]">
                    <span className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#f97316]" />
                      Active
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                      Rest
                    </span>
                  </span>
                </div>

                <div className="my-2">
                  <svg viewBox="0 0 240 84" className="h-[74px] w-full" fill="none">
                    <line x1="0" y1="42" x2="240" y2="42" stroke="#e2e8f0" strokeDasharray="3 3" />
                    <path
                      d="M0 42 C25 42, 35 16, 62 16 C88 16, 98 66, 126 66 C152 66, 162 24, 188 24 C210 24, 222 42, 240 42"
                      stroke="#fb923c"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M0 42 C25 42, 35 68, 62 68 C88 68, 98 20, 126 20 C152 20, 162 62, 188 62 C210 62, 222 42, 240 42"
                      stroke="#38bdf8"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div className="grid grid-cols-3 gap-2 border-t border-[#f1f5f9] pt-3">
                  <div>
                    <div className="text-[8px] text-[#94a3b8]">Min HR</div>
                    <div className="text-[13.5px] font-semibold text-[#0c1b2a]">
                      78<span className="ml-0.5 text-[8px] font-normal text-[#94a3b8]">bpm</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-[8px] text-[#94a3b8]">Peak HR</div>
                    <div className="text-[13.5px] font-semibold text-[#0c1b2a]">
                      120<span className="ml-0.5 text-[8px] font-normal text-[#94a3b8]">bpm</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-[8px] text-[#94a3b8]">HRV Score</div>
                    <div className="text-[13.5px] font-semibold text-[#0c1b2a]">
                      42<span className="ml-0.5 text-[8px] font-normal text-[#94a3b8]">ms</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-3 pt-5 pb-4">
              <h3 className="text-[17px] font-medium tracking-[-0.025em] text-[#0c1b2a]">
                Ongoing Support
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#64748b]">
                Keep building better habits with regular check-ins, helpful
                guidance, and continued support.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Mobile pagination dots */}
        <div className="mt-5 flex items-center justify-center gap-1.5 md:hidden">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`View card ${idx + 1}`}
              className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                activeSlide === idx ? 'w-5 bg-[#061423]' : 'w-1.5 bg-[#cbd5e1]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

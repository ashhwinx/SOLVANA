import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatCircle, Crosshair, Path } from '@phosphor-icons/react';
import BracketEyebrow from './BracketEyebrow';
import { journeySteps } from '../data/solvanaData';

const iconMap = {
  message: ChatCircle,
  target: Crosshair,
  route: Path,
};

export default function WhereToBegin({ onOpenModal }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = journeySteps[activeIndex];

  return (
    <section id="begin" className="bg-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-10 md:px-12">
        <div className="max-w-[540px]">
          <BracketEyebrow>WHERE TO BEGIN</BracketEyebrow>
          <h2 className="solvana-subheading mt-4 text-[30px] text-[#0c1b2a] sm:text-[42px] md:text-[46px]">
            Start with where you are.
            <br />
            Build from there.
          </h2>
        </div>

        {/* Clean ultra-thin horizontal progress bar matching the screenshot */}
        <div className="mt-10 flex items-center gap-4">
          <div className="relative h-[2px] flex-1 bg-[#e1e7ee]">
            <div className="grid h-full grid-cols-4">
              {journeySteps.map((step, idx) => (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Step ${step.number}: ${step.label}`}
                  className="relative h-5 -translate-y-2 cursor-pointer"
                >
                  {idx === activeIndex && (
                    <motion.span
                      layoutId="stepProgressBar"
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 top-2 h-[2px] bg-[#64748b]"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.number}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid items-stretch gap-8 md:grid-cols-12 md:gap-12"
          >
            {/* Left square photo */}
            <div className="md:col-span-6">
              <div className="aspect-[4/3.5] overflow-hidden rounded-[18px] bg-[#e2e8f0] sm:aspect-[1/1.02]">
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Right editorial column */}
            <div className="flex flex-col justify-between py-2 md:col-span-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-[0.04em] text-[#0c1b2a]">
                    {current.number}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {journeySteps.map((s, idx) => (
                      <button
                        key={s.number}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`cursor-pointer rounded-full px-2 py-0.5 text-[10.5px] font-medium transition-colors ${
                          idx === activeIndex
                            ? 'bg-[#061423] text-white'
                            : 'text-[#94a3b8] hover:text-[#334155]'
                        }`}
                      >
                        {s.number}
                      </button>
                    ))}
                  </div>
                </div>

                <h3 className="solvana-subheading mt-5 whitespace-pre-line text-[30px] text-[#0c1b2a] sm:text-[34px]">
                  {current.title}
                </h3>
                <p className="mt-4 max-w-[390px] text-[13.5px] leading-[1.6] text-[#64748b]">
                  {current.description}
                </p>
              </div>

              <div className="mt-10 md:mt-0">
                <ul className="space-y-2.5">
                  {current.bullets.map((item) => {
                    const Icon = iconMap[item.icon] || ChatCircle;
                    return (
                      <li
                        key={item.text}
                        className="flex items-center gap-2.5 text-[13px] text-[#334155]"
                      >
                        <Icon size={15} weight="duotone" className="shrink-0 text-[#475569]" />
                        <span>{item.text}</span>
                      </li>
                    );
                  })}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    onOpenModal({
                      type: 'consultation',
                      title: current.cta,
                      subtitle: `Step ${current.number} — ${current.label}. Pick a convenient time to speak with a Solvana specialist.`,
                    })
                  }
                  className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#061423] px-5.5 py-2.5 text-[12px] font-medium text-white transition-colors hover:bg-[#10263f]"
                >
                  {current.cta}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

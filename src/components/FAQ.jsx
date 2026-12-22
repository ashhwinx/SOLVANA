import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from '@phosphor-icons/react';
import BracketEyebrow from './BracketEyebrow';
import { faqItems } from '../data/solvanaData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(1);

  return (
    <section id="faq" className="bg-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-[700px] px-5 sm:px-6">
        <div className="text-center">
          <BracketEyebrow>GOOD TO KNOW</BracketEyebrow>
          <h2 className="solvana-subheading mt-4 text-[30px] text-[#0c1b2a] sm:text-[42px]">
            Questions before you begin?
          </h2>
          <p className="mx-auto mt-3 max-w-[420px] text-[13.5px] leading-[1.6] text-[#64748b]">
            Here&apos;s what people often want to know before starting their
            wellness journey with us.
          </p>
        </div>

        <div className="mt-10 space-y-2.5">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-[12px] bg-[#f7f9fb] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-[13.5px] font-medium text-[#0c1b2a]">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? 'bg-transparent text-[#475569]'
                        : 'bg-[#061423] text-white'
                    }`}
                  >
                    {isOpen ? (
                      <Minus size={12} weight="bold" />
                    ) : (
                      <Plus size={11} weight="bold" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-5 pb-4 text-[13px] leading-[1.6] text-[#64748b]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

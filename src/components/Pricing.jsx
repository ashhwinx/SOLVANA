import { motion } from 'framer-motion';
import {
  SealCheck,
  SketchLogo,
  CrownSimple,
  CheckCircle,
} from '@phosphor-icons/react';
import BracketEyebrow from './BracketEyebrow';
import { pricingPlans } from '../data/solvanaData';

const iconMap = {
  badge: SealCheck,
  gem: SketchLogo,
  crown: CrownSimple,
};

export default function Pricing({ onOpenModal }) {
  return (
    <section id="pricing" className="bg-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-10 md:px-12">
        <div className="mx-auto max-w-[580px] text-center">
          <BracketEyebrow>FIND YOUR FIT</BracketEyebrow>
          <h2 className="solvana-subheading mt-4 text-[30px] text-[#0c1b2a] sm:text-[42px] md:text-[46px]">
            Support that meets you where you are.
          </h2>
          <p className="mx-auto mt-3.5 max-w-[440px] text-[13px] leading-[1.6] text-[#64748b] sm:text-[13.5px]">
            Choose a plan based on how much guidance you need—from a simple
            starting point to ongoing personalized support.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-5 lg:mt-12 lg:grid-cols-3">
          {pricingPlans.map((plan, idx) => {
            const Icon = iconMap[plan.icon] || SealCheck;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`flex flex-col overflow-hidden rounded-[22px] ${
                  plan.popular
                    ? 'bg-[#050c17] ring-1 ring-[#050c17]'
                    : 'bg-[#e5f2fa] ring-1 ring-[#dcebf5]'
                }`}
              >
                <div
                  className={`py-2.5 text-center text-[10px] font-medium uppercase tracking-[0.14em] ${
                    plan.popular ? 'text-white/95' : 'text-[#334155]'
                  }`}
                >
                  {plan.badge}
                </div>

                <div className="flex flex-1 flex-col rounded-t-[20px] bg-white px-6 pt-7 pb-6">
                  <div className="text-[#0c1b2a]">
                    <Icon size={36} weight="fill" />
                  </div>

                  <h3 className="mt-5 text-[21px] font-medium tracking-[-0.03em] text-[#0c1b2a]">
                    {plan.name}
                  </h3>
                  <p className="mt-1.5 min-h-[42px] text-[12.5px] leading-[1.55] text-[#64748b]">
                    {plan.description}
                  </p>

                  <div className="mt-6">
                    <div className="text-[9.5px] font-medium uppercase tracking-[0.12em] text-[#94a3b8]">
                      {plan.featuresLabel}
                    </div>
                    <ul className="mt-3.5 space-y-2.5">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2 text-[12.5px] text-[#334155]"
                        >
                          <CheckCircle
                            size={15}
                            weight="fill"
                            className="shrink-0 text-[#4ade80]"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-8">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-[30px] font-normal tracking-[-0.04em] text-[#0c1b2a]">
                        {plan.price}
                      </span>
                      <span className="text-[11px] text-[#94a3b8]">
                        / {plan.priceNote}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center rounded-full bg-[#061423] p-1">
                      <span className="inline-flex min-w-[82px] items-center justify-center rounded-full bg-white px-3.5 py-2 text-[11.5px] font-medium text-[#061423] sm:min-w-[96px]">
                        {plan.price}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenModal({
                            type: 'plan',
                            title: `Get Started with ${plan.name}`,
                            subtitle: `${plan.price} — ${plan.priceNote}. Enter your details and we will confirm your onboarding session.`,
                          })
                        }
                        className="flex-1 cursor-pointer rounded-full px-3 py-2 text-center text-[11.5px] font-medium text-white transition-opacity hover:opacity-85"
                      >
                        {plan.ctaText}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

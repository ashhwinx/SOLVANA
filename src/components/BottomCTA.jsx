import { motion } from 'framer-motion';
import BracketEyebrow from './BracketEyebrow';

export default function BottomCTA({ onOpenModal }) {
  return (
    <section className="sky-cta-gradient relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-24 md:pt-28 md:pb-32">
      {/* Subtle sky-cloud background mirrored softly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src="/images/hero-sky.jpg"
          alt=""
          className="h-full w-full rotate-180 object-cover object-bottom opacity-65"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.6) 36%, rgba(223,240,251,0.35) 100%)',
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 mx-auto max-w-[660px] px-6 text-center"
      >
        <BracketEyebrow>YOUR NEXT STEP STARTS HERE</BracketEyebrow>
        <h2 className="solvana-subheading mt-4 text-[32px] text-[#081626] sm:text-[44px] md:text-[50px]">
          You don&apos;t have to change
          <br />
          everything today.
        </h2>
        <p className="mx-auto mt-3.5 max-w-[340px] text-[13.5px] leading-[1.6] text-[#4c5b6e]">
          Start building a healthier relationship with your wellbeing today.
        </p>

        <button
          type="button"
          onClick={() =>
            onOpenModal({
              type: 'membership',
              title: 'Begin Your Journey',
              subtitle:
                'Take the first calm step toward better sleep, steadier energy, and lasting wellbeing.',
            })
          }
          className="mt-7 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#061423] px-6 py-2.5 text-[12px] font-medium text-white transition-colors hover:bg-[#10263f]"
        >
          Begin Your Journey
        </button>
      </motion.div>
    </section>
  );
}


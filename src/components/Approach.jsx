import { motion } from 'framer-motion';
import BracketEyebrow from './BracketEyebrow';

export default function Approach() {
  return (
    <section
      id="approach"
      className="relative z-20 bg-white pt-4 pb-16 sm:pt-6 sm:pb-24 md:pt-8 md:pb-32"
    >
      <div className="mx-auto max-w-[740px] px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          <BracketEyebrow>OUR APPROACH</BracketEyebrow>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.06 }}
          className="solvana-subheading mx-auto mt-4 text-[29px] text-[#0c1b2a] sm:mt-5 sm:text-[42px] md:text-[48px]"
        >
          <span className="text-[#788799]">Wellness</span> shouldn&apos;t feel{' '}
          <span className="text-[#788799]">like</span>
          <br />
          <span className="text-[#788799]">another</span> thing to keep up with.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mx-auto mt-5 max-w-[460px] text-[13.5px] leading-[1.6] text-[#64748b] sm:text-[14px]"
        >
          Forget complicated routines and unrealistic expectations. We focus on
          practical changes that fit your lifestyle, your priorities, and the way
          you actually live.
        </motion.p>
      </div>
    </section>
  );
}

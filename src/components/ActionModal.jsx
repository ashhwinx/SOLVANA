import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle } from '@phosphor-icons/react';

export default function ActionModal({ modal, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState('Better sleep & recovery');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061423]/45 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[460px] overflow-hidden rounded-[22px] border border-[#e2e8f0] bg-white p-7 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#f1f5f9] text-[#475569] transition-colors hover:bg-[#e2e8f0] hover:text-[#0c1b2a]"
            >
              <X size={16} weight="regular" />
            </button>

            {modal.type === 'article' && modal.article ? (
              <div>
                <div className="mb-4 h-44 overflow-hidden rounded-xl bg-[#e2e8f0]">
                  <img
                    src={modal.article.image}
                    alt={modal.article.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#64748b]">
                  {modal.subtitle}
                </div>
                <h3 className="mt-2 text-[22px] font-medium leading-[1.25] tracking-[-0.03em] text-[#0c1b2a]">
                  {modal.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.65] text-[#475569]">
                  {modal.article.excerpt}
                </p>
                <p className="mt-3 text-[13.5px] leading-[1.65] text-[#475569]">
                  Start small tonight: dim bright overhead lights 45 minutes before
                  bed, keep your phone out of reach, and pick one quiet cue—like a
                  warm shower or slow breathing—that signals your body it is safe
                  to unwind.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 w-full cursor-pointer rounded-full bg-[#061423] py-2.5 text-[12.5px] font-medium text-white hover:bg-[#10263f]"
                >
                  Done Reading
                </button>
              </div>
            ) : submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#dcfce7] text-[#16a34a]">
                  <CheckCircle size={28} weight="fill" />
                </div>
                <h3 className="mt-4 text-[22px] font-medium tracking-[-0.03em] text-[#0c1b2a]">
                  You&apos;re all set{name ? `, ${name}` : ''}.
                </h3>
                <p className="mt-2 text-[13px] leading-[1.6] text-[#64748b]">
                  We&apos;ve sent your confirmation and next steps to{' '}
                  <span className="font-medium text-[#0c1b2a]">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 cursor-pointer rounded-full bg-[#061423] px-7 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#10263f]"
                >
                  Back to Solvana
                </button>
              </div>
            ) : (
              <div>
                <h3 className="pr-8 text-[22px] font-medium tracking-[-0.03em] text-[#0c1b2a]">
                  {modal.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-[#64748b]">
                  {modal.subtitle}
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-[12px] font-medium text-[#334155]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-[13.5px] text-[#0c1b2a] focus:border-[#061423] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[12px] font-medium text-[#334155]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-[13.5px] text-[#0c1b2a] focus:border-[#061423] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[12px] font-medium text-[#334155]">
                      Primary Focus
                    </label>
                    <select
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="w-full rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0c1b2a] focus:border-[#061423] focus:outline-none"
                    >
                      <option>Better sleep &amp; recovery</option>
                      <option>Consistent energy &amp; nutrition</option>
                      <option>Calmer mind &amp; stress balance</option>
                      <option>Enjoyable daily movement</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="mt-2 w-full cursor-pointer rounded-full bg-[#061423] py-2.5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#10263f]"
                  >
                    Continue
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

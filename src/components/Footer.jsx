import { useState } from 'react';
import { CheckCircle } from '@phosphor-icons/react';
import { footerColumns } from '../data/solvanaData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="footer" className="bg-white px-3 pt-2 pb-4 sm:px-5 md:px-6">
      <div className="footer-horizon relative mx-auto max-w-[1380px] overflow-hidden rounded-[22px] px-6 pt-12 pb-6 text-white sm:rounded-[28px] sm:px-12 md:rounded-[32px] md:px-16 md:pt-16">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <h2 className="text-[28px] font-normal leading-[1.18] tracking-[-0.03em] text-white sm:text-[32px]">
            Make wellbeing part
            <br />
            of your inbox.
          </h2>

          <div className="w-full max-w-[390px]">
            {subscribed ? (
              <div className="flex items-center gap-2 rounded-full bg-white/12 px-5 py-3 text-[12.5px] text-[#e0f2fe] ring-1 ring-white/20">
                <CheckCircle size={17} weight="fill" className="text-[#4ade80]" />
                <span>You&apos;re subscribed to The Weekly Journal.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex items-center rounded-full bg-white p-1"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="min-w-0 flex-1 bg-transparent px-4 py-1.5 text-[12.5px] text-[#0c1b2a] placeholder-[#94a3b8] focus:outline-none"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#061423] px-5 py-2 text-[11.5px] font-medium text-white transition-colors hover:bg-[#10263f]"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="dotted-divider my-12" />

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[10px] font-medium uppercase tracking-[0.12em] text-white/45">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[12.5px] text-white/80 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 select-none overflow-hidden text-center md:mt-20">
          <div className="font-logo wordmark-mask text-[clamp(3.6rem,20.5vw,17.5rem)] font-medium leading-[0.86] tracking-[-0.055em]">
            Solvana
          </div>
        </div>

        <div className="mt-6 text-center text-[10.5px] text-white/55">
          © 2026 Solvana. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

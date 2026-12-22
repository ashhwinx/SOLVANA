import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const navLinks = [
  { label: 'Wellness', href: '#wellbeing' },
  { label: 'Programs', href: '#help' },
  { label: 'About', href: '#approach' },
  { label: 'Pricing', href: '#pricing' },
];

export default function Navbar({ onOpenModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#dde5ed]/80 bg-white/90 py-3.5 backdrop-blur-md'
          : 'bg-transparent py-4.5 md:py-5'
      }`}
    >
      <div className="relative mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-10 lg:px-14">
        {/* Left brand wordmark in sculpted Plus Jakarta Sans */}
        <a
          href="#"
          className="font-logo text-[20px] font-semibold tracking-[-0.045em] text-[#071526] transition-opacity hover:opacity-75 md:text-[21px]"
        >
          Solvana
        </a>

        {/* Dead-center desktop nav links */}
        <nav
          aria-label="Primary"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[12.5px] font-medium text-[#112233]/90 transition-colors hover:text-[#061423]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA pill (desktop) + independent frameless hamburger (mobile) */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() =>
              onOpenModal({
                type: 'membership',
                title: 'Become a Solvana Member',
                subtitle:
                  'Tell us a bit about your goals and we will match you with a wellness guide.',
              })
            }
            className="hidden cursor-pointer rounded-full bg-[#061423] px-5.5 py-2.5 text-[12px] font-medium text-white transition-colors hover:bg-[#10263f] md:inline-flex"
          >
            Become a Member
          </button>

          {/* Independent minimal hamburger — zero background, zero border, zero box */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="relative flex h-8 w-8 cursor-pointer flex-col items-end justify-center gap-[5px] bg-transparent p-0 focus:outline-none md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            <span
              className={`block h-[1.75px] rounded-full bg-[#071526] transition-all duration-300 ${
                mobileOpen ? 'w-5.5 translate-y-[3.4px] rotate-45' : 'w-6'
              }`}
            />
            <span
              className={`block h-[1.75px] rounded-full bg-[#071526] transition-all duration-300 ${
                mobileOpen ? 'w-5.5 -translate-y-[3.4px] -rotate-45' : 'w-4'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Smooth mobile slide-down menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#e8eef3] bg-white/98 md:hidden"
          >
            <nav className="flex flex-col px-6 pt-3 pb-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#f1f5f9] py-3.5 text-[16px] font-medium tracking-[-0.02em] text-[#0b1929] transition-colors last:border-b-0 hover:text-[#0284c7]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal({
                    type: 'membership',
                    title: 'Become a Solvana Member',
                    subtitle:
                      'Tell us a bit about your goals and we will match you with a wellness guide.',
                  });
                }}
                className="mt-5 w-full cursor-pointer rounded-full bg-[#061423] py-3 text-[13.5px] font-medium text-white"
              >
                Become a Member
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

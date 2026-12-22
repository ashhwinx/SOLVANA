import { motion } from 'framer-motion';
import BracketEyebrow from './BracketEyebrow';
import { journalArticles } from '../data/solvanaData';

export default function Journal({ onOpenModal }) {
  return (
    <section id="journal" className="bg-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-10 md:px-12">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end md:gap-6">
          <div>
            <BracketEyebrow>THE WEEKLY JOURNAL</BracketEyebrow>
            <h2 className="solvana-subheading mt-4 text-[30px] text-[#0c1b2a] sm:text-[42px] md:text-[46px]">
              Ideas for feeling a little
              <br />
              better, every day.
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenModal({
                type: 'article',
                title: 'The Weekly Journal',
                subtitle:
                  'Browse all articles on sleep, mindful routines, balanced nutrition, and sustainable movement.',
                article: journalArticles[0],
              })
            }
            className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#061423] px-5.5 py-2.5 text-[12px] font-medium text-white transition-colors hover:bg-[#10263f]"
          >
            See all Blogs
          </button>
        </div>

        {/* Horizontal swipeable cards on mobile, 3-col editorial grid on md+ */}
        <div className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:mt-10 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {journalArticles.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group w-[78vw] max-w-[300px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink"
            >
              <div
                className={`overflow-hidden rounded-[14px] bg-[#e2e8f0] ${article.aspectClass}`}
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="mt-4 text-[9.5px] font-medium uppercase tracking-[0.12em] text-[#94a3b8]">
                {article.category}
              </div>

              <h3 className="mt-1.5 text-[17.5px] font-medium leading-[1.3] tracking-[-0.025em] text-[#0c1b2a] sm:text-[18px]">
                {article.title}
              </h3>

              <button
                type="button"
                onClick={() =>
                  onOpenModal({
                    type: 'article',
                    title: article.title,
                    subtitle: `${article.category} · ${article.readTime}`,
                    article,
                  })
                }
                className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-full border border-[#d6dde6] px-4.5 py-1.5 text-[11.5px] font-medium text-[#334155] transition-colors hover:border-[#061423] hover:bg-[#061423] hover:text-white"
              >
                Read Article
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

import React, { useEffect, useState, type ReactNode } from 'react';
import SEO from './SEO';
import Layout, { PageHero } from './Layout';

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

interface Props {
  seo: { title: string; description: string; keywords: string; url: string };
  title: ReactNode;
  updated: string;
  intro: string;
  /** The few things people most want to know, shown above everything else. */
  summary: Array<{ title: string; text: string }>;
  sections: LegalSection[];
}

export const Mail = () => (
  <a href="mailto:team@songram.app" className="text-primary-300 underline decoration-primary-400/30 underline-offset-4 hover:decoration-primary-300">
    team@songram.app
  </a>
);

/** A bullet list in the legal pages' style. */
export const Points: React.FC<{ items: ReactNode[] }> = ({ items }) => (
  <ul className="legal-list">
    {items.map((item, i) => (
      <li key={i}>
        <span className="legal-bullet" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

/** A legal document: a short summary, numbered sections, and a contents list that follows the reader. */
const LegalDoc: React.FC<Props> = ({ seo, title, updated, intro, summary, sections }) => {
  const [current, setCurrent] = useState(sections[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: '-20% 0px -70% 0px' },
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <Layout>
      <SEO {...seo} />
      <PageHero width="max-w-6xl" eyebrow={`Legal · Updated ${updated}`} title={title} intro={intro} />
      <div className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[220px_1fr]">
          <nav aria-label="Contents" className="hidden lg:block">
            <ol className="sticky top-28 space-y-1 border-l border-white/10 text-sm">
              {sections.map(({ id, title: name }, i) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`-ml-px block border-l py-1.5 pl-4 transition-colors ${
                      current === id ? 'border-primary-400 text-white' : 'border-transparent text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    <span className="mr-2 font-mono text-xs text-gray-600">{String(i + 1).padStart(2, '0')}</span>
                    {name}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="min-w-0 max-w-3xl">
            <div className="mb-14 grid gap-3 sm:grid-cols-2">
              {summary.map(({ title: point, text }) => (
                <div key={point} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <h2 className="mb-1.5 text-sm font-semibold text-white">{point}</h2>
                  <p className="text-sm leading-relaxed text-gray-400">{text}</p>
                </div>
              ))}
            </div>

            {sections.map(({ id, title: name, body }, i) => (
              <section key={id} id={id} className="legal-section scroll-mt-28">
                <h2 className="legal-heading">
                  <span className="font-mono text-sm text-primary-300">{String(i + 1).padStart(2, '0')}</span>
                  {name}
                </h2>
                <div className="legal-text space-y-4">{body}</div>
              </section>
            ))}
          </article>
        </div>
      </div>
    </Layout>
  );
};

export default LegalDoc;

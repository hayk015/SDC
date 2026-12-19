"use client";
import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Calendar, Clock, X } from 'lucide-react';
import clsx from 'clsx';
import { SDC_BLOGS, type BlogPost, getBlogImage } from '../data/blogData';
import { Button } from '../components/ui/Button';
import { useNavigation } from '../context/NavigationContext';

const CATEGORIES = [
  'All',
  'Tutorial',
  'Story',
  'AI',
  'Career',
  'Workshop',
  'Dev',
  'Culture',
];

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);
  const { navigate } = useNavigation();

  const featured = SDC_BLOGS.find((b) => b.featured) || SDC_BLOGS[0];

  const filteredPosts = useMemo(() => {
    let posts = SDC_BLOGS.filter((b) => !b.featured);
    if (selectedCategory !== 'All') {
      posts = posts.filter(
        (b) => b.tag.toLowerCase() === selectedCategory.toLowerCase()
      );
    }
    return posts;
  }, [selectedCategory]);

  return (
    <div className="bg-canvas text-ink">
      {/* 1. Editorial Header */}
      <section className="bg-canvas pt-28 pb-10 lg:pt-36 lg:pb-14">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-inkSoft">
            ( SDC CIT · Build Logs &amp; Engineering Notes )
          </span>
          <h1 className="kringle-h1 mt-4 text-ink">
            The Blog{' '}
            <span className="font-normal text-ink/35">
              ({SDC_BLOGS.length})
            </span>
          </h1>
          <p className="kringle-lead mt-4 max-w-2xl text-inkSoft">
            Stories, tutorials, and engineering reflections from students learning in public. Read what CIT makers built, broke, and shipped.
          </p>
        </div>
      </section>

      {/* 2. Featured Dispatch Poster */}
      <section className="bg-canvas pb-14">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <article className="overflow-hidden rounded-[32px] bg-logoIndigo p-7 text-white shadow-kringle-lg sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.95fr]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-logoMagenta px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-white">
                    {featured.tag.toLowerCase() === 'featured'
                      ? 'Featured Dispatch'
                      : `Featured · ${featured.tag}`}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-white/80">
                    <Calendar size={13} />
                    {featured.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-white/80">
                    <Clock size={13} />
                    {featured.readTime}
                  </span>
                </div>

                <h2 className="kringle-h2 mt-5 text-white">{featured.title}</h2>
                <p className="kringle-lead mt-4 max-w-xl text-white/85">
                  {featured.summary}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                  <span className="font-mono text-xs uppercase tracking-wider text-logoSky">
                    By {featured.author}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(featured)}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
                  >
                    <span>Read Story</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-[24px] bg-white/10 shadow-card">
                {featured.imageUrl && getBlogImage(featured.imageUrl) ? (
                  <img
                    src={getBlogImage(featured.imageUrl)}
                    alt={featured.title}
                    className="h-[260px] sm:h-[340px] w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="logo-gradient-bg flex h-[280px] items-center justify-center font-display text-3xl font-bold text-white">
                    SDC Dispatch
                  </div>
                )}
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 3. Sticky Topic Filters */}
      <section className="sticky top-[74px] sm:top-[84px] z-20 border-y border-ink/12 bg-canvas/90 py-3.5 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center gap-2 px-5 sm:px-8">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-inkSoft">
            Topics:
          </span>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={clsx(
                  'rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-300',
                  active
                    ? 'bg-ink text-white shadow-card'
                    : 'bg-white/80 text-inkSoft hover:bg-white hover:text-ink'
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. 3-Column Editorial Grid */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => {
              const imgSrc = post.imageUrl ? getBlogImage(post.imageUrl) : undefined;
              const isDiagram =
                post.id === 'demystifying-mcp-rag-agents' ||
                post.id === 'fde-not-software-engineer';

              return (
                <article
                  key={post.id}
                  onClick={() => setActiveArticle(post)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveArticle(post);
                    }
                  }}
                  className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] bg-white p-6 shadow-card transition-all duration-500 ease-kringle hover:-translate-y-1.5 hover:shadow-kringle"
                >
                  <div>
                    {imgSrc && (
                      <div
                        className={clsx(
                          'mb-5 w-full overflow-hidden rounded-[18px]',
                          post.id === 'demystifying-mcp-rag-agents'
                            ? 'flex aspect-[4/3] items-center justify-center bg-[#FAF8F5] p-2'
                            : post.id === 'fde-not-software-engineer'
                            ? 'flex aspect-video items-center justify-center bg-canvas p-2'
                            : 'aspect-video bg-canvasAlt'
                        )}
                      >
                        <img
                          src={imgSrc}
                          alt={post.title}
                          className={clsx(
                            'h-full w-full transition-transform duration-700 ease-kringle group-hover:scale-105',
                            isDiagram
                              ? 'object-contain'
                              : 'object-cover object-center'
                          )}
                          loading="lazy"
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-logoLavender px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                        {post.tag}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-inkSoft">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="kringle-h4 mt-4 text-ink transition-colors group-hover:text-logoIndigo">
                      {post.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-inkSoft line-clamp-3">
                      {post.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-ink/10 pt-4">
                    <span className="text-xs font-semibold text-logoPurple">
                      {post.author}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink transition-colors group-hover:text-logoMagenta">
                      <span>Read</span>
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Writer CTA Poster */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[32px] bg-logoMagenta p-8 text-white shadow-kringle-lg sm:p-12 md:flex-row md:items-center">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-white/80">
                ( Submissions Open )
              </span>
              <h2 className="kringle-h3 mt-2 text-white">
                Want to write for SDC?
              </h2>
              <p className="kringle-body mt-2 max-w-xl text-white/85">
                We help you refine your draft, create diagrams, and publish your work in front of hundreds of student makers.
              </p>
            </div>
            <Button
              variant="outline"
              size="md"
              className="!border-white !bg-white !text-ink hover:!bg-ink hover:!text-white hover:!border-ink"
              onClick={() => navigate('contact')}
            >
              <span>Submit an Article</span>
              <ArrowUpRight size={15} className="ml-1.5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Clean Kringle Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-md animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[32px] bg-canvas p-7 sm:p-10 text-ink shadow-kringle-lg">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="sticky float-right top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-logoMagenta text-white shadow-card transition-transform hover:rotate-90 active:scale-95"
              aria-label="Close article"
            >
              <X size={18} />
            </button>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="rounded-full bg-logoLavender px-3 py-1 font-mono text-xs font-semibold uppercase text-ink">
                {activeArticle.tag}
              </span>
              <span className="text-xs text-inkSoft">
                {activeArticle.date} · {activeArticle.readTime}
              </span>
            </div>

            <h2 className="kringle-h3 mt-4 text-ink">{activeArticle.title}</h2>
            <p className="mt-2 font-mono text-xs font-semibold text-logoIndigo">
              By {activeArticle.author}
            </p>

            <div className="mt-6 space-y-4 border-t border-ink/12 pt-6 text-base leading-relaxed text-inkSoft">
              {activeArticle.imageUrl && getBlogImage(activeArticle.imageUrl) && (
                <div
                  className={clsx(
                    'mb-6 flex items-center justify-center overflow-hidden rounded-[22px]',
                    activeArticle.id === 'demystifying-mcp-rag-agents'
                      ? 'bg-[#FAF8F5] p-3'
                      : activeArticle.id === 'fde-not-software-engineer' ||
                        activeArticle.id === 'how-we-built-new-sdc-website'
                      ? 'bg-white p-2'
                      : 'bg-canvasAlt'
                  )}
                >
                  <img
                    src={getBlogImage(activeArticle.imageUrl)}
                    alt={activeArticle.title}
                    className={clsx(
                      'w-full',
                      activeArticle.id === 'demystifying-mcp-rag-agents' ||
                        activeArticle.id === 'fde-not-software-engineer' ||
                        activeArticle.id === 'how-we-built-new-sdc-website'
                        ? 'max-h-[520px] object-contain'
                        : 'max-h-80 object-cover object-center'
                    )}
                  />
                </div>
              )}

              {activeArticle.content.map((paragraph, idx) => (
                <p key={idx} className="text-ink/85">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex justify-end border-t border-ink/12 pt-5">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setActiveArticle(null)}
              >
                Close Reader
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

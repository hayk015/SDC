"use client";
import { useState, useMemo } from 'react'
import clsx from 'clsx'
import { SDC_BLOGS, BlogPost, getBlogImage } from '../data/blogData'
import { PixelHeart, PixelSpark } from '../components/ui/PixelArt'
import { Button } from '../components/ui/Button'
import ElectricBorder from '../components/ui/ElectricBorder'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useNavigation } from '../context/NavigationContext'
import { X, ArrowRight, Clock, Calendar } from 'lucide-react'

const CATEGORIES = [
  'All',
  'Tutorial',
  'Story',
  'AI',
  'Career',
  'Workshop',
  'Dev',
  'Culture',
]

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null)
  const { ref, isVisible } = useScrollReveal()
  const { navigate } = useNavigation()

  const featured = SDC_BLOGS.find((b) => b.featured) || SDC_BLOGS[0]

  const filteredPosts = useMemo(() => {
    let posts = SDC_BLOGS.filter((b) => !b.featured)
    if (selectedCategory !== 'All') {
      posts = posts.filter((b) => b.tag.toLowerCase() === selectedCategory.toLowerCase())
    }
    return posts
  }, [selectedCategory])

  return (
    <div className="bg-cream">
      {/* Blog Hero Section */}
      <section className="border-b-2 border-ink bg-sky px-6 py-10 md:px-10 md:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="pixel text-[11px] text-ink md:text-xs">
              SDC CIT / BUILD LOGS &amp; STORIES
            </span>
            <h1 className="mt-4 font-display text-4xl font-black uppercase leading-[0.92] tracking-tight sm:text-5xl md:text-6xl">
              The
              <br />
              Blog<span className="text-pink">.</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-snug text-ink md:text-lg">
              Stories, tutorials, and engineering reflections from students learning in public. Every article helps you skip the struggle.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="day-chip">
                <span className="pixel text-[10px]">{SDC_BLOGS.length} ARTICLES</span>
              </span>
              <span className="rounded-full border-2 border-ink bg-lime px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink shadow-hard">
                Read / Learn / Build
              </span>
            </div>
          </div>

          <div className="relative hidden items-center justify-center lg:flex">
            <div className="blob-magenta relative h-64 w-full max-w-xs border-[3px] border-ink shadow-hard card-hover">
              <PixelHeart
                cell="12px"
                on="#FFB5F8"
                off="#52014A"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-float"
              />
              <div className="absolute right-6 top-6 h-10 w-10 rounded-full border-[3px] border-ink bg-lime animate-pulse-soft" />
              <div className="absolute bottom-6 left-6 h-8 w-8 rounded-full border-[3px] border-ink bg-cream animate-pulse-soft" />
              <PixelSpark cell="5px" color="#FFFFFF" className="absolute right-8 bottom-8 animate-pulse-soft" />
              <div className="absolute -left-6 -top-4 rotate-[-6deg] border-[3px] border-ink bg-lime px-3 py-2 shadow-hard">
                <span className="pixel text-[9px]">ENGINEERING NOTES</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article Section */}
      <section className="border-b-2 border-ink bg-cream px-6 py-12 md:px-10 md:py-16">
        <div className="section-head mb-8">
          <span className="pixel text-xs text-ink md:text-sm">FEATURED DISPATCH</span>
        </div>

        <article className="overflow-hidden rounded-[36px] border-[3px] border-ink bg-creamDeep p-7 md:p-10 shadow-hard card-hover">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border-2 border-ink bg-pink px-3.5 py-1 text-xs font-black uppercase text-ink">
                  {featured.tag}
                </span>
                <span className="flex items-center gap-1.5 text-xs font-bold text-inkSoft">
                  <Calendar size={13} />
                  {featured.date}
                </span>
                <span className="flex items-center gap-1.5 text-xs font-bold text-inkSoft">
                  <Clock size={13} />
                  {featured.readTime}
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-black uppercase leading-tight md:text-4xl">
                {featured.title}
              </h2>

              <p className="mt-4 text-base font-medium leading-relaxed text-ink md:text-lg">
                {featured.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink/20 pt-4">
                <span className="font-display text-xs font-bold uppercase tracking-wider text-peri">
                  By {featured.author}
                </span>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setActiveArticle(featured)}
                >
                  Read Story
                </Button>
              </div>
            </div>

            <div className="relative min-h-[220px] lg:min-h-[280px] overflow-hidden rounded-[28px] border-[3px] border-ink bg-sky shadow-hard">
              {featured.imageUrl && getBlogImage(featured.imageUrl) ? (
                <img
                  src={getBlogImage(featured.imageUrl)}
                  alt={featured.title}
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                />
              ) : (
                <div className="blob-indigo relative flex h-full min-h-[220px] w-full items-center justify-center p-6">
                  <PixelHeart cell="10px" on="#AEADFF" off="#1714B0" className="animate-float" />
                  <PixelSpark cell="5px" color="#FFFFFF" className="absolute right-4 bottom-4" />
                </div>
              )}
            </div>
          </div>
        </article>
      </section>

      {/* Category Filter Chips Bar */}
      <section className="sticky top-[73px] z-20 border-b-2 border-ink bg-creamDeep/95 backdrop-blur px-6 py-4 md:px-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="pixel mr-2 text-[10px] text-inkSoft">TOPICS:</span>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={clsx(
                  'rounded-full border-2 border-ink px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider transition-all',
                  active
                    ? 'bg-lime text-ink shadow-[3px_3px_0_#000] -translate-y-0.5'
                    : 'bg-cream text-ink hover:bg-lime/30'
                )}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </section>

      {/* Articles Feed Grid */}
      <section className="px-6 py-12 md:px-10 md:py-20">
        <div
          ref={ref}
          className={clsx(
            'grid gap-6 md:grid-cols-2 lg:grid-cols-3 reveal',
            isVisible && 'visible'
          )}
        >
          {filteredPosts.map((post, i) => (
            <article
              key={post.id}
              className={clsx(
                'flex flex-col justify-between overflow-hidden rounded-[32px] border-2 border-ink bg-cream p-7 card-hover shadow-hard-soft',
                `stagger-${(i % 3) + 1}`
              )}
            >
              <div>
                {post.imageUrl && getBlogImage(post.imageUrl) && (
                  <div
                    className={clsx(
                      'mb-4 w-full overflow-hidden rounded-[20px] border-2 border-ink shadow-hard-soft transition-all duration-300',
                      post.id === 'demystifying-mcp-rag-agents'
                        ? 'aspect-[4/3] bg-[#FAF8F5] flex items-center justify-center p-2'
                        : post.id === 'fde-not-software-engineer'
                        ? 'aspect-video bg-white flex items-center justify-center p-2'
                        : 'aspect-video bg-sky/20'
                    )}
                  >
                    <img
                      src={getBlogImage(post.imageUrl)}
                      alt={post.title}
                      className={clsx(
                        'h-full w-full transition-transform duration-300 hover:scale-105',
                        post.id === 'demystifying-mcp-rag-agents' || post.id === 'fde-not-software-engineer'
                          ? 'object-contain'
                          : 'object-cover object-center'
                      )}
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between gap-3">
                  <span className="pixel rounded-full border border-ink bg-creamDeep px-3 py-1 text-[9px] font-bold uppercase text-ink">
                    {post.tag}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-bold text-inkSoft">
                    <Clock size={12} />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-black uppercase leading-tight tracking-tight text-ink md:text-2xl">
                  {post.title}
                </h3>

                <p className="mt-3 text-sm font-medium leading-relaxed text-inkSoft line-clamp-3">
                  {post.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-ink/15 pt-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-extrabold text-peri">
                    {post.author}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(post)}
                    className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-ink transition-colors hover:text-peri"
                  >
                    <span>Read</span>
                    <ArrowRight size={13} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Writer CTA Box */}
        <div className="mt-16 overflow-hidden rounded-[36px] border-[3px] border-ink bg-pink p-8 md:p-12 shadow-hard">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="pixel text-[10px] text-ink">SUBMISSIONS OPEN</span>
              <h2 className="mt-2 font-display text-2xl font-black uppercase md:text-4xl text-ink">
                Want to write for SDC?
              </h2>
              <p className="mt-2 max-w-xl text-base font-medium text-ink md:text-lg">
                We help you refine your draft, create illustrations, and publish your work in front of hundreds of student makers.
              </p>
            </div>
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('contact')}
            >
              Submit an Article
            </Button>
          </div>
        </div>
      </section>

      {/* Reader Modal / Overlay */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/75 backdrop-blur-sm animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null)
          }}
        >
          <ElectricBorder
            color="#00D2FF"
            borderRadius={36}
            thickness={3}
            chaos={0.14}
            className="w-full max-w-2xl max-h-[90vh]"
          >
            <div className="relative max-h-[90vh] w-full overflow-y-auto rounded-[36px] border-[4px] border-ink bg-cream p-7 md:p-10 shadow-hard">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-pink p-1 shadow-hard transition-transform active:scale-95 hover:rotate-90"
                aria-label="Close article"
              >
                <X size={20} strokeWidth={2.5} />
              </button>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="rounded-full border border-ink bg-lime px-3 py-1 text-xs font-black uppercase text-ink">
                  {activeArticle.tag}
                </span>
                <span className="text-xs font-bold text-inkSoft">
                  {activeArticle.date} · {activeArticle.readTime}
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-black uppercase leading-tight md:text-3xl text-ink">
                {activeArticle.title}
              </h2>

              <p className="mt-2 text-sm font-bold text-peri">
                By {activeArticle.author}
              </p>

              <div className="mt-6 border-t-2 border-ink/20 pt-6 space-y-4 text-base leading-relaxed text-ink">
                {activeArticle.imageUrl && getBlogImage(activeArticle.imageUrl) && (
                  <div
                    className={clsx(
                      'mb-6 overflow-hidden rounded-[24px] border-2 border-ink shadow-hard flex items-center justify-center',
                      activeArticle.id === 'demystifying-mcp-rag-agents'
                        ? 'bg-[#FAF8F5] p-3'
                        : activeArticle.id === 'fde-not-software-engineer' || activeArticle.id === 'how-we-built-new-sdc-website'
                        ? 'bg-white p-2'
                        : 'bg-sky/20'
                    )}
                  >
                    <img
                      src={getBlogImage(activeArticle.imageUrl)}
                      alt={activeArticle.title}
                      className={clsx(
                        'w-full transition-transform duration-300',
                        activeArticle.id === 'demystifying-mcp-rag-agents' || activeArticle.id === 'fde-not-software-engineer' || activeArticle.id === 'how-we-built-new-sdc-website'
                          ? 'max-h-[520px] object-contain'
                          : 'max-h-80 object-cover object-center'
                      )}
                    />
                  </div>
                )}
                {activeArticle.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex justify-end border-t border-ink/20 pt-4">
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => setActiveArticle(null)}
                >
                  Close Article
                </Button>
              </div>
            </div>
          </ElectricBorder>
        </div>
      )}
    </div>
  )
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import BlogInlineForm from '@/components/BlogInlineForm';
import { fetchContent, resolveAssetUrl } from '@/lib/api';
import type { BlogPost } from '@/components/BlogGrid';

export const dynamic = 'force-dynamic';

function renderRichText(text: string): React.ReactNode {
  // Support **bold** segments safely without dangerouslySetInnerHTML
  const renderBoldSegments = (input: string) =>
    input.split(/(\*\*[^*]+\*\*)/g).map((part, idx) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={idx} className="font-bold text-slate-950">
          {part.slice(2, -2)}
        </strong>
      ) : (
        part
      )
    );

  // Auto-bold short lead-in labels like "Overview: ..."
  const match = text.match(/^([^:\n]{2,48}:)(\s+[\s\S]+)$/);
  if (match && !match[1].includes('http')) {
    return (
      <>
        <strong className="font-bold text-slate-950">{match[1]}</strong>
        {renderBoldSegments(match[2])}
      </>
    );
  }
  return renderBoldSegments(text);
}

async function loadPost(slug: string): Promise<{ post: BlogPost | null; related: BlogPost[] }> {
  const data = await fetchContent('blog_page');
  const posts: BlogPost[] = Array.isArray(data.posts) ? data.posts : [];
  const published = posts.filter((p) => (p.status || 'published').toLowerCase() !== 'draft');
  const post = published.find((p) => p.id === slug) || null;
  const related = published.filter((p) => p.id !== slug).slice(0, 4);
  return { post, related };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { post } = await loadPost(slug);
  if (!post) return { title: 'Article Not Found — Addymize' };
  return {
    title: post.metaTitle || `${post.title} — Addymize Blog`,
    description: post.metaDescription || post.excerpt || undefined,
    keywords: post.metaKeywords || undefined,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { post, related } = await loadPost(slug);
  if (!post) notFound();

  const img = resolveAssetUrl(post.image);
  const paragraphs = (post.content || '')
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  // Place CTA banner + inline form after at least ~6–7 lines (~340 chars)
  let charCount = 0;
  let splitIdx = 0;
  for (let i = 0; i < paragraphs.length; i++) {
    charCount += paragraphs[i].length;
    splitIdx = i + 1;
    if (charCount >= 340) break;
  }
  const introParagraphs = paragraphs.slice(0, splitIdx);
  const restParagraphs = paragraphs.slice(splitIdx);

  return (
    <SiteShell>
      {/* Top gradient header */}
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 pt-28 pb-12 sm:pb-16 text-white">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-blue-300 mb-5">
            <Link href="/blog" className="hover:text-white transition-colors">
              ← Back to Blog
            </Link>
            {post.category && (
              <>
                <span className="text-slate-600">/</span>
                <span className="px-3 py-1 rounded-full bg-white/10 text-white border border-white/15 uppercase tracking-wider text-[10px]">
                  {post.category}
                </span>
              </>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight max-w-4xl">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300">
            <span className="font-semibold text-white">{post.author || 'Addymize Editorial'}</span>
            {post.date && <span>Published: {post.date}</span>}
            {post.updatedDate && <span>Updated: {post.updatedDate}</span>}
            {post.readTime && <span>{post.readTime}</span>}
          </div>
        </div>
      </section>

      {/* Main article + sidebar */}
      <section className="py-0 sm:py-14 bg-white sm:bg-slate-50">
        <div className="w-full max-w-[1400px] mx-auto px-0 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
            <article className="lg:col-span-8 bg-white rounded-none sm:rounded-3xl border-0 sm:border border-slate-200/80 shadow-none sm:shadow-sm overflow-hidden">
              {img && (
                <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                  <img src={img} alt={post.title || ''} className="w-full h-full object-cover" />
                </div>
              )}

              <div className="px-4 py-5 sm:p-10 space-y-5">
                {post.excerpt && (
                  <p className="text-base sm:text-lg font-medium text-slate-800 leading-[1.7] text-justify hyphens-auto border-l-4 border-blue-600 pl-4 pr-4 py-2 bg-blue-50/40 rounded-r-xl">
                    {post.excerpt}
                  </p>
                )}

                {/* First ~6–7 lines of article content before CTA + Form */}
                {introParagraphs.length > 0 && (
                  <div className="space-y-4 text-[15px] sm:text-base text-slate-800 leading-[1.8] text-justify hyphens-auto">
                    {introParagraphs.map((para, i) => (
                      <p key={i} className="whitespace-pre-line">
                        {renderRichText(para)}
                      </p>
                    ))}
                  </div>
                )}

                {/* Dark Navy Consultation Banner matching reference */}
                <div className="rounded-2xl bg-gradient-to-r from-[#0b1f4d] via-[#12337d] to-[#1d4ed8] p-5 sm:p-6 text-white shadow-md space-y-3">
                  <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                    Confused about Website, CRM or Digital Growth?
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-100">
                    Don&apos;t worry, talk to our expert team for free.
                  </p>
                  <button
                    type="button"
                    data-open-popup="Addymize CRM"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e2ff3d] hover:bg-[#d8f52e] text-slate-950 text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
                  >
                    <span>Free Consultation</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>

                {/* Inline Addymize Enquiry Form */}
                <BlogInlineForm postTitle={post.title} category={post.category} />

                {/* Remaining article content after the Form */}
                {restParagraphs.length > 0 && (
                  <div className="space-y-5 text-[15px] sm:text-base text-slate-800 leading-[1.8] text-justify hyphens-auto pt-2">
                    {restParagraphs.map((para, i) => (
                      <p key={i} className="whitespace-pre-line">
                        {renderRichText(para)}
                      </p>
                    ))}
                  </div>
                )}

                <div className="pt-8 mt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors"
                  >
                    <span>←</span>
                    <span>All Articles</span>
                  </Link>
                  <button
                    type="button"
                    data-open-popup="true"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>Talk to Our Team</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </article>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6 px-4 pb-8 sm:px-0 sm:pb-0">
              <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-md space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-lime-300/20 text-lime-300 text-[11px] font-bold uppercase tracking-wider">
                  Free Consultation
                </span>
                <h3 className="text-xl font-bold leading-snug">Ready to Grow Your Business?</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Get a custom website, CRM, HRMS, or SEO roadmap tailored for your team.
                </p>
                <button
                  type="button"
                  data-open-popup="true"
                  className="w-full py-3 rounded-full bg-lime-300 hover:bg-lime-200 text-slate-900 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Request Free Quote →
                </button>
              </div>

              {related.length > 0 && (
                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 space-y-4">
                  <h3 className="text-base font-bold text-slate-900">Recent Articles</h3>
                  <div className="space-y-4">
                    {related.map((r) => {
                      const rImg = resolveAssetUrl(r.image);
                      return (
                        <Link
                          key={r.id}
                          href={`/blog/${r.id}`}
                          className="group flex items-start gap-3 pb-4 border-b border-slate-100 last:border-0 last:pb-0"
                        >
                          {rImg && (
                            <img
                              src={rImg}
                              alt={r.title || ''}
                              className="w-16 h-12 rounded-xl object-cover shrink-0 bg-slate-100"
                            />
                          )}
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                              {r.title}
                            </div>
                            <div className="text-[11px] text-slate-500 mt-1">{r.date}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

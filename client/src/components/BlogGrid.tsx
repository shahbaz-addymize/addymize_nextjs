'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { resolveAssetUrl } from '@/lib/api';

export interface BlogPost {
  id: string;
  status?: string;
  category?: string;
  title?: string;
  excerpt?: string;
  content?: string;
  image?: string;
  author?: string;
  date?: string;
  updatedDate?: string;
  readTime?: string;
  metaTitle?: string;
  metaKeywords?: string;
  metaDescription?: string;
}

export default function BlogGrid({ posts }: { posts: BlogPost[] }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => {
      if (p.category?.trim()) set.add(p.category.trim());
    });
    return ['All', ...Array.from(set)];
  }, [posts]);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return posts;
    return posts.filter((p) => (p.category || '').trim() === activeCategory);
  }, [posts, activeCategory]);

  return (
    <div className="space-y-10">
      {/* Category filter pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Blog cards grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-3xl border border-slate-200">
          <p className="text-slate-500 text-sm">No articles found in this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((post) => {
            const img = resolveAssetUrl(post.image);
            return (
              <article
                key={post.id}
                className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <Link href={`/blog/${post.id}`} className="block aspect-[16/10] bg-slate-100 overflow-hidden relative">
                  {img ? (
                    <img
                      src={img}
                      alt={post.title || ''}
                      className="w-full h-full object-cover group-hover:scale-105 transform-gpu transition-[scale,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center text-slate-400 text-xs font-semibold">
                      Addymize Blog
                    </div>
                  )}
                  {post.category && (
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-slate-900 text-[11px] font-bold uppercase tracking-wider shadow-sm">
                      {post.category}
                    </span>
                  )}
                </Link>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mb-3">
                    {post.date && <span>{post.date}</span>}
                    {post.readTime && (
                      <>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </>
                    )}
                  </div>

                  <Link href={`/blog/${post.id}`} className="block">
                    <h2 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                  </Link>

                  {post.excerpt && (
                    <p className="text-sm text-slate-600 leading-relaxed mt-3 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                  )}

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-700 truncate">
                      {post.author || 'Addymize Editorial'}
                    </span>
                    <Link
                      href={`/blog/${post.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 shrink-0"
                    >
                      <span>Read Article</span>
                      <span className="group-hover:translate-x-0.5 transition-[translate,transform] duration-300">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

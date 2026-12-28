import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import BlogGrid, { BlogPost } from '@/components/BlogGrid';
import { fetchContent } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchContent('blog_page');
  return {
    title: data.seo?.metaTitle || 'Blog — Addymize Web Solutions',
    description:
      data.seo?.metaDescription ||
      'Practical articles on custom web development, CRM & HRMS automation, SEO strategies, and conversion-focused UI/UX.',
    keywords: data.seo?.metaKeywords || undefined,
  };
}

export default async function BlogPage() {
  const data = await fetchContent('blog_page');
  const allPosts: BlogPost[] = Array.isArray(data.posts) ? data.posts : [];
  const published = allPosts.filter((p) => (p.status || 'published').toLowerCase() !== 'draft');

  return (
    <SiteShell>
      <PageHero hero={data.hero} />

      {/* Overlapping Rounded-Top Blog Content Sheet */}
      <section
        style={data.sectionBg ? { backgroundColor: data.sectionBg, backgroundImage: 'none' } : undefined}
        className="relative z-20 -mt-8 sm:-mt-12 w-full bg-slate-50 rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-12px_36px_-8px_rgba(15,23,42,0.10)] pt-12 sm:pt-16 pb-14 sm:pb-20"
      >
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <BlogGrid posts={published} />
        </div>
      </section>
    </SiteShell>
  );
}

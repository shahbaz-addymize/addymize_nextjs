import type { MetadataRoute } from 'next';
import { fetchContent } from '@/lib/api';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const blog = await fetchContent('blog_page');
  const posts = Array.isArray(blog.posts) ? blog.posts : [];

  const staticRoutes = [
    '',
    '/products',
    '/services',
    '/about',
    '/blog',
    '/pay',
    '/privacy-policy',
    '/terms-of-service',
    '/refund-policy',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const blogRoutes = posts
    .filter((p: any) => (p.status || 'published').toLowerCase() !== 'draft' && p.id)
    .map((p: any) => ({
      url: `${baseUrl}/blog/${p.id}`,
      lastModified: new Date(),
    }));

  return [...staticRoutes, ...blogRoutes];
}

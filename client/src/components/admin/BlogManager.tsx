'use client';

import { useState } from 'react';
import { API_URL } from '@/lib/api';
import { Field, HeroEditor, ImageUploadInput, SectionBgPicker, SeoFields, cardCls, inputCls } from './AdminUI';

export default function BlogManager({
  blog,
  onBlogChange,
  onSavePage,
  dark,
  notify,
}: {
  blog: Record<string, any>;
  onBlogChange: (next: Record<string, any>) => void;
  onSavePage: () => Promise<void>;
  dark: boolean;
  notify: (msg: string, ok?: boolean) => void;
}) {
  const posts: any[] = Array.isArray(blog.posts) ? blog.posts : [];
  const [modalOpen, setModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [draft, setDraft] = useState<Record<string, any>>({});
  const [busy, setBusy] = useState(false);

  const openNew = () => {
    setEditingIndex(null);
    setDraft({
      id: '',
      status: 'published',
      category: 'General',
      title: '',
      excerpt: '',
      content: '',
      image: '',
      author: 'Addymize Editorial',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      updatedDate: '',
      readTime: '4 min read',
      metaTitle: '',
      metaKeywords: '',
      metaDescription: '',
    });
    setModalOpen(true);
  };

  const openEdit = (idx: number) => {
    setEditingIndex(idx);
    setDraft({ ...posts[idx], status: posts[idx].status || 'published' });
    setModalOpen(true);
  };

  const savePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!String(draft.title || '').trim()) {
      notify('Article title is required.', false);
      return;
    }
    setBusy(true);
    try {
      const isNew = editingIndex === null;
      const url = isNew ? `${API_URL}/api/blog/posts` : `${API_URL}/api/blog/posts/${editingIndex}`;
      const res = await fetch(url, {
        method: isNew ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(draft),
      });
      const json = await res.json();
      if (!res.ok) {
        notify(json.message || 'Failed to save article.', false);
        return;
      }
      onBlogChange({ ...blog, posts: json.posts || posts });
      setModalOpen(false);
      notify(isNew ? 'Article published!' : 'Article updated!');
    } finally {
      setBusy(false);
    }
  };

  const toggleStatus = async (idx: number) => {
    const res = await fetch(`${API_URL}/api/blog/posts/${idx}/status`, {
      method: 'PATCH',
      credentials: 'include',
    });
    const json = await res.json();
    if (res.ok && json.posts) {
      onBlogChange({ ...blog, posts: json.posts });
      notify(`Status changed to ${json.post?.status || 'updated'}.`);
    }
  };

  const removePost = async (idx: number) => {
    if (!window.confirm('Delete this blog article permanently?')) return;
    const res = await fetch(`${API_URL}/api/blog/posts/${idx}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    const json = await res.json();
    if (res.ok && json.posts) {
      onBlogChange({ ...blog, posts: json.posts });
      notify('Article deleted.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className={`${cardCls(dark)} flex flex-wrap items-center justify-between gap-4`}>
        <div>
          <h2 className={`text-lg font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            Blog Articles ({posts.length})
          </h2>
          <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Fast list view — click Edit to open the article editor modal.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={openNew}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
          >
            + Add New Article
          </button>
          <button
            type="button"
            onClick={onSavePage}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
          >
            Save Banner &amp; SEO
          </button>
        </div>
      </div>

      {/* Articles table */}
      <div className={`${cardCls(dark)} p-0 overflow-hidden`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr
                className={`text-[11px] uppercase tracking-wider border-b ${
                  dark ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                <th className="py-3.5 px-4 font-bold">Article</th>
                <th className="py-3.5 px-4 font-bold">Category</th>
                <th className="py-3.5 px-4 font-bold">Status</th>
                <th className="py-3.5 px-4 font-bold">Dates</th>
                <th className="py-3.5 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${dark ? 'divide-slate-800' : 'divide-slate-100'}`}>
              {posts.map((post, idx) => {
                const isDraft = (post.status || 'published').toLowerCase() === 'draft';
                return (
                  <tr
                    key={`${post.id}-${idx}`}
                    className={dark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50/80'}
                  >
                    <td className="py-3.5 px-4 max-w-xs">
                      <div className={`font-bold line-clamp-1 ${dark ? 'text-white' : 'text-slate-900'}`}>
                        {post.title}
                      </div>
                      <div className={`text-[11px] font-mono mt-0.5 ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
                        /blog/{post.id}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs whitespace-nowrap">{post.category || 'General'}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => toggleStatus(idx)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider cursor-pointer ${
                          isDraft
                            ? 'bg-amber-500/15 text-amber-500 border border-amber-500/30'
                            : 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                        }`}
                      >
                        {isDraft ? 'Draft' : 'Published'}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-[11px] whitespace-nowrap">
                      <div>Pub: {post.date || '—'}</div>
                      {post.updatedDate && <div className="text-blue-500">Upd: {post.updatedDate}</div>}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-2">
                      <a
                        href={`/blog/${post.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className={`text-xs font-semibold hover:underline ${dark ? 'text-slate-400' : 'text-slate-500'}`}
                      >
                        View
                      </a>
                      <button
                        type="button"
                        onClick={() => openEdit(idx)}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => removePost(idx)}
                        className="px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-500 text-xs font-bold cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
              {posts.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-sm text-slate-400">
                    No blog articles yet. Click “Add New Article” to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Blog Page Banner & SEO */}
      <HeroEditor hero={blog.hero} onChange={(hero) => onBlogChange({ ...blog, hero })} dark={dark} />
      <SectionBgPicker
        label="Blog Page Background Color"
        value={blog.sectionBg}
        onChange={(sectionBg) => onBlogChange({ ...blog, sectionBg })}
        dark={dark}
      />
      <SeoFields seo={blog.seo} onChange={(seo) => onBlogChange({ ...blog, seo })} dark={dark} />

      {/* Edit/Create Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <form
            onSubmit={savePost}
            className={`w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border shadow-2xl p-6 sm:p-8 space-y-5 ${
              dark ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between border-b border-slate-500/20 pb-4">
              <h3 className="text-lg font-extrabold">
                {editingIndex === null ? 'New Blog Article' : 'Edit Blog Article'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-500/15 hover:bg-slate-500/25 text-sm font-bold cursor-pointer"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Field label="Title" dark={dark}>
                  <input
                    type="text"
                    required
                    value={draft.title || ''}
                    onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    className={inputCls(dark)}
                  />
                </Field>
              </div>
              <Field label="URL Slug" hint="/blog/your-slug" dark={dark}>
                <input
                  type="text"
                  value={draft.id || ''}
                  onChange={(e) => setDraft({ ...draft, id: e.target.value })}
                  placeholder="auto-generated-from-title"
                  className={inputCls(dark)}
                />
              </Field>
              <Field label="Category" dark={dark}>
                <input
                  type="text"
                  value={draft.category || ''}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                  className={inputCls(dark)}
                />
              </Field>
              <Field label="Status" dark={dark}>
                <select
                  value={draft.status || 'published'}
                  onChange={(e) => setDraft({ ...draft, status: e.target.value })}
                  className={inputCls(dark)}
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </Field>
              <Field label="Author" dark={dark}>
                <input
                  type="text"
                  value={draft.author || ''}
                  onChange={(e) => setDraft({ ...draft, author: e.target.value })}
                  className={inputCls(dark)}
                />
              </Field>
              <Field label="Published Date" dark={dark}>
                <input
                  type="text"
                  value={draft.date || ''}
                  onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                  className={inputCls(dark)}
                />
              </Field>
              <Field label="Updated Date" hint="Auto-filled on edit" dark={dark}>
                <input
                  type="text"
                  value={draft.updatedDate || ''}
                  onChange={(e) => setDraft({ ...draft, updatedDate: e.target.value })}
                  className={inputCls(dark)}
                />
              </Field>
              <Field label="Read Time" dark={dark}>
                <input
                  type="text"
                  value={draft.readTime || ''}
                  onChange={(e) => setDraft({ ...draft, readTime: e.target.value })}
                  className={inputCls(dark)}
                />
              </Field>
              <div className="md:col-span-2">
                <Field label="Featured Image" dark={dark}>
                  <ImageUploadInput
                    value={draft.image}
                    onChange={(image) => setDraft({ ...draft, image })}
                    dark={dark}
                  />
                </Field>
              </div>
              <div className="md:col-span-2">
                <Field label="Excerpt" dark={dark}>
                  <textarea
                    rows={2}
                    value={draft.excerpt || ''}
                    onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })}
                    className={inputCls(dark)}
                  />
                </Field>
              </div>
              <div className="md:col-span-2">
                <Field label="Full Article Content" dark={dark}>
                  <textarea
                    rows={7}
                    value={draft.content || ''}
                    onChange={(e) => setDraft({ ...draft, content: e.target.value })}
                    className={inputCls(dark)}
                  />
                </Field>
              </div>
              <Field label="Meta Title" dark={dark}>
                <input
                  type="text"
                  value={draft.metaTitle || ''}
                  onChange={(e) => setDraft({ ...draft, metaTitle: e.target.value })}
                  className={inputCls(dark)}
                />
              </Field>
              <Field label="Meta Keywords" dark={dark}>
                <input
                  type="text"
                  value={draft.metaKeywords || ''}
                  onChange={(e) => setDraft({ ...draft, metaKeywords: e.target.value })}
                  className={inputCls(dark)}
                />
              </Field>
              <div className="md:col-span-2">
                <Field label="Meta Description" dark={dark}>
                  <textarea
                    rows={2}
                    value={draft.metaDescription || ''}
                    onChange={(e) => setDraft({ ...draft, metaDescription: e.target.value })}
                    className={inputCls(dark)}
                  />
                </Field>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-500/20">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-slate-500/15 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busy}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
              >
                {busy ? 'Saving...' : editingIndex === null ? 'Publish Article' : 'Update Article'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

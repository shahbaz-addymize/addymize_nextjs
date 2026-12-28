'use client';

import { useState } from 'react';

export default function FaqAccordion({ faqs }: { faqs?: { q: string; a: string }[] }) {
  const list = Array.isArray(faqs) ? faqs : [];
  const [openIdx, setOpenIdx] = useState<number>(0);

  if (!list.length) return null;

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 text-center mb-8">
        Frequently Asked <span className="text-blue-600">Questions</span>
      </h2>

      <div className="space-y-3">
        {list.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:text-blue-600 transition-colors cursor-pointer"
              >
                <span>{faq.q}</span>
                <span
                  className={`text-lg font-bold text-slate-400 transition-[rotate,transform] duration-200 shrink-0 ${
                    isOpen ? 'rotate-45' : 'rotate-0'
                  }`}
                >
                  +
                </span>
              </button>
              {isOpen && (
                <div className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.a}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

import PageHero from './PageHero';

interface LegalSection {
  heading?: string;
  body?: string;
  list?: string[];
}

export interface LegalPageData {
  title?: string;
  updated?: string;
  intro?: string;
  content?: string;
  sections?: LegalSection[];
}

function renderFormattedText(raw: string) {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (key: string) => {
    if (listItems.length > 0) {
      blocks.push(
        <ul key={key} className="list-disc pl-6 space-y-2 text-slate-600 text-sm sm:text-base leading-relaxed">
          {listItems.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList(`ul-${idx}`);
      return;
    }
    if (trimmed.startsWith('## ')) {
      flushList(`ul-${idx}`);
      blocks.push(
        <h2 key={`h2-${idx}`} className="text-xl sm:text-2xl font-bold text-slate-900 pt-4">
          {trimmed.slice(3)}
        </h2>
      );
    } else if (trimmed.startsWith('### ')) {
      flushList(`ul-${idx}`);
      blocks.push(
        <h3 key={`h3-${idx}`} className="text-lg font-bold text-slate-900 pt-2">
          {trimmed.slice(4)}
        </h3>
      );
    } else if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
      listItems.push(trimmed.slice(2));
    } else {
      flushList(`ul-${idx}`);
      blocks.push(
        <p key={`p-${idx}`} className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {trimmed}
        </p>
      );
    }
  });
  flushList('ul-end');
  return blocks;
}

export default function LegalPage({ data, fallbackTitle }: { data?: LegalPageData; fallbackTitle: string }) {
  const doc = data || {};
  const title = doc.title || fallbackTitle;
  const hasSingleContent = typeof doc.content === 'string' && doc.content.trim().length > 0;

  return (
    <>
      <PageHero
        hero={{
          enabled: true,
          bgTheme: 'sky',
          heading: title,
          subheading: doc.updated ? `Effective / Maintained by ${doc.updated}` : 'Addymize Web Solutions',
        }}
      />

      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10 lg:p-12 space-y-6">
            {doc.intro && !hasSingleContent && (
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium border-b border-slate-100 pb-6">
                {doc.intro}
              </p>
            )}

            {hasSingleContent ? (
              <div className="space-y-4">{renderFormattedText(doc.content!)}</div>
            ) : (
              (doc.sections || []).map((section, idx) => (
                <div key={idx} className="space-y-3 pt-2">
                  {section.heading && (
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900">{section.heading}</h2>
                  )}
                  {section.body && (
                    <div className="space-y-3">
                      {section.body
                        .replace(/\r\n/g, '\n')
                        .split(/\n{2,}/)
                        .map((para, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line"
                          >
                            {para}
                          </p>
                        ))}
                    </div>
                  )}
                  {Array.isArray(section.list) && section.list.length > 0 && (
                    <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {section.list.map((li, i) => (
                        <li key={i}>{li}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}

import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import type { EducationArticle } from '../data/content';

interface ArticleModalProps {
  article: EducationArticle | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#15221B]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <article
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-xl border border-[#15221B]/15 shadow-xl p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup artikel"
          className="absolute top-5 right-5 w-10 h-10 inline-flex items-center justify-center rounded-lg bg-[#F7F8F5] text-[#15221B] hover:bg-[#EEF1EC] transition-colors"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#4C5B52] pr-12">
          <span>{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.date}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>

        <h3
          id="article-modal-title"
          className="mt-3 font-display text-2xl sm:text-3xl font-semibold leading-tight text-[#15221B]"
        >
          {article.title}
        </h3>

        <p className="mt-3 text-sm text-[#4C5B52] pb-6 border-b border-[#15221B]/10">
          Ditulis oleh <strong className="font-medium text-[#15221B]">{article.author}</strong> — {article.authorRole}
        </p>

        <div className="mt-6 space-y-4 text-base leading-[1.7] text-[#15221B] max-w-[65ch]">
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 28)}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 p-5 rounded-lg bg-[#EEF1EC]">
          <p className="text-xs font-semibold text-[#15221B] mb-3">
            Langkah praktis yang bisa langsung dicoba
          </p>
          <ul className="space-y-2.5 text-sm text-[#15221B]">
            {article.takeaways.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 pt-5 border-t border-[#15221B]/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#1B4332] text-[#F7F8F5] text-sm font-medium hover:bg-[#133124] transition-colors whitespace-nowrap"
          >
            Selesai Membaca
          </button>
        </div>
      </article>
    </div>
  );
}

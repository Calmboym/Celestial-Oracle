// SEO-Optimized Article Reader & Knowledge CMS Hub
import React, { useState, useEffect } from 'react';
import { CMSArticle } from '../types';
import { AdSlot } from '../components/AdSlot';
import { BookOpen, Clock, Calendar, User, Sparkles, Tag, ChevronDown, ChevronUp, ArrowRight, ArrowLeft } from 'lucide-react';
import { useI18n } from '../i18n';

const CATEGORIES = [
  { id: 'all', en: 'All', fa: 'همه مقالات' },
  { id: 'tarot', en: 'Tarot', fa: 'تاروت' },
  { id: 'astrology', en: 'Astrology', fa: 'آسترولوژی و نجوم' },
  { id: 'numerology', en: 'Numerology', fa: 'علم اعداد و ابجد' },
  { id: 'dreams', en: 'Dreams', fa: 'تعبیر خواب' },
  { id: 'spirituality', en: 'Spirituality', fa: 'معنویت و سلوک' }
];

interface ArticleReaderViewProps {
  slug?: string;
  onNavigate: (view: string, param?: string) => void;
  hasAdFree?: boolean;
  onOpenPricing: () => void;
}

export const ArticleReaderView: React.FC<ArticleReaderViewProps> = ({
  slug,
  onNavigate,
  hasAdFree,
  onOpenPricing
}) => {
  const { t, isRtl, formatDate } = useI18n();
  const [articles, setArticles] = useState<CMSArticle[]>([]);
  const [currentArticle, setCurrentArticle] = useState<CMSArticle | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<CMSArticle[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      setLoading(true);
      fetch(`/api/cms/articles/${slug}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.article) {
            setCurrentArticle(data.article);
            setRelatedArticles(data.related || []);
          }
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    } else {
      setLoading(true);
      fetch('/api/cms/articles')
        .then((res) => res.json())
        .then((data) => {
          if (data.articles) setArticles(data.articles);
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [slug]);

  const filteredArticles =
    selectedCategory === 'all'
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  // SINGLE ARTICLE DETAIL VIEW
  if (slug && currentArticle) {
    return (
      <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8 animate-in fade-in">
        {/* Back navigation */}
        <button
          onClick={() => onNavigate('articles')}
          className="text-xs font-semibold text-violet-300 hover:text-amber-300 transition-colors cursor-pointer flex items-center gap-1"
        >
          {isRtl ? (
            <>
              <ArrowRight className="h-3.5 w-3.5" /> بازگشت به فهرست تمام مقالات و راهنماها
            </>
          ) : (
            <>
              <ArrowLeft className="h-3.5 w-3.5" /> Back to All Articles & Guides
            </>
          )}
        </button>

        {/* Header */}
        <header className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-violet-950 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300 border border-violet-800/40">
              {currentArticle.category}
            </span>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {isRtl ? `${currentArticle.readingTimeMinutes} دقیقه مطالعه` : `${currentArticle.readingTimeMinutes} min read`}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-100 gold-gradient-text leading-tight">
            {currentArticle.title}
          </h1>

          <p className={`text-sm sm:text-base text-slate-300 leading-relaxed italic ${isRtl ? 'border-r-2 border-amber-400 pr-4' : 'border-l-2 border-amber-400 pl-4'}`}>
            {currentArticle.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2 border-t border-violet-900/30">
            <span className="flex items-center gap-1.5 font-semibold text-slate-200">
              <User className="h-3.5 w-3.5 text-violet-400" /> {currentArticle.author.name}
            </span>
            <span>•</span>
            <span className="text-slate-400">{currentArticle.author.role}</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-slate-500">
              <Calendar className="h-3.5 w-3.5" />
              {isRtl ? `انتشار: ${formatDate(currentArticle.publishedAt)}` : `Published ${formatDate(currentArticle.publishedAt)}`}
            </span>
          </div>
        </header>

        {/* Featured Image */}
        {currentArticle.featuredImage && (
          <div className="overflow-hidden rounded-3xl border border-violet-800/40 shadow-xl max-h-[380px]">
            <img
              src={currentArticle.featuredImage}
              alt={currentArticle.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        {/* Ad Placement: Top of Article */}
        <AdSlot
          placement="article_top"
          pageType="article"
          hasAdFree={hasAdFree}
          onExplorePremium={onOpenPricing}
        />

        {/* Article Body Content */}
        <div className="rounded-3xl border border-violet-900/30 bg-[#0e1124]/70 p-6 sm:p-10 shadow-lg text-slate-200 text-sm leading-relaxed space-y-6">
          <div className="whitespace-pre-line prose prose-invert max-w-none">
            {currentArticle.content}
          </div>
        </div>

        {/* Ad Placement: Mid of Article */}
        <AdSlot
          placement="article_mid"
          pageType="article"
          hasAdFree={hasAdFree}
          onExplorePremium={onOpenPricing}
        />

        {/* RELATED TOOL CTA BOX */}
        {currentArticle.relatedReadingType && (
          <div className="rounded-3xl border border-amber-500/40 bg-gradient-to-r from-amber-950/30 via-violet-950/30 to-purple-950/30 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                {isRtl ? 'تمرین تعاملی و عملی' : 'Interactive Practice'}
              </span>
              <h3 className="text-lg font-bold text-slate-100 mt-1">
                {isRtl ? 'مشورت با اوراکل پیرامون این کهن‌الگو' : 'Consult the Oracle on this Archetype'}
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                {isRtl
                  ? 'کارت‌های تاروت خود را بکشید یا زایچه نجومی خود را بر اساس این موضوع تحلیل کنید.'
                  : 'Draw your own cards or calculate your natal placements based on this topic.'}
              </p>
            </div>
            <button
              onClick={() => onNavigate(currentArticle.relatedReadingType!)}
              className="rounded-2xl bg-amber-500 px-6 py-3 text-xs font-bold text-slate-950 hover:bg-amber-400 shadow-md shrink-0 flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" /> {isRtl ? 'شروع فال و تفکر' : 'Start Reading'}
            </button>
          </div>
        )}

        {/* FAQ ACCORDION (SEO Schema Grounding) */}
        {currentArticle.seo.faqList && currentArticle.seo.faqList.length > 0 && (
          <div className="rounded-3xl border border-violet-800/40 bg-slate-950/60 p-6 sm:p-8 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300">
              {isRtl ? 'پرسش‌های متداول و تعمق‌برانگیز' : 'Frequently Contemplated Questions'}
            </h3>
            <div className="space-y-3">
              {currentArticle.seo.faqList.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-violet-900/40 bg-[#0e1124] p-4 cursor-pointer"
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-100">{faq.question}</span>
                    {openFaqIndex === idx ? (
                      <ChevronUp className="h-4 w-4 text-amber-300" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-400" />
                    )}
                  </div>
                  {openFaqIndex === idx && (
                    <p className="mt-3 text-xs text-slate-300 leading-relaxed border-t border-violet-900/30 pt-3">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Ad Placement: Bottom of Article */}
        <AdSlot
          placement="article_bottom"
          pageType="article"
          hasAdFree={hasAdFree}
          onExplorePremium={onOpenPricing}
        />
      </article>
    );
  }

  // ARTICLES CATALOG LISTING VIEW
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8 animate-in fade-in">
      <div className="text-center space-y-3">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-900/60 text-amber-300 border border-violet-700/50">
          <BookOpen className="h-6 w-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
          {t('articles.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          {isRtl
            ? 'شناخت نمادشناسی تاروت، مکانیک نجومی، ارتعاشات اعداد فیثاغورثی و فلسفه تعمق معنوی.'
            : 'Deepen your understanding of Tarot symbolism, astrological mechanics, Pythagorean numbers, and contemplative philosophy.'}
        </p>
      </div>

      {/* CATEGORY FILTERS */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCategory(c.id)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-all cursor-pointer ${
              selectedCategory === c.id
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'bg-slate-900/80 text-slate-300 hover:text-white border border-violet-900/40'
            }`}
          >
            {isRtl ? c.fa : c.en}
          </button>
        ))}
      </div>

      {/* ARTICLES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredArticles.map((art) => (
          <div
            key={art.id}
            onClick={() => onNavigate('article_detail', art.slug)}
            className="group rounded-3xl border border-violet-900/40 bg-[#0e1124]/90 p-5 cursor-pointer hover:border-amber-400/50 hover:bg-[#121630] transition-all space-y-4 shadow-xl flex flex-col justify-between"
          >
            <div>
              {art.featuredImage && (
                <div className="overflow-hidden rounded-2xl border border-violet-900/40 h-44 mb-4">
                  <img
                    src={art.featuredImage}
                    alt={art.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span className="rounded-full bg-violet-950 px-2.5 py-0.5 font-bold uppercase text-amber-300 border border-violet-800/40">
                  {art.category}
                </span>
                <span>
                  {isRtl ? `${art.readingTimeMinutes} دقیقه مطالعه` : `${art.readingTimeMinutes} min read`}
                </span>
              </div>

              <h3 className="mt-3 text-base font-bold text-slate-100 group-hover:text-amber-200 transition-colors line-clamp-2">
                {art.title}
              </h3>

              <p className="mt-2 text-xs text-slate-400 line-clamp-3 leading-relaxed">
                {art.excerpt}
              </p>
            </div>

            <div className="pt-3 border-t border-violet-900/30 flex items-center justify-between text-xs font-semibold text-amber-300">
              <span>{isRtl ? 'مطالعه کامل مقاله' : 'Read Full Guide'}</span>
              {isRtl ? (
                <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              ) : (
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

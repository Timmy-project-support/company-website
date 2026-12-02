import type { Locale } from '../config';

export interface BlogDict {
  eyebrow: string;
  title: string;
  desc: string;
  featuredLabel: string;
  allLabel: string;
  readMore: string;
  readArticle: string;
  minRead: string;
  publishedOn: string;
  backToBlog: string;
  relatedTitle: string;
  empty: string;
  otherLangNote: string;
}

export const blog: Record<Locale, BlogDict> = {
  zh: {
    eyebrow: '知識文章',
    title: 'AI 轉型路上的問題與解法',
    desc: '我們把中小企業導入 AI 時最常撞到的牆，以及真正走得通的做法，一篇一篇寫清楚。沒有浮誇的口號，只有能落地的思考。',
    featuredLabel: '精選',
    allLabel: '全部文章',
    readMore: '閱讀文章',
    readArticle: '閱讀全文',
    minRead: '分鐘閱讀',
    publishedOn: '發佈於',
    backToBlog: '返回文章列表',
    relatedTitle: '繼續閱讀',
    empty: '文章即將上線，敬請期待。',
    otherLangNote: '本文亦有英文版。',
  },
  en: {
    eyebrow: 'Insights',
    title: 'Problems and solutions on the road to AI adoption',
    desc: 'We write up the walls SMBs most often hit when adopting AI — and the approaches that actually work. No inflated slogans, just practical thinking you can act on.',
    featuredLabel: 'Featured',
    allLabel: 'All articles',
    readMore: 'Read article',
    readArticle: 'Read full article',
    minRead: 'min read',
    publishedOn: 'Published',
    backToBlog: 'Back to all articles',
    relatedTitle: 'Keep reading',
    empty: 'Articles are on their way — stay tuned.',
    otherLangNote: 'A Chinese version of this article is also available.',
  },
};

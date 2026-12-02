import type { Locale } from '../config';

type Tone = 'accent' | 'bright';
interface Segment {
  text: string;
  tone?: Tone;
}

export interface AboutDict {
  hero: { eyebrow: string; title: string; desc: string };
  story: {
    eyebrow: string;
    title: string;
    paragraphs: { segments: Segment[] }[];
  };
  milestones: { era: string; title: string; body: string }[];
  mission: { eyebrow: string; before: string; em: string };
  values: { eyebrow: string; title: string; items: { title: string; body: string }[] };
  work: {
    eyebrow: string;
    title: string;
    items: { k: string; zh: string; body: string }[];
  };
  cta: { eyebrow: string; title: string; lead: string; primary: string; secondary: string };
}

export const about: Record<Locale, AboutDict> = {
  zh: {
    hero: {
      eyebrow: '關於我們',
      title: '取名聖加百列，因為我們相信「開路」',
      desc: '我們要做的，不是把最新技術塞給企業，而是像當年領航的船隊一樣，帶你穿過未知，找到一條真正走得通的新航路。',
    },
    story: {
      eyebrow: '品牌緣起',
      title: '一個關於開疆闢海的名字',
      paragraphs: [
        { segments: [{ text: '一四九七年，航海家瓦斯科・達伽馬率領船隊，自里斯本啟航。船隊的旗艦，名為 ' }, { text: '聖加百列號（São Gabriel）', tone: 'accent' }, { text: '。' }] },
        { segments: [{ text: '那是一趟充滿未知的航程 —— 沒有精確的海圖，沒有前人的保證。但這支船隊最終繞過好望角、橫越印度洋，抵達印度，為葡萄牙開闢出一條直通東方的新航路，也由此奠定了日後的海上帝國。' }] },
        { segments: [{ text: '我們以「São Gabriel AI」為名，取的正是這份 ' }, { text: '領航與開闢', tone: 'bright' }, { text: ' 的精神。今天的中小企業面對 AI，處境何其相似：知道遠方有機會，卻苦於方向不明、人力不足、風險難測。' }] },
        { segments: [{ text: '我們想成為那個熟悉海況的領航員 —— 不是替你把船開完，而是替你畫好海圖、校準羅盤、訓練好船員，讓你終有一天能自信地獨自啟航。' }] },
      ],
    },
    milestones: [
      { era: '1497', title: '聖加百列號啟航', body: '達伽馬率領船隊自里斯本出發，向未知海域挺進。' },
      { era: '1498', title: '抵達印度', body: '開闢歐洲直達印度的海上航路，改寫世界貿易格局。' },
      { era: '其後', title: '海上帝國', body: '葡萄牙沿這條新航路建立起橫跨大洋的貿易與影響力。' },
      { era: '今日', title: 'São Gabriel AI', body: '我們把這份領航精神帶進 AI 時代，為中小企業開路。' },
    ],
    mission: {
      eyebrow: '我們的使命',
      before: '讓每一家中小企業，都能用 AI 減輕人力負擔、創造真實價值 ——',
      em: '不必是大企業，也值得擁有一條屬於自己的新航路。',
    },
    values: {
      eyebrow: '我們的信念',
      title: '支撐這趟航程的四個原則',
      items: [
        { title: '務實，先於炫技', body: '我們不追逐最熱門的模型或名詞。對中小企業而言，能減輕人力、能創造價值、能持續運作的做法，才是好做法。' },
        { title: '誠實，是我們的羅盤', body: '若評估後認為現階段不值得投入，我們會直說。短期少一筆生意，換來的是長期的信任與口碑。' },
        { title: '賦能，而非取代', body: '我們相信 AI 的價值在於把人從瑣事中釋放，去做更需要判斷與關係的事。培訓的目的，是讓你的團隊更強。' },
        { title: '留下能力，帶走依賴', body: '好的顧問，最終要讓自己被需要得越來越少。我們以「客戶不再需要我們」為成功，而非以長期綁定為目標。' },
      ],
    },
    work: {
      eyebrow: '我們怎麼工作',
      title: '四個動作，構成一趟可靠的航行',
      items: [
        { k: 'Listen', zh: '先聽，再給建議', body: '深入理解你的行業、規模與難處，不套用現成模板。' },
        { k: 'Focus', zh: '聚焦，一次解決一件', body: '收斂到最高價值的一步，集中資源突破，而非樣樣都做。' },
        { k: 'Demonstrate', zh: '示範，再交棒', body: '在真實專案中帶著團隊做一遍，讓能力自然轉移。' },
        { k: 'Sustain', zh: '續航，建立自主', body: '把有效做法制度化、複製化，讓你最終能自己航行。' },
      ],
    },
    cta: {
      eyebrow: '與我們同行',
      title: '準備好開闢你的 AI 新航路了嗎？',
      lead: '不管你是正在評估、正要起步，還是卡在中途，我們都樂意先陪你把方向看清楚。一次免費對談，不必承諾什麼。',
      primary: '預約免費初步診斷',
      secondary: '了解服務方案',
    },
  },
  en: {
    hero: {
      eyebrow: 'About Us',
      title: 'Named São Gabriel, because we believe in opening routes',
      desc: 'What we do is not shove the latest technology at a business, but — like the pioneering fleet of old — guide you through the unknown to a route that truly works.',
    },
    story: {
      eyebrow: 'Our Story',
      title: 'A name about opening new seas',
      paragraphs: [
        { segments: [{ text: 'In 1497, the navigator Vasco da Gama led a fleet out of Lisbon. Its flagship was called the ' }, { text: 'São Gabriel', tone: 'accent' }, { text: '.' }] },
        { segments: [{ text: 'It was a voyage full of unknowns — no precise charts, no guarantees from those who came before. Yet the fleet rounded the Cape of Good Hope, crossed the Indian Ocean, and reached India, opening Portugal a direct new route to the East and laying the foundation of a maritime empire.' }] },
        { segments: [{ text: 'We took the name “São Gabriel AI” for exactly that spirit of ' }, { text: 'navigation and pioneering', tone: 'bright' }, { text: '. Today’s SMBs facing AI are in a strikingly similar position: sensing opportunity afar, yet struggling with unclear direction, thin staffing, and unpredictable risk.' }] },
        { segments: [{ text: 'We want to be the navigator who knows the waters — not sailing the ship for you, but drawing your charts, calibrating your compass, and training your crew so that one day you can sail confidently on your own.' }] },
      ],
    },
    milestones: [
      { era: '1497', title: 'The São Gabriel sets sail', body: 'Vasco da Gama’s fleet departs Lisbon and presses into unknown waters.' },
      { era: '1498', title: 'Arrival in India', body: 'A direct sea route from Europe to India opens, reshaping world trade.' },
      { era: 'After', title: 'A maritime empire', body: 'Along this new route, Portugal builds trade and influence across the oceans.' },
      { era: 'Today', title: 'São Gabriel AI', body: 'We carry that navigational spirit into the AI era, opening routes for SMBs.' },
    ],
    mission: {
      eyebrow: 'Our Mission',
      before: 'To let every SMB use AI to ease its workload and create real value —',
      em: 'you don’t have to be an enterprise to deserve a new route of your own.',
    },
    values: {
      eyebrow: 'Our Beliefs',
      title: 'Four principles that carry this voyage',
      items: [
        { title: 'Pragmatism before flash', body: 'We don’t chase the trendiest model or buzzword. For an SMB, the good approach is the one that eases the workload, creates value, and keeps working.' },
        { title: 'Honesty is our compass', body: 'If our assessment says it isn’t worth investing now, we’ll say so. Losing a deal in the short term buys long-term trust and reputation.' },
        { title: 'Enable, don’t replace', body: 'We believe AI’s value is freeing people from chores to do work that needs judgment and relationships. The point of training is to make your team stronger.' },
        { title: 'Leave capability, remove dependency', body: 'A good advisor should be needed less and less. We count success as “the client no longer needs us,” not as long-term lock-in.' },
      ],
    },
    work: {
      eyebrow: 'How We Work',
      title: 'Four moves that make a dependable voyage',
      items: [
        { k: 'Listen', zh: 'Listen, then advise', body: 'We dig into your industry, your size, and your difficulties — no off-the-shelf template.' },
        { k: 'Focus', zh: 'Focus on one thing at a time', body: 'Converge on the single highest-value step and concentrate resources, rather than doing everything.' },
        { k: 'Demonstrate', zh: 'Demonstrate, then hand over', body: 'We do it once alongside your team on a real project, so capability transfers naturally.' },
        { k: 'Sustain', zh: 'Sustain and build autonomy', body: 'We systematize and replicate what works, so you can eventually sail on your own.' },
      ],
    },
    cta: {
      eyebrow: 'Sail with us',
      title: 'Ready to open your own new AI route?',
      lead: 'Whether you’re evaluating, just starting, or stuck midway, we’re glad to help you see the direction clearly first. One free conversation, no commitment required.',
      primary: 'Book a Free Assessment',
      secondary: 'Explore Services',
    },
  },
};

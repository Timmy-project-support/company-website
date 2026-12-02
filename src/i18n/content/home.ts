import type { Locale } from '../config';

export interface HomeDict {
  hero: {
    eyebrow: string;
    titleLines: string[];
    titleEm: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    facts: { strong: string; span: string }[];
  };
  strip: { parts: { text: string; tone?: 'accent' | 'bright' }[] };
  pain: {
    eyebrow: string;
    title: string;
    sub: string;
    items: { n: string; title: string; body: string }[];
  };
  servicesBlock: {
    eyebrow: string;
    title: string;
    sub: string;
    items: {
      icon: 'compass' | 'sail';
      tag: string;
      title: string;
      body: string;
      points: string[];
      href: string;
      cta: string;
    }[];
  };
  voyage: {
    eyebrow: string;
    title: string;
    sub: string;
    items: { step: string; en: string; title: string; body: string }[];
  };
  reasons: {
    eyebrow: string;
    title: string;
    items: { title: string; body: string }[];
  };
  cta: {
    eyebrow: string;
    title: string;
    lead: string;
    primary: string;
    secondary: string;
  };
}

export const home: Record<Locale, HomeDict> = {
  zh: {
    hero: {
      eyebrow: 'São Gabriel AI · 中小企業 AI 領航者',
      titleLines: ['為你的企業', '開闢一條'],
      titleEm: 'AI 新航路',
      lead:
        '五百年前，達伽馬率聖加百列號穿越未知海域，為葡萄牙開闢通往世界的新航路。今天，我們以同樣的領航精神，陪中小企業走過 AI 轉型的每一段暗流與風暴 —— 從策略校準，到團隊真正會用。',
      ctaPrimary: '預約免費初步診斷',
      ctaSecondary: '瀏覽服務方案',
      facts: [
        { strong: '策略諮詢＋落地培訓', span: '雙軌並進' },
        { strong: '專為中小企業設計', span: '人手精實也能起步' },
        { strong: '從診斷到內化', span: '四段航程全程領航' },
      ],
    },
    strip: {
      parts: [
        { text: '不是', tone: 'accent' },
        { text: '要你追最新的模型或工具，' },
        { text: '而是', tone: 'bright' },
        { text: '幫你把 AI 變成真正能減輕人力、創造價值的那件事。' },
      ],
    },
    pain: {
      eyebrow: '你並不孤單',
      title: '中小企業導入 AI，卡住的從來不是技術',
      sub: '我們服務的對象，是那些「知道該做、卻苦於沒人手」的 IT 經理與企業主。這些處境，我們再熟悉不過。',
      items: [
        { n: '01', title: '知道 AI 重要，卻不知從何下手', body: '工具與名詞滿天飛，卻沒人能說清楚：以我們現有的規模與人力，第一步到底該做什麼、能拿回什麼。' },
        { n: '02', title: 'IT 一人當三人用，專案永遠排最後', body: 'IT 經理同時扛維運、資安、系統開發。AI 專案立意良善，卻總被日常救火擠到待辦清單最底層。' },
        { n: '03', title: '買了工具，卻沒人真正會用', body: '導入的 AI 服務停在「有帳號、沒流程」的狀態。缺乏貼合實際業務的培訓，工具終究只是另一筆沉沒成本。' },
        { n: '04', title: '擔心投入打水漂，看不到回報', body: '預算有限，最怕大張旗鼓卻無疾而終。中小企業需要的是能快速驗證、逐步放大、風險可控的落地路徑。' },
      ],
    },
    servicesBlock: {
      eyebrow: '我們的服務',
      title: '兩條主線，一艘旗艦',
      sub: '先把方向校準，再把能力留下 —— 諮詢與培訓不是兩件事，而是一趟完整航程的兩段風。',
      items: [
        {
          icon: 'compass',
          tag: '策略領航',
          title: 'AI 轉型策略諮詢',
          body: '為決策者校準航向。從現況盤點、痛點排序到可落地路線圖，讓每一分投入都對準明確的商業價值。',
          points: ['業務價值與可行性雙軸盤點', '90 天可驗證的落地路線圖', '工具選型與預算配置建議', '風險、資安與資料治理框架'],
          href: '/services#consulting',
          cta: '了解諮詢服務',
        },
        {
          icon: 'sail',
          tag: '團隊賦能',
          title: 'AI 落地實戰培訓',
          body: '把 AI 真正交到團隊手上。以貴司的真實任務為教材，讓缺口最大的一線同仁，上完就能用、用完就見效。',
          points: ['貼合業務場景的實作工作坊', '提示工程與 AI 工作流方法', '從個人提效到團隊流程改造', '結訓後的導入陪跑與答疑'],
          href: '/services#training',
          cta: '了解培訓服務',
        },
      ],
    },
    voyage: {
      eyebrow: '四段航程',
      title: '從勘探到續航的落地方法論',
      sub: '把一次 AI 轉型，拆成四個風險可控、價值可驗證的階段。每一段都留下可衡量的成果與團隊能力。',
      items: [
        { step: '勘探', en: 'Reconnaissance', title: '盤點現況', body: '深入訪談決策者與一線，摸清資料、人力、預算的真實底數，找出最高價值的切入點。' },
        { step: '測繪', en: 'Cartography', title: '繪製航圖', body: '把可行方向收斂成一份可執行路線圖：先做什麼、誰負責、多久見效、如何衡量。' },
        { step: '啟航', en: 'Departure', title: '試點落地', body: '以最小可行範圍啟動首個 AI 專案，邊做邊教，讓團隊在真實專案中建立能力與信心。' },
        { step: '續航', en: 'Sustaining', title: '規模化與內化', body: '把驗證有效的做法複製到其他部門，建立內部規範與自主能力，不再依賴外部顧問。' },
      ],
    },
    reasons: {
      eyebrow: '為何選擇 São Gabriel AI',
      title: '我們為「人手有限」的處境而生',
      items: [
        { title: '中小企業專屬，不是大企業方案縮水版', body: '我們的做法為「人手有限、預算精實」而設計，砍掉冗長流程，只留下真正產生價值的工作。' },
        { title: '懂 IT 經理與老闆的雙重語言', body: '對內能談技術可行性，對決策層能講商業回報，成為兩端之間最不缺位的翻譯者。' },
        { title: '顧問＋培訓，一次到位', body: '不只給策略報告，更把落地能力留在團隊裡。策略有人執行，工具有人用得起。' },
        { title: '以成果為錨，而非以時數計費的交付', body: '我們在意的是你的專案有沒有真的跑起來、團隊有沒有真的變強。' },
      ],
    },
    cta: {
      eyebrow: '啟航之前，先聊聊',
      title: '一次免費初步診斷，看清你的 AI 起點',
      lead: '留下需求，我們會與你進行一次 45 分鐘的免費對談，盤點現況、指出最高價值的切入點，並告訴你真話：現階段值不值得做、該怎麼做。',
      primary: '預約免費診斷',
      secondary: '先看落地場景',
    },
  },
  en: {
    hero: {
      eyebrow: 'São Gabriel AI · Navigating AI for SMBs',
      titleLines: ['Chart a', 'new AI route'],
      titleEm: 'for your business',
      lead:
        'Five centuries ago, Vasco da Gama sailed the São Gabriel across unknown waters to open Portugal’s route to the world. Today we bring that same navigational spirit to small and mid-sized businesses — guiding you through every current and storm of AI transformation, from charting a strategy to handing your team the tools they can actually use.',
      ctaPrimary: 'Book a Free Assessment',
      ctaSecondary: 'Explore Services',
      facts: [
        { strong: 'Strategy + Enablement', span: 'two tracks, one voyage' },
        { strong: 'Built for SMBs', span: 'small teams can start too' },
        { strong: 'From diagnosis to autonomy', span: 'guided through four stages' },
      ],
    },
    strip: {
      parts: [
        { text: 'It’s not', tone: 'accent' },
        { text: 'about chasing the latest model or tool. ' },
        { text: 'It’s about', tone: 'bright' },
        { text: 'making AI the thing that genuinely eases your workload and creates real value.' },
      ],
    },
    pain: {
      eyebrow: 'You are not alone',
      title: 'The hard part of AI adoption isn’t the technology',
      sub: 'We serve the IT managers and owners who know what needs to be done but don’t have the hands to do it. We know these situations all too well.',
      items: [
        { n: '01', title: 'You know AI matters, but not where to start', body: 'Tools and buzzwords are everywhere, yet no one can tell you plainly what the first step should be — or what you’ll get back for the size and budget you have.' },
        { n: '02', title: 'One IT person doing the work of three', body: 'Your IT lead is already juggling operations, security, and system development. AI projects get pushed to the very bottom of the list by day-to-day firefighting.' },
        { n: '03', title: 'You bought the tools, but no one really uses them', body: 'Deployed AI services stall at “has an account, no workflow.” Without training tied to real business tasks, the tool becomes just another sunk cost.' },
        { n: '04', title: 'Afraid the investment will wash out', body: 'With a tight budget, the last thing you want is a big launch that fizzles. SMBs need a path that validates quickly, scales gradually, and keeps risks contained.' },
      ],
    },
    servicesBlock: {
      eyebrow: 'Our Services',
      title: 'Two tracks, one flagship',
      sub: 'First calibrate the direction, then keep the capability in-house — consulting and training aren’t two separate things, but two winds of one voyage.',
      items: [
        {
          icon: 'compass',
          tag: 'Strategy',
          title: 'AI Strategy Consulting',
          body: 'Calibrating the course for decision-makers. From assessing where you are to ranking pain points and mapping a feasible path, every dollar aims at clear business value.',
          points: ['Business value × feasibility assessment', 'A 90-day, verifiable roadmap', 'Tool selection and budget guidance', 'Risk, security, and data governance'],
          href: '/services#consulting',
          cta: 'Explore consulting',
        },
        {
          icon: 'sail',
          tag: 'Enablement',
          title: 'Hands-on AI Training',
          body: 'Putting AI genuinely into your team’s hands. We use your real tasks as the curriculum, so the people who need it most walk away able to use it — and see results.',
          points: ['Workshops tied to real business scenarios', 'Prompt engineering and AI workflows', 'From personal productivity to team process change', 'Post-training coaching and follow-up'],
          href: '/services#training',
          cta: 'Explore training',
        },
      ],
    },
    voyage: {
      eyebrow: 'Four Stages',
      title: 'A path from reconnaissance to sustained sailing',
      sub: 'We break AI transformation into four stages with contained risk and verifiable value. Each stage leaves behind measurable results and real team capability.',
      items: [
        { step: 'Recon', en: 'Reconnaissance', title: 'Assess the terrain', body: 'In-depth interviews with decision-makers and front-line staff to map the real state of your data, people, and budget — and find the highest-value entry point.' },
        { step: 'Chart', en: 'Cartography', title: 'Draw the map', body: 'Converge feasible directions into one executable roadmap: what to do first, who owns it, how long to results, and how to measure.' },
        { step: 'Sail', en: 'Departure', title: 'Run the pilot', body: 'Launch a first AI project within the smallest viable scope, teaching as we go, so the team builds capability and confidence through a real project.' },
        { step: 'Sustain', en: 'Sustaining', title: 'Scale and internalize', body: 'Replicate what works into other departments, establish internal standards and autonomy — no longer dependent on outside consultants.' },
      ],
    },
    reasons: {
      eyebrow: 'Why São Gabriel AI',
      title: 'We’re built for the reality of limited hands',
      items: [
        { title: 'For SMBs — not a watered-down enterprise plan', body: 'Our approach is designed for tight teams and lean budgets. We cut the lengthy process and keep only the work that actually creates value.' },
        { title: 'We speak both IT and the boardroom', body: 'Comfortable discussing technical feasibility with your team and business return with leadership — the translator that’s never missing in between.' },
        { title: 'Consulting + training, in one pass', body: 'We don’t just hand over a strategy report; we leave the capability inside your team. The strategy gets executed, and the tools get used.' },
        { title: 'Anchored to outcomes, not billable hours', body: 'What we care about is whether your project actually runs and whether your team actually gets stronger.' },
      ],
    },
    cta: {
      eyebrow: 'Before we set sail',
      title: 'A free assessment to see your real AI starting point',
      lead: 'Tell us what you need and we’ll hold a free 45-minute conversation — mapping your current state, pointing to the highest-value entry point, and giving you an honest read on whether it’s worth doing now, and how.',
      primary: 'Book a Free Assessment',
      secondary: 'See Use Cases',
    },
  },
};

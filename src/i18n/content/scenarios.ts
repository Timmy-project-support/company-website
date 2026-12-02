import type { Locale } from '../config';

export interface ScenarioItem {
  dept: string;
  title: string;
  pain: string;
  approach: string;
  change: string[];
  icon: 'chat' | 'chart' | 'doc' | 'book' | 'grid' | 'gear';
}

export interface ScenariosDict {
  hero: { eyebrow: string; title: string; desc: string };
  painLabel: string;
  approachLabel: string;
  items: ScenarioItem[];
  fit: {
    eyebrow: string;
    title: string;
    sub: string;
    yesTitle: string;
    noTitle: string;
    yes: string[];
    no: string[];
  };
  cta: { eyebrow: string; title: string; lead: string; primary: string; secondary: string };
}

export const scenarios: Record<Locale, ScenariosDict> = {
  zh: {
    hero: {
      eyebrow: '落地場景',
      title: 'AI 不是口號，就發生在這些日常裡',
      desc: '不必想像遙遠的未來 —— 下面這些場景，正是我們協助中小企業率先減輕人力負擔的地方。看看哪一個最像你的處境。',
    },
    painLabel: '常見痛點',
    approachLabel: 'AI 切入方式',
    items: [
      { dept: '客服與售後', title: '讓每一次回覆，都快又一致', pain: '客服人力吃緊，常見問題重複佔用大量時間，回覆品質還因人而異。', approach: '以 AI 建立知識庫問答與回覆草稿輔助，常見問題先由 AI 起稿、人員把關。', change: ['縮短平均回覆時間', '新手也能給出穩定水準', '人力轉向高價值的客訴處理'], icon: 'chat' },
      { dept: '業務與開發', title: '把外勤時間，還給真正的談生意', pain: '業務花大量時間寫提案、整理客戶資料、追蹤往來紀錄，拜訪時間被文書吃掉。', approach: '用 AI 自動彙整客戶背景、生成提案初稿與會後追蹤摘要，業務只需精修。', change: ['提案準備時間大幅下降', '客戶資訊掌握更完整', '業務專注在成交與關係'], icon: 'chart' },
      { dept: '行政與文書', title: '繁瑣的日常，交給不會累的助手', pain: '會議紀錄、報表彙整、文件歸檔等雜務繁重，且高度重複、難以自動化。', approach: '導入會議逐字稿與摘要、表格資料整理、文件分類等 AI 工作流。', change: ['行政負擔明顯減輕', '紀錄更完整不漏接', '跨部門資訊流通更順'], icon: 'doc' },
      { dept: '知識與內訓', title: '把散落的經驗，變成找得到的答案', pain: 'SOP、技術文件、老師傅經驗散落各處，新人上手慢，知識隨人離職流失。', approach: '建立內部 AI 知識庫，讓同仁用自然語言就能查到內部規範與做法。', change: ['新人上手時間縮短', '問答不必再層層轉問', '經驗得以沉澱與傳承'], icon: 'book' },
      { dept: '營運與數據', title: '從一堆報表，到一句話就懂的洞察', pain: '資料散在不同系統與試算表，要看出趨勢與異常全靠人工，費時又易錯。', approach: '以 AI 輔助資料彙整與分析，自動生成重點摘要，讓決策者快速掌握現況。', change: ['分析從數天縮到數小時', '異常更早被發現', '決策更有依據'], icon: 'grid' },
      { dept: '生產與品管', title: '品質文件與異常處理的智慧化', pain: '製程文件冗長、異常報告與根因分析耗時，改善對策常靠個人經驗。', approach: '以 AI 協助生成與校對品質文件、彙整異常紀錄並提示可能方向。', change: ['文件作業加速', '異常處理更系統化', '經驗形成可複用知識'], icon: 'gear' },
    ],
    fit: {
      eyebrow: '務實評估',
      title: '我們適合誰，也坦白不適合誰',
      sub: '我們相信誠實比成交重要。以下先說清楚，幫助你判斷這趟航程是否適合你。',
      yesTitle: '很適合我們的情況',
      noTitle: '可能不那麼合適',
      yes: [
        '人力精實、希望用 AI 減輕負擔的中小企業',
        '已察覺痛點、卻不知從何起步的團隊',
        '希望先小規模驗證、再逐步擴大的務實決策者',
        '願意讓一線同仁實際參與、一起學習的組織',
      ],
      no: [
        '期待一步到位、全面自動化、不需人員參與',
        '只想買工具、不願投入流程調整與培訓',
        '期望短期內立即見效卻不願安排任何投入時間',
      ],
    },
    cta: {
      eyebrow: '看到你的場景了嗎？',
      title: '告訴我們你的痛點，一起找第一步',
      lead: '上面哪一個場景最接近你的處境？預約一次免費對談，我們會針對你的行業與規模，給出更貼身的第一步建議。',
      primary: '預約免費初步診斷',
      secondary: '回看服務方案',
    },
  },
  en: {
    hero: {
      eyebrow: 'Use Cases',
      title: 'AI isn’t a slogan — it happens in these everyday moments',
      desc: 'No need to imagine a distant future. These are exactly the places we help SMBs ease their workload first. See which one looks most like your situation.',
    },
    painLabel: 'Common pain',
    approachLabel: 'AI entry point',
    items: [
      { dept: 'Customer service', title: 'Make every reply faster and more consistent', pain: 'Support is understaffed, common questions consume huge amounts of time, and reply quality varies by person.', approach: 'Build a knowledge-base Q&A and reply-draft assistant: AI drafts common responses, people review and approve.', change: ['Shorter average response time', 'Consistent quality even for newcomers', 'Staff shift to higher-value cases'], icon: 'chat' },
      { dept: 'Sales & business development', title: 'Give field time back to actually selling', pain: 'Sales spend enormous time writing proposals, organizing customer data, and tracking correspondence — paperwork eats their visiting time.', approach: 'Use AI to auto-consolidate customer background, draft proposals, and summarize follow-ups; sales only polish the final version.', change: ['Much less proposal prep time', 'Clearer grasp of each customer', 'Focus on closing and relationships'], icon: 'chart' },
      { dept: 'Admin & paperwork', title: 'Hand the tedious routine to a tireless assistant', pain: 'Meeting minutes, report consolidation, and filing are heavy, highly repetitive, and hard to automate.', approach: 'Introduce AI workflows for meeting transcription and summaries, spreadsheet consolidation, and document classification.', change: ['Noticeably lighter admin load', 'More complete, fewer missed records', 'Smoother cross-team flow'], icon: 'doc' },
      { dept: 'Knowledge & onboarding', title: 'Turn scattered experience into findable answers', pain: 'SOPs, technical docs, and veteran know-how are scattered; newcomers ramp up slowly and knowledge leaves when people do.', approach: 'Build an internal AI knowledge base so staff can find internal standards and practices in plain language.', change: ['Faster onboarding', 'No more relaying questions up the chain', 'Experience captured and passed on'], icon: 'book' },
      { dept: 'Operations & data', title: 'From a pile of reports to insight in one sentence', pain: 'Data is scattered across systems and spreadsheets; spotting trends and anomalies is manual, slow, and error-prone.', approach: 'Use AI to help consolidate and analyze data and auto-generate key summaries, so decision-makers grasp the situation quickly.', change: ['Analysis from days to hours', 'Anomalies caught earlier', 'Better-supported decisions'], icon: 'grid' },
      { dept: 'Production & QC', title: 'Smarter quality documents and incident handling', pain: 'Process documents are lengthy, incident reports and root-cause analysis take time, and fixes rely on individual experience.', approach: 'Use AI to help generate and proofread quality documents, consolidate incident records, and suggest possible directions.', change: ['Faster documentation work', 'More systematic incident handling', 'Experience becomes reusable knowledge'], icon: 'gear' },
    ],
    fit: {
      eyebrow: 'An honest read',
      title: 'Who we fit — and who we don’t',
      sub: 'We believe honesty matters more than closing a deal. Let’s be clear up front so you can judge whether this voyage suits you.',
      yesTitle: 'A strong fit for us',
      noTitle: 'Probably not the right fit',
      yes: [
        'SMBs with lean teams that want AI to ease the load',
        'Teams that have spotted the pain but don’t know where to start',
        'Pragmatic leaders who want to validate small, then scale',
        'Organizations willing to involve front-line staff and learn together',
      ],
      no: [
        'Expecting one-step, fully automated results with no human involvement',
        'Wanting to just buy tools without process change or training',
        'Expecting immediate results while unwilling to invest any time',
      ],
    },
    cta: {
      eyebrow: 'Recognize your scenario?',
      title: 'Tell us your pain and let’s find step one together',
      lead: 'Which scenario above is closest to your situation? Book a free conversation and we’ll give you a first-step recommendation tailored to your industry and size.',
      primary: 'Book a Free Assessment',
      secondary: 'Back to Services',
    },
  },
};

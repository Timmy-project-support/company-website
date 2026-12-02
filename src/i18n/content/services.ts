import type { Locale } from '../config';

export interface ServiceOffering {
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
  audienceLabel: string;
  audience: string[];
  sideTitle: string;
  deliverables: string[];
  moduleEyebrow: string;
  moduleTitle: string;
  modules: { title: string; body: string; out: string[] }[];
}

export interface ServicesDict {
  hero: { eyebrow: string; title: string; desc: string };
  offerings: ServiceOffering[];
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  cta: { eyebrow: string; title: string; lead: string; primary: string; secondary: string };
}

export const services: Record<Locale, ServicesDict> = {
  zh: {
    hero: {
      eyebrow: '服務總覽',
      title: '先把方向校準，再把能力留下',
      desc: '我們只做兩件事，但把這兩件事做到位：用策略諮詢幫你選對航向，用落地培訓讓團隊真正划得動槳。',
    },
    offerings: [
      {
        id: 'consulting',
        eyebrow: '服務一 · 策略領航',
        title: 'AI 轉型策略諮詢',
        lead:
          '在投入任何預算之前，先把「該不該做、先做哪一步、能拿回什麼」談清楚。我們為決策者校準航向，把模糊的 AI 期待，轉譯成一份可執行、可衡量的落地路線圖。',
        audienceLabel: '適合對象',
        audience: ['企業主與決策層', 'IT 經理／資訊主管', '數位轉型推動者'],
        sideTitle: '交付成果',
        deliverables: [
          '現況診斷與痛點盤點報告',
          'AI 機會評估與優先級排序',
          '90 天可執行落地路線圖',
          '工具選型與預算配置建議',
          '資料、資安與使用治理框架',
          '高階主管決策簡報',
        ],
        moduleEyebrow: '服務模組',
        moduleTitle: '四個環節，環環相扣',
        modules: [
          { title: '現況勘探與痛點盤點', body: '透過結構化訪談與流程檢視，盤點貴司的資料基礎、人力配置與真正卡點，找出「痛得最深、又最容易見效」的切入點。', out: ['現況診斷摘要', '痛點與機會矩陣'] },
          { title: '價值與可行性雙軸評估', body: '把候選方向放上兩軸：一軸是商業價值，一軸是落地難度。據此排出優先順序，避免一頭栽進高風險卻低報酬的專案。', out: ['機會優先級排序', '投入產出初步評估'] },
          { title: '90 天落地路線圖', body: '把首選方向展開為可執行的行動計畫：里程碑、負責人、所需資源、衡量指標，讓推動有跡可循、對內好溝通。', out: ['階段里程碑規劃', '資源與預算配置建議'] },
          { title: '工具選型與治理框架', body: '依實際需求推薦合適的 AI 工具與服務組合，並建立資料、資安與使用規範，讓導入過程可控且合乎合規要求。', out: ['工具選型建議書', '資料與資安治理要點'] },
        ],
      },
      {
        id: 'training',
        eyebrow: '服務二 · 團隊賦能',
        title: 'AI 落地實戰培訓',
        lead:
          '買了工具卻沒人會用，是中小企業最常見的浪費。我們以貴司的真實任務為教材，讓缺口最大的一線同仁，上完就能用、用完就見效，把能力真正留在團隊裡。',
        audienceLabel: '適合對象',
        audience: ['一線業務與行政團隊', 'IT／資訊部門同仁', '中階管理者'],
        sideTitle: '交付成果',
        deliverables: [
          '分級培訓課程與教材',
          '實作工作坊與成果驗收',
          '實用提示範本與工作流手冊',
          '結訓後的導入陪跑諮詢',
          '團隊能力檢核與回饋',
        ],
        moduleEyebrow: '服務模組',
        moduleTitle: '四個環節，環環相扣',
        modules: [
          { title: 'AI 素養與情境認知', body: '用貼近貴司業務的例子，建立團隊對 AI 能力邊界的正確認識：什麼該交給 AI、什麼仍需人判斷，破除過度期待與莫名的恐懼。', out: ['基礎概念與判讀力', '適用／不適用情境表'] },
          { title: '提示工程與日常提效', body: '從寫好一個提示開始，把 AI 變成每天都能用的工作夥伴 —— 撰寫郵件、整理會議紀錄、彙整報表、生成初稿，立即減輕日常負擔。', out: ['實用提示範本庫', '個人工作流改造'] },
          { title: '業務場景實作工作坊', body: '以貴司真實任務分組實作，現場產出可用的成果。不是聽講，而是動手做出屬於你們的 AI 工作流程。', out: ['場景化解決方案', '可複用的工作流程'] },
          { title: '流程改造與內部擴散', body: '把個人提效升級為團隊流程改造，建立內部規範與知識分享機制，讓 AI 能力可以在部門間複製、不依賴外部顧問。', out: ['團隊協作 SOP', '內部推廣計畫'] },
        ],
      },
    ],
    faq: {
      eyebrow: '常見問題',
      title: '合作前，你可能想問',
      items: [
        { q: '我們公司規模不大、IT 只有一兩個人，這樣的 AI 轉型做得起來嗎？', a: '這正是我們存在的理由。我們的方法論專為「人手精實、預算有限」的中小企業設計，會刻意選擇低風險、可快速驗證的切入點，讓小團隊也能穩穩起步、逐步放大。' },
        { q: '諮詢和培訓一定要一起做嗎？', a: '不一定，可依需求單獨進行。但實務上我們最推薦「先諮詢、後培訓」的組合：先確定方向，再讓對的團隊接受對的賦能，投入的回報最明顯。' },
        { q: '培訓會不會講得太理論、同仁聽完還是不知道怎麼用？', a: '不會。我們堅持以「貴司的真實任務」作為教材，工作坊當天就會產出可直接使用的成果，並附上可複製的提示範本與工作流程。' },
        { q: '整個合作大概需要投入多少時間？', a: '諮詢通常以數週為一期，培訓可依人數與深度安排。我們會在免費初步診斷時，依貴司狀況給出明確的範圍與節奏建議，不做含糊承諾。' },
      ],
    },
    cta: {
      eyebrow: '不確定從哪裡開始？',
      title: '讓一次免費對談，替你把方向定出來',
      lead: '無論你傾向先做諮詢、先做培訓，還是還在評估階段，我們都歡迎你先聊聊。我們會給出務實的判斷，而不是推銷最貴的方案。',
      primary: '預約免費初步診斷',
      secondary: '查看落地場景',
    },
  },
  en: {
    hero: {
      eyebrow: 'Services',
      title: 'Calibrate the direction, then keep the capability',
      desc: 'We do just two things, and we do them thoroughly: consulting to help you pick the right course, and training to make sure your team can actually row.',
    },
    offerings: [
      {
        id: 'consulting',
        eyebrow: 'Service 01 · Strategy',
        title: 'AI Strategy Consulting',
        lead:
          'Before you commit a single dollar, we make “should we do this, what comes first, and what do we get back” crystal clear. We calibrate the course for decision-makers, translating vague AI expectations into an executable, measurable roadmap.',
        audienceLabel: 'Who it’s for',
        audience: ['Owners and leadership', 'IT managers / heads of IT', 'Transformation leads'],
        sideTitle: 'What you get',
        deliverables: [
          'Current-state diagnosis and pain-point map',
          'AI opportunity assessment and prioritization',
          'A 90-day executable roadmap',
          'Tool selection and budget guidance',
          'Data, security, and usage governance',
          'Executive decision briefing',
        ],
        moduleEyebrow: 'Service modules',
        moduleTitle: 'Four interlocking steps',
        modules: [
          { title: 'Reconnaissance and pain-point mapping', body: 'Through structured interviews and process reviews, we assess your data foundation, staffing, and real bottlenecks — finding the entry point that hurts the most yet shows results fastest.', out: ['Diagnosis summary', 'Pain/opportunity matrix'] },
          { title: 'Value × feasibility assessment', body: 'We place candidate directions on two axes — business value and implementation difficulty — to rank priorities and avoid diving into high-risk, low-return projects.', out: ['Opportunity ranking', 'Initial ROI estimate'] },
          { title: '90-day roadmap', body: 'We expand the chosen direction into an actionable plan: milestones, owners, resources, and metrics — so progress is traceable and easy to communicate internally.', out: ['Milestone plan', 'Resource and budget guidance'] },
          { title: 'Tool selection and governance', body: 'We recommend a suitable mix of AI tools and services for your real needs, and set data, security, and usage standards so adoption stays controllable and compliant.', out: ['Tool recommendation', 'Data & security guidelines'] },
        ],
      },
      {
        id: 'training',
        eyebrow: 'Service 02 · Enablement',
        title: 'Hands-on AI Training',
        lead:
          'Buying tools no one can use is the most common waste for SMBs. We use your real tasks as the curriculum, so the front-line people who need it most walk away able to use AI — and see results — leaving real capability inside your team.',
        audienceLabel: 'Who it’s for',
        audience: ['Front-line sales and admin teams', 'IT / information staff', 'Middle managers'],
        sideTitle: 'What you get',
        deliverables: [
          'Tiered curriculum and materials',
          'Hands-on workshops with outcome review',
          'Practical prompt templates and playbooks',
          'Post-training adoption coaching',
          'Team competency review and feedback',
        ],
        moduleEyebrow: 'Service modules',
        moduleTitle: 'Four interlocking steps',
        modules: [
          { title: 'AI literacy and context', body: 'Using examples close to your business, we build a correct understanding of AI’s boundaries: what to delegate to AI and what still needs human judgment — dispelling both hype and unfounded fear.', out: ['Core concepts and judgment', 'Do/don’t scenario table'] },
          { title: 'Prompt engineering and daily efficiency', body: 'Starting from writing one good prompt, we turn AI into a daily work partner — drafting emails, summarizing meetings, consolidating reports, generating first drafts, easing the load immediately.', out: ['Prompt template library', 'Personal workflow upgrades'] },
          { title: 'Business-scenario workshops', body: 'Teams work on your real tasks in groups and produce usable output on the spot. Not a lecture — hands-on building of AI workflows that belong to you.', out: ['Scenario solutions', 'Reusable workflows'] },
          { title: 'Process change and internal spread', body: 'We upgrade personal efficiency into team process change, establishing internal standards and knowledge-sharing so AI capability can spread across departments — without depending on outside consultants.', out: ['Team collaboration SOP', 'Internal rollout plan'] },
        ],
      },
    ],
    faq: {
      eyebrow: 'FAQ',
      title: 'Questions you may have before we start',
      items: [
        { q: 'We’re small — only one or two IT people. Can AI transformation really work for us?', a: 'That’s exactly why we exist. Our methodology is designed for teams with limited hands and lean budgets, deliberately choosing low-risk, quickly verifiable entry points so small teams can start steadily and scale gradually.' },
        { q: 'Do consulting and training have to go together?', a: 'No — each can stand alone. In practice, though, we most recommend “consulting first, then training”: settle the direction, then give the right team the right enablement for the clearest return.' },
        { q: 'Will the training be too theoretical, leaving staff unsure how to use it?', a: 'No. We insist on using your real tasks as the curriculum. The workshop produces directly usable output the same day, plus replicable prompt templates and workflows.' },
        { q: 'Roughly how much time does the engagement take?', a: 'Consulting typically runs in multi-week cycles, and training can be arranged by headcount and depth. We’ll give you a clear scope and pace in the free assessment — no vague promises.' },
      ],
    },
    cta: {
      eyebrow: 'Not sure where to begin?',
      title: 'Let one free conversation set your direction',
      lead: 'Whether you lean toward consulting, training, or you’re still evaluating, you’re welcome to talk first. We’ll give you a pragmatic read — not a pitch for the most expensive option.',
      primary: 'Book a Free Assessment',
      secondary: 'View Use Cases',
    },
  },
};

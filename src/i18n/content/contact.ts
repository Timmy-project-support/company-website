import type { Locale } from '../config';

export interface ContactDict {
  hero: { eyebrow: string; title: string; desc: string };
  form: {
    company: string;
    name: string;
    email: string;
    phone: string;
    size: string;
    role: string;
    interest: string;
    message: string;
    consent: string;
    submit: string;
    note: string;
    selectPlaceholder: string;
    companyPlaceholder: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    messagePlaceholder: string;
    sizeOptions: string[];
    roleOptions: string[];
    interestOptions: string[];
    errors: {
      company: string;
      name: string;
      email: string;
      emailInvalid: string;
      message: string;
      consent: string;
    };
  };
  success: { title: string; body: string; cta: string };
  aside: {
    infoTitle: string;
    items: { label: string; value: string; href?: string }[];
    stepsTitle: string;
    steps: { n: string; t: string; d: string }[];
    quote: string;
    quoteBy: string;
  };
}

export const contact: Record<Locale, ContactDict> = {
  zh: {
    hero: {
      eyebrow: '預約諮詢',
      title: '聊聊你的下一步',
      desc: '留下需求，我們會安排一次 45 分鐘的免費對談，盤點現況、指出最高價值的切入點。不收費，也不需要任何承諾。',
    },
    form: {
      company: '公司名稱',
      name: '聯絡人姓名',
      email: '電子郵件',
      phone: '聯絡電話',
      size: '公司規模',
      role: '您的角色',
      interest: '想了解的服務（可多選）',
      message: '目前最困擾你的挑戰',
      consent: '我同意 São Gabriel AI 依隱私政策使用我提供的資料，以聯繫我並回覆本次諮詢。',
      submit: '送出並預約免費對談',
      note: '送出後我們會在 1–2 個工作日內與你聯繫。我們不會將你的資料用於其他用途。',
      selectPlaceholder: '請選擇',
      companyPlaceholder: '例：某某精密工業股份有限公司',
      namePlaceholder: '您的稱呼',
      emailPlaceholder: 'you@company.com',
      phonePlaceholder: '選填，方便我們致電',
      messagePlaceholder: '例：IT 只有兩個人，想用 AI 減輕客服與行政的負擔，但不確定該從哪裡開始。',
      sizeOptions: ['1–10 人', '11–30 人', '31–100 人', '101–300 人', '300 人以上'],
      roleOptions: ['企業主／負責人', 'IT 經理／資訊主管', '部門主管', '專案推動者', '其他'],
      interestOptions: ['AI 轉型策略諮詢', 'AI 落地實戰培訓', '兩者皆有興趣', '還在評估中'],
      errors: {
        company: '請填寫公司名稱',
        name: '請填寫聯絡人姓名',
        email: '請填寫電子郵件',
        emailInvalid: '電子郵件格式不正確',
        message: '請簡述你目前遇到的挑戰',
        consent: '請勾選同意條款以繼續',
      },
    },
    success: {
      title: '已收到你的訊息，謝謝！',
      body: '我們會在 1–2 個工作日內與你聯繫，安排那場免費對談。在此之前，歡迎先瀏覽我們的服務方案或落地場景。',
      cta: '看看落地場景',
    },
    aside: {
      infoTitle: '聯絡資訊',
      items: [
        { label: '電子郵件', value: 'hello@saogabriel.ai', href: 'mailto:hello@saogabriel.ai' },
        { label: '聯絡電話', value: '+886 2 0000 0000', href: 'tel:+886200000000' },
        { label: '服務地區', value: '台灣 · 台北（可遠端進行）' },
        { label: '回覆時間', value: '1–2 個工作日內' },
      ],
      stepsTitle: '接下來會發生什麼',
      steps: [
        { n: '01', t: '填寫表單', d: '告訴我們你的公司概況與當前最困擾的環節。' },
        { n: '02', t: '安排對談', d: '我們會在 1–2 個工作日內聯繫，約定 45 分鐘免費對談。' },
        { n: '03', t: '取得建議', d: '對談中盤點現況，給出務實的第一步建議與範圍。' },
      ],
      quote: 'Navigare necesse est, vivere non est necesse.',
      quoteBy: '航行是必要的，活著不是。',
    },
  },
  en: {
    hero: {
      eyebrow: 'Book a Call',
      title: 'Let’s talk about your next step',
      desc: 'Leave your needs and we’ll arrange a free 45-minute conversation to map your current state and point to the highest-value entry point. No fee, no commitment.',
    },
    form: {
      company: 'Company name',
      name: 'Contact name',
      email: 'Email',
      phone: 'Phone',
      size: 'Company size',
      role: 'Your role',
      interest: 'Services of interest (multiple allowed)',
      message: 'Your most pressing challenge',
      consent: 'I agree that São Gabriel AI may use the information I provide, under its privacy policy, to contact me and respond to this enquiry.',
      submit: 'Send & book a free call',
      note: 'We’ll reach out within 1–2 business days. We won’t use your information for anything else.',
      selectPlaceholder: 'Please select',
      companyPlaceholder: 'e.g. Acme Precision Industrial Co., Ltd.',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'you@company.com',
      phonePlaceholder: 'Optional, if you’d like a call',
      messagePlaceholder: 'e.g. We only have two IT people and want AI to ease our support and admin load — but we’re not sure where to start.',
      sizeOptions: ['1–10', '11–30', '31–100', '101–300', '300+'],
      roleOptions: ['Owner / Founder', 'IT manager / Head of IT', 'Department head', 'Project lead', 'Other'],
      interestOptions: ['AI Strategy Consulting', 'Hands-on AI Training', 'Both', 'Still evaluating'],
      errors: {
        company: 'Please enter your company name',
        name: 'Please enter a contact name',
        email: 'Please enter your email',
        emailInvalid: 'Please enter a valid email address',
        message: 'Please briefly describe your challenge',
        consent: 'Please tick the consent box to continue',
      },
    },
    success: {
      title: 'Thanks — we’ve received your message!',
      body: 'We’ll reach out within 1–2 business days to arrange that free call. In the meantime, feel free to browse our services or use cases.',
      cta: 'See use cases',
    },
    aside: {
      infoTitle: 'Contact details',
      items: [
        { label: 'Email', value: 'hello@saogabriel.ai', href: 'mailto:hello@saogabriel.ai' },
        { label: 'Phone', value: '+886 2 0000 0000', href: 'tel:+886200000000' },
        { label: 'Where we serve', value: 'Taipei, Taiwan (remote available)' },
        { label: 'Response time', value: 'Within 1–2 business days' },
      ],
      stepsTitle: 'What happens next',
      steps: [
        { n: '01', t: 'Submit the form', d: 'Tell us about your company and the area that troubles you most.' },
        { n: '02', t: 'We schedule a call', d: 'We’ll reach out within 1–2 business days to set up a free 45-minute call.' },
        { n: '03', t: 'You get advice', d: 'We map your current state and give a pragmatic first-step recommendation and scope.' },
      ],
      quote: 'Navigare necesse est, vivere non est necesse.',
      quoteBy: 'To sail is necessary; to live is not.',
    },
  },
};

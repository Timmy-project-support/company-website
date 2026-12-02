import type { Locale } from './config';

export interface NavItem {
  path: string;
  label: string;
}

export interface CommonDict {
  brand: {
    name: string;
    ai: string;
    sub: string;
    tagline: string;
  };
  nav: {
    home: string;
    services: string;
    scenarios: string;
    blog: string;
    about: string;
    contact: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
    skip: string;
    langSwitchLabel: string;
  };
  footer: {
    tagline: string;
    servicesTitle: string;
    companyTitle: string;
    contactTitle: string;
    services: NavItem[];
    company: NavItem[];
    location: string;
    rights: string;
    motto: string;
  };
  meta: {
    homeTitle: string;
    homeDesc: string;
    defaultTitle: string;
    defaultDesc: string;
  };
}

export const common: Record<Locale, CommonDict> = {
  zh: {
    brand: {
      name: 'São Gabriel',
      ai: ' AI',
      sub: '聖加百列 · 智慧轉型顧問',
      tagline: '聖加百列 · 智慧轉型顧問',
    },
    nav: {
      home: '首頁',
      services: '服務總覽',
      scenarios: '落地場景',
      blog: '知識文章',
      about: '關於我們',
      contact: '預約諮詢',
      cta: '預約免費診斷',
      menuOpen: '開啟選單',
      menuClose: '關閉選單',
      skip: '跳至主要內容',
      langSwitchLabel: '切換語言',
    },
    footer: {
      tagline:
        '以達伽馬旗艦「聖加百列號」為名 —— 為中小企業開闢屬於自己的 AI 新航路，從策略校準到落地培訓，全程領航。',
      servicesTitle: '服務',
      companyTitle: '公司',
      contactTitle: '聯絡',
      services: [
        { path: '/services', label: 'AI 轉型策略諮詢' },
        { path: '/services', label: 'AI 落地實戰培訓' },
        { path: '/scenarios', label: '產業落地場景' },
        { path: '/contact', label: '免費初步診斷' },
      ],
      company: [
        { path: '/blog', label: '知識文章' },
        { path: '/about', label: '關於我們' },
        { path: '/about', label: '品牌緣起' },
        { path: '/contact', label: '聯絡我們' },
      ],
      location: '台北 · 台灣',
      rights: '保留一切權利。',
      motto: 'Navigare necesse est — 航行，是必要的。',
    },
    meta: {
      homeTitle: 'São Gabriel AI｜中小企業的 AI 轉型領航者',
      homeDesc:
        'São Gabriel AI（聖加百列）專注為中小企業提供 AI 轉型策略諮詢與落地實戰培訓，從策略校準到團隊賦能，全程領航，開闢屬於你的 AI 新航路。',
      defaultTitle: 'São Gabriel AI｜中小企業的 AI 轉型領航者',
      defaultDesc:
        'São Gabriel AI（聖加百列）為中小企業提供 AI 轉型策略諮詢與落地實戰培訓，開闢屬於你的 AI 新航路。',
    },
  },
  en: {
    brand: {
      name: 'São Gabriel',
      ai: ' AI',
      sub: 'AI Transformation Advisory',
      tagline: 'AI Transformation Advisory',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      scenarios: 'Use Cases',
      blog: 'Insights',
      about: 'About',
      contact: 'Book a Call',
      cta: 'Free Assessment',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      skip: 'Skip to main content',
      langSwitchLabel: 'Switch language',
    },
    footer: {
      tagline:
        'Named after Vasco da Gama’s flagship, the São Gabriel — we chart a new AI route for small and mid-sized businesses, from strategy to hands-on enablement.',
      servicesTitle: 'Services',
      companyTitle: 'Company',
      contactTitle: 'Contact',
      services: [
        { path: '/services', label: 'AI Strategy Consulting' },
        { path: '/services', label: 'Hands-on AI Training' },
        { path: '/scenarios', label: 'Industry Use Cases' },
        { path: '/contact', label: 'Free Assessment' },
      ],
      company: [
        { path: '/blog', label: 'Insights' },
        { path: '/about', label: 'About Us' },
        { path: '/about', label: 'Our Story' },
        { path: '/contact', label: 'Contact' },
      ],
      location: 'Taipei · Taiwan',
      rights: 'All rights reserved.',
      motto: 'Navigare necesse est — To sail is necessary.',
    },
    meta: {
      homeTitle: 'São Gabriel AI｜AI Transformation for Small & Mid-Sized Businesses',
      homeDesc:
        'São Gabriel AI helps small and mid-sized businesses navigate AI transformation with strategy consulting and hands-on training — from charting direction to enabling your team.',
      defaultTitle: 'São Gabriel AI｜AI Transformation for Small & Mid-Sized Businesses',
      defaultDesc:
        'São Gabriel AI provides AI strategy consulting and hands-on training for small and mid-sized businesses. Chart your own new AI route.',
    },
  },
};

export const getNavItems = (locale: Locale): NavItem[] => {
  const n = common[locale].nav;
  return [
    { path: '/', label: n.home },
    { path: '/services', label: n.services },
    { path: '/scenarios', label: n.scenarios },
    { path: '/blog', label: n.blog },
    { path: '/about', label: n.about },
    { path: '/contact', label: n.contact },
  ];
};

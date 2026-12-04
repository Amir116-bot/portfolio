/* Shared core utilities, default data fallback, icons, and state loaders */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'amir_portfolio_data_v1';
  const LANG_KEY = 'amir_portfolio_lang';
  const THEME_KEY = 'amir_portfolio_theme';
  const GH_CFG_KEY = 'amir_portfolio_gh_cfg_v1';
  const PIN_KEY = 'amir_portfolio_admin_pin_v1';
  const AUTH_SESSION_KEY = 'amir_portfolio_sb_session_v1';

  const SUPABASE_URL = 'https://ifkefywsqqupuiophsxd.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_IbP-LijS4PMbh4pf9ID3gw_DLjuKv-h';
  const SUPABASE_TABLE = 'portfolio_data';
  const SUPABASE_ROW_ID = 'main';
  const SUPABASE_BUCKET = 'portfolio-media';
  const ADMIN_EMAIL = 'nassphn@gmail.com';

  const DEFAULT_DATA = {
    profile: {
      photo: '',
      name: { ar: 'أمير ناصح', en: 'Amir Nasseh' },
      title: {
        ar: 'مطور برمجيات وباحث في علوم الحاسوب',
        en: 'Software Developer & Computer Science Researcher'
      },
      status: {
        ar: 'متاح للفرص الأكاديمية والمهنية',
        en: 'Open to Research & Career Opportunities'
      },
      location: { ar: 'الجزائر', en: 'Algeria' },
      bio: {
        ar: 'مطور ومهتم بعلوم الحاسوب وبناء الأنظمة البرمجية الحديثة وتطبيقات الويب. أسعى لتطوير حلول تقنية عملية عالية الجودة والانخراط في مشاريع بحثية ومهنية مؤثرة.',
        en: 'Computer science enthusiast and software developer focused on building modern software systems and web applications. Passionate about crafting reliable technical solutions and contributing to impactful research and engineering projects.'
      },
      email: 'nasssgamii@gmail.com',
      phone: ''
    },
    links: [
      {
        id: 'lnk-email',
        icon: 'email',
        label: { ar: 'البريد الإلكتروني', en: 'Email' },
        url: 'mailto:nasssgamii@gmail.com'
      },
      {
        id: 'lnk-github',
        icon: 'github',
        label: { ar: 'GitHub', en: 'GitHub' },
        url: 'https://github.com/Amir116-bot'
      },
      {
        id: 'lnk-linkedin',
        icon: 'linkedin',
        label: { ar: 'LinkedIn', en: 'LinkedIn' },
        url: 'https://www.linkedin.com/'
      }
    ],
    sections: [
      {
        id: 'sec-edu',
        layout: 'timeline',
        visible: true,
        title: { ar: 'التعليم', en: 'Education' },
        items: [
          {
            id: 'edu-1',
            title: {
              ar: 'ماجستير في علوم الحاسوب',
              en: "Master's Degree in Computer Science"
            },
            sub: { ar: 'الجامعة · 2024 – الآن', en: 'University · 2024 – Present' },
            desc: {
              ar: 'التركيز على هندسة البرمجيات، الأنظمة الموزعة، وتطوير التطبيقات القابلة للتوسع.',
              en: 'Focused on software engineering, distributed systems, and scalable application architecture.'
            },
            tags: ['Distributed Systems', 'Software Engineering', 'Algorithms'],
            linkLabel: { ar: '', en: '' },
            linkUrl: ''
          },
          {
            id: 'edu-2',
            title: {
              ar: 'ليسانس في علوم الحاسوب',
              en: "Bachelor's Degree in Computer Science"
            },
            sub: { ar: 'الجامعة · 2021 – 2024', en: 'University · 2021 – 2024' },
            desc: {
              ar: 'أساسيات البرمجة، هياكل البيانات، قواعد البيانات، وشبكات الحاسوب.',
              en: 'Core foundations in programming, data structures, databases, and computer networks.'
            },
            tags: ['Data Structures', 'Databases', 'Networking'],
            linkLabel: { ar: '', en: '' },
            linkUrl: ''
          }
        ]
      },
      {
        id: 'sec-exp',
        layout: 'timeline',
        visible: true,
        title: { ar: 'الخبرات', en: 'Experience' },
        items: [
          {
            id: 'exp-1',
            title: {
              ar: 'مطور ويب (مشاريع مستقلة)',
              en: 'Web Developer (Freelance & Academic Projects)'
            },
            sub: { ar: 'عمل عن بُعد · 2024 – الآن', en: 'Remote · 2024 – Present' },
            desc: {
              ar: 'تصميم وتطوير واجهات ويب متجاوبة وثنائية اللغة مع لوحات إدارة ديناميكية للمحتوى.',
              en: 'Designing and building responsive bilingual web interfaces with dynamic content management panels.'
            },
            tags: ['HTML/CSS', 'JavaScript', 'GitHub Pages'],
            linkLabel: { ar: '', en: '' },
            linkUrl: ''
          }
        ]
      },
      {
        id: 'sec-proj',
        layout: 'grid',
        visible: true,
        title: { ar: 'المشاريع', en: 'Projects' },
        items: [
          {
            id: 'proj-1',
            title: {
              ar: 'الموقع الشخصي والسيرة الذاتية الديناميكية',
              en: 'Dynamic Bilingual Portfolio & CV'
            },
            sub: { ar: '2026', en: '2026' },
            desc: {
              ar: 'موقع سيرة ذاتية شخصي يدعم العربية والإنجليزية مع لوحة تحكم متكاملة لإدارة الأقسام والعناصر وتحديثها بسهولة.',
              en: 'Personal CV website supporting Arabic and English with an integrated Admin dashboard to add, edit, and organize sections dynamically.'
            },
            tags: ['JavaScript', 'Responsive UI', 'RTL / LTR'],
            linkLabel: { ar: 'معاينة الكود', en: 'View Code' },
            linkUrl: 'https://github.com/Amir116-bot/portfolio'
          },
          {
            id: 'proj-2',
            title: { ar: 'مشروع التخرج', en: 'Graduation Project' },
            sub: { ar: '2025 – 2026', en: '2025 – 2026' },
            desc: {
              ar: 'يمكنك تعديل هذا العنصر من لوحة الأدمين لإضافة تفاصيل مشروعك والروابط والتقنيات المستخدمة.',
              en: 'Edit this item from the Admin panel to showcase your project details, links, and technologies used.'
            },
            tags: ['Python', 'Systems', 'API'],
            linkLabel: { ar: '', en: '' },
            linkUrl: ''
          }
        ]
      },
      {
        id: 'sec-skills',
        layout: 'chips',
        visible: true,
        title: { ar: 'المهارات واللغات', en: 'Skills & Languages' },
        items: [
          {
            id: 'sk-1',
            title: { ar: 'البرمجة وتطوير الويب', en: 'Programming & Web Development' },
            sub: { ar: 'تقنيات أساسية', en: 'Core Technologies' },
            desc: {
              ar: 'JavaScript, Python, Java, HTML5, CSS3, Git & GitHub',
              en: 'JavaScript, Python, Java, HTML5, CSS3, Git & GitHub'
            },
            tags: ['JavaScript', 'Python', 'Java', 'HTML/CSS', 'Git'],
            linkLabel: { ar: '', en: '' },
            linkUrl: ''
          },
          {
            id: 'sk-2',
            title: { ar: 'اللغات', en: 'Languages' },
            sub: { ar: 'التواصل المهني والأكاديمي', en: 'Academic & Professional' },
            desc: {
              ar: 'العربية (اللغة الأم)، الإنجليزية (جيد جداً)، الفرنسية (جيد)',
              en: 'Arabic (Native), English (Very Good), French (Good)'
            },
            tags: ['Arabic', 'English', 'French'],
            linkLabel: { ar: '', en: '' },
            linkUrl: ''
          }
        ]
      }
    ]
  };

  const SVG_PATHS = {
    email: '<path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm0 2l8 5 8-5"/>',
    github: '<path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/>',
    linkedin: '<path d="M6.94 8.5a1.56 1.56 0 1 1 0-3.12 1.56 1.56 0 0 1 0 3.12zM5.5 10h2.88v9H5.5v-9zm4.68 0h2.76v1.23h.04c.38-.73 1.32-1.5 2.72-1.5 2.91 0 3.45 1.91 3.45 4.4V19h-2.88v-4.32c0-1.03-.02-2.36-1.44-2.36-1.44 0-1.66 1.12-1.66 2.28V19h-2.88v-9z"/>',
    website: '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18"/>',
    scholar: '<path d="M12 3L2 8l10 5 10-5-10-5zm-5 7.5V16c0 2 2.24 3.5 5 3.5s5-1.5 5-3.5v-5.5"/>',
    twitter: '<path d="M4 4l11.73 16H20L8.27 4H4zm14.5 0l-5.6 6.45M4 20l5.6-6.45"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    cv: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    other: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    location: '<path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18"/>',
    print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
    up: '<path d="M18 15l-6-6-6 6"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-6.94M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-2.6 3.74M1 1l22 22"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    arrowBack: '<path d="M19 12H5M12 19l-7-7 7-7"/>'
  };

  function svgIcon(name, size) {
    const s = size || 18;
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', String(s));
    svg.setAttribute('height', String(s));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.9');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = SVG_PATHS[name] || SVG_PATHS.other;
    return svg;
  }

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const key in attrs) {
        const val = attrs[key];
        if (val == null || val === false) continue;
        if (key === 'class') node.className = val;
        else if (key === 'dataset' && typeof val === 'object') {
          Object.assign(node.dataset, val);
        } else if (key.startsWith('on') && typeof val === 'function') {
          node[key.toLowerCase()] = val;
        } else if (key === 'value' && ('value' in node)) {
          node.value = val;
        } else if (key === 'checked') {
          node.checked = Boolean(val);
        } else {
          node.setAttribute(key, val === true ? '' : String(val));
        }
      }
    }
    children.flat(Infinity).forEach((child) => {
      if (child == null || child === false) return;
      node.appendChild(child.nodeType ? child : document.createTextNode(String(child)));
    });
    return node;
  }

  function uid(prefix) {
    return (prefix || 'id') + '-' + Math.random().toString(36).slice(2, 8);
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function toBi(val) {
    if (val && typeof val === 'object' && ('ar' in val || 'en' in val)) {
      return { ar: String(val.ar || ''), en: String(val.en || '') };
    }
    const str = val ? String(val) : '';
    return { ar: str, en: str };
  }

  function normalizeData(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const p = src.profile || {};
    const links = Array.isArray(src.links) ? src.links : [];
    const sections = Array.isArray(src.sections) ? src.sections : [];

    return {
      profile: {
        photo: typeof p.photo === 'string' ? p.photo : '',
        name: toBi(p.name),
        title: toBi(p.title),
        status: toBi(p.status),
        location: toBi(p.location),
        bio: toBi(p.bio),
        email: typeof p.email === 'string' ? p.email : '',
        phone: typeof p.phone === 'string' ? p.phone : ''
      },
      links: links.map((l) => ({
        id: l.id || uid('lnk'),
        icon: l.icon || 'other',
        label: toBi(l.label),
        url: typeof l.url === 'string' ? l.url : ''
      })),
      sections: sections.map((s) => ({
        id: s.id || uid('sec'),
        layout: ['timeline', 'grid', 'chips', 'list'].includes(s.layout) ? s.layout : 'timeline',
        visible: s.visible !== false,
        title: toBi(s.title),
        items: (Array.isArray(s.items) ? s.items : []).map((it) => ({
          id: it.id || uid('item'),
          title: toBi(it.title),
          sub: toBi(it.sub),
          desc: toBi(it.desc),
          tags: Array.isArray(it.tags)
            ? it.tags.map((t) => String(t).trim()).filter(Boolean)
            : typeof it.tags === 'string'
              ? it.tags.split(',').map((t) => t.trim()).filter(Boolean)
              : [],
          linkLabel: toBi(it.linkLabel),
          linkUrl: typeof it.linkUrl === 'string' ? it.linkUrl : ''
        }))
      }))
    };
  }

  function tx(val, lang) {
    if (!val) return '';
    if (typeof val === 'string') return val;
    const other = lang === 'ar' ? 'en' : 'ar';
    return (val[lang] && val[lang].trim()) ? val[lang] : (val[other] || '');
  }

  function safeUrl(url) {
    const raw = String(url || '').trim();
    if (!raw) return '';
    if (/^(https?:\/\/|mailto:|tel:|\/|\.\/)/i.test(raw)) return raw;
    if (!/^[a-z]+:/i.test(raw) && raw.includes('.')) return 'https://' + raw;
    return '';
  }

  function safeImage(src) {
    const raw = String(src || '').trim();
    if (!raw) return '';
    if (/^(https?:\/\/|\/|\.\/)/i.test(raw)) return raw;
    if (/^data:image\/(jpeg|jpg|png|webp|gif);base64,[a-z0-9+/=]+$/i.test(raw)) return raw;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(raw) && !raw.includes('..')) return raw;
    return '';
  }

  function getLang() {
    try {
      const qs = new URLSearchParams(global.location.search).get('lang');
      if (qs === 'ar' || qs === 'en') return qs;
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'ar' || saved === 'en') return saved;
    } catch (e) {}
    return 'ar';
  }

  function applyLang(lang) {
    const l = lang === 'en' ? 'en' : 'ar';
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_KEY, l);
    } catch (e) {}
    return l;
  }

  function getTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {}
    return global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    try {
      localStorage.setItem(THEME_KEY, t);
    } catch (e) {}
    return t;
  }

  function getAuthSession() {
    try {
      const raw = localStorage.getItem(AUTH_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.access_token && parsed.user && parsed.user.email) {
        return parsed;
      }
    } catch (e) {}
    return null;
  }

  function saveAuthSession(session) {
    if (!session || !session.access_token) return null;
    const expiresIn = Number(session.expires_in || 3600);
    const stored = {
      access_token: session.access_token,
      refresh_token: session.refresh_token || '',
      expires_at: session.expires_at || (Math.floor(Date.now() / 1000) + expiresIn),
      user: session.user
    };
    try {
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(stored));
    } catch (e) {}
    return stored;
  }

  function clearAuthSession() {
    try {
      localStorage.removeItem(AUTH_SESSION_KEY);
    } catch (e) {}
  }

  async function sbSignIn(email, password) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (cleanEmail !== ADMIN_EMAIL) {
      const err = new Error('UNAUTHORIZED_EMAIL');
      err.code = 'UNAUTHORIZED_EMAIL';
      throw err;
    }
    const res = await fetch(SUPABASE_URL + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email: cleanEmail, password: String(password || '') })
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(body.msg || body.error_description || body.message || ('HTTP ' + res.status));
      err.code = body.error_code || body.error || '';
      throw err;
    }
    const userEmail = String((body.user && body.user.email) || '').toLowerCase();
    if (userEmail !== ADMIN_EMAIL) {
      throw new Error('UNAUTHORIZED_EMAIL');
    }
    return saveAuthSession(body);
  }

  async function sbRefreshSession(session) {
    if (!session || !session.refresh_token) return null;
    try {
      const res = await fetch(SUPABASE_URL + '/auth/v1/token?grant_type=refresh_token', {
        method: 'POST',
        headers: {
          apikey: SUPABASE_KEY,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ refresh_token: session.refresh_token })
      });
      if (!res.ok) {
        clearAuthSession();
        return null;
      }
      const body = await res.json();
      const userEmail = String((body.user && body.user.email) || '').toLowerCase();
      if (userEmail !== ADMIN_EMAIL) {
        clearAuthSession();
        return null;
      }
      return saveAuthSession(body);
    } catch (e) {
      return null;
    }
  }

  async function sbGetValidSession() {
    const s = getAuthSession();
    if (!s || !s.user || String(s.user.email || '').toLowerCase() !== ADMIN_EMAIL) {
      clearAuthSession();
      return null;
    }
    const now = Math.floor(Date.now() / 1000);
    if (s.expires_at && now < s.expires_at - 60) {
      return s;
    }
    return await sbRefreshSession(s);
  }

  async function sbSignOut() {
    const s = getAuthSession();
    clearAuthSession();
    if (s && s.access_token) {
      try {
        await fetch(SUPABASE_URL + '/auth/v1/logout', {
          method: 'POST',
          headers: {
            apikey: SUPABASE_KEY,
            Authorization: 'Bearer ' + s.access_token
          }
        });
      } catch (e) {}
    }
  }

  async function sbUploadPhotoDataUrl(dataUrl, accessToken) {
    const match = /^data:(image\/[a-z0-9+.-]+);base64,([a-z0-9+/=]+)$/i.exec(String(dataUrl || ''));
    if (!match) return dataUrl;
    const mime = match[1].toLowerCase();
    const ext = mime.includes('png') ? 'png' : mime.includes('webp') ? 'webp' : 'jpg';
    const bin = atob(match[2]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const blob = new Blob([bytes], { type: mime });
    const fileName = 'avatar-' + Date.now() + '.' + ext;
    try {
      const res = await fetch(SUPABASE_URL + '/storage/v1/object/' + SUPABASE_BUCKET + '/' + fileName, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: 'Bearer ' + accessToken,
          'Content-Type': mime,
          'x-upsert': 'true'
        },
        body: blob
      });
      if (res.ok) {
        return SUPABASE_URL + '/storage/v1/object/public/' + SUPABASE_BUCKET + '/' + fileName;
      }
    } catch (e) {}
    return dataUrl;
  }

  async function sbSavePortfolioData(data) {
    const session = await sbGetValidSession();
    if (!session) {
      const err = new Error('AUTH_REQUIRED');
      err.code = 'AUTH_REQUIRED';
      throw err;
    }
    const clean = normalizeData(data);
    if (clean.profile.photo && clean.profile.photo.startsWith('data:image/')) {
      clean.profile.photo = await sbUploadPhotoDataUrl(clean.profile.photo, session.access_token);
    }
    const res = await fetch(SUPABASE_URL + '/rest/v1/' + SUPABASE_TABLE + '?on_conflict=id', {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: 'Bearer ' + session.access_token,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=representation'
      },
      body: JSON.stringify({
        id: SUPABASE_ROW_ID,
        data: clean,
        updated_at: new Date().toISOString()
      })
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(body.message || body.hint || ('HTTP ' + res.status));
      err.code = body.code || '';
      throw err;
    }
    return clean;
  }

  async function fetchFromSupabase() {
    try {
      const url = SUPABASE_URL + '/rest/v1/' + SUPABASE_TABLE + '?id=eq.' + encodeURIComponent(SUPABASE_ROW_ID) + '&select=data&limit=1';
      const res = await fetch(url, {
        headers: { apikey: SUPABASE_KEY },
        cache: 'no-store'
      });
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0 && rows[0] && rows[0].data) {
          return normalizeData(rows[0].data);
        }
      }
    } catch (e) {}
    return null;
  }

  async function fetchPublishedData() {
    const sbData = await fetchFromSupabase();
    if (sbData) {
      return { data: sbData, fromRemote: true, source: 'supabase' };
    }
    try {
      const res = await fetch('data.json?v=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        return { data: normalizeData(json), fromRemote: true, source: 'json' };
      }
    } catch (e) {}
    return { data: normalizeData(clone(DEFAULT_DATA)), fromRemote: false, source: 'default' };
  }

  function getLocalData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return normalizeData(JSON.parse(raw));
    } catch (e) {}
    return null;
  }

  function saveLocalData(data) {
    const clean = normalizeData(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
    return clean;
  }

  function clearLocalData() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  async function loadPortfolioState() {
    const published = await fetchPublishedData();
    const local = getLocalData();
    if (local) {
      return {
        data: local,
        published: published.data,
        hasLocalOverride: true,
        fromRemote: published.fromRemote
      };
    }
    return {
      data: published.data,
      published: published.data,
      hasLocalOverride: false,
      fromRemote: published.fromRemote
    };
  }

  global.PF = {
    STORAGE_KEY,
    GH_CFG_KEY,
    PIN_KEY,
    SUPABASE_URL,
    SUPABASE_KEY,
    SUPABASE_TABLE,
    ADMIN_EMAIL,
    DEFAULT_DATA,
    svgIcon,
    el,
    uid,
    clone,
    normalizeData,
    tx,
    safeUrl,
    safeImage,
    getLang,
    applyLang,
    getTheme,
    applyTheme,
    getAuthSession,
    clearAuthSession,
    sbSignIn,
    sbGetValidSession,
    sbSignOut,
    sbSavePortfolioData,
    fetchFromSupabase,
    fetchPublishedData,
    getLocalData,
    saveLocalData,
    clearLocalData,
    loadPortfolioState
  };
})(window);

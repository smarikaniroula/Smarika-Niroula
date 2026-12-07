/* ==========================================================================
   Smarika Niroula Portfolio — Interactive Behavior, Data & Form Submission
   ========================================================================== */

const CASE_STUDIES = {
  'market-research': {
    category: '01 / Market Expansion',
    title: 'International Market Research & Expansion',
    overview:
      'During my tenure as International Business Development and Expansion Associate at Karobar Digital Private Limited / Bytecare Technology, I conducted structured market research across eight international markets to evaluate business viability and support expansion planning.',
    objective:
      'Build a reliable, structured understanding of local market requirements, competitor landscapes, and potential partnership opportunities across eight target international markets.',
    role:
      'Led multi-market research, built centralized market research databases, conducted competitor analysis, and coordinated findings with product, marketing, and regional teams.',
    approach: [
      'Mapped local market requirements, audience behaviors, and regional business dynamics across eight international markets.',
      'Compiled structured market research databases to organize insights for leadership and cross-functional teams.',
      'Evaluated competitor positioning and product alignment to identify realistic market entry opportunities.',
      'Maintained ongoing communication with international stakeholders and potential regional partners.'
    ],
    tools: [
      'Market Research & Competitor Analysis',
      'Google Sheets & Microsoft Excel',
      'Google Workspace',
      'Stakeholder Management & Business Documentation'
    ],
    outcomes:
      'Established a repeatable market-evaluation framework and centralized research database that informed expansion initiatives and aligned product, marketing, and regional teams around local market realities.'
  },

  'marketing-coordination': {
    category: '02 / Global Operations',
    title: 'International Marketing Coordination',
    overview:
      'As International Business Manager at Karobar Digital Private Limited / Bytecare Technology, I coordinate international marketing activities, brand communication, and campaign execution across diverse regional markets.',
    objective:
      'Ensure consistent brand positioning while empowering regional teams to execute locally relevant marketing and social media initiatives.',
    role:
      'Central coordinator bridging internal product/technical teams, regional marketing teams, and external partners.',
    approach: [
      'Collaborated with regional teams to plan social media content and marketing activities tailored to local audiences.',
      'Aligned campaign briefs and content requirements across internal and regional teams.',
      'Partnered with product and technical teams to translate product updates into clear marketing communications.',
      'Managed day-to-day communication with external partners and supported recruitment marketing and hiring coordination.'
    ],
    tools: [
      'Cross-functional & International Team Coordination',
      'Meta Business Suite & Canva',
      'Brand Communication & Positioning',
      'Google Workspace & Documentation'
    ],
    outcomes:
      'Strengthened cross-border operational alignment between technical, product, and regional marketing teams, ensuring smoother campaign execution and unified brand communication across markets.'
  },

  'performance-tracking': {
    category: '03 / Growth & Analytics',
    title: 'Digital Marketing & Performance Tracking',
    overview:
      'Across my roles at Karobar Digital Private Limited / Bytecare Technology, I monitored paid digital campaigns and built structured reporting systems to support marketing optimization and business decisions.',
    objective:
      'Create clear visibility into campaign performance across paid channels so teams can make informed, data-backed adjustments.',
    role:
      'Monitored Meta Ads and Google Ads performance, developed KPI dashboards, and prepared recurring marketing performance reports.',
    approach: [
      'Tracked ongoing campaign metrics across Meta Ads and Google Ads.',
      'Designed structured KPI dashboards in spreadsheet tools to consolidate campaign results in one view.',
      'Paired quantitative campaign tracking with competitor analysis to contextualize performance trends.',
      'Prepared clear, actionable performance reports for internal stakeholders to guide campaign improvements.'
    ],
    tools: [
      'Meta Ads & Google Ads',
      'KPI Tracking & Performance Reporting',
      'Google Sheets & Microsoft Excel',
      'Marketing & Competitor Analysis'
    ],
    outcomes:
      'Improved clarity around campaign performance through consistent KPI tracking and structured reporting, enabling faster feedback loops between marketing execution and business decision-making.'
  },

  'brand-content': {
    category: '04 / Editorial & SEO',
    title: 'Brand Communication & Content Strategy',
    overview:
      'Starting as a Web Creative Writer at Pandora Group of Companies and continuing at CellApp Pvt. Ltd. and Bytecare Technology, I developed SEO-driven content and brand messaging tailored to distinct audiences and industries.',
    objective:
      'Strengthen brand visibility, organic search presence, and audience engagement through clear, purpose-built content.',
    role:
      'SEO content writer, copywriter, and content strategist collaborating closely with marketing and design teams.',
    approach: [
      'Conducted keyword research to guide SEO-optimized blog posts and website copy.',
      'Created industry-specific website content and travel articles promoting Nepali tourism at CellApp Pvt. Ltd.',
      'Monitored content performance and refined messaging in collaboration with design and marketing teams.',
      'Adapted brand communication and social media content plans for local and international audiences.'
    ],
    tools: [
      'SEO & Blog Writing',
      'Keyword Research & Copywriting',
      'Canva & CapCut',
      'Social Media Content Planning'
    ],
    outcomes:
      'Built a strong foundation in connecting editorial storytelling with measurable web visibility and audience engagement across technology, SaaS, and tourism domains.'
  },

  'business-development': {
    category: '05 / Client Acquisition',
    title: 'International Business Development',
    overview:
      'At Murphy\'s Technology / Webtuned Studio and CellApp Pvt. Ltd., I worked directly on international client outreach, requirement discovery, proposal development, and project handovers, primarily engaging with Australian businesses.',
    objective:
      'Understand prospective clients\' business needs, present relevant digital solutions clearly, and maintain reliable relationship continuity from first contact through delivery.',
    role:
      'International Business Developer managing client communication, proposals, lead generation, and internal handover coordination.',
    approach: [
      'Communicated directly with Australian businesses to understand their operational requirements and introduce suitable digital solutions.',
      'Prepared customized business proposals and presentations aligned with client needs.',
      'Executed lead generation activities and maintained consistent follow-up communication with prospective and existing clients.',
      'Coordinated with internal delivery teams during project handovers and maintained structured client records and documentation.'
    ],
    tools: [
      'Zoho CRM, GoHighLevel & HubSpot CRM',
      'Business Proposals & PowerPoint Presentations',
      'Lead Generation & Client Communication',
      'Project Handover Documentation'
    ],
    outcomes:
      'Developed practical expertise in international B2B communication, consultative requirement gathering, CRM-backed pipeline management, and smooth client-to-delivery handovers.'
  }
};

/* Crisp SVG icon helper for Tools & Technologies */
const TOOL_ICONS = {
  crm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  ads: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>',
  analytics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  design: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/></svg>',
  ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>',
  data: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
  comm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
};

const TOOL_CATEGORIES = [
  {
    label: 'Category 01: CRM & Business Management',
    isAI: false,
    tools: [
      { name: 'Zoho CRM', badge: 'ZC', icon: 'crm', desc: 'Managing lead pipelines, client records, and sales follow-ups.' },
      { name: 'GoHighLevel', badge: 'GH', icon: 'crm', desc: 'Automating CRM workflows, client outreach, and campaign tracking.' },
      { name: 'HubSpot CRM', badge: 'HS', icon: 'crm', desc: 'Organizing B2B contacts, deal stages, and stakeholder communication.' }
    ]
  },
  {
    label: 'Category 02: Digital Marketing & Advertising',
    isAI: false,
    tools: [
      { name: 'Meta Ads Manager', badge: 'MA', icon: 'ads', desc: 'Monitoring paid social campaigns, audience targeting, and ad performance.' },
      { name: 'Google Ads', badge: 'GA', icon: 'ads', desc: 'Tracking search and display campaigns to support lead and brand visibility.' },
      { name: 'Meta Business Suite', badge: 'MB', icon: 'ads', desc: 'Scheduling social content and managing regional brand pages.' },
      { name: 'Google Analytics 4', badge: 'G4', icon: 'analytics', desc: 'Analyzing website traffic, user engagement, and conversion journeys.' },
      { name: 'Google Search Console', badge: 'SC', icon: 'analytics', desc: 'Monitoring organic search visibility, indexing, and keyword clicks.' },
      { name: 'Google Tag Manager', badge: 'TM', icon: 'analytics', desc: 'Managing marketing tracking tags and event measurement cleanly.' },
      { name: 'Google Trends', badge: 'GT', icon: 'analytics', desc: 'Researching regional search interest and seasonal market demand.' }
    ]
  },
  {
    label: 'Category 03: Content Creation & Design',
    isAI: false,
    tools: [
      { name: 'Canva', badge: 'Cv', icon: 'design', desc: 'Creating branded social graphics, campaign visuals, and presentations.' },
      { name: 'CapCut', badge: 'CC', icon: 'design', desc: 'Editing short-form promotional videos and regional social reels.' },
      { name: 'Adobe Express', badge: 'AE', icon: 'design', desc: 'Producing quick, polished marketing assets and brand templates.' },
      { name: 'Figma', badge: 'Fg', icon: 'design', desc: 'Collaborating with design teams on web layouts and visual reviews.' },
      { name: 'WordPress', badge: 'WP', icon: 'design', desc: 'Publishing SEO-optimized blogs, landing copy, and website updates.' }
    ]
  },
  {
    label: 'Category 04: AI & Prompt Engineering',
    isAI: true,
    tools: [
      { name: 'ChatGPT', badge: 'CG', icon: 'ai', desc: 'Structuring marketing ideation, copy drafts, and strategic outlines.' },
      { name: 'Claude', badge: 'Cl', icon: 'ai', desc: 'Synthesizing long-form market research, proposals, and editorial copy.' },
      { name: 'Google Gemini', badge: 'Gm', icon: 'ai', desc: 'Accelerating cross-market research, analysis, and content workflows.' },
      { name: 'Perplexity AI', badge: 'Px', icon: 'ai', desc: 'Conducting fast, source-backed competitor and industry research.' },
      { name: 'Microsoft Copilot', badge: 'Cp', icon: 'ai', desc: 'Streamlining document drafting, spreadsheets, and meeting summaries.' },
      { name: 'AI Prompt Engineering', badge: 'PE', icon: 'ai', desc: 'Crafting structured prompts for consistent, high-quality outputs.' },
      { name: 'Prompt Design & Optimization', badge: 'PD', icon: 'ai', desc: 'Refining multi-step prompt templates for repeatable team use.' },
      { name: 'AI-Assisted Research', badge: 'AR', icon: 'ai', desc: 'Combining AI synthesis with verification for market and competitor insights.' },
      { name: 'AI Content Generation', badge: 'AC', icon: 'ai', desc: 'Scaling first-draft campaign messaging while preserving brand voice.' },
      { name: 'AI-Powered Workflow Automation', badge: 'AW', icon: 'ai', desc: 'Connecting AI tools into daily reporting and marketing operations.' }
    ]
  },
  {
    label: 'Category 05: Data, Analytics & Productivity',
    isAI: false,
    tools: [
      { name: 'Microsoft Excel', badge: 'XL', icon: 'data', desc: 'Analyzing campaign data, building trackers, and organizing datasets.' },
      { name: 'Google Sheets', badge: 'GS', icon: 'data', desc: 'Building collaborative KPI dashboards and market research databases.' },
      { name: 'Google Workspace', badge: 'GW', icon: 'data', desc: 'Coordinating documents, calendars, and cross-functional team drives.' },
      { name: 'Microsoft Office', badge: 'MO', icon: 'data', desc: 'Preparing business documentation, reports, and formal proposals.' },
      { name: 'PowerPoint', badge: 'PP', icon: 'data', desc: 'Designing executive decks and client-facing business presentations.' },
      { name: 'Looker Studio', badge: 'LS', icon: 'analytics', desc: 'Visualizing campaign metrics into clear, shareable KPI reports.' },
      { name: 'Notion', badge: 'Nt', icon: 'data', desc: 'Organizing content calendars, SOPs, and market research wikis.' },
      { name: 'Trello', badge: 'Tr', icon: 'data', desc: 'Tracking campaign deliverables and cross-team task pipelines.' }
    ]
  },
  {
    label: 'Category 06: Communication & Collaboration',
    isAI: false,
    tools: [
      { name: 'Slack', badge: 'Sl', icon: 'comm', desc: 'Daily async coordination with product, technical, and regional teams.' },
      { name: 'Google Meet', badge: 'GM', icon: 'comm', desc: 'Hosting international client calls, interviews, and team syncs.' },
      { name: 'Zoom', badge: 'Zm', icon: 'comm', desc: 'Running stakeholder meetings, webinars, and partner discussions.' },
      { name: 'Microsoft Teams', badge: 'MT', icon: 'comm', desc: 'Collaborating across internal departments and enterprise partners.' },
      { name: 'WhatsApp Business', badge: 'WA', icon: 'comm', desc: 'Maintaining responsive communication with partners and prospects.' }
    ]
  }
];

const BEYOND_WORK_INTERESTS = [
  {
    title: 'Trekking & Exploration',
    intro: 'Exploring mountain trails and spending time in nature across Nepal.',
    full: 'I enjoy exploring new places and spending time in nature. Some of the places I have trekked to include Panch Pokhari, Mardi Himal, Bhairav Kunda and Amayangri. I am always looking forward to exploring more trails and discovering new places.',
    icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3l4 8 5-5 5 15H2L8 3z"/></svg>'
  },
  {
    title: 'Books & Reading',
    intro: 'Reading stories and ideas that challenge how I look at the world.',
    full: 'I enjoy reading and exploring different ideas through books. One of my favourite books is The Metamorphosis by Franz Kafka. I appreciate stories that make me think and look at things from a different perspective.',
    icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>'
  },
  {
    title: 'Sketching & Creativity',
    intro: 'A personal creative hobby I genuinely enjoy and hope to grow further.',
    full: 'Sketching is currently just a hobby, but it is something I genuinely enjoy. I would love to develop this interest further and turn it into a passion someday.',
    icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>'
  },
  {
    title: 'Research & Curiosity',
    intro: 'Exploring unfamiliar topics and understanding how things work.',
    full: 'I have a natural curiosity about different subjects. I enjoy researching unfamiliar topics, exploring new ideas and understanding how things work. I enjoy going through platforms like Quora and Reddit, reading different perspectives, discovering interesting discussions and learning from people\'s experiences and opinions.',
    icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>'
  },
  {
    title: 'Spirituality & Meditation',
    intro: 'Cultivating stillness, mindfulness, inner awareness, and everyday balance.',
    full: 'I value moments of stillness, mindfulness and self-reflection. Meditation helps me create space away from everyday distractions and become more present. I am interested in spirituality as a personal journey of understanding myself, developing inner awareness and finding balance in everyday life.',
    icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>'
  },
  {
    title: 'Journaling & Reflection',
    intro: 'Documenting thoughts, observations, and lessons with greater clarity.',
    full: 'Journaling allows me to organize my thoughts and reflect on everyday experiences. I enjoy documenting ideas, personal observations, lessons and moments that matter to me.',
    icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header Scroll State
  const header = document.getElementById('site-header');
  const onScrollHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // 3. Scroll Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. Active Nav Link Highlighting
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && navLinks.length && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // 5. Interactive Expandable Experience Timeline (Tap & Keyboard)
  document.querySelectorAll('.timeline-entry').forEach((entry) => {
    const toggleEntry = () => {
      const expanded = entry.classList.toggle('is-expanded');
      entry.setAttribute('aria-expanded', String(expanded));
    };

    entry.addEventListener('click', toggleEntry);
    entry.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleEntry();
      }
    });
  });

  // 6. Animated Career Highlights Counters
  const highlightNumbers = document.querySelectorAll('.highlight-number');
  if (highlightNumbers.length) {
    const animateCount = (el) => {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || '';
      const duration = 900;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = `${current}${progress >= 1 ? suffix : ''}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    };

    const checkVisibleCounters = () => {
      highlightNumbers.forEach((num) => {
        if (num.dataset.counted === 'true') return;
        const rect = num.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.98 && rect.bottom >= 0) {
          animateCount(num);
        }
      });
    };

    if ('IntersectionObserver' in window) {
      const statsObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05 }
      );
      highlightNumbers.forEach((num) => statsObserver.observe(num));
    }

    window.addEventListener('scroll', checkVisibleCounters, { passive: true });
    checkVisibleCounters();
  }

  // 7. Render 6-Category Interactive Tools & Technologies
  const toolsContainer = document.getElementById('tools-container');
  if (toolsContainer) {
    toolsContainer.innerHTML = TOOL_CATEGORIES.map((cat) => `
      <div class="tools-category-block ${cat.isAI ? 'tools-category-block--ai' : ''}">
        <div class="tools-category-head">
          <div class="tools-category-label">${cat.label}</div>
          ${cat.isAI ? '<span class="tools-ai-badge">AI Focus</span>' : ''}
        </div>
        <div class="tools-row">
          ${cat.tools
            .map(
              (tool) => `
            <div class="tool-card" tabindex="0" role="button" aria-expanded="false">
              <div class="tool-card-main">
                <span class="tool-icon" aria-hidden="true">${TOOL_ICONS[tool.icon] || tool.badge}</span>
                <span class="tool-name">${tool.name}</span>
              </div>
              <div class="tool-desc"><span>${tool.desc}</span></div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `).join('');

    toolsContainer.querySelectorAll('.tool-card').forEach((card) => {
      const toggleCard = () => {
        const isActive = card.classList.toggle('is-active');
        card.setAttribute('aria-expanded', String(isActive));
      };
      card.addEventListener('click', toggleCard);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleCard();
        }
      });
    });
  }

  // 8. Render Beyond the Job Title Interactive Cards
  const beyondGrid = document.getElementById('beyond-grid');
  if (beyondGrid) {
    beyondGrid.innerHTML = BEYOND_WORK_INTERESTS.map(
      (item) => `
      <article class="beyond-card reveal is-visible" tabindex="0" role="button" aria-expanded="false">
        <div class="beyond-card-head">
          <div class="beyond-icon" aria-hidden="true">${item.icon}</div>
          <h3 class="beyond-title">${item.title}</h3>
        </div>
        <p class="beyond-intro">${item.intro}</p>
        <div class="beyond-more">
          <p>${item.full}</p>
        </div>
      </article>
    `
    ).join('');

    beyondGrid.querySelectorAll('.beyond-card').forEach((card) => {
      const toggleInterest = () => {
        const expanded = card.classList.toggle('is-expanded');
        card.setAttribute('aria-expanded', String(expanded));
      };
      card.addEventListener('click', toggleInterest);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleInterest();
        }
      });
    });
  }

  // 9. Case Study Modal
  const modal = document.getElementById('case-modal');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  let lastFocusedTrigger = null;

  function openCaseModal(caseId, triggerEl) {
    const data = CASE_STUDIES[caseId];
    if (!data || !modal) return;

    lastFocusedTrigger = triggerEl || null;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;

    modalBody.innerHTML = `
      <div class="case-section">
        <h4>Overview</h4>
        <p>${data.overview}</p>
      </div>
      <div class="case-section">
        <h4>Objective</h4>
        <p>${data.objective}</p>
      </div>
      <div class="case-section">
        <h4>My Role</h4>
        <p>${data.role}</p>
      </div>
      <div class="case-section">
        <h4>Approach</h4>
        <ul class="case-list">
          ${data.approach.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>
      <div class="case-section">
        <h4>Tools &amp; Skills Used</h4>
        <div class="skill-chips" style="margin-top: 0.35rem;">
          ${data.tools.map((tool) => `<span class="skill-chip">${tool}</span>`).join('')}
        </div>
      </div>
      <div class="case-section">
        <h4>Outcomes &amp; Key Learnings</h4>
        <p>${data.outcomes}</p>
      </div>
    `;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeCaseModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('[data-case-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openCaseModal(btn.getAttribute('data-case-id'), btn);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeCaseModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeCaseModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeCaseModal();
    }
  });

  // 10. Real Email Contact Form Submission (FormSubmit AJAX -> esmarikaniroula@gmail.com)
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit');
  const formFeedback = document.getElementById('form-feedback');
  let isSubmitting = false;

  if (contactForm && submitBtn && formFeedback) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value;
      const message = document.getElementById('contact-message').value.trim();

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailValid || !message) {
        formFeedback.textContent = 'Please enter your name, a valid email address, and a message.';
        formFeedback.className = 'form-feedback is-visible form-feedback--error';
        return;
      }

      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Message...';
      formFeedback.className = 'form-feedback';

      try {
        // Also log submission to Netlify Forms when hosted on Netlify
        fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            'form-name': 'contact',
            name,
            email,
            subject,
            message
          }).toString()
        }).catch(() => {});

        const response = await fetch('https://formsubmit.co/ajax/esmarikaniroula@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
            _replyto: email,
            _subject: `Portfolio Inquiry: ${subject} — ${name}`
          })
        });

        const result = await response.json();
        if (!response.ok || result.success === 'false' || result.success === false) {
          throw new Error(result.message || 'Unable to send message right now.');
        }

        formFeedback.textContent =
          'Thank you! Your message has been sent directly to Smarika Niroula (esmarikaniroula@gmail.com).';
        formFeedback.className = 'form-feedback is-visible form-feedback--success';
        contactForm.reset();
      } catch (err) {
        formFeedback.textContent = err && err.message && err.message.includes('Activation')
          ? 'Email delivery is awaiting one-time activation in esmarikaniroula@gmail.com. Please check your inbox and click "Activate Form", then try again.'
          : 'Message delivery encountered an issue. Please try again shortly or reach out via WhatsApp or LinkedIn.';
        formFeedback.className = 'form-feedback is-visible form-feedback--error';
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }
    });
  }
});

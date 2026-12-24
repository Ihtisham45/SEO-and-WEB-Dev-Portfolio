export type RouteId = 'home' | 'services' | 'work' | 'tools' | 'about' | 'contact';
export type WritingMode = 'human' | 'ai-assisted' | 'flexible';

export const BRAND = {
  name: 'Muhammad Ihtisham',
  shortMark: 'MI',
  wordmark: 'IHTISHAM',
  role: 'SEO Strategist & Web Developer',
  email: 'muhammadihtisham12345@gmail.com',
  phoneDisplay: '+92 336 8363858',
  whatsappBase: 'https://wa.me/923368363858',
  location: 'Islamabad, PK',
  availability: 'Serving US, UK, UAE, AU & Worldwide',
};

export const IMAGES = {
  heroWorkspace: '/src/assets/images/hero_seo_workspace_1798040233058.jpg',
  emrchains: '/src/assets/images/case_emrchains_1798040235048.jpg',
  cruise: '/src/assets/images/case_cruise_speed_1798040233771.jpg',
  publishing: '/src/assets/images/case_publishing_desk_1798040234841.jpg',
  techAnalytics: '/src/assets/images/case_tech_analytics_1798040233671.jpg',
};

export interface NavItem {
  id: RouteId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Case Studies' },
  { id: 'tools', label: 'Tools' },
  { id: 'about', label: 'About' },
];

export interface MetricCard {
  category: string;
  headline: string;
  detail: string;
  accent: 'emerald' | 'cyan';
}

export const MARQUEE_METRICS: MetricCard[] = [
  {
    category: 'Healthcare Search',
    headline: '+150% Visibility Lift',
    detail: 'EMRChains · 80+ articles published',
    accent: 'emerald',
  },
  {
    category: 'PageSpeed Audit',
    headline: '7s to 1.56s Load Time',
    detail: 'CarnivalCruiseHub · 5 MB → 338 KB · 100 Desktop PSI',
    accent: 'cyan',
  },
  {
    category: 'Affiliate Revenue',
    headline: '+45% Commission Growth',
    detail: 'Techno Pixelss · 18+ buying guides',
    accent: 'emerald',
  },
  {
    category: 'Direct Execution',
    headline: 'Zero Agency Outsourcing',
    detail: 'Senior strategy from audit to final draft',
    accent: 'cyan',
  },
  {
    category: 'Authority Building',
    headline: 'DA 8 to DA 32 in 12 Months',
    detail: 'Manual editorial outreach campaign',
    accent: 'emerald',
  },
  {
    category: 'Site Acquisition',
    headline: 'Built, Ranked & Exited',
    detail: 'Noortips · Ezoic monetized & sold',
    accent: 'cyan',
  },
];

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  category: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  turnaround: string;
  accent: 'emerald' | 'cyan';
  ratePerWord: number;
  baseFee: number;
  pricingLabel: string;
  highlights: string[];
  deliverables: string[];
  process: string;
  faqs: ServiceFaq[];
  image?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'seo-blog',
    index: '01',
    category: 'Content Strategy',
    title: 'SEO Blog & Article Writing',
    shortDesc:
      'Keyword-researched, search-intent matched articles engineered to capture commercial and informational traffic on Page 1.',
    fullDesc:
      'Every article begins with competitor SERP reverse engineering, entity gap mapping, and reader-intent profiling. Delivered publication-ready with heading hierarchy, internal link anchors, and conversion CTAs calibrated to your funnel.',
    turnaround: '48-72 Hours',
    accent: 'emerald',
    ratePerWord: 0.06,
    baseFee: 0,
    pricingLabel: 'From $0.06 / word (100% Human) · AI-assisted from $0.035 / word',
    highlights: [
      'Primary, secondary & LSI keyword mapping',
      'Reverse-engineered competitor SERP outlines',
      '100% human prose or client-directed AI sprint',
      'Internal link & anchor text siloing',
    ],
    deliverables: [
      'Keyword intent brief and competitor gap notes',
      'SEO-optimized H1-H4 outline approved before drafting',
      'Title tag, meta description, and clean URL slug',
      'Strategic internal linking recommendations',
      'Copyleaks / Originality.ai verification on request',
    ],
    process: '01. Keyword & SERP Audit → 02. Outline Sign-off → 03. Drafting & NLP Polish → 04. Tracked-Changes Delivery',
    faqs: [
      {
        question: 'Can I request 100% human-written content?',
        answer:
          'Yes. For clients with strict editorial, medical, legal, or academic standards, every word is researched and written by hand with zero AI assistance, backed by Copyleaks and Originality.ai reports.',
      },
      {
        question: 'What tools do you use for keyword mapping?',
        answer:
          'I use Ahrefs, SEMrush, and SurferSEO to evaluate search volume, ranking difficulty, SERP intent, and semantic entities before writing a single section.',
      },
    ],
    image: IMAGES.publishing,
  },
  {
    id: 'web-copy',
    index: '02',
    category: 'Conversion Copy',
    title: 'Landing Page & Web Copy',
    shortDesc:
      'Strategic website copy that converts cold visitors into paying clients while locking in high-intent commercial keywords.',
    fullDesc:
      'Designed for homepages, service pages, product launches, and B2B funnels. Combines clear value positioning, objection handling, and disciplined search architecture so designers can move straight to Figma or Webflow.',
    turnaround: '3-5 Days',
    accent: 'cyan',
    ratePerWord: 0.08,
    baseFee: 40,
    pricingLabel: 'From $160 / page · Full multi-page deck quotes within 24h',
    highlights: [
      'High-converting value propositions & CTAs',
      'Full copy decks (Home, About, Services)',
      'Benefit-driven H1, H2, H3 hierarchy',
      'Wireframe-ready layout annotations',
    ],
    deliverables: [
      'Messaging hierarchy and target audience angle',
      'Section-by-section wireframe notes for designers',
      'Primary and secondary CTA variations',
      'Meta title, meta description, and OpenGraph copy',
    ],
    process: '01. Offer & Audience Review → 02. Messaging Wireframe → 03. Conversion Copy Draft → 04. Final Polish',
    faqs: [
      {
        question: 'Do you format copy for designers?',
        answer:
          'Yes. Every copy deck includes clear section boundaries, button labels, header hierarchy, and character guidance ready for Figma, Webflow, or WordPress.',
      },
      {
        question: 'Can you write for complex B2B or medical niches?',
        answer:
          'Yes. Published deliverables cover aesthetic clinics, decentralized healthcare, SaaS tools, Web3 protocols, and commercial engineering brands.',
      },
    ],
    image: IMAGES.heroWorkspace,
  },
  {
    id: 'on-page-seo',
    index: '03',
    category: 'On-Page Architecture',
    title: 'On-Page SEO Optimization',
    shortDesc:
      'Restructuring title tags, meta descriptions, internal link silos, and heading hierarchies to maximize indexing and click-throughs.',
    fullDesc:
      'Turn existing pages stuck on page two into top-five revenue drivers. I audit cannibalization, sharpen search snippets for higher CTR, strengthen topical depth, and organize clean internal linking hubs.',
    turnaround: '3-7 Days',
    accent: 'emerald',
    ratePerWord: 0.05,
    baseFee: 75,
    pricingLabel: 'From $150 per site sprint (up to 15 priority URLs)',
    highlights: [
      'CTR-focused titles & meta descriptions',
      'Strategic internal link hierarchy & silos',
      'Keyword cannibalization audit & resolution',
      'Image alt text & URL slug cleanup',
    ],
    deliverables: [
      'Page-by-page metadata overhaul sheet',
      'Internal linking map and anchor text matrix',
      'Heading structure and keyword coverage fixes',
      'Optional direct CMS updates (WordPress, Webflow, Shopify)',
    ],
    process: '01. Crawl & GSC Export → 02. Opportunity Prioritization → 03. On-Page Implementation → 04. Indexing Check',
    faqs: [
      {
        question: 'Will you update my CMS directly?',
        answer:
          'Yes. I can work inside WordPress (Yoast, Rank Math, AIOSEO), Webflow, or Shopify, or hand over a structured spreadsheet ready to paste.',
      },
      {
        question: 'How fast do on-page changes take effect?',
        answer:
          'Search engines typically recrawl updated pages within days, with measurable CTR and ranking movement appearing inside 2 to 4 weeks.',
      },
    ],
    image: IMAGES.techAnalytics,
  },
  {
    id: 'technical-seo',
    index: '04',
    category: 'Technical SEO',
    title: 'Technical SEO & Speed Audit',
    shortDesc:
      'Fix crawl errors and redirect chains, add JSON-LD schema markup, and improve PageSpeed toward load times under 2 seconds.',
    fullDesc:
      'Built for websites losing rankings to slow mobile load times, indexation errors, or weak structured data. You receive both plain-language executive priorities and developer-ready tickets.',
    turnaround: '5-7 Days',
    accent: 'cyan',
    ratePerWord: 0.04,
    baseFee: 140,
    pricingLabel: 'Fixed audit package from $200 · Implementation support available',
    highlights: [
      'Screaming Frog & Search Console audit',
      'Validated JSON-LD Schema (Article, FAQ, Org)',
      'Core Web Vitals tuning (LCP, INP, CLS)',
      'Developer-ready ticket checklist',
    ],
    deliverables: [
      'Full technical crawl report across 40+ audit checkpoints',
      'Core Web Vitals remediation guide targeting 90+ PageSpeed',
      'Custom validated JSON-LD structured data snippets',
      'Canonical, redirect chain, and robots.txt cleanup plan',
    ],
    process: '01. Full Site Crawl → 02. Vitals & Index Diagnosis → 03. Schema & Fix Tickets → 04. Post-Fix Verification',
    faqs: [
      {
        question: 'Will this fix Google Search Console index errors?',
        answer:
          'Yes. I diagnose and map fixes for Crawled - currently not indexed, redirect loops, soft 404s, sitemap issues, and canonical conflicts.',
      },
      {
        question: 'Is schema markup included?',
        answer:
          'Yes. Custom JSON-LD for Article, FAQ, Breadcrumb, Person, and Organization entities is validated via Google’s Rich Results Test.',
      },
    ],
    image: IMAGES.cruise,
  },
  {
    id: 'link-building',
    index: '05',
    category: 'Authority Growth',
    title: 'High-Tier Link Building',
    shortDesc:
      'Manual editorial outreach and niche guest post placements that safely scale domain authority (DA 8 to DA 32 record).',
    fullDesc:
      'No spam farms or PBN shortcuts. Every prospect is vetted for genuine organic traffic, editorial standards, and topical relevance, plus you approve every domain and anchor before outreach begins.',
    turnaround: 'Monthly Sprint',
    accent: 'emerald',
    ratePerWord: 0.05,
    baseFee: 180,
    pricingLabel: 'Monthly retainers from $350 · Prospect list approved upfront',
    highlights: [
      '100% white-hat manual editorial outreach',
      'Contextual do-follow in-content placements',
      'Niche-relevant sites with real traffic',
      'Toxic link audit & disavow guidance',
    ],
    deliverables: [
      'Pre-vetted prospect sheet with DA, traffic, and niche notes',
      'Anchor text diversification strategy',
      'Outreach pitch copy and editorial article placement',
      'Live link report with monthly authority tracking',
    ],
    process: '01. Backlink Gap Analysis → 02. Domain Approval → 03. Editorial Outreach → 04. Placement & Reporting',
    faqs: [
      {
        question: 'Are these Private Blog Networks (PBNs)?',
        answer:
          'Never. Placements strictly target real publications with consistent organic search traffic and active editorial oversight.',
      },
      {
        question: 'Can I approve target domains beforehand?',
        answer:
          'Yes. You review every candidate domain, its authority metrics, and proposed anchor text before any pitch is sent.',
      },
    ],
    image: IMAGES.emrchains,
  },
  {
    id: 'website-rewrite',
    index: '06',
    category: 'Content Refresh',
    title: 'Website Rewriting & Refresh',
    shortDesc:
      'Transform outdated, robotic, or underperforming content into authoritative copy that protects rankings and raises conversions.',
    fullDesc:
      'Refresh decaying blog posts and legacy service pages without losing hard-earned search equity. Every revision preserves winning keywords while upgrading clarity, structure, E-E-A-T trust, and reader flow.',
    turnaround: '3-5 Days',
    accent: 'cyan',
    ratePerWord: 0.05,
    baseFee: 30,
    pricingLabel: 'From $0.05 / word · Tracked-changes delivery included',
    highlights: [
      'Page-by-page clarity & engagement overhaul',
      'Protects & strengthens existing keyword ranks',
      'Brand voice calibration & persuasion hooks',
      'Tracked-changes review in Docs or Word',
    ],
    deliverables: [
      'Existing keyword retention checklist before editing',
      'Updated sections covering modern SERP subtopics',
      'Tracked-changes Google Doc or Word document',
      'Refreshed meta tags and internal links',
    ],
    process: '01. Decay & Rank Audit → 02. Preservation Plan → 03. Editorial Overhaul → 04. Approval & Re-index',
    faqs: [
      {
        question: 'Will I lose existing rankings after a rewrite?',
        answer:
          'No. I audit every query driving traffic first and protect those core entities while upgrading weak sections for stronger gains.',
      },
      {
        question: 'How do we review the changes?',
        answer:
          'Drafts arrive with Track Changes enabled in Google Docs or Word so you can approve every update before publishing.',
      },
    ],
  },
  {
    id: 'web-development',
    index: '07',
    category: 'Web Development',
    title: 'SEO-First Web Development',
    shortDesc:
      'Custom responsive websites, fast landing pages, and WordPress builds designed from the ground up to load in under two seconds and index cleanly.',
    fullDesc:
      'Design and SEO fail when built in silos. I develop clean, semantic, mobile-first websites using modern HTML, CSS/Tailwind, JavaScript/React, and optimized WordPress setups, baking in Core Web Vitals, WebP media pipelines, caching, and structured JSON-LD schema from day one.',
    turnaround: '5-14 Days',
    accent: 'emerald',
    ratePerWord: 0.05,
    baseFee: 300,
    pricingLabel: 'Custom builds from $300 · Speed & WebP optimization sprints from $180',
    highlights: [
      'Responsive HTML5, Tailwind CSS, JS & React builds',
      'WordPress setup, cleanup & automated WebP pipelines',
      '90-100 PageSpeed, caching & minification tuning',
      'Clean semantic markup & JSON-LD schema built in',
    ],
    deliverables: [
      'Mobile-responsive frontend built for fast Core Web Vitals',
      'Image compression & automated WebP conversion workflow',
      'Browser/server caching plus minified CSS, JS, and HTML',
      'Validated robots.txt, XML sitemap, and Search Console setup',
    ],
    process: '01. Scope & Wireframe → 02. Responsive Build → 03. Speed & Schema Tuning → 04. Launch & GSC Check',
    faqs: [
      {
        question: 'Do you build custom sites as well as optimize existing WordPress sites?',
        answer:
          'Yes. I build lightweight React, HTML/CSS/JS, and WordPress sites from scratch, and I also speed-tune existing websites by converting thousands of images to WebP and fixing bloated scripts.',
      },
      {
        question: 'Will my new site be ready for Google Search Console immediately?',
        answer:
          'Every launch includes clean heading structure, SSL/HTTPS verification, XML sitemaps, robots.txt, JSON-LD schema, and GA4 + Search Console integration.',
      },
    ],
    image: IMAGES.techAnalytics,
  },
];

export interface ExtraOrderOption {
  id: string;
  title: string;
  ratePerWord: number;
  baseFee: number;
}

export const ORDER_OPTIONS: ExtraOrderOption[] = [
  ...SERVICES.map((s) => ({
    id: s.id,
    title: s.title,
    ratePerWord: s.ratePerWord,
    baseFee: s.baseFee,
  })),
  {
    id: 'email-marketing',
    title: 'High-Converting Email Sequences',
    ratePerWord: 0.07,
    baseFee: 35,
  },
  {
    id: 'proofreading',
    title: 'Copy Editing & Fact-Checking',
    ratePerWord: 0.025,
    baseFee: 15,
  },
];

export interface AuthorityQuarter {
  id: string;
  label: string;
  period: string;
  da: number;
  impressionsIndex: number;
  articlesTotal: number;
  focus: string;
  summary: string;
}

export const AUTHORITY_TRAJECTORY: AuthorityQuarter[] = [
  {
    id: 'q1',
    label: 'Q1',
    period: 'Months 1-3',
    da: 8,
    impressionsIndex: 22,
    articlesTotal: 18,
    focus: 'Foundation & Technical Cleanup',
    summary: 'Built topic clusters, resolved crawl friction, and launched the first 18 foundational healthcare blockchain guides.',
  },
  {
    id: 'q2',
    label: 'Q2',
    period: 'Months 4-6',
    da: 14,
    impressionsIndex: 44,
    articlesTotal: 40,
    focus: 'Topical Cluster Expansion',
    summary: 'Published 22 more deep-dive guides with structured internal siloing and began initial editorial guest outreach.',
  },
  {
    id: 'q3',
    label: 'Q3',
    period: 'Months 7-9',
    da: 23,
    impressionsIndex: 72,
    articlesTotal: 62,
    focus: 'Editorial Backlink Velocity',
    summary: 'Secured niche-relevant healthcare and Web3 placements while optimizing titles on high-impression queries.',
  },
  {
    id: 'q4',
    label: 'Q4',
    period: 'Months 10-12',
    da: 32,
    impressionsIndex: 100,
    articlesTotal: 80,
    focus: 'Page 1 Authority Compounding',
    summary: 'Completed 80+ pillar articles, lifted organic visibility by 150%, and quadrupled Moz Domain Authority from DA 8 to DA 32.',
  },
];

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  filterGroup: 'content' | 'technical' | 'growth';
  headlineMetric: string;
  resultBadge: string;
  summary: string;
  challenge: string;
  execution: string[];
  stats: { label: string; value: string }[];
  image?: string;
  accent: 'emerald' | 'cyan';
  reportUrl?: string;
  reportLabel?: string;
  beforeAfter?: { label: string; before: string; after: string }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'emrchains',
    title: 'EMRChains',
    category: 'Healthcare & Web3',
    filterGroup: 'content',
    headlineMetric: 'DA 8 → DA 32 in 12 Months',
    resultBadge: '+150% Organic Visibility',
    summary:
      'Published 80+ long-form articles on decentralized electronic medical records. Scaled search visibility by 150% through topical clusters and editorial backlinks.',
    challenge:
      'A specialized healthcare blockchain startup needed credible YMYL-grade content capable of ranking against entrenched health-tech publications without triggering trust flags.',
    execution: [
      'Engineered an 80+ article pillar and cluster architecture across HIPAA, EHR interoperability, and Web3 healthcare',
      'Paired every draft with verified medical and technical citations',
      'Built white-hat editorial backlinks lifting Domain Authority from 8 to 32 in 12 months',
    ],
    stats: [
      { label: 'Articles Published', value: '80+' },
      { label: 'Domain Authority', value: '8 → 32' },
      { label: 'Visibility Lift', value: '+150%' },
    ],
    image: IMAGES.emrchains,
    accent: 'emerald',
  },
  {
    id: 'carnivalcruisehub',
    title: 'CarnivalCruiseHub.com',
    category: 'Speed & Web Dev',
    filterGroup: 'technical',
    headlineMetric: '100 Desktop · 90 Mobile PageSpeed',
    resultBadge: '7s → 1.56s Load Time',
    summary:
      'Cut load time from 7s to 1.56s and shrank total page weight from 5 MB to 338 KB (~93% lighter). Converted ~5,000 images to WebP, minified CSS/JS/HTML, and added automated optimization.',
    challenge:
      'Oversized PNG/JPEG/GIF images (1.5 MB average), zero browser or server-side caching, unused CSS/JS bloat, and server errors pushed page load times to 7 seconds and total page weight to 5 MB.',
    execution: [
      'Converted ~5,000 images to WebP, reducing average asset size from 1.5 MB to under 100 KB',
      'Configured browser and server-side caching plus automated WebP conversion for future uploads',
      'Minified CSS, JS, and HTML and removed unused scripts, bringing total page size down to 338 KB',
      'Achieved Desktop PSI 100/84/100/100 (0.5s LCP) and Mobile PSI 90/84/96/100 (2.7s LCP)',
    ],
    stats: [
      { label: 'Load Time', value: '7s → 1.56s' },
      { label: 'Page Size', value: '5MB → 338KB' },
      { label: 'Desktop / Mobile', value: '100 / 90' },
    ],
    beforeAfter: [
      { label: 'Load Time', before: '7.0s', after: '1.56s' },
      { label: 'Page Size', before: '5 MB', after: '338 KB' },
      { label: 'Avg Image', before: '1.5 MB', after: '<100 KB' },
    ],
    reportUrl: '/assets/aistudio/Carnivalcruisehub_Website_Performance_Optimization_Report_b1bdd048.pdf',
    reportLabel: 'View Optimization Report (PDF)',
    image: IMAGES.cruise,
    accent: 'cyan',
  },
  {
    id: 'noortips',
    title: 'Noortips.com',
    category: 'Publishing & Exit',
    filterGroup: 'growth',
    headlineMetric: 'Built, Ranked & Sold for Profit',
    resultBadge: 'Ezoic Monetized & Flipped',
    summary:
      'Launched from scratch on WordPress with integrated on-page SEO and internal linking. Reached consistent organic traffic in 6 months and completed a profitable exit.',
    challenge:
      'Zero domain history, zero backlinks, and a tight 6-month runway to establish organic search traction worthy of ad monetization and buyer acquisition.',
    execution: [
      'Selected low-competition informational clusters with clear evergreen search intent',
      'Configured clean WordPress architecture, schema markup, and contextual internal links',
      'Qualified for Ezoic monetization and completed a profitable site sale',
    ],
    stats: [
      { label: 'Time to Traction', value: '6 Months' },
      { label: 'Monetization', value: 'Ezoic' },
      { label: 'Outcome', value: 'Profitable Exit' },
    ],
    image: IMAGES.publishing,
    accent: 'emerald',
  },
  {
    id: 'campiffy',
    title: 'Campiffy.com',
    category: 'Affiliate Scaling',
    filterGroup: 'content',
    headlineMetric: 'Amazon Affiliate & Content Engine',
    resultBadge: 'Organic Ranking Growth',
    summary:
      'Built an intent-structured outdoor gear publishing site combining informational trail guides with high-converting commercial product comparisons.',
    challenge:
      'Competing against major outdoor retailers required granular long-tail targeting and genuinely useful buying frameworks rather than recycled product blurbs.',
    execution: [
      'Mapped commercial comparison keywords alongside informational support guides',
      'Designed clear comparison tables, pros/cons summaries, and internal link funnels',
      'Maintained clean editorial pacing tailored for affiliate click-through rates',
    ],
    stats: [
      { label: 'Model', value: 'Affiliate' },
      { label: 'Focus', value: 'Buyer Intent' },
      { label: 'Traffic Source', value: '100% Organic' },
    ],
    accent: 'cyan',
  },
  {
    id: 'technopixelss',
    title: 'Techno Pixelss',
    category: 'Affiliate Tech',
    filterGroup: 'growth',
    headlineMetric: '+15% Click-Through Rate Lift',
    resultBadge: '+45% Commissions',
    summary:
      'Authored 18+ commercial technical buying guides with optimized meta snippets and comparison structures that raised affiliate CTR by 15% and commissions by 45%.',
    challenge:
      'Existing software and hardware reviews attracted impressions but suffered weak click-through rates and low buyer conversion from cluttered page layouts.',
    execution: [
      'Rewrote 18+ core buying guides around real decision criteria and comparison matrices',
      'Refined title tags and FAQ sections to win richer SERP appearance',
      'Added targeted CTAs aligned with buyer readiness, driving +45% commission growth',
    ],
    stats: [
      { label: 'Buying Guides', value: '18+' },
      { label: 'CTR Lift', value: '+15%' },
      { label: 'Commissions', value: '+45%' },
    ],
    image: IMAGES.techAnalytics,
    accent: 'emerald',
  },
  {
    id: 'choosemaid',
    title: 'ChooseMaid.com',
    category: 'Local SEO (UAE)',
    filterGroup: 'technical',
    headlineMetric: 'Month 1 GBP Launch · ~90% Strength',
    resultBadge: '29 Interactions · 28 Directions',
    summary:
      'Executed Month 1 SEO & Local SEO launch for Sharjah/UAE: audited 4 competitors, mapped 0-30 KD keywords, launched Google Business Profile to ~90% strength, and set up schema, sitemap, GA4 & GSC.',
    challenge:
      'Entering a competitive UAE domestic-helper market with zero Google Business Profile presence. Competitor audits of maidfinder.ae, peekaboo-nannies.com, findmynanny.ae, and pickmymaid.com showed none actively maintained optimized local GBP listings.',
    execution: [
      'Completed commercial keyword research split into 0-10 KD and 15-30 KD quick-win tiers plus competitor gap sheets',
      'Launched and fully optimized Google Business Profile (NAP, categories, media & blog updates) reaching ~90% profile strength',
      'Generated 29 Business Profile interactions, 28 direction requests, and 1 website click in Month 1 (December 2024)',
      'Deployed Organization, LocalBusiness & Breadcrumb JSON-LD schema, XML sitemap, robots.txt, HTTPS, GA4 & Search Console',
    ],
    stats: [
      { label: 'GBP Actions', value: '29 (Mo 1)' },
      { label: 'Directions', value: '28' },
      { label: 'GBP Strength', value: '~90%' },
    ],
    reportUrl: '/assets/aistudio/Choose_Maid_Monthly_Report__December__21343eda.pdf',
    reportLabel: 'View December Report (PDF)',
    image: IMAGES.heroWorkspace,
    accent: 'cyan',
  },
];

export interface SampleDoc {
  id: string;
  category: string;
  title: string;
  fileName: string;
  wordCount: string;
  format: string;
  summary: string;
  targetIntent: string;
  outline: string[];
  excerpt: string[];
}

export const SAMPLE_DOCS: SampleDoc[] = [
  {
    id: 'stablecoins',
    category: 'Web3 & Crypto',
    title: 'Stablecoins Explained',
    fileName: 'stablecoins-explained.docx',
    wordCount: '2,200 words',
    format: 'DOCX',
    summary: 'Deep educational guide breaking down algorithmic, fiat-backed, and crypto-collateralized stablecoin mechanics for retail and institutional readers.',
    targetIntent: 'Informational · Beginner to Intermediate Crypto',
    outline: [
      'What Makes a Stablecoin Hold Its Peg?',
      'Fiat-Backed vs. Crypto-Collateralized vs. Algorithmic Models',
      'Reserve Audits, Regulatory Risks & Liquidity Mechanics',
      'Practical Use Cases in Cross-Border Payments & DeFi',
    ],
    excerpt: [
      'Volatility remains the single largest barrier separating everyday digital payments from decentralized finance. Stablecoins bridge that gap by pairing blockchain settlement speed with predictable pricing anchored to fiat reserves, commodities, or on-chain collateral.',
      'Not every peg carries the same risk profile. Fiat-backed models rely on audited cash and Treasury reserves held off-chain, whereas over-collateralized protocols replace custodian trust with transparent smart-contract liquidation ratios.',
    ],
  },
  {
    id: 'indx-whitepaper',
    category: 'Crypto Whitepaper',
    title: 'INDX Whitepaper',
    fileName: 'indx-crypto-whitepaper.docx',
    wordCount: '3,400 words',
    format: 'DOCX',
    summary: 'Institutional whitepaper covering index tokenomics, rebalancing architecture, governance rights, and risk disclosures.',
    targetIntent: 'Commercial & Investor Due Diligence',
    outline: [
      'Executive Summary & Market Problem',
      'Basket Composition & Automated Rebalancing',
      'Token Utility, Fee Distribution & Governance',
      'Security Audits & Regulatory Considerations',
    ],
    excerpt: [
      'Passive index exposure reshaped traditional equity markets by replacing individual stock speculation with rules-based diversification. INDX applies that same institutional discipline to digital asset portfolios through verifiable, on-chain basket rebalancing.',
      'Quarterly weight caps prevent any single protocol from dominating portfolio variance while transparent fee routing aligns long-term token holders with sustained protocol liquidity.',
    ],
  },
  {
    id: 'aioseo-review',
    category: 'SaaS & Tools',
    title: 'AIOSEO Plugin Review',
    fileName: 'aioseo-plugin-review.docx',
    wordCount: '1,950 words',
    format: 'DOCX',
    summary: 'Hands-on WordPress plugin review balancing setup workflow, schema automation, pros/cons, and pricing comparisons.',
    targetIntent: 'Commercial Investigation · Software Buyer',
    outline: [
      'Who AIOSEO Is Built For (and Who Should Skip It)',
      'Setup Wizard, On-Page TruSEO & Rich Schema Controls',
      'Performance Benchmarks vs. Yoast & Rank Math',
      'Pricing Tiers, Verdict & Recommended Plan',
    ],
    excerpt: [
      'Choosing a WordPress SEO plugin rarely comes down to who offers the longest checklist. It comes down to which workflow removes friction without bloating your admin panel or frontend DOM.',
      'Across multi-site testing, AIOSEO stood out for its straightforward schema generator and local SEO add-ons, though leaner blogs strictly comparing free-tier features should weigh redirect management costs carefully.',
    ],
  },
  {
    id: 'cosmetic-clinic',
    category: 'Healthcare Web Copy',
    title: 'Cosmetic Clinic Copy',
    fileName: 'cosmetic-clinic-web-copy.docx',
    wordCount: '1,400 words',
    format: 'DOCX',
    summary: 'Patient-converting landing page copy for a UK aesthetic clinic balancing clinical trust, clear expectations, and consultation CTAs.',
    targetIntent: 'Transactional · Local Medical Practice',
    outline: [
      'Hero Promise & Clinical Accreditation Anchor',
      'Treatment Overview & Consultation Expectations',
      'Practitioner Credentials & Safety Protocols',
      'Patient FAQs & Private Booking CTA',
    ],
    excerpt: [
      'Aesthetic care should feel unhurried, medically grounded, and quietly tailored to your natural features. Every treatment begins with a practitioner-led skin assessment, never a rushed sales pitch.',
      'From transparent aftercare guidance to GMC-registered oversight, our clinic balances clinical rigor with natural results designed to give you renewed confidence without overcorrection.',
    ],
  },
  {
    id: 'ayuda-health',
    category: 'Medical SEO',
    title: 'Ayuda Health Content',
    fileName: 'ayuda-health-content.docx',
    wordCount: '1,800 words',
    format: 'DOCX',
    summary: 'Patient-education medical articles structured for Google E-E-A-T guidelines with clear symptom tables and cited references.',
    targetIntent: 'Informational · YMYL Patient Education',
    outline: [
      'Understanding Early Symptoms & Risk Factors',
      'Evidence-Backed Diagnostic Pathways',
      'Treatment Options & Lifestyle Adjustments',
      'When to Consult a Licensed Specialist',
    ],
    excerpt: [
      'Accurate health information lowers anxiety before an appointment and empowers patients to ask sharper questions during consultation. Each section pairs plain-language clinical explanations with peer-reviewed citations.',
      'Structuring symptom comparisons in scannable blocks helps anxious readers locate trustworthy guidance immediately while satisfying modern search quality standards.',
    ],
  },
  {
    id: 'cloud-services',
    category: 'B2B Tech Copy',
    title: 'Cloud Services Copy',
    fileName: 'cloud-services-copy.docx',
    wordCount: '1,600 words',
    format: 'DOCX',
    summary: 'Commercial B2B website copy crafted for enterprise cloud migration, managed DevOps, and lead-capture conversion.',
    targetIntent: 'Transactional · B2B IT Decision Makers',
    outline: [
      'Zero-Downtime Migration Promise',
      'Security, Compliance & Cost Governance',
      'Engagement Model & SLA Accountability',
      'Discovery Call Qualification CTA',
    ],
    excerpt: [
      'Migrating legacy infrastructure fails when teams treat cloud adoption as a lift-and-shift hardware swap. Our architects right-size workloads before cutover so predictable spending replaces surprise monthly bills.',
      'Automated observability, role-based access controls, and documented rollback plans keep mission-critical systems steady throughout transition.',
    ],
  },
  {
    id: 'power-supply-manual',
    category: 'Technical Guide',
    title: 'Power Supply Manual',
    fileName: 'power-supply-manual.docx',
    wordCount: '2,100 words',
    format: 'DOCX',
    summary: 'Structured technical documentation and hardware buyer guide covering wattage sizing, efficiency curves, and safety specs.',
    targetIntent: 'Informational & Commercial Technical Reference',
    outline: [
      'Sizing Continuous vs. Peak Wattage Loads',
      'Efficiency Ratings & Thermal Dissipation',
      'Safety Certifications & Protection Circuits',
      'Installation Checklist & Troubleshooting Matrix',
    ],
    excerpt: [
      'Selecting an under-rated power supply introduces silent voltage droop under transient load spikes. Proper headroom keeps efficiency near its optimal curve while reducing acoustic and thermal stress.',
      'Each specification table translates electrical rating symbols into practical deployment checks engineers and procurement leads can verify in minutes.',
    ],
  },
  {
    id: 'technical-seo-audit',
    category: 'SEO Audit Checklist',
    title: 'Technical SEO Audit Sheet',
    fileName: 'technical-seo-audit-sheet.docx',
    wordCount: '42 Checkpoints',
    format: 'DOCX',
    summary: 'Complete 42-point Core Web Vitals, schema validation, crawl budget, and indexability audit framework used for client sprints.',
    targetIntent: 'Operational Deliverable · Engineering & SEO',
    outline: [
      'Crawlability, Robots.txt & XML Sitemap Hygiene',
      'Canonicalization, Status Codes & Redirect Chains',
      'Core Web Vitals Diagnostics (LCP, INP, CLS)',
      'Structured Data, Internal Links & Mobile Parity',
    ],
    excerpt: [
      'Most organic plateaus trace back to a handful of structural blockers rather than content volume alone. This 42-point audit ranks every defect by revenue impact and implementation effort.',
      'Each ticket pairs exact URL examples, observed search-console symptoms, and clear engineering acceptance criteria so fixes ship quickly without back-and-forth.',
    ],
  },
];

export interface Testimonial {
  quote: string;
  role: string;
  company: string;
  initials: string;
  accent: 'emerald' | 'cyan';
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Muhammad delivered 80+ articles on complex decentralized healthcare topics that read with medical-grade precision while ranking at the top of search engines. Our domain authority climbed from 8 to 32 within 12 months.',
    role: 'Operations Director',
    company: 'EMRChains · Decentralized Healthcare',
    initials: 'OD',
    accent: 'emerald',
  },
  {
    quote:
      'Finding a content strategist who truly understands search intent without stuffing keywords was refreshing. His 2,000-word guides rank consistently and convert readers into qualified buyers.',
    role: 'Marketing Lead',
    company: 'Tech Growth Media',
    initials: 'ML',
    accent: 'cyan',
  },
  {
    quote:
      'Our site load time was hurting conversion rates. Muhammad pinpointed 50+ technical flaws, fixed our schema, and cut load times to 1.56 seconds. We passed Core Web Vitals across every key page.',
    role: 'Digital Publisher',
    company: 'CarnivalCruiseHub.com',
    initials: 'DP',
    accent: 'emerald',
  },
];

export const NICHES = [
  { title: 'Healthcare & Medical', proof: 'EMRChains, Clinics' },
  { title: 'Web3 & Crypto', proof: 'INDX, Stablecoins' },
  { title: 'SaaS & Tech', proof: 'AIOSEO, Cloud Decks' },
  { title: 'E-Commerce', proof: 'Product Intent Guides' },
  { title: 'Travel & Hospitality', proof: 'CarnivalCruiseHub' },
  { title: 'Beauty & Aesthetics', proof: 'UK Cosmetic Clinics' },
  { title: 'Real Estate & Local', proof: 'Dubai & UAE Queries' },
  { title: 'Automotive & Engineering', proof: 'Technical Manuals' },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Discovery & Audit',
    desc: 'I analyze your organic footprint, direct competitors, and commercial-intent keywords to chart the fastest path to rankings.',
  },
  {
    step: '02',
    title: 'Intent Outline Approval',
    desc: 'You receive structured H1-H4 outlines, target entities, and semantic terms for sign-off before a single paragraph is drafted.',
  },
  {
    step: '03',
    title: 'Execution & Delivery',
    desc: 'Publication-ready drafts arrive with meta tags, internal link anchors, and clean formatting ready for WordPress, Webflow, or Shopify.',
  },
  {
    step: '04',
    title: 'Track & Compound',
    desc: 'Post-indexation monitoring and content refresh sprints protect top positions so organic traffic keeps compounding quarter after quarter.',
  },
];

export const CAREER_MILESTONES = [
  {
    period: 'Feb 2021 to Present',
    tag: 'Verified Senior Specialist',
    role: 'Independent Senior SEO & Content Strategist',
    desc: 'Hands-on commercial SEO, conversion copywriting, and technical audits delivered directly to US, UK, European, and Australian clients.',
    accent: 'emerald' as const,
  },
  {
    period: 'Mar 2023 to Jun 2024',
    tag: 'EMRChains',
    role: 'Lead SEO & Content Strategist',
    desc: 'Directed full content architecture: produced 80+ healthcare articles, lifted organic visibility by 150%, and elevated domain authority from DA 8 to DA 32.',
    accent: 'cyan' as const,
  },
  {
    period: 'Jul 2024 to Aug 2025',
    tag: 'Web3 Solutions',
    role: 'SEO & Digital Growth Specialist',
    desc: 'Managed end-to-end technical optimization, content roadmaps, and keyword targeting for 10+ blockchain and SaaS accounts.',
    accent: 'emerald' as const,
  },
];

export const TOOLKIT = [
  {
    area: 'Research & Gaps',
    name: 'Ahrefs & SEMrush',
    desc: 'Competitor keyword gap analysis, SERP volatility tracking, and low-competition commercial query discovery.',
    accent: 'emerald' as const,
  },
  {
    area: 'Technical Crawling',
    name: 'Screaming Frog',
    desc: 'Diagnosing redirect chains, canonical tags, heading hierarchy, orphan pages, and indexation bottlenecks.',
    accent: 'cyan' as const,
  },
  {
    area: 'Content Optimization',
    name: 'SurferSEO & Clearscope',
    desc: 'NLP entity coverage, topical depth, and heading alignment calibrated against top-ranking SERP leaders.',
    accent: 'emerald' as const,
  },
  {
    area: 'Search Analytics',
    name: 'Google Search Console',
    desc: 'Click-through rate optimization, impression tracking, query cannibalization fixes, and index health.',
    accent: 'cyan' as const,
  },
  {
    area: 'Web Development',
    name: 'HTML, CSS, Tailwind & JS',
    desc: 'Semantic responsive builds, accessible layouts, clean Core Web Vitals markup, and lightweight interactive frontends.',
    accent: 'emerald' as const,
  },
  {
    area: 'CMS & Performance',
    name: 'WordPress, React & WebP',
    desc: 'Custom page builds, automated WebP compression pipelines, browser/server caching, and minified CSS/JS delivery.',
    accent: 'cyan' as const,
  },
];

export const GENERAL_FAQS: ServiceFaq[] = [
  {
    question: 'Do you use AI or write everything yourself?',
    answer:
      'It is completely your choice. If you need 100% human-written copy for strict editorial or YMYL standards, I research and draft every word manually with Copyleaks and Originality.ai reports. If you prefer faster velocity at lower per-word cost, I provide AI-assisted drafting paired with senior human fact-checking and polish.',
  },
  {
    question: 'How do revisions work?',
    answer:
      'Free revisions are included on every order until the deliverable aligns with your brand voice and factual brief. Drafts arrive in Google Docs or Word with tracked changes for effortless review.',
  },
  {
    question: 'Can you upload articles directly into my WordPress or CMS?',
    answer:
      'Yes. I can format posts and configure meta titles, descriptions, focus keywords, internal links, and alt-tagged images inside WordPress (Gutenberg/Classic), Webflow, or Shopify.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'I accept Wise, Payoneer, direct international bank wire, and milestone-based escrow contracts for clients requesting extra protection.',
  },
];

export interface ComparisonRow {
  criteria: string;
  agency: string;
  cheapAi: string;
  direct: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criteria: 'Who actually does the work',
    agency: 'Account manager pitches, junior contractors write drafts',
    cheapAi: 'Unedited prompts or rushed low-cost writers with zero strategy',
    direct: 'Muhammad Ihtisham executes strategy, writing, SEO, and code directly',
  },
  {
    criteria: 'Website speed & Core Web Vitals',
    agency: 'Hands you a spreadsheet of tickets your devs never finish',
    cheapAi: 'Ignores code bloat, image weight, caching, and LCP completely',
    direct: 'Implements WebP pipelines, caching, minification & schema (7s → 1.56s proven)',
  },
  {
    criteria: 'Content & search intent depth',
    agency: 'Recycled briefs built around word count instead of buyer intent',
    cheapAi: 'Generic filler that triggers trust drops and fails to convert leads',
    direct: 'SERP-gap outlines approved first, 100% human or senior-edited AI sprints',
  },
  {
    criteria: 'Accountability & turnaround',
    agency: 'Slow email chains and vague monthly slide decks',
    cheapAi: 'Missed briefs, inconsistent tone, and constant rewriting',
    direct: 'Direct WhatsApp & email replies (<3 hrs) with weekly tracked deliverables',
  },
  {
    criteria: 'Pricing structure',
    agency: '$2,500-$5,000/mo retainers locked behind overhead',
    cheapAi: 'Cheap upfront, expensive once you pay twice to fix rankings',
    direct: 'Transparent project & per-word pricing (starts $150 sprint / $0.06 word)',
  },
  {
    criteria: 'Proof you can inspect right now',
    agency: 'Cherry-picked screenshots stripped of context',
    cheapAi: 'Zero verifiable ranking or performance history',
    direct: 'Downloadable CarnivalCruiseHub & ChooseMaid PDFs + DA 8 → 32 record',
  },
];

export interface SprintWeek {
  week: string;
  title: string;
  outcome: string;
  deliverables: string[];
}

export const SPRINT_ROADMAP: SprintWeek[] = [
  {
    week: 'Week 01',
    title: 'Audit, Intent & Competitor Gap Map',
    outcome: 'Know every technical blocker and easy-win keyword before spending a dollar on drafts.',
    deliverables: [
      '42-point Screaming Frog crawl & Google Search Console diagnostic',
      'Commercial keyword tiers split by 0-10 KD quick wins and 15-30 KD revenue targets',
      'Top-4 competitor content, backlink, and Local SEO / GBP breakdown',
    ],
  },
  {
    week: 'Week 02',
    title: 'Speed, Schema & Technical Foundations',
    outcome: 'Fix the silent bottlenecks draining mobile traffic, crawl budget, and trust signals.',
    deliverables: [
      'Automated WebP image optimization, caching & unused CSS/JS cleanup',
      'Validated JSON-LD structured data (Organization, LocalBusiness, Article, FAQ)',
      'Clean XML sitemap, robots.txt, canonical fixes, and GA4 + GSC event tracking',
    ],
  },
  {
    week: 'Week 03',
    title: 'Intent-Led Content & SEO-First Build',
    outcome: 'Publish pages that are clearer than competitors on desktop and easy to use on mobile.',
    deliverables: [
      'Approved H1-H4 outlines shipped as publication-ready drafts or responsive builds',
      'CTR-sharp title tags, meta descriptions, comparison blocks & contextual CTAs',
      'Internal link siloing mapping supporting guides straight to commercial pages',
    ],
  },
  {
    week: 'Week 04',
    title: 'Authority Outreach, Refresh & Iteration',
    outcome: 'Build lasting domain trust and double down on queries showing early impression lift.',
    deliverables: [
      'Pre-vetted white-hat editorial backlink prospects approved before outreach',
      'Google Business Profile posts, citations & review velocity checklist (for local brands)',
      'Month-end performance report with clear next-sprint growth priorities',
    ],
  },
];

export const HOME_FAQS: ServiceFaq[] = [
  {
    question: 'How soon will I see measurable results from SEO or speed work?',
    answer:
      'Technical and Web Dev wins hit immediately. CarnivalCruiseHub dropped from 7s to 1.56s load time and 5 MB to 338 KB upon deployment. Local SEO traction like Google Business Profile interactions typically appears in Month 1 (ChooseMaid hit 29 interactions and 28 direction requests in December). Competitive organic rankings and authority climbs compound over 60 to 180 days.',
  },
  {
    question: 'Do I have to commit to a 6-month retainer to work with you?',
    answer:
      'Never. Most clients begin with a single focused deliverable, such as a Technical SEO & Speed Audit ($200+), a 3-5 article pilot sprint, or a landing page build/rewrite ($300+), and expand into monthly execution only after seeing real work and clean communication.',
  },
  {
    question: 'Can you work directly inside our existing WordPress, Webflow, or React site?',
    answer:
      'Yes. I regularly publish formatted posts with Rank Math/Yoast/AIOSEO, deploy JSON-LD schema, configure caching and WebP pipelines in WordPress, and write clean HTML, Tailwind CSS, JavaScript, and React frontends, or coordinate smoothly with your in-house developers using clear ticket specs.',
  },
  ...GENERAL_FAQS.slice(0, 3),
];


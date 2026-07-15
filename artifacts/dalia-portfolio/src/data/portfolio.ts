// =============================================================================
// PORTFOLIO CONTENT — SINGLE SOURCE OF TRUTH
// =============================================================================
// Every fact in this file comes directly from the candidate's supplied
// portfolio document. Do not invent employers, dates, metrics, or job titles
// beyond what is written here. When no numeric result exists, a qualitative
// outcome is used instead. Edit this file to update site content — do not
// scatter portfolio facts across components.
// =============================================================================

export interface ContactLink {
  label: string;
  value: string;
  href: string;
}

export interface SkillTool {
  name: string;
  category: 'Design & Content' | 'Marketing & Email' | 'Social & Distribution' | 'Productivity';
}

export interface Capability {
  title: string;
  description: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ImageGroup {
  title: string;
  images: ProjectImage[];
  videos?: ProjectVideo[];
}

export interface Reference {
  name: string;
  role: string;
  organization: string;
  email?: string;
  phone?: string;
}

export interface ProjectVideo {
  src: string;
  title: string;
  poster?: string;
}

export interface ExternalLink {
  label: string;
  href: string;
  description?: string;
}

export interface Project {
  slug: string;
  title: string;
  organization: string;
  category: string;
  tags: string[];
  role: string;
  summary: string;
  oneLiner: string;
  featured: boolean;
  coverImage: ProjectImage;
  quickFacts: { label: string; value: string }[];
  context: string;
  objective: string;
  audience: string;
  responsibility: string;
  approach: string;
  execution: string;
  galleries: ImageGroup[];
  externalLinks?: ExternalLink[];
  challenge?: string;
  results: string[];
  reflection: string;
}

export interface ContentPortfolioItem {
  title: string;
  description: string;
  category: string;
  galleries: ImageGroup[];
}

export const candidate = {
  name: 'Dalia El Nsouli',
  title: 'Marketing & Communications',
  positioning: 'Digital Marketing | Brand Strategy | Content Creation | Paid Media',
  heroStatement:
    'I build brands people connect with.',
  philosophy:
    "I believe great marketing doesn't interrupt people's lives. It becomes part of them. The strongest campaigns don't simply promote products; they tell stories, evoke emotion, and create experiences that people choose to remember. My approach combines strategy with creativity to build authentic connections between brands and their communities.",
  aboutStory: [
    'For eight years, painting was my primary creative outlet. Between the ages of nine and seventeen, I explored different artistic styles and techniques, using art to express ideas, emotions, and the way I saw the world. The paintings in this portfolio represent that journey and the foundation of my creative thinking.',
    'When I moved to Canada, my canvas changed. I became fascinated by digital media and discovered a new way to express my creativity through marketing and visual communication. What began as curiosity quickly evolved into a passion for understanding how storytelling, design, and branding influence the way people connect with organizations and ideas.',
    'Driven by that curiosity, I taught myself new tools, explored digital design, and immersed myself in marketing through hands on experience, from participating in events and promoting sponsors to leading marketing teams and creating digital content.',
    "Today, I see marketing as an extension of the same passion that first drew me to painting. Whether I'm developing visual content, building a brand identity, or crafting meaningful experiences, my goal remains the same: to create work that tells a story, evokes emotion, and leaves a lasting impression.",
  ],
  photo: {
    src: '/assets/dalia-photo.png',
    alt: 'Dalia El Nsouli',
  },
  paintingNote:
    'Between the ages of nine and seventeen, painting was my primary creative outlet, the foundation of the visual thinking I now bring to brand and campaign work.',
  paintingImages: Array.from({ length: 13 }, (_, i) => ({
    src: `/assets/work/paintings/image${i + 2}.webp`,
    alt: 'Original painting by Dalia El Nsouli, created between ages nine and seventeen',
  })),
};

export const contactLinks: ContactLink[] = [
  {
    label: 'Email',
    value: 'dn.2005daliansouli@gmail.com',
    href: 'mailto:dn.2005daliansouli@gmail.com',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/dalia-el-nsouli',
    href: '#',
  },
];

export const skillsTools: SkillTool[] = [
  { name: 'Canva', category: 'Design & Content' },
  { name: 'Adobe Illustrator', category: 'Design & Content' },
  { name: 'CapCut Pro', category: 'Design & Content' },
  { name: 'Brevo', category: 'Marketing & Email' },
  { name: 'LinkedIn', category: 'Social & Distribution' },
  { name: 'Instagram', category: 'Social & Distribution' },
  { name: 'Facebook', category: 'Social & Distribution' },
  { name: 'Excel', category: 'Productivity' },
  { name: 'Power BI', category: 'Productivity' },
  { name: 'Tableau', category: 'Productivity' },
  { name: 'Asana', category: 'Productivity' },
];

export const capabilities: Capability[] = [
  {
    title: 'Brand identity development',
    description:
      'I led the research, concept exploration, and logo direction for the HAWA Initiative brand from a blank page, defining name meaning, colour rationale, typography direction, and tone of voice before a single asset was designed.',
  },
  {
    title: 'Campaign and event marketing',
    description:
      'I built the marketing materials behind real fundraising and community events, including a Halloween fun run campaign, a McGill wide fundraising sticker campaign, and conference marketing for SSUNS, MCMUN, and NMUN.',
  },
  {
    title: 'Social content and community management',
    description:
      'I produce Instagram and LinkedIn content calendars, sponsor recognition posts, and awareness day content, using a consistent hashtag and captioning strategy to keep engagement steady across conference season.',
  },
  {
    title: 'Email marketing',
    description:
      'I build and send newsletters through Brevo, applying an HTML based email structure similar to tools like Mailchimp to keep subscriber communication consistent and on brand.',
  },
  {
    title: 'AI assisted content production',
    description:
      'I built a deliberate workflow across Adobe Firefly, FLUX, GPT Image, and Canva AI, choosing the right generation tool for each brief to produce polished graphics efficiently.',
  },
  {
    title: 'Full funnel campaign concepting',
    description:
      'I concepted a complete campaign end to end: creative, landing page, email, and a budget and KPI tracker, to plan how a paid push would look and be measured before any spend was committed.',
  },
];

export const references: Reference[] = [
  {
    name: 'Yvonne Bejjani',
    role: 'Co-founder',
    organization: 'HAWA Initiative',
    email: 'ybejjani2005@gmail.com',
    phone: '+1 (438) 924-6369',
  },
  {
    name: 'Matthieu Juge',
    role: 'Co-founder',
    organization: 'HAWA Initiative',
    email: 'matthieu.juge@mail.mcgill.ca',
    phone: '+33 767 489 793',
  },
  {
    name: 'Lea Hamze',
    role: 'Project Manager, Production and Logistics',
    organization: 'IEFA (International Economic Forum of the Americas)',
    phone: '+1 (514) 571-2372',
  },
  {
    name: 'Melody Ferre',
    role: 'Contact',
    organization: 'Felix and Norton',
    email: 'melody@felixandnorton.com',
    phone: '+1 (438) 221-6568',
  },
];

// ---------------------------------------------------------------------------
// Featured case-study projects
// ---------------------------------------------------------------------------

const HAWA = '/assets/work/hawa-initiative';

export const projects: Project[] = [
  {
    slug: 'hawa-initiative-brand',
    title: 'Building the HAWA Initiative brand from zero',
    organization: 'HAWA Initiative',
    category: 'Branding',
    tags: ['Brand identity', 'Social content', 'Event marketing', 'Adobe Illustrator', 'Canva'],
    role: 'Brand & marketing contributor',
    summary:
      'HAWA Initiative is a youth led organization rooted in the Lebanese diaspora that uses community sporting events to fund access to education in Lebanon. I contributed to the brand\u2019s identity development and produced the social content, event marketing, and campaign materials behind its first fundraising events.',
    oneLiner: 'Taking a youth led education charity from a name and a mission to a full visual identity and campaign calendar.',
    featured: true,
    coverImage: {
      src: `${HAWA}/hawa-logo.png`,
      alt: 'HAWA Initiative logo',
    },
    quickFacts: [
      { label: 'Organization', value: 'HAWA Initiative' },
      { label: 'Scope', value: 'Brand identity, social content, event marketing' },
      { label: 'Channels', value: 'Instagram, LinkedIn, email' },
      { label: 'Tools', value: 'Adobe Illustrator, Canva, Adobe Firefly' },
    ],
    context:
      'HAWA Initiative needed a name, story, and visual identity that could carry a youth led charity across cities as different as Montreal, Beirut, and Lausanne, while staying neutral on Lebanese political associations and appealing to a young, diaspora connected audience.',
    objective:
      'Define a brand identity that felt hopeful, community oriented, and professional enough to be taken seriously by sponsors and partner organizations, then translate that identity into ongoing campaign and event content.',
    audience:
      'Young members of the Lebanese diaspora across Montreal, Beirut, and Lausanne, plus local sponsors and partner organizations supporting the cause.',
    responsibility:
      'I researched the meaning behind the name "Hawa" (wind, breath, spirit) and used it to ground the brand\u2019s tone of voice, colour direction, and symbolism. I explored multiple logo concepts and colour palettes with the team, then produced the resulting social carousels, event flyers, and campaign graphics using Adobe Illustrator, Canva, and AI assisted image generation.',
    approach:
      'The brand direction intentionally avoided colours associated with Lebanese political parties to stay neutral and unifying, leaning instead on pastel blues, greens, and warm accents. I drafted and compared several logo directions, from a wind and olive leaf motif to a more modern, movement driven mark, before the team converged on a final identity.',
    execution:
      'The identity work fed directly into a first slate of campaigns: a "Stay Tuned" teaser built in Adobe Illustrator to build anticipation ahead of an announcement, sponsor recognition posts naming partners like Celsius, Beyti, Crochet by Rebi, and The Sweet Corner, a holiday tombola carousel explaining ticket pricing, prizes, and where proceeds go, and a HAWA x Spin Energie flyer distributed on LinkedIn and Instagram. The largest single push was the Halloween Fun Run, a 5km run through Montreal\u2019s Old Port with a coffee and DJ social afterward, run in collaboration with Lebanese Alternative Learning and Caf\u00e9 Got Soul, followed by a recap post once the event wrapped. HAWA has since expanded its event calendar to Lebanon, including a padel tournament fundraiser held in support of SOS Children\u2019s Villages.',
    galleries: [
      {
        title: 'Paid promotion and event recaps',
        images: [
          { src: `${HAWA}/image35.webp`, alt: 'Setting up paid promotion for HAWA Initiative', caption: 'Setting up paid promotion for HAWA Initiative in Google Ads' },
          { src: `${HAWA}/image36.webp`, alt: 'Padel tournament fundraiser recap', caption: 'Instagram recap of a padel tournament fundraiser in Lebanon for SOS Children\u2019s Villages' },
          { src: `${HAWA}/image37.webp`, alt: 'Montreal Halloween Fun Run recap', caption: 'Recap of the Montreal Halloween Fun Run in support of Lebanese Alternative Learning' },
          { src: `${HAWA}/image38.webp`, alt: 'HAWA Initiative volunteer recruitment post', caption: 'Volunteer recruitment post on LinkedIn' },
          { src: `${HAWA}/image39.webp`, alt: 'LinkedIn Ads reference used while learning to boost posts' },
          { src: `${HAWA}/image40.webp`, alt: 'LinkedIn analytics reviewed while tracking page performance' },
          { src: `${HAWA}/image41.webp`, alt: 'LinkedIn engagement metrics reviewed for the page' },
          { src: `${HAWA}/image42.webp`, alt: 'LinkedIn Ads reference on account security while managing the campaign' },
        ],
      },
      {
        title: 'Sponsor recognition carousel',
        images: Array.from({ length: 8 }, (_, i) => ({
          src: `${HAWA}/image${51 + i}.webp`,
          alt: 'HAWA Initiative sponsor recognition post',
          caption: 'Sponsor recognition post featuring Celsius, Beyti, Crochet by Rebi, and The Sweet Corner',
        })),
      },
      {
        title: 'Social carousel',
        images: Array.from({ length: 8 }, (_, i) => ({
          src: `${HAWA}/image${59 + i}.webp`,
          alt: 'HAWA Initiative social carousel',
        })),
      },
      {
        title: 'Sponsor thank-you post',
        images: [
          { src: `${HAWA}/image67.webp`, alt: 'Thank you to our sponsors, networking event recap' },
        ],
      },
      {
        title: 'Tombola event carousel',
        images: Array.from({ length: 4 }, (_, i) => ({
          src: `${HAWA}/image${68 + i}.webp`,
          alt: 'HAWA Initiative tombola event carousel',
          caption: 'Ticket pricing, prizes, and how the tombola works',
        })),
      },
      {
        title: '"Stay Tuned" teaser campaign',
        images: Array.from({ length: 3 }, (_, i) => ({
          src: `${HAWA}/image${72 + i}.webp`,
          alt: 'Stay Tuned teaser campaign built in Adobe Illustrator',
        })),
      },
      {
        title: 'HAWA x Spin Energie flyer',
        images: [{ src: `${HAWA}/image75.webp`, alt: 'HAWA x Spin Energie collaboration flyer' }],
      },
      {
        title: 'LinkedIn and Instagram post',
        images: [{ src: `${HAWA}/image76.webp`, alt: 'LinkedIn and Instagram campaign post' }],
      },
      {
        title: 'Brand research before the logo',
        images: [
          { src: `${HAWA}/image77.webp`, alt: 'Inspiration gathered before designing the logo' },
          { src: `${HAWA}/image78.webp`, alt: 'Wasta\u2019s logo used as a calligraphy reference, with an early sketch' },
          { src: `${HAWA}/image79.webp`, alt: 'Early concept: the "wa" of Hawa shaped like a running figure' },
          { src: `${HAWA}/image80.webp`, alt: 'Early concept: the "wa" of Hawa shaped like a running figure' },
        ],
      },
      {
        title: 'Final brand kit',
        images: Array.from({ length: 5 }, (_, i) => ({
          src: `${HAWA}/image${81 + i}.webp`,
          alt: 'Final HAWA Initiative brand kit',
        })),
      },
      {
        title: 'Adobe Illustrator — sticker designs',
        images: [
          { src: `${HAWA}/image83.webp`, alt: 'HAWA Initiative sticker design created in Adobe Illustrator', caption: 'Sticker design created in Adobe Illustrator' },
          { src: `${HAWA}/image84.webp`, alt: 'HAWA Initiative sticker design created in Adobe Illustrator', caption: 'Sticker design created in Adobe Illustrator' },
          { src: `${HAWA}/image85.webp`, alt: 'HAWA Initiative sticker design created in Adobe Illustrator', caption: 'Sticker design created in Adobe Illustrator' },
        ],
      },
      {
        title: 'Logo directions explored',
        images: [
          { src: `${HAWA}/image86.webp`, alt: 'Logo concept 1: a wind and olive leaf motif' },
          { src: `${HAWA}/image87.webp`, alt: 'Logo concept 2: a more modern, bolder direction' },
          { src: `${HAWA}/image88.webp`, alt: 'Logo concept 3: a movement focused mark' },
          { src: `${HAWA}/image89.webp`, alt: 'Logo concept 4: a simpler, palette driven mark' },
        ],
      },
      {
        title: 'Reference inspiration (not original work)',
        images: Array.from({ length: 4 }, (_, i) => ({
          src: `${HAWA}/image${90 + i}.webp`,
          alt: 'Reference inspiration gathered for the Halloween flyer concept',
          caption: 'Reference inspiration used for mood and colour, not original work',
        })),
      },
      {
        title: 'Halloween flyer drafts',
        images: [
          { src: `${HAWA}/image94.webp`, alt: 'Early Halloween flyer draft' },
          { src: `${HAWA}/image95.webp`, alt: 'Halloween flyer draft pushed toward a grittier, editorial feel' },
        ],
      },
      {
        title: 'Final Halloween Fun Run flyer',
        images: [{ src: `${HAWA}/image96.webp`, alt: 'Final HAWA Initiative 5km Halloween Fun Run flyer' }],
      },
    ],
    challenge:
      'The brand had to stay visually neutral in a politically sensitive context while still feeling warm and specific to the Lebanese diaspora experience, which is why symbolism (wind, breath, olive leaves) carried more of the brand meaning than colour or overt imagery.',
    results: [
      'A complete brand identity, name meaning, colour direction, and logo system, ready to carry the organization across its first public campaigns.',
      'A first calendar of fundraising and awareness content, including the Halloween Fun Run campaign delivered with Lebanese Alternative Learning and Caf\u00e9 Got Soul, and a follow on padel tournament fundraiser in Lebanon supporting SOS Children\u2019s Villages.',
      'A repeatable content approach (sponsor recognition, teaser campaigns, event carousels) the organization could reuse for future events.',
    ],
    reflection:
      'Working through several rounds of logo concepts before landing on a final direction showed me how much brand meaning can come from a single word or symbol, and how important it is to protect that meaning through every decision that follows.',
  },
  {
    slug: 'student-conference-circuit',
    title: 'Event marketing across the Model UN conference circuit',
    organization: 'SSUNS \u00b7 MCMUN \u00b7 NMUN',
    category: 'Events',
    tags: ['Event marketing', 'Social strategy', 'Fundraising', 'Paid social'],
    role: 'Marketing & social content',
    summary:
      'SSUNS (Secondary Schools\u2019 United Nations Symposium), MCMUN, and NMUN are Model United Nations conferences with high volume, time boxed marketing needs during conference season. I ran the social content and hashtag strategy for the circuit and led a campus wide fundraising push for an NMUN delegation.',
    oneLiner: 'Coordinating social content and a fundraising campaign across three student conferences on a tight, recurring seasonal calendar.',
    featured: true,
    coverImage: {
      src: '/assets/work/student-conferences/image114.webp',
      alt: 'International Civil Aviation Organization headquarters, conference venue coverage',
    },
    quickFacts: [
      { label: 'Conferences', value: 'SSUNS, MCMUN, NMUN' },
      { label: 'Scope', value: 'Social content, hashtag strategy, fundraising campaign' },
      { label: 'Channels', value: 'Instagram, campus wide print (stickers)' },
      { label: 'Context', value: 'McGill University' },
    ],
    context:
      'Model UN conferences run on a tight annual calendar with distinct moments, opening ceremony, conference season, delegation fundraising, that all need timely, consistent content and, in NMUN\u2019s case, a way to fund a student delegation\u2019s trip.',
    objective:
      'Keep visibility and engagement consistent across SSUNS, MCMUN, and NMUN content during conference season, and independently raise delegation funding for NMUN through a campus wide awareness push.',
    audience:
      'Secondary school and university Model UN delegates, and the broader McGill student community for the fundraising campaign.',
    responsibility:
      'I used a strategic, consistent hashtag and description system across SSUNS and MCMUN posts, including #ssuns2024, #modelunitednations, and opening ceremony coverage, to keep the conferences visible during their respective seasons. For the NMUN delegation, I designed an AI assisted GoFundMe sticker with ChatGPT and distributed it across McGill\u2019s campus, and edited event photo and video content.',
    approach:
      'Rather than treating each conference as a one off post, I applied a repeatable tagging and captioning framework so content stayed discoverable across the full conference season, and treated the NMUN fundraising push as its own mini campaign with a dedicated physical touchpoint on campus.',
    execution:
      'I delivered opening ceremony coverage and season long, hashtag tagged posts for SSUNS and MCMUN, plus a standalone GoFundMe sticker campaign printed and distributed across McGill for the NMUN delegation.',
    galleries: [
      {
        title: 'SSUNS and MCMUN social coverage',
        images: [
          { src: '/assets/work/student-conferences/image114.webp', alt: 'International Civil Aviation Organization headquarters, conference venue coverage' },
          { src: '/assets/work/student-conferences/image116.webp', alt: 'SSUNS Day 2 recap social post' },
          { src: '/assets/work/student-conferences/image115.webp', alt: 'Opening ceremony recap, delegate stage moment' },
          { src: '/assets/work/student-conferences/image113.webp', alt: 'SSUNS opening ceremony recap post' },
        ],
        videos: [
          { src: 'https://drive.google.com/file/d/11zIbiTu_X559sBOiUYs5RBxhIa8r2teZ/view', title: 'SSUNS Reel 1 — ICAO venue' },
          { src: 'https://drive.google.com/file/d/1V3PSPsSIiH8QALFgx728y5qz9M4FSpW1/view', title: 'SSUNS Reel 2' },
          { src: 'https://drive.google.com/file/d/1KYqT7Pr5EzGTdOnh6p5YTkpguHKvz7EH/view', title: 'SSUNS Reel 3 — Day 2 Recap' },
          { src: 'https://drive.google.com/file/d/1P3pwGWYI6rZCMQRA7E0vgm5C6z8Q_ZMa/view', title: 'SSUNS Reel 4' },
        ],
      },
      {
        title: 'NMUN delegation fundraiser',
        images: [
          { src: '/assets/work/ai-assisted-design/image50.webp', alt: 'NMUN GoFundMe sticker, designed with the help of ChatGPT and distributed across McGill' },
        ],
      },
    ],
    externalLinks: [
      {
        label: 'NMUN New York Trip — Recap Video',
        href: 'https://drive.google.com/file/d/1p3mmja6CHxT6khfBhnP__dkqI3X7q2r4/view?usp=sharing',
        description: 'A three-minute recap of our NMUN New York trip, edited in CapCut Pro. Created for the NMUN video contest.',
      },
      {
        label: 'NMUN McGill — TikTok',
        href: 'https://www.tiktok.com/@nmun.mcgill',
        description: 'TikTok page I put in place for NMUN McGill — filmed, boosted, and created reels, drafted content ideas, and grew visibility for the newly formed club.',
      },
    ],
    results: [
      'Consistent, taggable social coverage across SSUNS and MCMUN throughout conference season.',
      'A campus wide fundraising sticker campaign distributed across McGill to support the NMUN delegation.',
    ],
    reflection:
      'Running content across three overlapping conferences showed me the value of building one repeatable system for tags, captions, and timing instead of improvising a new approach for each event.',
  },
  {
    slug: 'ai-assisted-content-workflow',
    title: 'Building a deliberate AI assisted content workflow',
    organization: 'Independent practice',
    category: 'Content',
    tags: ['Adobe Firefly', 'FLUX', 'Canva AI', 'Adobe Illustrator', 'Content systems'],
    role: 'Content producer',
    summary:
      'Rather than using one AI tool by default, I built a rule of thumb for when to use Adobe Firefly, FLUX 1.1 Ultra, GPT Image, and Canva AI, then tested it on a concept campaign, a "HAWA x Run Club Lebanon" summer run, building the creative, a landing page, and an email in one pass.',
    oneLiner: 'A practical, tool by tool system for producing polished campaign work, tested on a concept campaign.',
    featured: true,
    coverImage: {
      src: '/assets/work/ai-assisted-design/image45.webp',
      alt: 'AI generated campaign visual produced while testing the tool selection workflow',
    },
    quickFacts: [
      { label: 'Primary tool', value: 'Adobe Firefly (majority of output)' },
      { label: 'Specialist tools', value: 'FLUX 1.1 Ultra, GPT Image, Canva AI' },
      { label: 'Practice case', value: 'HAWA x Run Club Lebanon (concept campaign)' },
      { label: 'Scope', value: 'Creative, landing page, email concept' },
    ],
    context:
      'Small teams and youth led organizations rarely have budget for a full photo or illustration shoot for every campaign, but still need visuals that look considered and on brand rather than generic.',
    objective:
      'Work out a rule of thumb for choosing the right AI generation tool per brief, then prove it out by concepting a campaign, creative, a landing page, and an email, for a hypothetical HAWA summer event in Lebanon.',
    audience:
      'A personal practice exercise, used to build fluency across AI tools ahead of real organization briefs.',
    responsibility:
      'I tested and compared outputs across several AI image tools and landed on a working rule: Adobe Firefly for most general campaign and social work because of how well it fits into Adobe\u2019s ecosystem, FLUX 1.1 Ultra reserved for portfolio quality hero images, and GPT Image only when a brief needed very precise prompt following. I then applied that rule to a concept campaign for a "HAWA x Run Club Lebanon" summer run, generating and refining imagery in Canva AI, designing a landing page concept, and drafting a Brevo email announcement.',
    approach:
      'I treat AI image generation as one more tool with its own strengths and limits, not a shortcut that replaces creative judgment, matching the tool to the brief instead of the other way around.',
    execution:
      'I produced the campaign visuals through iterative prompting in Canva AI, refining reference images and colour direction across several rounds, then built a concept landing page and a matching Brevo email announcement. All figures shown are illustrative placeholders built to demonstrate the framework, not results from a live paid campaign.',
    galleries: [
      {
        title: 'Matching the tool to the brief',
        images: [
          { src: '/assets/work/ai-assisted-design/image43.webp', alt: 'AI generated marketing visual, matched by tool: Adobe Firefly' },
          { src: '/assets/work/ai-assisted-design/image44.webp', alt: 'AI generated marketing visual, matched by tool: FLUX 1.1 Ultra' },
          { src: '/assets/work/ai-assisted-design/image45.webp', alt: 'AI generated marketing visual, matched by tool: GPT Image' },
          { src: '/assets/work/ai-assisted-design/image48.webp', alt: 'AI generated content built with Adobe Illustrator' },
        ],
      },
      {
        title: 'Canva AI iteration',
        images: [
          { src: '/assets/work/ai-assisted-design/image49.webp', alt: 'Refining a flyer concept through an AI assisted chat in Canva' },
        ],
      },
      {
        title: 'Concept newsletter (Brevo)',
        images: Array.from({ length: 6 }, (_, i) => ({
          src: `/assets/work/newsletters-brevo/image${101 + i}.webp`,
          alt: 'Newsletter concept built in Brevo',
        })),
      },
      {
        title: 'Concept landing page and paid ad mockup',
        images: Array.from({ length: 6 }, (_, i) => ({
          src: `/assets/work/paid-media/image${117 + i}.webp`,
          alt: 'Landing page and Meta paid ad mockup for the HAWA x Run Club Lebanon concept',
        })),
      },
    ],
    results: [
      'A repeatable, documented rule of thumb for choosing the right AI tool per brief.',
      'A concept campaign spanning creative, landing page, and email, built and tested before applying the same thinking to real organization work.',
    ],
    reflection:
      'The biggest lesson was that tool choice is itself a creative decision. The fastest tool isn\u2019t always the right one, and a campaign concept only proves itself once the creative, the landing page, and the email exist together, not as one polished image on its own.',
  },
];

// ---------------------------------------------------------------------------
// Smaller content-portfolio pieces (shown on /work as quick-view items,
// not full case studies — there isn't enough narrative material for a
// standalone page, but the work itself is real and worth showing).
// ---------------------------------------------------------------------------

export const contentPortfolio: ContentPortfolioItem[] = [
  {
    title: 'Radiant Girls: social content',
    description:
      'I produced a run of social content for Radiant Girls, including a carousel series, an ambassador program feature, a daily quote series, and International Women\u2019s Day content.',
    category: 'Social',
    galleries: [
      {
        title: 'Carousel',
        images: [
          { src: '/assets/work/radiant-girls/image15.webp', alt: 'Radiant Girls "you are awesome" note carousel post' },
          { src: '/assets/work/radiant-girls/image16.webp', alt: 'Radiant Girls community appreciation post' },
        ],
      },
      {
        title: 'Ambassador program',
        images: Array.from({ length: 4 }, (_, i) => ({
          src: `/assets/work/ambassador-program/image${23 + i}.webp`,
          alt: 'Radiant Girls ambassador program feature post',
        })),
      },
      {
        title: 'Quote of the day',
        images: [
          { src: '/assets/work/quote-of-the-day/image27.webp', alt: 'Quote of the day social content series' },
          { src: '/assets/work/quote-of-the-day/image28.webp', alt: 'Quote of the day social content series' },
        ],
      },
      {
        title: 'International Women\u2019s Day',
        images: [
          { src: '/assets/work/womens-day/image34.webp', alt: 'International Women\u2019s Day social content' },
        ],
        videos: [
          { src: 'https://drive.google.com/file/d/1eNan2lcv3has0lP_MPulPRFx512wTSnYlsp4vy87nlM/view', title: 'IWD Reel 1' },
          { src: 'https://drive.google.com/file/d/10dM6tPQcDjNo-x-J9eqfi3Mcsm3-UmQ7/view', title: 'IWD Reel 2' },
          { src: 'https://drive.google.com/file/d/1r-VR4GYa_Y5VIYzuGyco-M-PHW--L-lJ/view', title: 'IWD Reel 3' },
          { src: 'https://drive.google.com/file/d/1YOdgaPLWpgn-_fHSXdmnw7bhthNBfGOz/view', title: 'IWD Reel 4' },
          { src: '/assets/work/radiant-girls/qa-camp-experience.mp4', title: 'Q&A — camp experience' },
        ],
      },
    ],
  },
  {
    title: 'The Onebite project, Enactus',
    description: 'I designed the Onebite logo from scratch as part of my work with Enactus, including the moodboard, colour palette, and typography spec behind it.',
    category: 'Branding',
    galleries: [
      {
        title: 'Brand exploration',
        images: [
          { src: '/assets/work/enactus-onebite/image97.webp', alt: 'Onebite moodboard' },
          { src: '/assets/work/enactus-onebite/image98.webp', alt: 'Onebite colour palette and logo lockups' },
          { src: '/assets/work/enactus-onebite/image99.webp', alt: 'Onebite typography specification' },
          { src: '/assets/work/enactus-onebite/image100.webp', alt: 'Final Onebite logo mark' },
        ],
      },
    ],
  },
  {
    title: 'Photo and video editing for club content',
    description:
      'I edited photo and video content for club activities in CapCut Pro, producing a moodier dark edit treatment, a brighter light edit treatment, and vertical first cuts for social distribution.',
    category: 'Content',
    galleries: [
      {
        title: 'Edits',
        images: [
          { src: '/assets/work/photo-video-editing/image107.webp', alt: 'Club content edited for social media' },
          { src: '/assets/work/photo-video-editing/image108.webp', alt: 'Club content edited for social media' },
          { src: '/assets/work/photo-video-editing/image109.webp', alt: 'Dark toned photo edit' },
          { src: '/assets/work/photo-video-editing/image110.webp', alt: 'Bright, light toned photo edit' },
          { src: '/assets/work/photo-video-editing/image111.webp', alt: 'Vertical shot edit for social media' },
          { src: '/assets/work/photo-video-editing/image112.webp', alt: 'Vertical shot edit for social media' },
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Homepage proof strip — only verified, countable facts.
// ---------------------------------------------------------------------------

export const proofPoints = [
  { value: '3', label: 'Organizations supported' },
  { value: '8', label: 'Tools & platforms used daily' },
  { value: '3', label: 'Student conferences marketed' },
  { value: '1', label: 'Brand built from zero' },
];

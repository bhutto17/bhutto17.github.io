// Everything a visitor reads, outside of projects and books, lives here.
// DRAFT WORDS: Faizan rewrites these before the site goes live.
// ==words== draws the highlighter. Keep it to 2–3 phrases per block.

export const site = {
  name: 'Faizan Bhutto',
  brand: 'faizan bhutto',
  title: 'Faizan Bhutto · Data, BI and AI engineering',
  description:
    'Faizan Bhutto is a business analyst in Chicago who builds BI people can trust and is learning AI engineering. Projects, notes and the source behind every number.',
  location: 'Chicago, IL',
  email: 'faizan.bhutto29@gmail.com',
  github: 'https://github.com/bhutto17',
  linkedin: 'https://www.linkedin.com/in/faizanbhutto',
  // The "Recommend a book" form sends through Web3Forms (free, 250 a month).
  // Get a key by entering your email at web3forms.com, then paste it here.
  // The key is meant to be public. Left empty, the form opens the visitor's email app instead.
  web3formsKey: '',
};

export const home = {
  hero: "Hi, I'm ==Faizan Bhutto==. I turn messy business data into ==numbers people can trust==, and I'm now building that into ==AI systems==.",
  lede: "Business analyst in Chicago. I work in Power BI, SQL and Python, and I'm learning AI engineering by shipping one project at a time.",
  receiptsHint: 'Dotted numbers open their receipt: the source, the notebook cell and the math.',
};

export const about = {
  intro: "I'm a business analyst with 2.5+ years of experience turning maintenance, finance and operations data into reporting that ==managers, operators and leadership== use.",
  paragraphs: [
    'Focused on AI engineering recently, more projects coming soon.',
  ],
  tools: [
    'Power BI: DAX, Power Query, semantic models, paginated reports',
    'SQL (Oracle) and Python (pandas, scikit-learn)',
    'Power Automate',
    'Claude Code, every day',
  ],
  education: [
    'MS, Data Science (Computational Methods), DePaul University, 2025 · GPA 3.84',
    'BS in Business, Management Information Systems, DePaul University, 2022 · Magna Cum Laude',
  ],
  // href is optional: add one to make the line a link to the credential.
  certifications: [
    {
      text: 'AWS Certified Cloud Practitioner · Dec 2024, valid to Dec 2027',
      href: 'https://www.credly.com/badges/4d973540-6643-47b0-9b47-69c05cba0585/linked_in_profile',
    },
    { text: 'Microsoft PL-300, Power BI Data Analyst · passed Mar 2025, recertifying Dec 2026' },
  ] as { text: string; href?: string }[],
};

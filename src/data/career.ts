/**
 * Résumé data. The home page timeline is drawn from this file only.
 * Dates are 'YYYY-MM'; `end: null` means present. Months are inclusive.
 */

export interface Role {
  id: string;
  company: string;
  title: string;
  location?: string;
  start: string;
  end: string | null;
  kind: 'job' | 'freelance' | 'education' | 'project';
  summary: string;
  highlights: string[];
  stack: string[];
  /** Tools used for only part of the role, as [start, end]; others span the whole role. */
  toolDates?: Record<string, [string, string]>;
  /** slugs in src/content/work */
  work?: string[];
  /** A project's own page on this site. */
  href?: string;
}

export const roles: Role[] = [
  {
    id: 'recharge',
    company: 'Recharge',
    title: 'Frontend Engineer · Tech Lead, Punch Cards',
    location: 'Santa Monica, CA (Remote)',
    start: '2022-02',
    end: '2026-08',
    kind: 'job',
    summary: 'Loyalty, payments, referrals and subscriptions in the merchant portal.',
    highlights: [
      'Led Punch Cards end to end, from architecture through launch, including a drag-and-drop canvas experience builder, milestone/reward engine and activation workflow.',
      'Built and owned Cancellation Prevention in the Customer Portal: retention offers that surface targeted discounts and alternatives at the point of cancellation to reduce churn, with edge cases resolved across pricing, discounts and localization.',
      'Delivered Digital Subscriptions / Entitlements, giving merchants a UI to configure plan-based access to digital products and manage customer entitlements.',
      'Built and scaled the Failed Payment Recovery flow canvas editor, a data-intensive, fault-tolerant system: Klaviyo integration, conditional branching, A/B split testing and recovery-rate dashboards.',
      'Shipped Referrals and Credits & Rewards: reward flows, multi-currency credit settings, live analytics and customer-facing landing pages.',
    ],
    stack: ['TypeScript', 'React', 'Vue', 'Vitest'],
    work: ['punch-cards', 'cancellation-flow', 'referrals'],
  },
  {
    id: 'vejo',
    company: 'Vejo, Inc.',
    title: 'Front End Engineer → Senior',
    location: 'Remote',
    start: '2020-09',
    end: '2022-01',
    kind: 'job',
    summary: 'Flutter web and mobile apps, Shopify sales funnels.',
    highlights: [
      'Updated and optimized the Flutter web app and companion iOS/Android app, shipping new features and improving legacy code and widget performance.',
      'Built custom sales funnels in Liquid with Cart.js; theme schema gave admins control of inventory and buy flows.',
      'Created a master style guide and Liquid/SCSS component library so marketing could run campaigns and A/B tests on their own.',
      'Improved page load scores by more than 50% by removing unused API calls and cleaning up conflicting legacy code.',
    ],
    stack: ['Flutter', 'Shopify', 'Liquid', 'SCSS'],
    work: ['vejo-bundles-headless'],
  },
  {
    id: 'ad-exchange',
    company: 'Ad Exchange Group',
    title: 'Front End Developer → Senior',
    location: 'Irvine, CA',
    start: '2014-11',
    end: '2019-10',
    kind: 'job',
    summary: 'Affiliate performance dashboards, PHP sales funnels and branded Shopify storefronts.',
    highlights: [
      'Promoted from Front End Developer to Senior over 5 years; developed internal React dashboards and led UX/UI design for advertiser-facing tools.',
      'Built a custom Shopify theme for the branded division; clients included Playboy and Bulletproof Coffee.',
      'Managed concurrent projects and supervised junior developers.',
      'Built a reusable PHP component library that cut deployment time; integrated Google Analytics and Optimizely.',
    ],
    stack: ['React', 'AngularJS', 'Shopify', 'Liquid', 'PHP', 'Optimizely'],
    toolDates: { AngularJS: ['2015-01', '2016-12'] },
    work: ['ad-exchange-dashboards'],
  },
  {
    id: 'freelance',
    company: 'Freelance',
    title: 'Front End Developer / Consultant',
    start: '2014-07',
    end: null,
    kind: 'freelance',
    summary: 'E-commerce and marketing sites for small businesses.',
    highlights: [
      'Scope requirements with small-business clients and deliver responsive, mobile-first, SEO-optimized sites on Shopify, Wix, WordPress and Squarespace.',
    ],
    stack: ['Shopify', 'WordPress'],
  },
  {
    id: 'general-assembly',
    company: 'General Assembly',
    title: 'Web Development Immersive',
    location: 'Santa Monica, CA',
    start: '2014-05',
    end: '2014-05',
    kind: 'education',
    summary: '12-week full-time full-stack bootcamp.',
    highlights: [],
    stack: [],
  },
];

/** Side projects, shown as their own group under the roles. */
export const projects: Role[] = [
  {
    id: 'sprig',
    company: 'Sprig',
    title: 'Family organizer · Live on the App Store',
    start: '2026-10',
    end: null,
    kind: 'project',
    summary: 'Family organizer for iPhone, iPad and the web. Designed, built and shipped; Android coming soon.',
    highlights: [
      "Went from first commit to the App Store in six weeks, built around my family's own pain points: weekend planning, kids' routines, dinners. A public demo family lets anyone try it.",
      'Designed for little kids: picture-based routines and big tap targets for ages 2–6, confetti, reward jars and a PIN-locked kid mode.',
      'iCloud and Google Calendar sync, per-event privacy, drive-time "leave by" alerts and a swipeable phone week view.',
      'AI capture: the Claude API turns a flyer photo or spoken note into events, validated with Zod and approved by a parent.',
      'React 19, TypeScript and Capacitor (iOS); Fastify and SQLite on Fly.io with Litestream backups; about 100 test files.',
    ],
    stack: ['React', 'TypeScript', 'Capacitor', 'Fastify', 'SQLite', 'Claude API'],
    href: '/household',
  },
  {
    id: 'paws-and-paths',
    company: 'Paws & Paths',
    title: 'Puzzle game · Live on the App Store',
    start: '2026-11',
    end: null,
    kind: 'project',
    summary: 'Path-drawing puzzle game with cat and dog sides. Live on the App Store; Android coming soon.',
    highlights: [
      'Draw one trail through every tile, passing the numbered stops in order. A puzzle generator and solver prove every level has exactly one solution before it ships.',
      'Daily trails at six levels, from Easy at 5×5 to Top Dog at 10×10, plus a campaign, daily streaks and Team Dog or Team Cat.',
      'Bonus rounds that earn points to level up: Trail Dash, where you beat the clock to finish 4 trails in a row, and Hide & Seek, where the numbered stops hide after a beat and you feel your way through or remember where they were.',
      'Weekly leagues on Supabase: Edge Functions check and score every game, and players move up or down from Footpath to Meadow to Woodland and beyond.',
    ],
    stack: ['TypeScript', 'React Native', 'Expo', 'Supabase'],
    href: '/paws-and-paths',
  },
];

/** Tools shown on the "stack over time" rows, in display order. */
export const stackRows = ['TypeScript', 'React', 'Vue', 'Flutter', 'AngularJS', 'Liquid', 'PHP'];

export const skills: Record<string, string[]> = {
  Frontend: ['TypeScript', 'React', 'JavaScript', 'Remix', 'Next.js', 'Vue', 'Tailwind', 'HTML5', 'CSS3/SCSS', 'REST', 'GraphQL'],
  Design: ['UX/UI design', 'Design systems', 'Component libraries', 'Storybook', 'Accessibility (WCAG)', 'Prototyping'],
  'Quality & tooling': ['Vitest', 'Jest', 'Core Web Vitals', 'CI/CD (GitHub Actions)', 'A/B testing', 'Turborepo', 'Claude API', 'Claude Code'],
  Platforms: ['Shopify', 'Liquid', 'Node.js (Fastify)', 'SQLite', 'Capacitor (iOS)', 'Flutter', 'PHP', 'Ruby on Rails', 'Python'],
};

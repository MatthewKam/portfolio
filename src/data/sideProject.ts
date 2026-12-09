/**
 * The side projects, listed after the case studies in every view.
 *
 * Sprig's page is pages/household.astro. It keeps the "household" slug from its
 * working title so stamps already on visitors' rewards cards still count; on
 * the card it's worth two stamps. Paws & Paths has its own page but no stamp.
 */
export const sideProject = {
  slug: 'household',
  href: '/household',
  title: 'Sprig',
  company: 'Tayno Labs',
  years: '2026–',
  status: 'Live',
  url: 'https://sprig-family.com/',
  summary: 'A family calendar app with kids’ tasks, stars and reward jars. Live on the web and the App Store for iPhone, iPad and Mac.',
};

export const pawsAndPaths = {
  slug: 'paws-and-paths',
  href: '/paws-and-paths',
  title: 'Paws & Paths',
  company: 'Tayno Labs',
  years: '2026',
  status: 'In App Store review',
  url: 'https://tayno-labs.com/',
  summary: 'A cozy trail puzzle game for iOS and Android, Team Cat vs Team Dog, with daily puzzles and weekly leagues. In App Store review.',
};

export const sideProjects = [sideProject, pawsAndPaths];

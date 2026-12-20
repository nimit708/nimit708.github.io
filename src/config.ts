// Everything personal about the site lives here, so you rarely need to touch the pages.
export const SITE = {
  name: 'Nimit Sharma',
  title: 'Nimit Sharma · DevOps Engineer',
  headline: 'DevOps for what’s next: GenAI, quantum, and AWS in between',
  description:
    'Nimit Sharma is an AVP-level DevOps engineer in the UK, writing about AWS platform engineering, CI/CD, resilience and GenAI for operations.',
  location: 'Salford, UK',
  email: 'sharmanimit18@outlook.com',
  linkedin: 'https://www.linkedin.com/in/nimitsharma708',
  github: 'https://github.com/nimit708',
};

// Ads. Once Google AdSense approves the site, paste your publisher ID here
// (it looks like 'ca-pub-1234567890123456') and the slot IDs AdSense gives you.
export const ADS = {
  adsenseClient: '',
  slots: { inArticle: '', sidebar: '' },
  // Shows a dashed "Ad space" box where ads will go while adsenseClient is empty.
  // Set to false before going live if you are not running ads yet.
  showPlaceholders: false,
};

// Likes and comments on blog posts, powered by giscus (GitHub Discussions).
// Fill in categoryId from https://giscus.app once Discussions and the giscus app are set up.
export const COMMENTS = {
  repo: 'nimit708/nimit708.github.io',
  repoId: 'R_kgDOWVTUnA',
  category: 'Announcements',
  categoryId: '', // e.g. 'DIC_kwDO...' — comments stay hidden until this is set
};

// Weekly newsletter, powered by Buttondown. Put your Buttondown username here
// once the account exists — the signup form stays hidden until then.
export const NEWSLETTER = {
  buttondownUsername: 'nimitsharma',
};

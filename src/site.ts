// Site settings: metadata, homepage profile, menu and social links.

export const SITE = {
  url: 'https://vishruth.dev',
  title: 'Vishruth Devan',
  description: "Vishruth's personal website",
  author: 'Vishruth Devan',
  keywords: ['Blog', 'Portfolio', 'PaperMod'],
  googleAnalyticsId: 'G-B286V2NHY6',
  label: 'home',
};

export const PROFILE = {
  title: 'vishruth devan',
  subtitle: 'software engineer',
  image: '/images/profile.jpg',
  imageTitle: 'Vishruth Devan',
  imageSize: 180,
};

export const MENU: { name: string; url: string }[] = [
  { name: 'about', url: '/about/' },
  { name: 'education', url: '/education/' },
  { name: 'experience', url: '/experience/' },
  { name: 'posts', url: '/posts/' },
  { name: 'exposures', url: '/exposures/' },
  {
    name: 'resume',
    url: 'https://drive.google.com/file/d/1OP_N_S2l5pUGqzloqg_aEG5Qiazjjldk/view?usp=sharing',
  },
];

export type SocialName = 'github' | 'twitter' | 'linkedin' | 'instagram' | 'email';

export const SOCIALS: { name: SocialName; url: string }[] = [
  { name: 'github', url: 'https://github.com/vishruthdevan/' },
  { name: 'twitter', url: 'https://twitter.com/vishruthdevan/' },
  { name: 'linkedin', url: 'https://www.linkedin.com/in/vishruthdevan/' },
  { name: 'instagram', url: 'https://www.instagram.com/vishruth.devan/' },
  { name: 'email', url: 'mailto:vishruthdevan@gmail.com' },
];

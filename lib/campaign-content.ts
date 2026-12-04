import { campaign, usd } from './campaign';

export const ministry = 'https://bibledavids.org';
export const campaignTitle = campaign.title;

type HeroImage = {
  src: `/media/${string}`;
  width: number;
  height: number;
  focalPosition: string;
  overlayOpacity: number;
  variants?: { src: `/media/${string}`; width: number }[];
};

export const campaignHero: {
  alt: string;
  desktop: HeroImage;
  mobile: HeroImage;
} = {
  alt: 'A congregation gathered for worship at a Bible Davids Ministries event',
  desktop: {
    src: '/media/Preacher_Under_Blue_Lights-2.png',
    variants: [
      { src: '/media/preacher-under-blue-lights-1024.webp', width: 1024 },
      { src: '/media/preacher-under-blue-lights-1672.webp', width: 1672 },
    ],
    width: 1672,
    height: 941,
    focalPosition: 'center 45%',
    overlayOpacity: 0.7,
  },
  mobile: {
    src: '/media/campaign-worship-mobile.webp',
    variants: [{ src: '/media/campaign-worship-mobile-430.webp', width: 430 }],
    width: 860,
    height: 1032,
    focalPosition: 'center 49%',
    overlayOpacity: 0.77,
  },
};
export const approvedCampaignUrl: string | undefined = undefined;
export const ministryLinks = {
  contact: ministry + '/contact/',
  founder: ministry + '/apostle-bible-davids/',
  prayer: ministry + '/prayer-request/',
  events: ministry + '/events/',
  stories: ministry + '/miracle/',
  privacy: ministry + '/privacy/',
};
export const socials = [
  ['Facebook', 'https://www.facebook.com/bibledavids'],
  ['Instagram', 'https://www.instagram.com/iambibledavids'],
  ['YouTube', 'https://www.youtube.com/@BibleDavids'],
] as const;

type Photograph = { src: string; alt: string };
type Initiative = {
  title: string;
  text: string;
  link?: string;
  label?: string;
  photo?: Photograph;
};
export const initiatives: Initiative[] = [
  {
    title: 'Evangelism',
    text: 'Taking the Gospel to cities and nations through ministry encounters and evangelistic gatherings.',
    link: ministryLinks.events,
    label: 'Explore ministry gatherings',
    photo: {
      src: '/media/gathered-worship.webp',
      alt: 'Worshippers at a Bible Davids Ministries gathering',
    },
  },
  {
    title: 'Feed the Nations',
    text: 'Demonstrating the love of Jesus through humanitarian outreach and practical compassion.',
    link: ministry + '/feed-the-nations/',
    label: 'Explore Feed the Nations',
    photo: {
      src: '/media/feed-the-nations.webp',
      alt: 'Volunteers distributing food through Feed the Nations',
    },
  },
  {
    title: 'Supernatural Television',
    text: 'Reaching people beyond geographical boundaries through broadcasting and digital media.',
    link: ministry + '/tv/',
    label: 'See the broadcast schedule',
    photo: {
      src: '/media/supernatural-television.webp',
      alt: 'A ministry gathering featured by Supernatural Television',
    },
  },
  {
    title: 'Discipleship and Digital Ministry',
    text: 'Strengthening believers through Hotspot communities, ministry resources and ongoing application development.',
    link: 'https://supernaturalnation.com/slc-locations/',
    label: 'Find a Hotspot',
    photo: {
      src: '/media/ministry-discipleship.webp',
      alt: 'People reading from open Bibles at a ministry gathering',
    },
  },
];

export const roadmap = [
  {
    title: 'Strengthen the foundation',
    text: 'Equip ministry teams and prepare the production, technology and operational resources they need.',
  },
  {
    title: 'Expand the ministry’s reach',
    text: 'Extend Gospel teaching through broadcasts, digital resources and evangelistic outreach.',
  },
  {
    title: 'Reach and disciple people',
    text: 'Connect Gospel encounters with prayer, biblical teaching and local discipleship.',
  },
  {
    title: 'Report impact and sustain the mission',
    text: 'Review ministry activity and finances, share verified updates and plan for continued discipleship.',
  },
];

type FundingArea = { title: string; detail: string; approvedBudget?: string };
export const funding: FundingArea[] = [
  {
    title: 'Media and broadcasting',
    detail: 'Production and distribution of Gospel teaching.',
  },
  {
    title: 'Digital ministry and application development',
    detail: 'Tools for teaching, ministry engagement and discipleship.',
  },
  {
    title: 'Evangelism and outreach',
    detail: 'Practical resources for Gospel gatherings and compassionate care.',
  },
  {
    title: 'Discipleship',
    detail: 'Resources for follow-up and growth in Scripture.',
  },
  {
    title: 'Ministry operations',
    detail: 'People, coordination and infrastructure that support the work.',
  },
];

type Testimony = {
  name: string;
  text: string;
  video?: string;
  photograph?: Photograph;
};
export const approvedTestimonies: Testimony[] = [];

export const questions = [
  [
    `What will the ${usd(campaign.goalCents)} goal support?`,
    'The mission seed would strengthen Bible Davids Ministries’ capacity for outreach, media, technology, discipleship and ministry operations in 2027.',
  ],
  [
    'Can I give now or give anonymously?',
    'The checkout is a demonstration. It takes no payments and lets you preview whether to show your name, amount or gift time in public activity.',
  ],
  [
    'How will campaign progress be reported?',
    'Verified reporting will count confirmed campaign gifts and account for refunds and reversals. Public gift details depend on donor consent. Demonstration figures are fictional.',
  ],
  [
    'Can I participate without giving?',
    'Yes. Pray for the mission or share the ministry’s official website with someone.',
  ],
  [
    'How can I verify the campaign?',
    'Contact Bible Davids Ministries through bibledavids.org to confirm the proposed campaign and approved ways to participate.',
  ],
] as const;

export const givingTiers = [
  {
    name: 'Bronze',
    identifier: 'bronze',
    minimumDollars: 1000,
    maximumDollars: 4999,
  },
  {
    name: 'Silver',
    identifier: 'silver',
    minimumDollars: 5000,
    maximumDollars: 9999,
  },
  {
    name: 'Gold',
    identifier: 'gold',
    minimumDollars: 10000,
    maximumDollars: 24999,
  },
  { name: 'Platinum', identifier: 'platinum', minimumDollars: 25000 },
] satisfies {
  name: string;
  identifier: string;
  minimumDollars: number;
  maximumDollars?: number;
}[];

type AppreciationGift = {
  id: string;
  title: string;
  description: string;
  minimumCents?: number;
  eligibilityNote?: string;
  photo?: Photograph & { width: number; height: number };
  approved: boolean;
  available: boolean;
  shippingNote?: string;
};

export const appreciationGifts: AppreciationGift[] = [
  {
    id: '4d-box',
    title: 'The 4D Ministry Gift Box',
    description:
      'A specially curated collection of ministry books and resources covering deliverance, discipleship, destiny and dominion, designed to encourage and strengthen your walk with God.',
    minimumCents: 100000,
    approved: false,
    available: false,
    photo: {
      src: '/media/appreciation-4d-gift-box.webp',
      alt: 'A box containing books and ministry resources on deliverance, discipleship, destiny and dominion',
      width: 1844,
      height: 650,
    },
  },
  {
    id: 'personalised-pillow',
    title: 'Your Personalised Keepsake',
    description:
      'A customised pillow prepared as a heartfelt expression of gratitude for standing with Bible Davids Ministries and its vision.',
    approved: false,
    available: false,
    photo: {
      src: '/media/gift-box-2.png',
      alt: 'Two personalised pillows, one with a portrait and one with a ministry thank-you message',
      width: 1383,
      height: 1203,
    },
  },
];

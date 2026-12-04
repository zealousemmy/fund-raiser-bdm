import type { Metadata } from 'next';
import { campaign, usd } from '../lib/campaign';
import { campaignHero, campaignTitle } from '../lib/campaign-content';
import './globals.css';

const title = `${campaignTitle} | Bible Davids Ministries`;
const description = `Bible Davids Ministries aims to take the Gospel of Jesus Christ to one million souls in 2027. The campaign goal is ${usd(campaign.goalCents)} ${campaign.currency}.`;

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : `http://127.0.0.1:${process.env.PORT ?? '3000'}`),
  robots: { index: false, follow: false },
  openGraph: { title, description, type: 'website', images: [{ url: campaignHero.desktop.src, width: campaignHero.desktop.width, height: campaignHero.desktop.height, alt: campaignHero.alt }] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}

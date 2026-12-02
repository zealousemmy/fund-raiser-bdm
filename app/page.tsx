import { readCampaignConfig } from '../lib/campaign-config';
import GivingForm from '../components/giving-form';
import InitiativeCarousel from '../components/initiative-carousel';
import Navigation from '../components/navigation';
import Progress from '../components/progress';
import { campaign } from '../lib/campaign';

const ministry = 'https://bibledavids.org';
const initiatives = [
  { title: 'Feed the Nations', body: 'Food outreach and practical care for families and communities.', href: ministry + '/feed-the-nations/', image: ministry + '/wp-content/uploads/2023/09/feedthenation.webp', alt: 'Feed the Nations outreach' },
  { title: 'Supernatural Television', body: 'Biblical teaching and ministry programming for audiences around the world.', href: ministry + '/tv/', image: '/media/ministry-teaching.webp', alt: 'Apostle Bible Davids reading on stage at a ministry gathering' },
  { title: 'Hotspot discipleship', body: 'Equipping believers to disciple others in their homes and communities.', href: 'https://supernaturalnation.com/slc-locations/' },
  { title: 'Hotspot App', body: 'Support app development for the Hotspot discipleship movement.' },
  { title: 'BDM ministry application', body: 'Help develop digital tools for staying connected to the ministry.' },
  { title: 'Global outreach', body: 'Bring the Gospel to people, cities and nations through ministry gatherings.', href: ministry + '/events/', image: '/media/gathered-worship.webp', alt: 'A congregation gathered in worship at a BDM event' },
  { title: 'Ministry operations', body: 'Sustain the people, resources and infrastructure that make the work possible.', image: '/media/ministry-event.webp', alt: 'A wide view of the stage and congregation at a BDM event' },
];

const publishedPraiseReports = [
  { title: 'Daniel Duong', body: 'Ministry praise report', href: 'https://sli.bibledavids.org/programs/leader-shift/#:~:text=DANIEL%20DUONG' },
  { title: 'Debra Live', body: 'Ministry praise report', href: 'https://sli.bibledavids.org/programs/leader-shift/#:~:text=Debra%20Liva' },
  { title: 'Kenneth Jackson', body: 'Ministry praise report', href: 'https://sli.bibledavids.org/programs/leader-shift/#:~:text=Kenneth%20Jackson' },
];

const questions = [
  ['What does this campaign support?', 'The $50,000 USD campaign supports outreach, broadcasting, discipleship, app development, digital infrastructure and ongoing ministry operations.'],
  ['Can I give through this site today?', 'Campaign checkout is in preview. Reach out to Bible Davids Ministries for questions about campaign giving.'],
  ['Which contributions count toward the campaign?', 'The campaign will count confirmed USD gifts attributed to this fundraiser. Refunds and reversals reduce the total.'],
  ['Can I give anonymously?', 'Public activity is opt-in. The checkout preview shows separate choices for displaying your name, amount and gift time.'],
];

const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/bibledavids', icon: <path d="M14 21v-8h3l.5-3H14V8c0-.9.3-1.5 1.6-1.5H18V4a19 19 0 0 0-2.4-.2C13 3.8 11 5.3 11 8v2H8v3h3v8z" fill="currentColor" stroke="none" /> },
  { label: 'Instagram', href: 'https://www.instagram.com/iambibledavids', icon: <><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" /></> },
  { label: 'YouTube', href: 'https://www.youtube.com/@BibleDavids', icon: <><rect x="3" y="6" width="18" height="12" rx="3" /><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" /></> },
];

export const dynamic = 'force-dynamic';

export default function Home() {
  const campaignUrl = encodeURIComponent('https://give.bibledavids.org/');
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Navigation />
    <main id="main">
      <section className="hero" aria-labelledby="campaign-title">
        <picture>
          <source media="(max-width: 700px)" srcSet="/media/campaign-hero-mobile.webp" />
          <img src="/media/campaign-hero.webp" alt="" fetchPriority="high" width="1920" height="1280" />
        </picture>
        <div className="shell hero-inner">
          <div className="hero-content">
            <p className="eyebrow">The $50,000 fundraising campaign</p>
            <h1 id="campaign-title">Advance the Mission.<br /><em>Impact the Nations.</em></h1>
            <p className="hero-lede">Help Bible Davids Ministries carry the Gospel further through outreach, biblical teaching and discipleship.</p>
            <GivingForm demo={readCampaignConfig().mode === 'demo'} />
          </div>
        </div>
      </section>

      <Progress>
        <section className="story shell" id="mission" aria-labelledby="mission-title">
          <figure><img src="/media/ministry-prayer.webp" loading="lazy" width="950" height="830" alt="Apostle Bible Davids praying with people at a ministry gathering" /></figure>
          <div className="story-copy">
            <p className="eyebrow">The mission</p>
            <h2 id="mission-title">Take the Gospel further.</h2>
            <p>Bible Davids Ministries brings the Gospel to people, cities and nations through ministry gatherings, biblical teaching, discipleship and compassionate outreach.</p>
            <p>This campaign helps sustain that work. Your support makes room for the people, production and digital tools that carry teaching beyond an event and into homes and communities.</p>
            <a className="text-link" href={ministry + '/our-story/'}>Discover our story <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <InitiativeCarousel initiatives={initiatives} />
      </Progress>

      <InitiativeCarousel initiatives={publishedPraiseReports} testimonies />

      <section className="invitation shell">
        <div className="invitation-copy"><p className="eyebrow">Stand with the vision</p><h2>Help sustain the work.</h2><p>Television carries biblical teaching across borders. Hotspot helps believers grow together close to home. Outreach meets practical needs, and the work behind the scenes helps each ministry continue.</p><a className="button" href="#give">Give now <span aria-hidden="true">↗</span></a></div>
        <img src="/media/bdm-gathering.jpg" alt="Apostle Bible Davids ministering to a congregation" loading="lazy" width="1536" height="1023" />
      </section>
      <section className="faq shell" id="faq">
        <h2>Giving FAQs</h2>
        <div>{questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>
    </main>
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div><a className="brand" href={ministry}>Bible Davids <span>Ministries</span></a><p>Revealing Jesus Christ and demonstrating the power of the Holy Spirit to people, cities and nations.</p>
            <div className="socials">{socials.map(({ label, href, icon }) => <a key={label} href={href} aria-label={label}><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">{icon}</svg></a>)}</div>
          </div>
          <nav aria-label="Footer campaign"><h2>Campaign</h2><a href="#mission">The Mission</a><a href="#impact">Our Impact</a><a href="#progress">Campaign Progress</a><a href="#faq">Giving FAQs</a><a href="/live">Live display</a></nav>
          <div className="footer-links"><h2>Connect</h2><a href={ministry}>Ministry website ↗</a><a href="mailto:contact@bibledavids.org">contact@bibledavids.org</a><a href={ministry + '/privacy/'}>Ministry privacy policy ↗</a><a href="/privacy">Campaign privacy</a></div>
          <div className="footer-links"><h2>Share the campaign</h2><a href={`https://www.facebook.com/sharer/sharer.php?u=${campaignUrl}`}>Facebook</a><a href={`https://wa.me/?text=${encodeURIComponent(campaign.title)}%20${campaignUrl}`}>WhatsApp</a><a href={`mailto:?subject=${encodeURIComponent(campaign.title)}&body=${campaignUrl}`}>Email</a></div>
        </div>
        <div className="footer-bottom">© {new Date().getUTCFullYear()} Bible Davids Ministries</div>
      </div>
    </footer>
  </>;
}

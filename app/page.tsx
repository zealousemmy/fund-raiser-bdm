import { getImageProps } from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { parseUsdAmount } from '../lib/amount';
import { usd } from '../lib/campaign';
import { readCampaignConfig } from '../lib/campaign-config';
import {
  appreciationGifts,
  approvedCampaignUrl,
  campaignHero,
  campaignTitle,
  givingTiers,
  initiatives,
  ministry,
  ministryLinks,
  questions,
  socials,
} from '../lib/campaign-content';
import GivingForm from '../components/giving-form';
import MinistryBrand from '../components/ministry-brand';
import Navigation from '../components/navigation';
import Progress from '../components/progress';
import Testimonies from '../components/testimonies';

export const dynamic = 'force-dynamic';

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ amount?: string | string[] }>;
}) {
  const demo = readCampaignConfig().mode === 'demo';
  const { amount } = await searchParams;
  const initialAmount =
    typeof amount === 'string' ? parseUsdAmount(amount) : null;
  const shareUrl = encodeURIComponent(approvedCampaignUrl ?? ministry);
  const shareText = encodeURIComponent(
    approvedCampaignUrl
      ? `Discover ${campaignTitle} from Bible Davids Ministries.`
      : 'Discover Bible Davids Ministries and its vision to share the Gospel of Jesus Christ.',
  );

  const { alt, desktop, mobile } = campaignHero;
  const desktopImage = getImageProps({
    src: desktop.src,
    width: desktop.width,
    height: desktop.height,
    alt,
    sizes: '100vw',
    fetchPriority: 'high',
    unoptimized: true,
  }).props;
  const desktopSources = desktop.variants
    ?.map(({ src, width }) => `${src} ${width}w`)
    .join(', ');
  const mobileSources = [
    ...(mobile.variants ?? []),
    { src: mobile.src, width: mobile.width },
  ].map(({ src, width }) => `${src} ${width}w`).join(', ');
  const heroStyle = {
    '--hero-desktop-focus': desktop.focalPosition,
    '--hero-mobile-focus': mobile.focalPosition,
    '--hero-desktop-opacity': desktop.overlayOpacity,
    '--hero-mobile-opacity': mobile.overlayOpacity,
  } as CSSProperties;

  return (
    <>
      <a className='skip' href='#main'>
        Skip to content
      </a>
      <Navigation />
      <main id='main'>
        <section
          className='campaign-hero'
          aria-labelledby='campaign-title'
          style={heroStyle}>
          <picture className='hero-image'>
            <source
              media='(max-width: 760px)'
              srcSet={mobileSources}
              sizes='100vw'
            />
            <img
              {...desktopImage}
              srcSet={desktopSources}
              sizes={desktopSources ? '100vw' : undefined}
              loading='eager'
            />
          </picture>
          <div className='shell campaign-hero-layout'>
            <div className='campaign-hero-copy'>
              <h1 id='campaign-title'>
                <span>2027</span> 1 Million Souls
              </h1>
              <p className='campaign-intro'>
                Together, let us take the Gospel of Jesus Christ to one million
                souls.
              </p>
              <a className='button campaign-hero-action' href='#give'>
                Give Towards the Mission
              </a>
            </div>
          </div>
        </section>

        <section className='story shell campaign-vision' id='vision'>
          <figure className='vision-portrait'>
            <img
              src='/media/vision-portrait.webp'
              alt='Portrait of both Bible Davids Ministries leaders'
              width={1272}
              height={1350}
              loading='lazy'
            />
          </figure>
          <div className='story-copy'>
            <p className='eyebrow'>The vision</p>
            <h2>
              One million souls.
              <br />
              One eternal purpose.
            </h2>
            <p>
              In 2027, Bible Davids Ministries is pursuing a vision to take the
              Gospel of Jesus Christ to one million souls through evangelism,
              supernatural ministry encounters, media, discipleship and
              compassionate outreach.
            </p>
            <p>
              Through your partnership, we can strengthen the resources and
              capacity needed to pursue this mission.
            </p>
            <figure className='vision-scripture'>
              <blockquote>
                “Go ye into all the world, and preach the gospel to every
                creature.”
              </blockquote>
              <figcaption>Mark 16:15 · King James Version</figcaption>
            </figure>
            <a className='text-link' href={ministryLinks.founder}>
              Meet Apostle Bible Davids
            </a>
          </div>
        </section>

        <section className='campaign-strategy' id='strategy'>
          <div className='shell'>
            <div className='section-intro strategy-intro'>
              <h2>How we reach the nations.</h2>
              <p>
                One mission, expressed through evangelism, compassion, media and
                discipleship.
              </p>
            </div>
            <ul className='strategy-list'>
              {initiatives.map(({ title, text, link, photo }) => (
                <li key={title}>
                  {photo && (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width='720'
                      height='540'
                      loading='lazy'
                    />
                  )}
                  <h3>{link ? <a href={link}>{title}</a> : title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Progress
          givingForm={
            <GivingForm
              demo={demo}
              initialAmount={initialAmount}
              key={
                amount === 'custom' ? 'custom' : (initialAmount ?? 'default')
              }
              customOnly={amount === 'custom'}
            />
          }
        />

        <section
          className='shell campaign-tiers'
          id='tiers'
          aria-labelledby='tiers-title'>
          <div className='section-intro'>
            <h2 id='tiers-title'>Choose your giving level.</h2>
            <p>Stand with the vision. Give as you are led.</p>
          </div>
          <ul className='tier-list'>
            {givingTiers.map(
              ({ name, identifier, minimumDollars, maximumDollars }) => {
                const minimum = usd(minimumDollars * 100);
                return (
                  <li key={identifier} className={`tier tier-${identifier}`}>
                    <svg
                      className='tier-emblem'
                      viewBox='0 0 56 56'
                      fill='none'
                      aria-hidden='true'>
                      <path
                        d='M28 4 49 16v24L28 52 7 40V16L28 4Z'
                        stroke='currentColor'
                        strokeWidth='1.3'
                      />
                      <path
                        d='M28 10 44 19v18L28 46 12 37V19L28 10Z'
                        stroke='currentColor'
                        strokeOpacity='.55'
                      />
                      <path
                        d='M28 15c1.8 8.8 4.2 11.2 13 13-8.8 1.8-11.2 4.2-13 13-1.8-8.8-4.2-11.2-13-13 8.8-1.8 11.2-4.2 13-13Z'
                        fill='currentColor'
                      />
                    </svg>
                    <h3>{name}</h3>
                    <p>
                      {minimum}
                      {maximumDollars
                        ? `–${usd(maximumDollars * 100)}`
                        : ' and above'}
                    </p>
                    <Link
                      className='tier-action'
                      prefetch={false}
                      href={`/?amount=${minimumDollars}#give`}
                      aria-label={`Choose ${name} starting at ${minimum}`}>
                      Choose {name}
                    </Link>
                  </li>
                );
              },
            )}
          </ul>
          <div className='tier-footer'>
            <p className='muted'>
              Gifts below $1,000 are welcome. Giving levels are subject to
              ministry approval.
            </p>
            <Link
              className='text-link'
              prefetch={false}
              href='/?amount=custom#custom-amount'>
              Give a custom amount
            </Link>
          </div>
        </section>

        <section
          className='appreciation'
          id='appreciation'
          aria-labelledby='appreciation-title'>
          <div className='shell'>
            <div className='section-intro'>
              <h2 id='appreciation-title'>A gift from our hearts to yours.</h2>
              <p>
                As a heartfelt expression of our gratitude, we have prepared
                special ministry gifts to celebrate your partnership and
                encourage your walk with God.
              </p>
            </div>
            <div className='appreciation-list'>
              {appreciationGifts.map((gift) => (
                <article key={gift.id}>
                  {gift.photo && (
                    <div className={`appreciation-image appreciation-image--${gift.id}`}>
                      <img
                        src={gift.photo.src}
                        alt={gift.photo.alt}
                        width={gift.photo.width}
                        height={gift.photo.height}
                        loading='lazy'
                      />
                    </div>
                  )}
                  <div className='appreciation-copy'>
                    <h3>{gift.title}</h3>
                    <p>{gift.description}</p>
                    {gift.minimumCents !== undefined ? (
                      <p className='appreciation-eligibility'>
                        {gift.approved ? 'Eligibility' : 'Proposed eligibility'}: Gifts of {usd(gift.minimumCents)} or more.
                      </p>
                    ) : gift.eligibilityNote && (
                      <p className='appreciation-eligibility'>{gift.eligibilityNote}</p>
                    )}
                    {gift.approved && gift.shippingNote && (
                      <p>{gift.shippingNote}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <div className='appreciation-signoff'>
              {appreciationGifts.some(gift => !gift.approved) && (
                <p className='muted appreciation-note'>
                  Gift availability, eligibility and fulfilment are subject to
                  ministry approval.
                </p>
              )}
              <p className='appreciation-thanks'>
                Thank you for standing with us as we take the Gospel to the nations.
              </p>
            </div>
          </div>
        </section>

        <Testimonies />

        <section className='closing' id='participate'>
          <img
            src='/media/bdm-gathering.jpg'
            alt='Apostle Bible Davids ministering to a congregation'
            width='1600'
            height='1066'
            loading='lazy'
          />
          <div className='shell closing-inner'>
            <h2>Together, we can reach one million souls.</h2>
            <a className='button' href='#give'>
              Give Towards the Mission
            </a>
            <div className='closing-links'>
              <a className='text-link' href={ministryLinks.prayer}>
                Pray with the ministry
              </a>
              <a
                className='text-link'
                href={`https://wa.me/?text=${shareText}%20${shareUrl}`}>
                {approvedCampaignUrl
                  ? 'Share the campaign'
                  : 'Share the ministry'}
              </a>
            </div>
          </div>
        </section>

        <section className='faq shell campaign-faq' id='faq'>
          <div>
            <h2>Giving FAQs</h2>
            <p>
              Questions about the campaign?{' '}
              <a className='text-link' href={ministryLinks.contact}>
                Contact the ministry
              </a>
              .
            </p>
          </div>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className='site-footer'>
        <div className='shell'>
          <div className='footer-grid'>
            <div>
              <MinistryBrand />
              <p>
                Revealing Jesus Christ and demonstrating the power of the Holy
                Spirit to people, cities and nations.
              </p>
            </div>
            <nav aria-label='Footer campaign'>
              <h2>Campaign</h2>
              <a href='#vision'>The Vision</a>
              <a href='#strategy'>Our Strategy</a>
              <a href='#progress'>Campaign Progress</a>
              <a href='#faq'>Giving FAQs</a>
            </nav>
            <div className='footer-links'>
              <h2>Ministry</h2>
              <a href={ministry}>Official website</a>
              <a href={ministryLinks.contact}>Contact</a>
              <a href='mailto:contact@bibledavids.org'>
                contact@bibledavids.org
              </a>
              <a href={ministryLinks.privacy}>Ministry privacy policy</a>
              <a href='/privacy'>Campaign privacy</a>
            </div>
            <div className='footer-links'>
              <h2>Follow the ministry</h2>
              {socials.map(([label, href]) => (
                <a key={label} href={href}>
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div className='footer-bottom'>
            © {new Date().getUTCFullYear()} Bible Davids Ministries
          </div>
        </div>
      </footer>
    </>
  );
}

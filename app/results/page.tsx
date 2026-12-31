import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getYears, type Year } from '@/lib/results';
import { raceTitle } from '@/lib/race-meta';
import {
  SITE_NAME,
  getSiteUrl,
  resolvePublicRaceImage,
  serializeJsonLd,
} from '@/lib/seo';

const title = 'Race Results';
const description =
  'Browse official SPORTident and SiTiming chip-timed race results across trail runs, MTB enduros, and multi-stage events in Nepal.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/results',
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: '/results',
    type: 'website',
    images: [
      {
        url: '/races/default.jpg',
        width: 1264,
        height: 848,
        alt: 'Clockwork Trails official race results in Nepal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | ${SITE_NAME}`,
    description,
    images: ['/races/default.jpg'],
  },
};

function encodeRacePath(racePath: string): string {
  return racePath.split('/').map(encodeURIComponent).join('/');
}

async function ResultsList() {
  let years: Year[];
  try {
    years = await getYears();
  } catch {
    return (
      <div className="rounded-2xl border border-primary-100 bg-white p-8 text-center shadow-xs">
        <p className="text-base font-medium text-primary-900">
          Results are temporarily unavailable.
        </p>
        <p className="mt-1 text-sm text-[#3b6572]">
          Please refresh in a moment to view the latest race timings.
        </p>
      </div>
    );
  }

  if (years.length === 0) {
    return (
      <div className="rounded-2xl border border-primary-100 bg-white p-8 text-center shadow-xs">
        <p className="text-base font-medium text-primary-900">No race results published yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {years.map((y) => (
        <section key={y.year}>
          <div className="mb-6 flex items-baseline justify-between border-b border-primary-100 pb-3">
            <h2 className="text-2xl font-bold tracking-tight text-primary-900 sm:text-3xl">
              {y.year}
            </h2>
            <span className="text-sm font-medium text-[#3b6572]">
              {y.races.length} {y.races.length === 1 ? 'event' : 'events'}
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {y.races.map((r) => {
              const title = raceTitle(r.path, r.name);
              const imgSrc = resolvePublicRaceImage(r.path);
              const formattedDate = new Date(r.modified * 1000).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              });

              return (
                <div
                  key={r.path}
                  className="race-card group flex flex-col overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-md"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-primary-50">
                    <Image
                      src={imgSrc}
                      alt={title}
                      width={600}
                      height={340}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-lg font-bold text-primary-900">{title}</h3>
                      <p className="mt-1 text-sm text-[#3b6572]">{formattedDate}</p>
                    </div>
                    <div className="mt-5">
                      <Link
                        href={`/results/${encodeRacePath(r.path)}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-800"
                      >
                        View details
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

function ResultsSkeleton() {
  return (
    <div className="space-y-8">
      <div className="h-8 w-28 animate-pulse rounded-lg bg-primary-100" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-xs"
          >
            <div className="aspect-[16/9] w-full animate-pulse bg-primary-50" />
            <div className="space-y-3 p-5">
              <div className="h-5 w-2/3 animate-pulse rounded bg-primary-100" />
              <div className="h-4 w-1/3 animate-pulse rounded bg-primary-50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ResultsPage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/results#webpage`,
        url: `${siteUrl}/results`,
        name: `${title} | ${SITE_NAME}`,
        description,
        isPartOf: { '@id': `${siteUrl}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Race Results',
            item: `${siteUrl}/results`,
          },
        ],
      },
    ],
  };

  return (
    <main className="flex-1 bg-[#f6fbfc]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-10 md:pb-24 md:pt-36">
        <header className="mb-10">
          <span className="inline-block rounded-full border border-primary-200 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary-600">
            Official Timing
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-primary-900 sm:text-4xl lg:text-5xl">
            Race Results
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#3b6572] sm:text-lg">
            Browse official chip-timed results across trail runs, mountain bike enduros, and
            multi-stage events across Nepal.
          </p>
        </header>

        <Suspense fallback={<ResultsSkeleton />}>
          <ResultsList />
        </Suspense>
      </div>
    </main>
  );
}

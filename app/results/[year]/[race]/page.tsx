import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getRace, getRaceData, fileLabel, defaultFile } from '@/lib/results';
import { raceTitle } from '@/lib/race-meta';
import {
  SITE_NAME,
  getSiteUrl,
  resolvePublicRaceImage,
  serializeJsonLd,
} from '@/lib/seo';
import { ResultsViewer } from '@/components/results/results-viewer';

type RacePageProps = {
  params: Promise<{ year: string; race: string }>;
  searchParams: Promise<{ file?: string }>;
};

export async function generateMetadata({
  params,
}: Pick<RacePageProps, 'params'>): Promise<Metadata> {
  const { year, race: rawName } = await params;
  const decodedName = decodeURIComponent(rawName);
  const race = await getRace(year, decodedName);

  if (!race) {
    return {
      title: 'Race Results Not Found',
      robots: { index: false, follow: false },
    };
  }

  const title = raceTitle(race.path, race.name);
  const pageTitle = `${title} (${year}) Results`;
  const description = `Official SPORTident and SiTiming chip-timed results, category standings, and split times for ${title} (${year}) timed by ${SITE_NAME}.`;
  const canonicalPath = `/results/${encodeURIComponent(year)}/${encodeURIComponent(race.name)}`;
  const ogImage = resolvePublicRaceImage(race.path);

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${pageTitle} | ${SITE_NAME}`,
      description,
      url: canonicalPath,
      type: 'website',
      images: [
        {
          url: ogImage,
          alt: `${title} (${year}) race results`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${pageTitle} | ${SITE_NAME}`,
      description,
      images: [ogImage],
    },
  };
}

async function RaceContent({ params, searchParams }: RacePageProps) {
  const { year, race: name } = await params;
  const { file } = await searchParams;

  const race = await getRace(year, decodeURIComponent(name));
  if (!race) notFound();

  const current = race.files.some((f) => f.file === file) ? file! : defaultFile(race);
  const title = raceTitle(race.path, race.name);
  const data = current
    ? await getRaceData(race, current)
    : {
        eventName: title,
        submenuLinks: [],
        detailToggles: [],
        menuGroups: [],
        tables: [],
        error: 'No result files available.',
      };

  const siteUrl = getSiteUrl();
  const raceUrl = `${siteUrl}/results/${encodeURIComponent(year)}/${encodeURIComponent(race.name)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SportsEvent',
        name: `${title} ${year}`,
        url: raceUrl,
        ...(data.eventDate ? { startDate: data.eventDate } : {}),
        location: {
          '@type': 'Place',
          name: 'Nepal',
          address: {
            '@type': 'PostalAddress',
            addressCountry: 'NP',
          },
        },
        organizer: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: siteUrl,
        },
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
          {
            '@type': 'ListItem',
            position: 3,
            name: title,
            item: raceUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className="mb-6">
        <Link
          href="/results"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 transition-colors hover:text-primary-800"
        >
          ← All results
        </Link>
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-primary-900 sm:text-4xl">
            {title}
          </h1>
          <span className="text-sm font-medium text-[#3b6572]">{year}</span>
        </div>
      </div>

      {race.files.length > 1 && (
        <nav
          aria-label="Result categories"
          className="mb-6 flex flex-wrap gap-2"
        >
          {race.files.map((f) => {
            const active = f.file === current;
            return (
              <Link
                key={f.file}
                href={`?file=${encodeURIComponent(f.file)}`}
                className={
                  active
                    ? 'rounded-full bg-primary-500 px-4 py-1.5 text-sm font-bold text-white shadow-xs'
                    : 'rounded-full border border-primary-200 bg-white px-4 py-1.5 text-sm font-medium text-primary-900 transition-colors hover:border-primary-400 hover:bg-primary-50'
                }
              >
                {fileLabel(f.file)}
              </Link>
            );
          })}
        </nav>
      )}

      <ResultsViewer key={current ?? 'empty'} data={data} />
    </>
  );
}

function RaceSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-4 w-24 animate-pulse rounded bg-primary-100" />
      <div className="h-10 w-64 animate-pulse rounded-lg bg-primary-100" />
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-8 w-24 animate-pulse rounded-full bg-primary-100" />
        ))}
      </div>
      <div className="h-96 w-full animate-pulse rounded-2xl border border-primary-100 bg-white" />
    </div>
  );
}

export default function RacePage({ params, searchParams }: RacePageProps) {
  return (
    <main className="flex-1 bg-[#f6fbfc]">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-10 md:pb-24 md:pt-36">
        <Suspense fallback={<RaceSkeleton />}>
          <RaceContent params={params} searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

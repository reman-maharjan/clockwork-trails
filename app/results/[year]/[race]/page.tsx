import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getRace, getRaceContent, fileLabel, defaultFile } from '@/lib/results';
import { raceTitle } from '@/lib/race-meta';

async function RaceContent({
  params,
  searchParams,
}: {
  params: Promise<{ year: string; race: string }>;
  searchParams: Promise<{ file?: string }>;
}) {
  const { year, race: name } = await params;
  const { file } = await searchParams;

  const race = await getRace(year, decodeURIComponent(name));
  if (!race) notFound();

  const current = race.files.some((f) => f.file === file) ? file! : defaultFile(race);
  const { styles, links, body } = current
    ? await getRaceContent(race, current)
    : { styles: '', links: '', body: '<p>No result files available.</p>' };

  return (
    <>
      <div className="mb-6">
        <Link
          href="/results"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 transition-colors hover:text-primary-800"
        >
          ← All results
        </Link>
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-primary-900 sm:text-4xl">
            {raceTitle(race.path, race.name)}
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
                    ? 'rounded-full bg-primary-500 px-4 py-1.5 text-sm font-bold text-white underline shadow-xs'
                    : 'rounded-full border border-primary-200 bg-white px-4 py-1.5 text-sm font-medium text-primary-900 transition-colors hover:border-primary-400 hover:bg-primary-50'
                }
              >
                {fileLabel(f.file)}
              </Link>
            );
          })}
        </nav>
      )}

      <div dangerouslySetInnerHTML={{ __html: (links ?? '') + `<style>${styles}</style>` }} />
      <div
        className="overflow-x-auto rounded-2xl border border-primary-100 bg-white p-4 shadow-xs sm:p-6"
        dangerouslySetInnerHTML={{ __html: body }}
      />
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

export default function RacePage({
  params,
  searchParams,
}: {
  params: Promise<{ year: string; race: string }>;
  searchParams: Promise<{ file?: string }>;
}) {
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

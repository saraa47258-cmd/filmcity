import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Play, Star } from "lucide-react";
import { prisma } from "@/lib/db";
import { normalizeLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";

export const dynamic = "force-dynamic";

type MoviePageProps = {
  params: Promise<{ locale: string; id: string }>;
};

export default async function MoviePage({ params }: MoviePageProps) {
  const { locale: rawLocale, id } = await params;
  const locale = normalizeLocale(rawLocale);
  const t = getTranslations(locale);

  if (!id) {
    notFound();
  }

  const movie = await prisma.movie.findUnique({
    where: { id },
    include: {
      genres: {
        include: {
          genre: true,
        },
      },
    },
  });

  if (!movie) {
    notFound();
  }

  // Parse galleryUrls from JSON string
  const galleryUrls: string[] = typeof movie.galleryUrls === 'string' 
    ? JSON.parse(movie.galleryUrls) 
    : movie.galleryUrls;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Link
        href={`/${locale}`}
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 hover:text-slate-900 dark:text-white/60 dark:hover:text-white"
      >
        <ArrowLeft size={14} />
        {t.movie.back}
      </Link>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="relative h-[420px] overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-white/5">
            <Image src={movie.posterUrl} alt={movie.title} fill unoptimized className="object-cover" />
          </div>
          {galleryUrls.length ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {galleryUrls.map((url: string) => (
                <div
                  key={url}
                  className="relative h-40 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-white/5"
                >
                  <Image
                    src={url}
                    alt={`${movie.title} still`}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-500 dark:text-amber-300">
              {movie.releaseYear ?? t.movie.newRelease}
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-900 dark:text-white">
              {movie.title}
            </h1>
            <div className="mt-4 flex items-center gap-3 text-sm text-slate-600 dark:text-white/70">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-amber-500 dark:border-white/10 dark:bg-white/10 dark:text-amber-300">
                <Star size={14} /> {movie.rating.toFixed(1)}
              </span>
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((entry: { genre: { id: string; name: string } }) => (
                  <span
                    key={entry.genre.id}
                    className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/10 dark:text-white/70"
                  >
                    {entry.genre.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <p className="text-base leading-relaxed text-slate-600 dark:text-white/70">
            {movie.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={movie.movieUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 transition hover:bg-amber-300"
            >
              <Play size={14} />
              {t.movie.watch}
            </a>
            <Link
              href={`/${locale}`}
              className="rounded-full border border-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 hover:text-slate-900 dark:border-white/20 dark:text-white/70 dark:hover:text-white"
            >
              {t.movie.more}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

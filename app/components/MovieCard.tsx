import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

type MovieCardProps = {
  id: string;
  title: string;
  description: string;
  rating: number;
  posterUrl: string;
  genres: string[];
  locale: string;
};

export default function MovieCard({
  id,
  title,
  description,
  rating,
  posterUrl,
  genres,
  locale,
}: MovieCardProps) {
  return (
    <Link
      href={`/${locale}/movies/${id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/30 dark:hover:bg-white/10"
    >
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={posterUrl}
          alt={title}
          fill
          unoptimized
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-semibold text-amber-200 dark:bg-slate-950/80 dark:text-amber-300">
          <Star size={12} />
          {rating.toFixed(1)}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-2 line-clamp-3 text-sm text-slate-600 dark:text-white/60">
            {description}
          </p>
        </div>
        <div className="mt-auto flex flex-wrap gap-2">
          {genres.map((genre) => (
            <span
              key={genre}
              className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:border-white/10 dark:bg-white/10 dark:text-white/70"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

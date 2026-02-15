import Link from "next/link";

type PaginationProps = {
  page: number;
  totalPages: number;
  query: Record<string, string | undefined>;
  basePath: string;
};

function buildUrl(
  page: number,
  query: Record<string, string | undefined>,
  basePath: string,
) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value) {
      params.set(key, value);
    }
  }
  params.set("page", String(page));
  return `${basePath}?${params.toString()}`;
}

export default function Pagination({ page, totalPages, query, basePath }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {pages.map((pageNumber) => (
        <Link
          key={pageNumber}
          href={buildUrl(pageNumber, query, basePath)}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            pageNumber === page
              ? "bg-amber-400 text-slate-900"
              : "border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-white/15 dark:text-white/70 dark:hover:border-white/30"
          }`}
        >
          {pageNumber}
        </Link>
      ))}
    </div>
  );
}

type VisitRow = {
  id: string;
  path: string;
  ip: string | null;
  device: string | null;
  country: string | null;
  createdAt: string;
};

type AdminVisitsTableProps = {
  visits: VisitRow[];
  locale: string;
  labels: {
    title: string;
    total: string;
    path: string;
    ip: string;
    device: string;
    country: string;
    date: string;
    empty: string;
  };
  total: number;
};

export default function AdminVisitsTable({ visits, locale, labels, total }: AdminVisitsTableProps) {
  const formatter = new Intl.DateTimeFormat("ar-OM", { 
    dateStyle: "medium", 
    timeStyle: "short",
    timeZone: "Asia/Muscat"
  });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_-45px_rgba(15,23,42,0.2)] dark:border-white/10 dark:bg-white/5 dark:shadow-[0_20px_60px_-45px_rgba(15,23,42,0.8)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4 dark:border-white/10">
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
          {labels.title}
        </h2>
        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 dark:border-white/10 dark:bg-white/10 dark:text-white/70">
          {labels.total}: {total}
        </span>
      </div>
      {!visits.length ? (
        <div className="p-8 text-center text-sm text-slate-600 dark:text-white/60">{labels.empty}</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-600 dark:text-white/80">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-[0.2em] text-slate-500 dark:border-white/10 dark:bg-slate-950/60 dark:text-white/50">
              <tr>
                <th className="px-5 py-4">{labels.path}</th>
                <th className="px-5 py-4">{labels.ip}</th>
                <th className="px-5 py-4">{labels.device}</th>
                <th className="px-5 py-4">{labels.country}</th>
                <th className="px-5 py-4">{labels.date}</th>
              </tr>
            </thead>
            <tbody>
              {visits.map((visit) => (
                <tr key={visit.id} className="border-b border-slate-100 transition hover:bg-slate-50 dark:border-white/5 dark:hover:bg-white/5">
                  <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">{visit.path}</td>
                  <td className="px-5 py-4 font-mono text-xs">{visit.ip ?? "-"}</td>
                  <td className="px-5 py-4">{visit.device ?? "-"}</td>
                  <td className="px-5 py-4">{visit.country ?? "-"}</td>
                  <td className="px-5 py-4">
                    {formatter.format(new Date(visit.createdAt))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

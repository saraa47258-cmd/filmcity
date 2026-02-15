type PageHeaderProps = {
  title: string;
  description?: string;
  action?: React.ReactNode;
  eyebrow?: string;
};

export default function PageHeader({ title, description, action, eyebrow = "Admin" }: PageHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-500 dark:text-amber-300">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 text-sm text-slate-600 dark:text-white/60">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

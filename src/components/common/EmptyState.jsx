export default function EmptyState({ title, description, icon: Icon, children }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 p-10 text-center">
      {Icon && (
        <div className="grid size-12 place-items-center rounded-2xl bg-brand-500/10 text-brand-500">
          <Icon className="size-6" />
        </div>
      )}
      <div>
        <h3 className="heading text-lg font-semibold">{title}</h3>
        {description && (
          <p className="mt-1 max-w-sm text-sm text-ink-500 dark:text-ink-400">{description}</p>
        )}
      </div>
      {children}
    </div>
  );
}

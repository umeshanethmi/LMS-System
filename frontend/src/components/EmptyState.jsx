export default function EmptyState({ title = 'Nothing here yet', description = 'Check back soon or adjust your filters.', action }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 p-8 text-center text-sm text-slate-400">
      <p className="text-base font-semibold text-white">{title}</p>
      <p className="mt-2">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

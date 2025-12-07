export default function ErrorState({ title = 'Something went wrong', description = 'Please refresh or try again shortly.', action }) {
  return (
    <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-center text-sm text-rose-100">
      <p className="text-base font-semibold">{title}</p>
      <p className="mt-2">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

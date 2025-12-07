export default function LoadingState({ label = 'Loading data…' }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-sm text-slate-400">
      <span className="mb-2 inline-flex h-10 w-10 animate-spin items-center justify-center rounded-full border-2 border-white/20 border-t-brand-400" />
      {label}
    </div>
  );
}

import clsx from 'clsx';

export default function FormField({ label, hint, className, ...props }) {
  return (
    <label className={clsx('flex flex-col gap-2 text-sm font-medium text-slate-200', className)}>
      <span>{label}</span>
      <input
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-400 focus:border-brand-400 focus:outline-none"
        {...props}
      />
      {hint && <span className="text-xs text-slate-400">{hint}</span>}
    </label>
  );
}

import clsx from 'clsx';

export default function Card({ title, action, children, className }) {
  return (
    <section className={clsx('rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur', className)}>
      {(title || action) && (
        <header className="mb-4 flex items-center justify-between">
          {title && <h3 className="text-lg font-semibold text-white">{title}</h3>}
          {action}
        </header>
      )}
      <div className="text-slate-200">{children}</div>
    </section>
  );
}

import clsx from 'clsx';

export default function Button({ as: Component = 'button', variant = 'primary', className, children, loading = false, ...props }) {
  const base = 'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';
  const variants = {
    primary: 'bg-brand-500 text-white hover:bg-brand-400 focus-visible:outline-brand-500 shadow-lg shadow-brand-500/30',
    secondary: 'bg-white/10 text-white hover:bg-white/20 backdrop-blur focus-visible:outline-white',
    ghost: 'text-brand-200 hover:text-white',
  };
  const { disabled, ...rest } = props;
  const componentProps = { ...rest };
  if (Component === 'button' && !componentProps.type) {
    componentProps.type = 'button';
  }
  return (
    <Component
      className={clsx(base, variants[variant], className, loading && 'cursor-wait opacity-80')}
      disabled={loading || disabled}
      {...componentProps}
    >
      {loading && <span className="mr-2 inline-flex h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />}
      {children}
    </Component>
  );
}

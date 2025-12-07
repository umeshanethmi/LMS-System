import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import FormField from '../components/FormField';
import useAuth from '../hooks/useAuth';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading } = useAuth();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(form);
      const redirect = location.state?.from?.pathname || '/dashboard/student';
      navigate(redirect, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to login. Please try again.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12">
      <div className="w-full max-w-md space-y-8 rounded-3xl border border-white/10 bg-white/5 p-8 text-white shadow-2xl shadow-black/30 backdrop-blur">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Welcome back</p>
          <h1 className="text-3xl font-semibold">Log in to Luminate</h1>
          <p className="mt-2 text-sm text-slate-400">Access your personalized learning space.</p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <FormField label="Email" name="email" type="email" placeholder="you@email.com" required value={form.email} onChange={handleChange} />
          <FormField label="Password" name="password" type="password" placeholder="••••••••" required value={form.password} onChange={handleChange} />
          {error && <p className="text-sm text-rose-400">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Authenticating…' : 'Sign In'}
          </Button>
        </form>
        <p className="text-center text-sm text-slate-400">
          No account?{' '}
          <Link to="/register" className="text-brand-300">
            Register instead
          </Link>
        </p>
      </div>
    </div>
  );
}

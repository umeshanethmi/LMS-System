import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import FormField from '../components/FormField';
import useAuth from '../hooks/useAuth';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { register, loading } = useAuth();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(form);
      navigate(form.role === 'teacher' ? '/dashboard/teacher' : '/dashboard/student', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to register.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12">
      <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-white/5 p-10 text-white shadow-2xl shadow-black/40 backdrop-blur">
        <div className="mb-8 flex flex-col gap-2">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Create account</p>
          <h1 className="text-3xl font-semibold">Join the learning collective</h1>
        </div>
        <form className="grid gap-6 md:grid-cols-2" onSubmit={handleSubmit}>
          <FormField label="Full name" name="name" placeholder="River Stone" required value={form.name} onChange={handleChange} />
          <FormField label="Email" name="email" type="email" placeholder="you@email.com" required value={form.email} onChange={handleChange} />
          <FormField label="Password" name="password" type="password" placeholder="••••••••" required value={form.password} onChange={handleChange} />
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
            <span>Role</span>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-brand-400 focus:outline-none"
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
          </label>
          {error && <p className="text-sm text-rose-400 md:col-span-2">{error}</p>}
          <div className="md:col-span-2">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Creating account…' : 'Register'}
            </Button>
          </div>
        </form>
        <p className="mt-6 text-center text-sm text-slate-400">
          Already have access?{' '}
          <Link to="/login" className="text-brand-300">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

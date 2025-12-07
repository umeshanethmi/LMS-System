import { Link, NavLink } from 'react-router-dom';
import Button from './Button';
import useAuth from '../hooks/useAuth';

const roleOptions = [
  { label: 'Student', value: 'student' },
  { label: 'Teacher', value: 'teacher' },
  { label: 'Admin', value: 'admin' },
  { label: 'Counselor', value: 'counselor' },
  { label: 'IT', value: 'it' },
];

export default function Navbar() {
  const { user, logout, switchRole } = useAuth();

  return (
    <nav className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-slate-900/70 px-8 py-4 backdrop-blur">
      <div className="flex items-center gap-3">
        <Link to="/" className="text-lg font-semibold text-white">
          Luminate LMS
        </Link>
        <NavLink to="/notifications" className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-wide text-slate-300 hover:border-white/30">
          Notifications
        </NavLink>
      </div>
      <div className="flex items-center gap-4 text-sm text-slate-200">
        {user && (
          <>
            <div className="text-right">
              <p className="font-semibold">{user.name}</p>
              <p className="text-xs uppercase tracking-wide text-slate-400">{user.role}</p>
            </div>
            <select
              value={user.role}
              onChange={(e) => switchRole(e.target.value)}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-wide text-white focus:border-brand-400 focus:outline-none"
            >
              {roleOptions.map((role) => (
                <option key={role.value} value={role.value} className="text-slate-900">
                  {role.label}
                </option>
              ))}
            </select>
          </>
        )}
        <Button variant="secondary" onClick={logout}>
          Logout
        </Button>
      </div>
    </nav>
  );
}

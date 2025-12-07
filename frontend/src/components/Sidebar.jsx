import { NavLink } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const navSections = {
  student: [
    { to: '/dashboard/student', label: 'Dashboard' },
    { to: '/courses', label: 'Courses' },
    { to: '/assignments', label: 'Assignments' },
    { to: '/support', label: 'Support' },
  ],
  teacher: [
    { to: '/dashboard/teacher', label: 'Dashboard' },
    { to: '/courses', label: 'Courses' },
    { to: '/courses/create', label: 'Course Builder' },
    { to: '/assignments/create', label: 'Assignments' },
    { to: '/reports', label: 'Reports' },
    { to: '/support', label: 'Support' },
  ],
  admin: [
    { to: '/dashboard/admin', label: 'Admin Hub' },
    { to: '/users', label: 'Users' },
    { to: '/courses', label: 'Courses' },
    { to: '/reports', label: 'Analytics' },
    { to: '/support', label: 'Support' },
  ],
  counselor: [
    { to: '/dashboard/counselor', label: 'Counselor Desk' },
    { to: '/support', label: 'Student Cases' },
    { to: '/reports', label: 'Insights' },
  ],
  it: [
    { to: '/dashboard/it', label: 'IT Ops' },
    { to: '/reports', label: 'Monitoring' },
    { to: '/support', label: 'Tickets' },
  ],
};

const sharedLinks = [
  { to: '/notifications', label: 'Notifications' },
  { to: '/messages', label: 'Messages' },
];

export default function Sidebar() {
  const { user } = useAuth();
  const links = [...(navSections[user?.role] || navSections.student), ...sharedLinks];

  return (
    <aside className="hidden w-64 flex-shrink-0 rounded-3xl border border-white/5 bg-white/5 p-6 text-sm text-slate-300 shadow-2xl shadow-black/25 backdrop-blur lg:block">
      <p className="mb-6 text-xs uppercase tracking-widest text-slate-500">Navigation</p>
      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `rounded-2xl px-4 py-3 font-semibold transition ${
                isActive ? 'bg-brand-500/20 text-white' : 'hover:bg-white/5'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

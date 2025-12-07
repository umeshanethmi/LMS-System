import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import { dashboardStats, courses, enrollmentRequests, tickets, users } from '../utils/sampleData';

export default function AdminDashboard() {
  const openTickets = tickets.filter((ticket) => ticket.status !== 'resolved');
  const onboardingUsers = users.filter((user) => user.status !== 'active');

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-r from-amber-400/20 via-brand-500/10 to-transparent p-8 text-white shadow-2xl">
        <p className="text-sm uppercase tracking-[0.4em] text-amber-200">Admin Control</p>
        <h1 className="mt-2 text-3xl font-semibold">Institute operations pulse</h1>
        <p className="mt-3 max-w-3xl text-slate-300">Monitor user growth, course portfolio, and platform health. Trigger onboarding, analytics exports, and compliance snapshots.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button as={Link} to="/users">Manage users</Button>
          <Button variant="secondary" as={Link} to="/reports">
            Analytics
          </Button>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        {dashboardStats.admin.map((stat) => (
          <Card key={stat.label}>
            <p className="text-sm uppercase tracking-wide text-slate-400">{stat.label}</p>
            <p className="mt-2 text-3xl font-semibold">{stat.value}</p>
            <p className="text-xs text-slate-400">{stat.delta}</p>
          </Card>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Enrollment pipeline" action={<Button variant="ghost">Export</Button>}>
          {enrollmentRequests.length === 0 ? (
            <EmptyState description="No requests queued." />
          ) : (
            <ul className="space-y-4">
              {enrollmentRequests.map((request) => (
                <li key={request.id} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4">
                  <div>
                    <p className="font-semibold">{request.student}</p>
                    <p className="text-xs uppercase tracking-wide text-slate-400">{request.courseId}</p>
                  </div>
                  <span className="text-xs uppercase tracking-wide text-slate-400">{request.status}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="At-risk tickets" action={<Button as={Link} to="/support" variant="ghost">Resolve</Button>}>
          {openTickets.length === 0 ? (
            <EmptyState description="All tickets cleared." />
          ) : (
            <ul className="space-y-3">
              {openTickets.map((ticket) => (
                <li key={ticket.id} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4">
                  <div>
                    <p className="font-semibold">{ticket.subject}</p>
                    <p className="text-xs uppercase tracking-wide text-slate-400">{ticket.user}</p>
                  </div>
                  <span className="text-xs uppercase tracking-wide text-rose-300">{ticket.priority}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card title="Course portfolio" action={<Button variant="ghost">View catalog</Button>}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-slate-400">
              <tr>
                <th className="pb-3">Course</th>
                <th className="pb-3">Teacher</th>
                <th className="pb-3">Enrollment</th>
                <th className="pb-3">Mode</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course.id} className="border-t border-white/5">
                  <td className="py-3">
                    <p className="font-semibold text-white">{course.title}</p>
                    <p className="text-xs text-slate-400">{course.code}</p>
                  </td>
                  <td className="py-3 text-slate-300">{course.teacher}</td>
                  <td className="py-3 text-slate-300">{course.enrollment}</td>
                  <td className="py-3 text-slate-300">{course.deliveryMode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="Onboarding queue" action={<Button variant="ghost">Invite</Button>}>
        {onboardingUsers.length === 0 ? (
          <EmptyState description="No pending onboarding." />
        ) : (
          <ul className="space-y-3">
            {onboardingUsers.map((user) => (
              <li key={user.id} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4">
                <div>
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-400">{user.role}</p>
                </div>
                <span className="text-xs uppercase tracking-wide text-slate-400">{user.status}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

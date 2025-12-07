import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import { assignments, submissions, dashboardStats, enrollmentRequests, tickets } from '../utils/sampleData';

export default function TeacherDashboard() {
  const pendingAssignments = assignments.filter((assignment) => assignment.status !== 'graded');
  const pendingEnrollments = enrollmentRequests.filter((request) => request.status !== 'approved');
  const openTickets = tickets.filter((ticket) => ticket.status !== 'resolved');

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-r from-brand-700/40 via-brand-500/20 to-transparent p-8 text-white shadow-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-200">Faculty View</p>
        <h1 className="mt-2 text-3xl font-semibold">Course health & submissions</h1>
        <p className="mt-3 max-w-3xl text-slate-300">
          Review engagement trends, outstanding grading tasks, enrollment requests, and support signals in one glance.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button as={Link} to="/courses/create">
            Launch new course
          </Button>
          <Button variant="secondary" as={Link} to="/reports">
            Export report
          </Button>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        {dashboardStats.teacher.map((stat) => (
          <Card key={stat.label}>
            <p className="text-sm uppercase tracking-wide text-slate-400">{stat.label}</p>
            <p className="mt-2 text-3xl font-semibold">{stat.value}</p>
            <p className="text-xs text-slate-400">{stat.delta}</p>
          </Card>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Assignments requiring review" action={<Button variant="ghost">Grade center</Button>}>
          {pendingAssignments.length === 0 ? (
            <EmptyState description="All assignments graded." />
          ) : (
            <ul className="space-y-4">
              {pendingAssignments.map((assignment) => (
                <li key={assignment.id} className="rounded-2xl border border-white/5 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{assignment.title}</p>
                      <p className="text-sm text-slate-400">Due {assignment.dueDate}</p>
                    </div>
                    <Button as={Link} to={`/assignments/${assignment.id}/submissions`} variant="secondary" className="text-xs">
                      Review
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Latest submissions" action={<Button variant="ghost">Open all</Button>}>
          {submissions.length === 0 ? (
            <EmptyState description="No submissions yet." />
          ) : (
            <ul className="space-y-4">
              {submissions.map((submission) => (
                <li key={submission.id} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4">
                  <div>
                    <p className="font-semibold">{submission.student}</p>
                    <p className="text-sm text-slate-400">{submission.status}</p>
                  </div>
                  <span className="text-2xl font-semibold">{submission.grade ?? '--'}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Enrollment requests" action={<Button variant="ghost">Manage</Button>}>
          {pendingEnrollments.length === 0 ? (
            <EmptyState description="No pending requests." />
          ) : (
            <ul className="space-y-4">
              {pendingEnrollments.map((request) => (
                <li key={request.id} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4">
                  <div>
                    <p className="font-semibold">{request.student}</p>
                    <p className="text-sm text-slate-400">{request.courseId}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="secondary" className="text-xs">
                      Approve
                    </Button>
                    <Button variant="ghost" className="text-xs">
                      Waitlist
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Support signals" action={<Button as={Link} to="/support" variant="ghost">Open desk</Button>}>
          {openTickets.length === 0 ? (
            <EmptyState description="No open tickets." />
          ) : (
            <ul className="space-y-3">
              {openTickets.map((ticket) => (
                <li key={ticket.id} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4">
                  <div>
                    <p className="font-semibold">{ticket.subject}</p>
                    <p className="text-xs uppercase tracking-wide text-slate-400">{ticket.user}</p>
                  </div>
                  <span className="text-xs uppercase tracking-wide text-slate-400">{ticket.status}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

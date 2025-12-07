import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import { assignments, courses, lessons, notifications, dashboardStats } from '../utils/sampleData';

export default function StudentDashboard() {
  const upcomingLessons = lessons.slice(0, 2);
  const actionableAssignments = assignments.filter((assignment) => assignment.status !== 'graded');
  const unreadNotifications = notifications.filter((notif) => !notif.read);

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-r from-brand-500/20 via-brand-400/10 to-transparent p-8 text-white shadow-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-200">Student Space</p>
        <h1 className="mt-2 text-3xl font-semibold">Progress pulse</h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          Track your active courses, assignments, notifications, and study focus. These insights update automatically as you interact with your classes.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button as={Link} to="/courses">My Courses</Button>
          <Button variant="secondary">View planner</Button>
          <Button variant="secondary" as={Link} to="/support">Support</Button>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        {dashboardStats.student.map((stat) => (
          <Card key={stat.label}>
            <p className="text-sm uppercase tracking-wide text-slate-400">{stat.label}</p>
            <p className="mt-2 text-3xl font-semibold">{stat.value}</p>
            <p className="text-xs text-slate-400">{stat.delta}</p>
          </Card>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Active courses" action={<Button variant="ghost">Browse all</Button>}>
          {courses.length === 0 ? (
            <EmptyState description="Enroll in a course to jump in." />
          ) : (
            <ul className="space-y-4">
              {courses.map((course) => (
                <li key={course.id} className="rounded-2xl border border-white/5 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{course.title}</p>
                      <p className="text-sm text-slate-400">{course.teacher}</p>
                    </div>
                    <span className="text-sm text-slate-400">{course.progress}% complete</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-brand-400" style={{ width: `${course.progress}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Upcoming assignments" action={<Button variant="ghost">Planner</Button>}>
          {actionableAssignments.length === 0 ? (
            <EmptyState description="No assignments due." />
          ) : (
            <ul className="space-y-4">
              {actionableAssignments.map((assignment) => (
                <li key={assignment.id} className="rounded-2xl border border-white/5 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{assignment.title}</p>
                      <p className="text-sm text-slate-400">Due {assignment.dueDate}</p>
                    </div>
                    <Button variant="secondary" className="text-xs">
                      Submit
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Next lessons" action={<Button variant="ghost">View schedule</Button>}>
          {upcomingLessons.length === 0 ? (
            <EmptyState description="No lessons scheduled." />
          ) : (
            <ul className="space-y-4">
              {upcomingLessons.map((lesson) => (
                <li key={lesson.id} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4">
                  <div>
                    <p className="font-semibold">{lesson.title}</p>
                    <p className="text-xs uppercase tracking-wide text-slate-400">{lesson.format} • Releases {lesson.releaseDate}</p>
                  </div>
                  <Button variant="secondary" className="text-xs">
                    Preview
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Notifications" action={<Button as={Link} to="/notifications" variant="ghost">View inbox</Button>}>
          {unreadNotifications.length === 0 ? (
            <EmptyState description="You're all caught up!" />
          ) : (
            <ul className="space-y-4">
              {unreadNotifications.map((notif) => (
                <li key={notif.id} className="rounded-2xl border border-white/5 bg-white/5 p-4">
                  <p className="font-semibold">{notif.title}</p>
                  <p className="text-sm text-slate-400">{notif.body}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

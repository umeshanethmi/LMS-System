import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { courses } from '../utils/sampleData';
import useAuth from '../hooks/useAuth';

export default function CoursesList() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Courses</p>
          <h1 className="text-2xl font-semibold">Explore your catalog</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          {user?.role === 'teacher' && (
            <Button as={Link} to="/courses/create">
              Create course
            </Button>
          )}
          <Button variant="secondary">Filter</Button>
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => (
          <Card
            key={course.id}
            title={`${course.code} · ${course.title}`}
            action={
              <Link to={`/courses/${course.id}`} className="text-sm text-brand-300">
                View
              </Link>
            }
          >
            <p className="text-sm text-slate-400">Led by {course.teacher}</p>
            <p className="mt-3 text-sm text-slate-300">{course.description}</p>
            <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
              <span>{course.enrollment} learners</span>
              <span>{course.deliveryMode}</span>
            </div>
            <div className="mt-3 flex gap-3">
              {user?.role === 'student' ? (
                <Button variant="secondary" className="flex-1">
                  Request enrollment
                </Button>
              ) : (
                <Button as={Link} to={`/courses/${course.id}/lessons`} variant="secondary" className="flex-1">
                  Manage lessons
                </Button>
              )}
              <Button variant="ghost" className="flex-1">
                Share
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

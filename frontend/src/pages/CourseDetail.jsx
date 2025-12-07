import { Link, useParams } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { courses, assignments } from '../utils/sampleData';

export default function CourseDetail() {
  const { courseId } = useParams();
  const course = courses.find((c) => c.id === courseId) || courses[0];
  const courseAssignments = assignments.filter((assignment) => assignment.courseId === course.id);

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Course</p>
        <h1 className="text-3xl font-semibold">{course.title}</h1>
        <p className="mt-2 text-slate-300">{course.description}</p>
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-400">
          <span>Instructor: {course.teacher}</span>
          <span>{course.enrollment} active learners</span>
          <Button as={Link} to={`/courses/${course.id}/lessons`} variant="secondary">
            View lessons
          </Button>
        </div>
      </header>

      <Card title="Assignments">
        <ul className="space-y-4">
          {courseAssignments.map((assignment) => (
            <li key={assignment.id} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4">
              <div>
                <p className="font-semibold">{assignment.title}</p>
                <p className="text-sm text-slate-400">Due {assignment.dueDate}</p>
              </div>
              <div className="flex gap-2">
                <Button as={Link} to={`/assignments/${assignment.id}/submit`} variant="secondary">
                  Submit
                </Button>
                <Button as={Link} to={`/assignments/${assignment.id}/submissions`} variant="ghost">
                  View submissions
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

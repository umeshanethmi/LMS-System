import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { assignments } from '../utils/sampleData';
import useAuth from '../hooks/useAuth';

export default function AssignmentsBoard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Assignments</p>
          <h1 className="text-2xl font-semibold">All deliverables</h1>
        </div>
        {user?.role === 'teacher' && (
          <Button as={Link} to="/assignments/create">
            New assignment
          </Button>
        )}
      </header>

      <Card>
        <ul className="space-y-3">
          {assignments.map((assignment) => (
            <li key={assignment.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/5 bg-white/5 p-4">
              <div>
                <p className="font-semibold">{assignment.title}</p>
                <p className="text-xs uppercase tracking-wide text-slate-400">Due {assignment.dueDate}</p>
              </div>
              <div className="flex gap-2 text-sm">
                <Button as={Link} to={`/assignments/${assignment.id}/submit`} variant="secondary">
                  Submit work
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

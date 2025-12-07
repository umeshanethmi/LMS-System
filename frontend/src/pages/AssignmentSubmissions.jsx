import { useParams } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { assignments, submissions } from '../utils/sampleData';

export default function AssignmentSubmissions() {
  const { assignmentId } = useParams();
  const assignment = assignments.find((item) => item.id === assignmentId) || assignments[0];
  const assignmentSubmissions = submissions.filter((submission) => submission.assignmentId === assignment.id);

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Submissions</p>
        <h1 className="text-2xl font-semibold">{assignment.title}</h1>
      </header>
      <Card>
        <ul className="space-y-4">
          {assignmentSubmissions.map((submission) => (
            <li key={submission.id} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4">
              <div>
                <p className="font-semibold">{submission.student}</p>
                <p className="text-sm text-slate-400">Status: {submission.status}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl font-semibold">{submission.grade}</span>
                <Button variant="secondary">Open</Button>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

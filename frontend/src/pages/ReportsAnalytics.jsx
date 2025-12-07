import Card from '../components/Card';
import Button from '../components/Button';
import { analytics } from '../utils/sampleData';

export default function ReportsAnalytics() {
  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Analytics</p>
        <h1 className="mt-2 text-3xl font-semibold">Engagement & performance trends</h1>
        <p className="mt-3 max-w-2xl text-slate-300">Snapshot of enrollment, attendance, and performance. Export to share with leadership or accreditation teams.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button>Export CSV</Button>
          <Button variant="secondary">Schedule report</Button>
        </div>
      </header>

      <Card title="Enrollment" action={<Button variant="ghost">View term detail</Button>}>
        <ul className="space-y-3">
          {analytics.enrollments.map((entry) => (
            <li key={entry.term} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4">
              <p className="font-semibold">{entry.term}</p>
              <span className="text-lg font-semibold">{entry.students}</span>
            </li>
          ))}
        </ul>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Attendance" action={<Button variant="ghost">See history</Button>}>
          <ul className="space-y-3">
            {analytics.attendance.map((entry) => (
              <li key={entry.week} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4">
                <p className="font-semibold">{entry.week}</p>
                <span className="text-lg font-semibold">{Math.round(entry.rate * 100)}%</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Course performance" action={<Button variant="ghost">Gradebook</Button>}>
          <ul className="space-y-3">
            {analytics.performance.map((entry) => (
              <li key={entry.course} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4">
                <p className="font-semibold">{entry.course}</p>
                <span className="text-lg font-semibold">{entry.avgScore}%</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}

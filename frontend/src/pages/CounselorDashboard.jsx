import Card from '../components/Card';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import { dashboardStats, tickets, messages } from '../utils/sampleData';

export default function CounselorDashboard() {
  const studentTickets = tickets.filter((ticket) => ticket.category !== 'billing');
  const unreadMessages = messages.filter((message) => message.unread);

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-r from-emerald-500/20 via-teal-500/10 to-transparent p-8 text-white shadow-2xl">
        <p className="text-sm uppercase tracking-[0.4em] text-emerald-200">Counselor view</p>
        <h1 className="mt-2 text-3xl font-semibold">Wellbeing & intervention</h1>
        <p className="mt-3 max-w-3xl text-slate-300">Stay ahead of student alerts, schedule meetings, and follow-up on support conversations.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button>Schedule meeting</Button>
          <Button variant="secondary">Notes</Button>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        {dashboardStats.counselor.map((stat) => (
          <Card key={stat.label}>
            <p className="text-sm uppercase tracking-wide text-slate-400">{stat.label}</p>
            <p className="mt-2 text-3xl font-semibold">{stat.value}</p>
            <p className="text-xs text-slate-400">{stat.delta}</p>
          </Card>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Student tickets" action={<Button variant="ghost">View all</Button>}>
          {studentTickets.length === 0 ? (
            <EmptyState description="No active tickets." />
          ) : (
            <ul className="space-y-3">
              {studentTickets.map((ticket) => (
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

        <Card title="Inbox" action={<Button variant="ghost">Open</Button>}>
          {unreadMessages.length === 0 ? (
            <EmptyState description="No unread messages." />
          ) : (
            <ul className="space-y-3">
              {messages.map((message) => (
                <li key={message.id} className="rounded-2xl border border-white/5 bg-white/5 p-4">
                  <p className="font-semibold">{message.subject}</p>
                  <p className="text-sm text-slate-400">{message.preview}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-500">{message.time}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

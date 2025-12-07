import Card from '../components/Card';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import { messages } from '../utils/sampleData';

export default function MessagingCenter() {
  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Messages</p>
        <h1 className="mt-2 text-3xl font-semibold">Staff & student messages</h1>
        <p className="mt-3 max-w-2xl text-slate-300">Secure internal messaging for assignments, wellbeing, and IT updates.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button>Compose</Button>
          <Button variant="secondary">Filter</Button>
        </div>
      </header>

      <Card title="Inbox" action={<Button variant="ghost">Mark all read</Button>}>
        {messages.length === 0 ? (
          <EmptyState description="No new messages." />
        ) : (
          <ul className="space-y-3">
            {messages.map((message) => (
              <li key={message.id} className="rounded-2xl border border-white/5 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{message.subject}</p>
                    <p className="text-sm text-slate-400">{message.from}</p>
                  </div>
                  <span className="text-xs uppercase tracking-wide text-slate-500">{message.time}</span>
                </div>
                <p className="mt-2 text-sm text-slate-300">{message.preview}</p>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

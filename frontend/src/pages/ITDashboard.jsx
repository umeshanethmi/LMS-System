import { useState, useEffect } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import api from '../services/api';
import useAuth from '../hooks/useAuth';

export default function ITDashboard() {
  const { user } = useAuth();
  const [itTickets, setItTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch tickets
        const ticketsRes = await api.tickets.list({ category: 'student_it_service' });
        setItTickets(ticketsRes.data.data || []);
      } catch (err) {
        console.error('Failed to fetch IT dashboard data', err);
      }
    };
    fetchData();
  }, [user]);

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-r from-indigo-500/30 via-blue-500/10 to-transparent p-8 text-white shadow-2xl">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-indigo-200">IT operations</p>
            <h1 className="mt-2 text-3xl font-semibold">Reliability cockpit</h1>
            <p className="mt-3 max-w-3xl text-slate-300">Monitor uptime, incidents, and maintenance in-flight. Dispatch updates in one click.</p>
          </div>
        </div>
      </header>

      {/* 1️⃣ TICKETS SECTION */}
      <div>
        <Card title="Student IT Tickets">
          {itTickets.length === 0 ? (
            <EmptyState description="No active tickets." />
          ) : (
            <ul className="space-y-3">
              {itTickets.map((ticket) => (
                <li 
                  key={ticket._id || ticket.id} 
                  onClick={() => setSelectedTicket(ticket)}
                  className="flex cursor-pointer items-center justify-between 
                    rounded-2xl border border-white/5 bg-white/5 p-4 
                    transition hover:bg-white/10"
                >
                  <div>
                    <p className="font-semibold">{ticket.subject}</p>
                    <p className="text-xs uppercase text-slate-400">{ticket.user?.name}</p>
                  </div>
                  <span className="text-xs uppercase tracking-wide text-amber-300">
                    {ticket.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {/* Ticket Detail Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl">
            <header className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h2 className="text-xl font-semibold">{selectedTicket.subject}</h2>
                <div className="flex gap-3 text-sm text-slate-400">
                  <span>Status: {selectedTicket.status}</span>
                  <span>•</span>
                  <span>From: {selectedTicket.user?.name || 'Unknown'}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedTicket(null)}
                className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
              >
                ✕
              </button>
            </header>
            
            <div className="max-h-[60vh] space-y-4 overflow-y-auto pr-2">
              {/* Original Message */}
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Issue Description</p>
                <p className="text-slate-300">{selectedTicket.message}</p>
              </div>

              {/* Replies (if any) */}
              {selectedTicket.messages && selectedTicket.messages.length > 0 && (
                <div className="space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">History</p>
                  {selectedTicket.messages.map((msg, idx) => (
                    <div key={idx} className="rounded-2xl border border-white/5 bg-white/5 p-4">
                      <p className="text-slate-300">{msg.body}</p>
                      <p className="mt-2 text-xs text-slate-500">
                        {new Date(msg.postedAt).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              
              {(!selectedTicket.messages || selectedTicket.messages.length === 0) && (
                <p className="text-center text-sm text-slate-500">No updates yet.</p>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setSelectedTicket(null)}>Close</Button>
              <Button>Reply</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

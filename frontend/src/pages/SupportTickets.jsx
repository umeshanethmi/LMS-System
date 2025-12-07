import { useState, useEffect, useRef } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import api from '../services/api';
import useAuth from '../hooks/useAuth';

export default function SupportTickets() {
  const { user } = useAuth();

  const [form, setForm] = useState({
    subject: 'Computing',
    message: '',
    category: 'student_it_service'
  });

  const [status, setStatus] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticketList, setTicketList] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);

  // 👇 scroll target
  const listRef = useRef(null);

  // ================================
  // Fetch my ticket list
  // ================================
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await api.tickets.list({ user: user.id });
        setTicketList(res.data.data || []);
      } catch (err) {
        console.error("Failed to fetch tickets", err);
      }
    };
    if (user) fetchTickets();
  }, [user]);


  // ================================
  // Form change handler
  // ================================
  const handleChange = (e) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };


  // ================================
  // Submit ticket
  // ================================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');
    setIsSubmitting(true);

    try {
      const res = await api.tickets.create({
        subject: form.subject,
        message: form.message,
        category: form.category
      });

      const newTicket = res.data;

      // Show success message
      setStatus("Ticket sent successfully!");

      // Reset form
      setForm({
        subject: 'Computing',
        message: '',
        category: 'student_it_service'
      });

      // Add to list instantly
      setTicketList(prev => [newTicket, ...prev]);

      // Button animation
      setIsAnimating(true);
      setIsSubmitting(false);
      setTimeout(() => setIsAnimating(false), 1500);

      // 👇 smooth scroll to ticket list
      setTimeout(() => {
        listRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 500);

    } catch (err) {
      setIsSubmitting(false);
      setStatus(err.response?.data?.message || "Failed to send. Try again.");
    }
  };


  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Support</p>
        <h1 className="text-2xl font-semibold">We are here to help</h1>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        
        {/* =============================
             Create Ticket Form
        ============================== */}
        <Card title="Create ticket">
          <form className="space-y-6" onSubmit={handleSubmit}>

            {/* Faculty */}
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
              <span>Faculty</span>
              <select
                name="subject"
                value={form.subject}
                onChange={handleChange}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white"
              >
                <option value="Computing" className="bg-slate-900">Computing</option>
                <option value="Engineering" className="bg-slate-900">Engineering</option>
                <option value="Architecture" className="bg-slate-900">Architecture</option>
              </select>
            </label>

            {/* Category */}
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
              <span>Issue Type</span>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white"
              >
                <option value="student_it_service" className="bg-slate-900">Student IT Service</option>
                <option value="examination" className="bg-slate-900">Examination</option>
                <option value="registration" className="bg-slate-900">Registration</option>
              </select>
            </label>

            {/* Message */}
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
              <span>Message</span>
              <textarea
                name="message"
                rows="4"
                required
                placeholder="Tell us what is going on."
                value={form.message}
                onChange={handleChange}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              />
            </label>

            {/* Submit */}
            <Button
              type="submit"
              loading={isSubmitting}
              className={
                isAnimating
                  ? "!bg-emerald-500 -translate-y-2 shadow-emerald-500/50 transition-all duration-300"
                  : "transition-all duration-300"
              }
            >
              {isAnimating ? "Sent!" : "Send ticket"}
            </Button>

            {status && (
              <p className="text-sm text-emerald-300">{status}</p>
            )}
          </form>
        </Card>


        {/* =============================
             Ticket List
        ============================== */}
        <Card title="My Ticket List">
          <ul ref={listRef} className="space-y-4">
            {ticketList.map(ticket => (
              <li
                key={ticket._id || ticket.id}
                onClick={() => setSelectedTicket(ticket)}
                className="flex cursor-pointer items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4 transition hover:bg-white/10"
              >
                <div>
                  <p className="font-semibold">{ticket.subject}</p>
                  <p className="text-sm text-slate-400">
                    {ticket.user?.name || "Me"}
                  </p>
                </div>
                <span className="text-xs uppercase tracking-wide text-slate-400">
                  {ticket.status}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Ticket Detail Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl">
            <header className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h2 className="text-xl font-semibold">{selectedTicket.subject}</h2>
                <p className="text-sm text-slate-400">Status: {selectedTicket.status}</p>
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
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Original Request</p>
                <p className="text-slate-300">{selectedTicket.message}</p>
              </div>

              {/* Replies (if any) */}
              {selectedTicket.messages && selectedTicket.messages.length > 0 && (
                <div className="space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Conversation</p>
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
                <p className="text-center text-sm text-slate-500">No replies yet.</p>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <Button onClick={() => setSelectedTicket(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

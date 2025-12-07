// Notifications Center Page
import { useState, useEffect } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import api from '../services/api';
import useAuth from '../hooks/useAuth';

export default function NotificationsCenter() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      if (!user) return;
      try {
        const res = await api.notifications.list({ recipient: user.id });
        setNotifications(res.data.data || []);
      } catch (err) {
        console.error('Failed to fetch notifications', err);
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, [user]);

  const handleMarkAsRead = async (id) => {
    try {
      await api.notifications.markRead(id);
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, readAt: new Date().toISOString() } : n));
    } catch (err) {
      console.error('Failed to mark notification as read', err);
    }
  };

  const handleClearAll = async () => {
    console.log('Clear all not fully implemented on backend yet');
  };

  if (loading) {
    return <div className="p-8 text-center text-slate-400">Loading your notifications...</div>;
  }

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-r from-purple-500/30 via-pink-500/10 to-transparent p-8 text-white shadow-2xl">
        <h1 className="text-3xl font-semibold">Notifications Center</h1>
        <p className="mt-3 max-w-3xl text-slate-300">Stay updated with the latest alerts and announcements.</p>
      </header>

      <Card title="All Notifications" action={<Button variant="ghost" onClick={handleClearAll}>Clear All</Button>}>
        {notifications.length === 0 ? (
          <EmptyState description="No notifications found." />
        ) : (
          <ul className="space-y-3">
            {notifications.map((notif) => (
              <li 
                key={notif._id || notif.id}
                className={`rounded-2xl border border-white/5 p-4 transition ${notif.readAt ? 'bg-white/5 opacity-60' : 'bg-white/10 border-indigo-500/30'}`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className={`font-semibold ${notif.readAt ? 'text-slate-300' : 'text-indigo-300'}`}>{notif.title}</p>
                    <p className="text-sm text-slate-300 mt-1">{notif.body}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-xs text-slate-500">
                      {new Date(notif.createdAt).toLocaleTimeString()}
                    </span>
                    {!notif.readAt && (
                      <button 
                        onClick={() => handleMarkAsRead(notif._id)}
                        className="text-xs text-indigo-400 hover:text-indigo-300"
                      >
                        Mark as read
                      </button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

import Card from '../components/Card';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import { users } from '../utils/sampleData';

export default function UserManagement() {
  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Users</p>
        <h1 className="mt-2 text-3xl font-semibold">People directory</h1>
        <p className="mt-3 max-w-2xl text-slate-300">Invite instructors, reset student access, and assign roles with audit-ready logs.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button>Invite user</Button>
          <Button variant="secondary">Download CSV</Button>
        </div>
      </header>

      <Card title="Active users">
        {users.length === 0 ? (
          <EmptyState description="No users yet." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-slate-400">
                <tr>
                  <th className="pb-3">Name</th>
                  <th className="pb-3">Role</th>
                  <th className="pb-3">Email</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3" />
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-t border-white/5">
                    <td className="py-3 font-semibold text-white">{user.name}</td>
                    <td className="py-3 text-slate-300">{user.role}</td>
                    <td className="py-3 text-slate-300">{user.email}</td>
                    <td className="py-3 text-slate-300">{user.status}</td>
                    <td className="py-3">
                      <Button variant="ghost" className="text-xs">
                        Manage
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

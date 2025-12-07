import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <main className="mx-auto grid max-w-7xl gap-6 p-6 lg:grid-cols-[16rem_1fr]">
        <Sidebar />
        <div className="space-y-6">{children}</div>
      </main>
    </div>
  );
}

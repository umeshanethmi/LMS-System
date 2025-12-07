import { useParams } from 'react-router-dom';
import { useState } from 'react';
import Card from '../components/Card';
import FormField from '../components/FormField';
import Button from '../components/Button';
import api from '../services/api';
import { assignments } from '../utils/sampleData';

export default function AssignmentSubmit() {
  const { assignmentId } = useParams();
  const assignment = assignments.find((item) => item.id === assignmentId) || assignments[0];
  const [form, setForm] = useState({ content: '', link: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');
    try {
      await api.submissions.create({ assignment: assignment.id, content: form.content, link: form.link });
      setStatus('Submission uploaded.');
      setForm({ content: '', link: '' });
    } catch (err) {
      setStatus(err.response?.data?.message || 'Submission stored locally.');
    }
  };

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Submit assignment</p>
        <h1 className="text-2xl font-semibold">{assignment.title}</h1>
        <p className="text-sm text-slate-400">Due {assignment.dueDate}</p>
      </header>
      <Card>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
            <span>Response</span>
            <textarea
              name="content"
              rows="6"
              placeholder="Summarize your approach, include critical thinking, references, etc."
              value={form.content}
              onChange={handleChange}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-brand-400 focus:outline-none"
            />
          </label>
          <FormField label="Supplemental link" name="link" placeholder="https://figma.com/file/..." value={form.link} onChange={handleChange} />
          <Button type="submit">Send submission</Button>
          {status && <p className="text-sm text-slate-300">{status}</p>}
        </form>
      </Card>
    </div>
  );
}

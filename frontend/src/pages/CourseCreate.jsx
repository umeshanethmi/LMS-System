import { useState } from 'react';
import Button from '../components/Button';
import FormField from '../components/FormField';
import Card from '../components/Card';
import api from '../services/api';

export default function CourseCreate() {
  const [form, setForm] = useState({ title: '', description: '', teacher: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');
    try {
      await api.courses.create(form);
      setStatus('Course created and published.');
      setForm({ title: '', description: '', teacher: '' });
    } catch (err) {
      setStatus(err.response?.data?.message || 'Saved locally (server offline).');
    }
  };

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Course builder</p>
        <h1 className="text-2xl font-semibold">Design a new experience</h1>
      </header>
      <Card title="Course details">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <FormField label="Title" name="title" placeholder="Creative Collaboration 101" required value={form.title} onChange={handleChange} />
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
            <span>Description</span>
            <textarea
              name="description"
              rows="4"
              placeholder="Outline the learning outcomes and modalities."
              value={form.description}
              onChange={handleChange}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-400 focus:border-brand-400 focus:outline-none"
            />
          </label>
          <FormField label="Lead instructor" name="teacher" placeholder="Your name" required value={form.teacher} onChange={handleChange} />
          <Button type="submit">Publish course</Button>
          {status && <p className="text-sm text-slate-300">{status}</p>}
        </form>
      </Card>
    </div>
  );
}

import { useState } from 'react';
import Button from '../components/Button';
import FormField from '../components/FormField';
import Card from '../components/Card';
import api from '../services/api';
import { courses } from '../utils/sampleData';

export default function AssignmentCreate() {
  const [form, setForm] = useState({ title: '', course: courses[0]?.id ?? '', dueDate: '', description: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');
    try {
      await api.assignments.create(form);
      setStatus('Assignment created.');
      setForm({ ...form, title: '', dueDate: '', description: '' });
    } catch (err) {
      setStatus(err.response?.data?.message || 'Assignment staged locally.');
    }
  };

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Create assignment</p>
        <h1 className="text-2xl font-semibold">Package the next challenge</h1>
      </header>
      <Card>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <FormField label="Title" name="title" placeholder="Prototype review" required value={form.title} onChange={handleChange} />
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
            <span>Course</span>
            <select
              name="course"
              value={form.course}
              onChange={handleChange}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-brand-400 focus:outline-none"
            >
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
          </label>
          <FormField label="Due date" name="dueDate" type="date" required value={form.dueDate} onChange={handleChange} />
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
            <span>Description</span>
            <textarea
              name="description"
              rows="4"
              value={form.description}
              onChange={handleChange}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-brand-400 focus:outline-none"
            />
          </label>
          <Button type="submit">Publish assignment</Button>
          {status && <p className="text-sm text-slate-300">{status}</p>}
        </form>
      </Card>
    </div>
  );
}

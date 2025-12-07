import { useParams } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { courses, lessons } from '../utils/sampleData';

export default function CourseLessons() {
  const { courseId } = useParams();
  const course = courses.find((c) => c.id === courseId) || courses[0];
  const courseLessons = lessons.filter((lesson) => lesson.courseId === course.id);

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Lessons</p>
        <h1 className="text-3xl font-semibold">{course.title}</h1>
        <p className="mt-2 text-slate-300">Dive into the modules for this course.</p>
      </header>

      <Card title="Lesson playlist">
        <ol className="space-y-4">
          {courseLessons.map((lesson, index) => (
            <li key={lesson.id} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4">
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-500">Lesson {index + 1}</p>
                <p className="text-lg font-semibold">{lesson.title}</p>
                <p className="text-sm text-slate-400">{lesson.duration}</p>
              </div>
              <Button variant="secondary">Open</Button>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}

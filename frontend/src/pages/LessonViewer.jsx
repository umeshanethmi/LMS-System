import { useParams } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import { lessons } from '../utils/sampleData';

function renderContent(lesson) {
  switch (lesson.format) {
    case 'video':
      return (
        <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
          <iframe title={lesson.title} src={lesson.mediaUrl} className="h-full w-full" allow="autoplay; fullscreen" />
        </div>
      );
    case 'pdf':
      return (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-slate-200">
          Download the PDF: <a className="text-brand-300" href={lesson.mediaUrl}>View document</a>
        </div>
      );
    case 'scorm':
      return (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-slate-200">
          Import SCORM package: <code className="text-xs">{lesson.mediaUrl}</code>
        </div>
      );
    default:
      return <p className="text-slate-200">{lesson.content}</p>;
  }
}

export default function LessonViewer() {
  const { lessonId } = useParams();
  const lesson = lessons.find((item) => item.id === lessonId);

  if (!lesson) {
    return <EmptyState title="Lesson not found" description="Return to the course outline." />;
  }

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Lesson</p>
        <h1 className="text-2xl font-semibold">{lesson.title}</h1>
        <p className="text-sm text-slate-400">Format: {lesson.format}</p>
      </header>

      <Card>
        {renderContent(lesson)}
        <div className="mt-6 flex flex-wrap gap-4">
          <Button variant="secondary">Mark complete</Button>
          <Button variant="ghost">Download resources</Button>
        </div>
      </Card>
    </div>
  );
}

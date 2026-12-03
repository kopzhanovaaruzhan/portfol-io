import { ChevronDown, BookOpen } from 'lucide-react';

export function SubjectGroup({ title, subjects, countLabel }: { title: string; subjects: string[]; countLabel: string }) {
  return <details className="subject-group">
    <summary><BookOpen aria-hidden="true" /><span>{title}</span><span className="subject-count">{subjects.length} {countLabel}</span><ChevronDown className="subject-chevron" aria-hidden="true" /></summary>
    <ul>{subjects.map(subject => <li key={subject}>{subject}</li>)}</ul>
  </details>;
}
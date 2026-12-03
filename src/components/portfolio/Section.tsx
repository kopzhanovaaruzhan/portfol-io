import type { ReactNode } from 'react';
import type { SectionId } from '@/i18n';

export function Section({ id, number, label, title, children, className = '' }: { id: SectionId; number: string; label: string; title: string; children: ReactNode; className?: string }) {
  return <section id={id} data-section={id} className={`portfolio-section ${className}`} aria-labelledby={`${id}-heading`}>
    <div className="section-shell">
      <div className="section-heading">
        <p className="eyebrow"><span className="section-number">{number}</span>{label}</p>
        <h2 id={`${id}-heading`}>{title}</h2>
      </div>
      <div className="section-content">{children}</div>
    </div>
  </section>;
}
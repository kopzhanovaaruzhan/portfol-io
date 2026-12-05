import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Code2, Clapperboard, GraduationCap, Check, Mail, Github, ShieldCheck, Braces, Layers3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from './Header';
import { Section } from './Section';
import { SubjectGroup } from './SubjectGroup';
import { readLanguage, storeLanguage, translations, type Language } from '@/i18n';

function YarnIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="10" cy="13" r="7" /><path d="M5 8c3 1 7 5 9 10M3 12c3 0 7 3 9 7M9 6c0 4 4 8 8 9M12 6l6-4M15 8l6-4M17 15c4 0 4 6 0 6h-3" /></svg>;
}

export function Portfolio() {
  const [language, setLanguage] = useState<Language>('ru');
  const t = translations[language];
  useEffect(() => {
    try { setLanguage(readLanguage(window.localStorage)); } catch { /* Storage can be unavailable. */ }
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.title;
    for (const [selector, content] of [
      ['meta[name="description"]', t.description], ['meta[property="og:title"]', t.title],
      ['meta[property="og:description"]', t.description],
    ]) {
      if (selector && content) document.querySelector(selector)?.setAttribute('content', content);
    }
  }, [language, t]);
  function changeLanguage(value: Language) {
    setLanguage(value);
    try { storeLanguage(window.localStorage, value); } catch { /* Language switching remains available. */ }
  }
  return <>
    <Header language={language} onLanguage={changeLanguage} />
    <main id="main" tabIndex={-1}>
      <section id="intro" data-section="intro" className="intro-section" aria-labelledby="intro-heading">
        <div className="intro-inner">
          <div className="intro-copy">
            <p className="eyebrow"><span className="eyebrow-line" />{t.eyebrow}</p>
            <h1 id="intro-heading">{t.firstName}<br /><span>{t.lastName}</span><span className="name-dot" aria-hidden="true">.</span></h1>
            <p className="tagline">{t.tagline}</p>
            <p className="intro-text">{t.intro}</p>
            <div className="intro-actions">
              <Button variant="editorial" size="lg" asChild><a href="#projects">{t.viewProjects}<ArrowUpRight /></a></Button>
              <Button variant="quiet" asChild><a href="#contact">{t.getInTouch}<ArrowRight /></a></Button>
            </div>
          </div>
          <div className="portrait-area">
            <div className="portrait-frame">
              <div className="initials-avatar" role="img" aria-label={t.avatarAlt}><span>AK</span><span className="avatar-star" aria-hidden="true">✳</span></div>
              <div className="year-badge"><GraduationCap aria-hidden="true" /><span>{t.university}<small>{t.yearShort}</small></span></div>
              <span className="portrait-spark" aria-hidden="true">✳</span>
            </div>
            <p className="portrait-note">{t.avatarNote}</p>
          </div>
        </div>
        <div className="intro-bottom">
          <div className="interest-list">{[Code2, Clapperboard, YarnIcon].map((Icon, i) => <span key={i}><Icon aria-hidden="true" />{t.interests[i]}</span>)}</div>
          <a className="scroll-link" href="#education" aria-label={t.labels.education}><ArrowDown /></a>
        </div>
      </section>

      <Section id="education" number="01" label={t.labels.education} title={t.headings.education}>
        <div className="university-row"><div className="university-icon"><GraduationCap /></div><div><div className="university-title"><h3>{t.university}</h3><span className="year-label">{t.year}</span></div><p className="university-full">{t.universityFull}</p></div></div>
        <div className="education-details"><div><p className="detail-label">{t.degree}</p><p className="major">{t.major}</p></div><div className="high-school"><p className="detail-label">{t.highSchool}</p><p className="high-school-name">{t.highSchoolName}</p></div></div>
      </Section>

      <Section id="subjects" number="02" label={t.labels.subjects} title={t.headings.subjects} className="subjects-section">
        <p className="section-description">{t.subjectsIntro}</p>
        <div className="subject-groups">{t.semesters.map((title, i) => <SubjectGroup key={i} title={title} subjects={t.subjects[i] ?? []} countLabel={t.courseCount} />)}</div>
        <div className="learning-note"><Code2 aria-hidden="true" /><div><h3>{t.learningTitle}</h3><p>{t.learning}</p><div className="technology-tags"><span>Go / Golang</span><span>Spring</span></div></div></div>
      </Section>

      <Section id="activities" number="03" label={t.labels.activities} title={t.headings.activities}>
        <div className="hobby-grid">{t.hobbies.map((hobby, i) => <article className="hobby" key={i}><div className="hobby-icon">{i === 0 ? <Clapperboard /> : <YarnIcon />}</div><h3>{hobby.title}</h3><p>{hobby.text}</p></article>)}</div>
        <div className="achievement"><span className="achievement-check"><Check /></span><div><span className="detail-label">{t.achievement}</span><p>{t.achievementText}</p></div></div>
      </Section>

      <Section id="projects" number="04" label={t.labels.projects} title={t.headings.projects} className="projects-section">
        <p className="section-description">{t.projectsIntro}</p>
        <div className="project-grid">{t.projects.map((project, i) => {
          const Icon = i === 0 ? Braces : Layers3;
          return <article className="project-card" key={project.title}><div className={`project-art project-art-${i}`} aria-hidden="true"><span className="project-art-number">0{i + 1}</span><Icon /><span className="project-corner">↗</span></div><div className="project-body"><p className="project-tag">{project.tag}</p><h3>{project.title}</h3><p>{project.description}</p>{project.url && <a className="project-link-slot" href={project.url} target="_blank" rel="noopener noreferrer">{t.projectLink}<ArrowUpRight aria-hidden="true" /></a>}</div></article>;
        })}</div>
      </Section>

      <Section id="plans" number="05" label={t.labels.plans} title={t.headings.plans}>
        <p className="section-description">{t.plansIntro}</p>
        <div className="plans-list">{t.plans.map((plan, i) => <div className="plan" key={i}><span className="plan-number">0{i + 1}</span><div><h3>{plan.title}</h3><p>{plan.text}</p></div><ArrowUpRight aria-hidden="true" /></div>)}</div>
      </Section>

      <Section id="contact" number="06" label={t.labels.contact} title={t.headings.contact} className="contact-section">
        <p className="section-description">{t.contactIntro}</p>
        <div className="contact-email"><Mail aria-hidden="true" /><div><p className="detail-label">{t.email}</p><a className="contact-address" href={`mailto:${t.emailAddress}`}>{t.emailAddress}</a></div></div>
        <a className="github-link" href={t.githubUrl} target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" />GitHub<ArrowUpRight aria-hidden="true" /></a>
      </Section>

      <section id="privacy" data-section="privacy" className="privacy-section" aria-labelledby="privacy-heading"><div className="privacy-inner"><ShieldCheck aria-hidden="true" /><div><h2 id="privacy-heading">{t.headings.privacy}</h2><p>{t.privacy}</p></div></div></section>
    </main>
    <footer className="site-footer"><a className="footer-monogram" href="#intro" aria-label={t.name}>ak.</a><p>{t.footer}</p><a href="#intro" className="back-top">{t.backTop}<ArrowUp /></a></footer>
  </>;
}

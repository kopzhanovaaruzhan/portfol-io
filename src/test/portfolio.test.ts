import { describe, expect, it } from 'vitest';
import { languages, readLanguage, storeLanguage, languageStorageKey, translations, sectionIds } from '@/i18n';

describe('Portfolio language preference', () => {
  it('defaults to Russian when no language has been selected', () => {
    expect(readLanguage({ getItem: () => null })).toBe('ru');
  });
  it.each(['kk', 'ru', 'en'] as const)('remembers the selected %s language', language => {
    const values = new Map<string, string>();
    const storage = { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); } };
    storeLanguage(storage, language);
    expect(readLanguage(storage)).toBe(language);
    expect([...values.keys()]).toEqual([languageStorageKey]);
  });
  it('still works when preference storage is blocked', () => {
    const storage = { getItem: () => { throw new Error('Blocked'); }, setItem: () => { throw new Error('Blocked'); } };
    expect(readLanguage(storage)).toBe('ru');
    expect(() => storeLanguage(storage, 'kk')).not.toThrow();
  });
  it('falls back to Russian for an unsupported saved language', () => {
    expect(readLanguage({ getItem: () => 'fr' })).toBe('ru');
  });
});

describe('Portfolio content boundaries', () => {
  it('preserves the required eight-section order', () => {
    expect(sectionIds).toEqual(['intro', 'education', 'subjects', 'activities', 'projects', 'plans', 'contact', 'privacy']);
  });
  it.each(languages)('has the required subject counts without student grades in %s', language => {
    expect(translations[language].subjects.map(subjects => subjects.length)).toEqual([6, 5, 6, 6]);
    for (const subject of translations[language].subjects.flat()) {
      expect(subject).not.toMatch(/\b(?:GPA|A\+|B\+|grade|score)\b|\b\d{1,3}%/i);
    }
  });
  it.each([
    ['kk', 'Алматы қаласындағы №178 мамандандырылған лицей'],
    ['ru', 'Специализированный лицей №178, г. Алматы'],
    ['en', 'Specialized Lyceum No. 178, Almaty'],
  ] as const)('provides the supplied previous school in %s', (language, school) => {
    expect(translations[language].highSchoolName).toBe(school);
  });
  it.each(languages)('provides only the supplied contact and project details in %s', language => {
    const translation = translations[language];
    expect(translation.emailAddress).toBe('a_kopzhanova@kbtu.kz');
    expect(translation.githubUrl).toBe('https://github.com/kopzhanovaaruzhan');
    expect(translation.projects.map(project => project.title)).toEqual(['UniHub', 'UniversitySystem']);
    expect(translation.projects[0]?.url).toBe('https://unihub-almaty.lovable.app/');
    expect(translation.projects[1]?.url).toBeUndefined();
    expect(translation.projects[1]?.description).toContain('Java');
    expect(JSON.stringify(translation)).not.toMatch(/to be filled|будет добавлен|кейін толтырылады|lorem ipsum/i);
  });
  it.each([
    ['kk', 'Go (Golang) және Spring бойынша элективті курстарға тіркелдім.'],
    ['ru', 'Я записана на элективные курсы по Go (Golang) и Spring.'],
    ['en', 'I am enrolled in elective courses in Go (Golang) and Spring.'],
  ] as const)('states elective enrolment without a skill claim in %s', (language, wording) => {
    expect(translations[language].learning).toBe(wording);
  });
});

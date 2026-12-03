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
});

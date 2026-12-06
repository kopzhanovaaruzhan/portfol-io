import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { languages, translations, type Language } from '@/i18n';

const navIds = ['intro', 'education', 'projects', 'plans', 'contact'];

export function Header({ language, onLanguage }: { language: Language; onLanguage: (language: Language) => void }) {
  const [open, setOpen] = useState(false);
  const t = translations[language];
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <header className="site-header">
      <div className="header-inner">
        <a href="#intro" className="brand" aria-label={`${t.name} — ${t.portfolio}`} onClick={() => setOpen(false)}>
          <span className="brand-monogram" aria-hidden="true">ak<span>.</span></span>
          <span className="brand-caption">{t.portfolio}</span>
        </a>
        <nav className="desktop-nav" aria-label={t.menu}>
          {navIds.map((id, i) => <a key={id} href={`#${id}`}>{t.nav[i]}</a>)}
        </nav>
        <div className="header-actions">
          <div className="language-switch">
            {languages.map(lang => <Button key={lang} variant="language" size="sm" data-testid={`lang-${lang}`} aria-label={t.languageNames[lang]} aria-pressed={language === lang} onClick={() => onLanguage(lang)}>{lang.toUpperCase()}</Button>)}
          </div>
          <Button className="mobile-menu-button" variant="ghost" size="icon" data-testid="menu" aria-label={open ? t.closeMenu : t.menu} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
        </div>
      </div>
      {open && <nav id="mobile-navigation" className="mobile-nav" aria-label={t.menu}>
        {navIds.map((id, i) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t.nav[i]}</a>)}
      </nav>}
    </header>
  </>;
}
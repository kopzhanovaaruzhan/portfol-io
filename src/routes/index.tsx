import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from '@/components/portfolio/Portfolio';
import { translations } from '@/i18n';

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: translations.ru.title },
    { name: 'description', content: translations.ru.description },
    { property: 'og:title', content: translations.ru.title },
    { property: 'og:description', content: translations.ru.description },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Portfolio,
});

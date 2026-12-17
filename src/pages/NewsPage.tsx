import { pagesHtml } from '../data/pagesHtml';

export function NewsPage() {
  return <div dangerouslySetInnerHTML={{ __html: pagesHtml.actualites }} />;
}

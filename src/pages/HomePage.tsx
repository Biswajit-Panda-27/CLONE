import { pagesHtml } from '../data/pagesHtml';

export function HomePage() {
  return <div dangerouslySetInnerHTML={{ __html: pagesHtml.home }} />;
}

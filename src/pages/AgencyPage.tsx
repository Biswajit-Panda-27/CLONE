import { pagesHtml } from '../data/pagesHtml';

export function AgencyPage() {
  return <div dangerouslySetInnerHTML={{ __html: pagesHtml.lagence }} />;
}

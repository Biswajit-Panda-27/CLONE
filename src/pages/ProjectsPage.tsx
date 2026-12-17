import { pagesHtml } from '../data/pagesHtml';

export function ProjectsPage() {
  return <div dangerouslySetInnerHTML={{ __html: pagesHtml.projects }} />;
}

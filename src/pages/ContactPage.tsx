import { pagesHtml } from '../data/pagesHtml';

export function ContactPage() {
  return <div dangerouslySetInnerHTML={{ __html: pagesHtml.contact }} />;
}

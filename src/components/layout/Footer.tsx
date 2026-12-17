import { footerHtml } from '../../data/layoutHtml';

export function Footer() {
  return <div dangerouslySetInnerHTML={{ __html: footerHtml }} />;
}

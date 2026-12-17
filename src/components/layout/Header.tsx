import { headerHtml, navHtml } from '../../data/layoutHtml';

export function Header() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: headerHtml }} />
      <div dangerouslySetInnerHTML={{ __html: navHtml }} />
    </>
  );
}

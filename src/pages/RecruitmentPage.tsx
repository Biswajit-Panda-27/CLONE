import { pagesHtml } from '../data/pagesHtml';

export function RecruitmentPage() {
  return <div dangerouslySetInnerHTML={{ __html: pagesHtml.recrutement }} />;
}

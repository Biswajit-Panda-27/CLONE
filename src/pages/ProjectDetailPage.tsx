import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projectDetailsHtml } from '../data/projectDetailsHtml';
import { projects } from '../data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const html = slug ? projectDetailsHtml[slug] : undefined;
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} - SGA Architects`;
    }
  }, [project]);

  if (!html) {
    return (
      <div className="container" style={{ padding: '40px 20px' }}>
        <h1>Project not found</h1>
        <Link to="/projects">← Back to Projects</Link>
      </div>
    );
  }

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

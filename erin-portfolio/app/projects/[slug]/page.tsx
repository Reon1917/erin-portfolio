import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ContactSection } from "@/components/contact-section";
import { Arrow } from "@/components/icons";
import { projects } from "@/lib/portfolio";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return {
    title: `${project.title} — Erin`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Erin`,
      description: project.intro,
      type: "website",
      locale: "en_US",
    },
  };
}

// Keep the shared shell independent of URL data so it can render immediately.
export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <main id="main-content" tabIndex={-1}>
        <div className="project-page">
          <header className="project-header">
            <Link className="wordmark" href="/" aria-label="Erin home">Erin<span>.</span></Link>
            <nav aria-label="Project navigation">
              <Link className="back-to-work" href="/#work"><Arrow />Back to work</Link>
            </nav>
          </header>
          <Suspense fallback={<ProjectLoading />}>
            <ProjectContent params={params} />
          </Suspense>
        </div>
        <ContactSection />
      </main>
    </>
  );
}

function ProjectLoading() {
  return (
    <div className="project-page-intro">
      <p className="project-intro-line" role="status">Loading project…</p>
    </div>
  );
}

async function ProjectContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  if (projectIndex === -1) notFound();
  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <>
      <article aria-labelledby="project-title">
        <div className="project-page-intro">
          <p className="project-category">{project.category} <span>Independent concept · {project.year}</span></p>
          <h1 id="project-title">{project.title}</h1>
          <p className="project-intro-line">{project.intro}</p>
        </div>

        <Image
          className="project-cover"
          src={project.image}
          alt={project.alt}
          width={1200}
          height={900}
          sizes="(max-width: 700px) 100vw, (max-width: 1600px) 90vw, 1600px"
          preload
        />

        <div className="project-story">
          <aside aria-label="Project details" className="project-facts">
            <div><h2>Discipline</h2><ul>{project.disciplines.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><h2>Year</h2><p>{project.year}</p></div>
            <div><h2>Project type</h2><p>Independent concept</p></div>
          </aside>
          <div className="project-story-copy">
            <section aria-labelledby="idea-title">
              <h2 id="idea-title">The idea</h2>
              <p>{project.description}</p>
            </section>
            <section aria-labelledby="approach-title">
              <h2 id="approach-title">The approach</h2>
              <p>{project.approach}</p>
            </section>
          </div>
        </div>
      </article>

      <nav className="project-pagination" aria-label="More projects">
        <Link className="next-project" href={`/projects/${nextProject.slug}`} prefetch={true}>
          <span className="next-project-copy">
            <span className="section-label">Next project</span>
            <span className="next-project-title">{nextProject.title}</span>
            <span className="next-project-category">{nextProject.category}</span>
          </span>
          <Arrow diagonal />
        </Link>
      </nav>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ContactSection } from "@/components/contact-section";
import { SiteHeader } from "@/components/site-header";
import { Arrow } from "@/components/icons";
import { projects, pageImage } from "@/lib/portfolio";

type ProjectPageProps = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return { title: `${project.title} — Erin / Palae Thwe`, description: project.description, openGraph: { title: `${project.title} — Erin`, description: project.intro, type: "website" } };
}
export default function ProjectPage({ params }: ProjectPageProps) {
  return <><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader projectPage /><main id="main-content" tabIndex={-1}><div className="project-page"><Link className="back-to-work text-link" href="/#work"><Arrow /> Back to work</Link><Suspense fallback={<div className="project-page-intro" role="status">Loading project…</div>}><ProjectContent params={params} /></Suspense></div><ContactSection /></main></>;
}
async function ProjectContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projects.findIndex(item => item.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return <><article aria-labelledby="project-title"><div className="project-page-intro"><div className="small-label accent">({project.number}) / {project.discipline}{project.year && ` / ${project.year}`}</div><h1 id="project-title">{project.title}</h1><p className="project-intro-line">{project.intro}</p>{project.award && <p className="award">{project.award}</p>}</div><Image className="project-cover" src={project.image} alt={project.alt} width={1600} height={1131} sizes="(max-width: 760px) 100vw, 92vw" preload /><div className="project-story"><aside className="project-facts"><div><h2 className="small-label">Discipline</h2><p>{project.discipline}</p></div><div><h2 className="small-label">Project type</h2><p>{project.type}</p></div>{project.year && <div><h2 className="small-label">Year</h2><p>{project.year}</p></div>}</aside><div className="project-story-copy"><section><h2>The <em>idea.</em></h2><p>{project.description}</p></section>{project.approach && <section><h2>The <em>approach.</em></h2><p>{project.approach}</p></section>}{project.note && <p className="artwork-note">{project.note}</p>}{project.externalLink && <a className="text-link" href={project.externalLink.href} target="_blank" rel="noreferrer">{project.externalLink.label}<Arrow diagonal /></a>}</div></div><section className="case-study-artwork" aria-label={`${project.title} project artwork`}>{project.pages.map((page, i) => <figure key={page}><a href={pageImage(page)} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} artwork ${i + 1} at full size`}><Image src={pageImage(page)} alt={`${project.title} — original portfolio presentation ${i + 1}`} width={1600} height={1131} sizes="(max-width: 760px) 100vw, 90vw" /></a><figcaption><span>{project.title}</span><span>{String(i + 1).padStart(2, "0")} / {String(project.pages.length).padStart(2, "0")}</span></figcaption></figure>)}</section></article><nav className="project-pagination" aria-label="More projects"><Link href={`/projects/${next.slug}`} className="next-project"><span><span className="small-label">Next project</span><span className="next-project-title">{next.title}</span><span className="next-project-category">{next.discipline}</span></span><Arrow diagonal /></Link></nav></>;
}

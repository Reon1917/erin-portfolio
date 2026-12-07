"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { categories, projects, type Category } from "@/lib/portfolio";
import { Arrow } from "./icons";

export function ProjectGallery() {
  const [category, setCategory] = useState<Category>("All work");
  const [expanded, setExpanded] = useState(false);
  const filtered = projects.filter(project => category === "All work" || project.category === category);
  const visible = category === "All work" && !expanded ? filtered.slice(0, 6) : filtered;
  return (
    <div className="work-gallery">
      <div className="work-filters" role="group" aria-label="Filter projects by discipline">
        {categories.map(item => <button key={item} className={`filter${category === item ? " active" : ""}`} aria-pressed={category === item} onClick={() => { setCategory(item); setExpanded(false); }}>{item}</button>)}
      </div>
      <p className="sr-only" role="status">Showing {visible.length} of {filtered.length} {category === "All work" ? "" : category.toLowerCase()} projects</p>
      <div className="project-list">
        {visible.map(project => (
          <article className="project" key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="project-link" aria-label={`View ${project.title}`}>
              <div className="project-topline"><h3><span>({project.number})</span> {project.title}</h3><span className="project-discipline">{project.discipline}</span></div>
              <div className="project-image"><Image src={project.image} alt={project.alt} width={1600} height={1131} sizes="(max-width: 760px) 100vw, 64vw" /><span className="image-cta">View project <Arrow diagonal /></span></div>
              <div className="project-caption"><div><p>{project.intro}</p>{project.award && <span className="award">{project.award}</span>}</div><span className="circle-arrow"><Arrow /></span></div>
            </Link>
          </article>
        ))}
      </div>
      {category === "All work" && <div className="gallery-bottom"><span className="small-label">{visible.length} / {projects.length} projects</span><button className="button button-outline" aria-expanded={expanded} onClick={() => {
        if (expanded) document.getElementById("work")?.scrollIntoView({ behavior: "instant" });
        setExpanded(!expanded);
      }}>{expanded ? "Show selected work" : `Show all ${projects.length} projects`}<Arrow diagonal /></button></div>}
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/portfolio";
import { Arrow } from "./icons";

export function ProjectGallery() {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <Link
          className="project"
          key={project.slug}
          href={`/projects/${project.slug}`}
          prefetch={true}
          aria-label={`View ${project.title}, ${project.category} concept project`}
        >
          <div className={`project-image project-image-${project.number}`}>
            <Image
              src={project.image}
              alt={project.alt}
              width={1200}
              height={900}
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>
          <div className="project-caption">
            <div>
              <h3>{project.title}</h3>
              <p>{project.category} <span>— Concept project</span></p>
            </div>
            <Arrow />
          </div>
        </Link>
      ))}
    </div>
  );
}

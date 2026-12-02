import type { CssVars, ProjectItem } from "@/types/home.types";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="pc">
      <div className="pw">
        <div
          className="pv"
          style={{ "--x": project.x, "--y": project.y } as CssVars}
        />
      </div>
      <div className="pb">
        <h4>{project.title}</h4>
        <p>{project.description}</p>
        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

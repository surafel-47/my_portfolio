import { useNavigate } from "react-router-dom";

const toAbsPath = (path) => (path?.startsWith("/") ? path : `/${path}`);

export default function ProjectPreview({ project }) {
  const navigate = useNavigate();

  const coverImage =
    project.media?.find((m) => !m.match(/\.(mp4|webm|ogg)$/i)) ||
    project.media?.[0];
  const coverSrc = coverImage ? toAbsPath(coverImage) : "/projectFallback.svg";

  return (
    <article
      className="group border border-foreground bg-background btn-shadow cursor-pointer flex flex-col overflow-hidden"
      onClick={() => navigate(`/projects/${project.slug}`)}
    >
      {/* Crisp 16:10 Cover Image */}
      <div className="aspect-[16/10] bg-secondary border-b border-foreground overflow-hidden relative">
        <img
          src={coverSrc}
          alt={project.title}
          className="w-full h-full object-cover object-top block transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          {project.type && (
            <span className="font-mono text-[11px] uppercase tracking-wider text-secondary-text block">
              {project.type}
            </span>
          )}

          <h3 className="font-poppins text-lg font-bold text-foreground leading-snug">
            {project.title}
          </h3>

          <p className="text-sm text-secondary-text leading-relaxed line-clamp-3">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tech_stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] px-2 py-0.5 border border-foreground/25 text-foreground/80 bg-background"
              >
                {tech}
              </span>
            ))}
            {project.tech_stack.length > 3 && (
              <span className="font-mono text-[11px] px-1.5 py-0.5 text-secondary-text">
                +{project.tech_stack.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-foreground/15">
          <span className="inline-flex items-center gap-1.5 font-poppins text-xs font-bold text-foreground">
            <span>{project.caseStudy ? "Case study" : "Explore"}</span>
            <i className="fas fa-arrow-right text-[10px] transition-transform duration-200 group-hover:translate-x-1"></i>
          </span>

          <div className="flex items-center gap-3">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="font-mono text-xs font-bold text-secondary-text hover:text-foreground inline-flex items-center gap-1 transition-colors"
              >
                <span>Live</span>
                <i className="fas fa-arrow-up-right-from-square text-[10px]"></i>
              </a>
            )}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="font-mono text-xs font-bold text-secondary-text hover:text-foreground inline-flex items-center gap-1 transition-colors"
              >
                <i className="fab fa-github text-xs"></i>
                <span>Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

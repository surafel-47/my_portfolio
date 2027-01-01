import { projects } from "../data/projects";
import { NavLink, Link } from "react-router-dom";

const toAbsPath = (path) => (path?.startsWith("/") ? path : `/${path}`);

export default function PinnedProjectsSection() {
  const allProjects = Object.entries(projects).flatMap(([category, items]) =>
    items.map((project) => ({ category, ...project }))
  );

  // Showcase featured flagships on the home page (falls back to pinned if none marked featured)
  const featuredProjects = allProjects.filter((p) => p.featured === true);
  const showcaseProjects =
    featuredProjects.length > 0
      ? featuredProjects
      : allProjects.filter((p) => p.pinned === true).slice(0, 3);

  return (
    <section
      id="pinned-projects"
      className="py-20 md:py-24 px-6 md:px-12 max-w-7xl mx-auto"
    >
      {/* Header Row matching reference: Outlined title + extending horizontal line */}
      <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10 mb-14 md:mb-16">
        <h2 className="font-poppins font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.06] tracking-tight text-outline shrink-0">
          Case studies
          <br />
          &amp; projects
        </h2>
        <div
          aria-hidden="true"
          className="hidden md:block flex-1 h-[1px] bg-foreground/60 mt-4"
        />
      </div>

      {/* Alternating Editorial Project Rows */}
      <div className="divide-y divide-foreground/20 border-b border-foreground/20">
        {showcaseProjects.map((project, idx) => {
          const isReversed = idx % 2 === 1;
          const coverImage =
            project.media?.find((m) => !m.match(/\.(mp4|webm|ogg)$/i)) ||
            project.media?.[0];
          const coverSrc = coverImage
            ? toAbsPath(coverImage)
            : "/projectFallback.svg";
          const hasCaseStudy = Boolean(project.caseStudy);

          return (
            <article
              key={project.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center py-12 md:py-16"
            >
              {/* Text Column */}
              <div
                className={`lg:col-span-5 space-y-5 ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-mono text-xs text-secondary-text">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {project.type && (
                    <>
                      <span className="w-4 h-[1px] bg-foreground/30"></span>
                      <span className="font-mono text-xs uppercase tracking-wider text-secondary-text">
                        {project.type}
                      </span>
                    </>
                  )}
                </div>

                <h3 className="font-poppins text-2xl sm:text-3xl font-bold text-foreground leading-tight">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="hover:opacity-75 transition-opacity"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="font-poppins text-sm sm:text-base text-secondary-text leading-relaxed">
                  {project.description}
                </p>

                {/* Top tech stack tags */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.tech_stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 border border-foreground/25 text-foreground/80 bg-background"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech_stack.length > 4 && (
                    <span className="font-mono text-[11px] px-2.5 py-1 text-secondary-text">
                      +{project.tech_stack.length - 4} more
                    </span>
                  )}
                </div>

                {/* Action links */}
                <div className="flex flex-wrap items-center gap-6 pt-3">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group inline-flex items-center gap-2 font-poppins text-sm font-bold text-foreground"
                  >
                    <span className="underline underline-offset-4 decoration-foreground/40 group-hover:decoration-foreground transition-colors">
                      {hasCaseStudy ? "Read case study" : "Explore more"}
                    </span>
                    <i className="fas fa-arrow-right text-xs transition-transform duration-200 group-hover:translate-x-1"></i>
                  </Link>

                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-secondary-text hover:text-foreground transition-colors"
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
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-secondary-text hover:text-foreground transition-colors"
                    >
                      <i className="fab fa-github text-sm"></i>
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Screenshot Column with bold lifted offset shadow */}
              <div
                className={`lg:col-span-7 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="group block pr-4 pb-4 sm:pr-6 sm:pb-6"
                >
                  <div className="border border-foreground bg-background overflow-hidden aspect-[16/10] shadow-[12px_12px_0_var(--btn-shadow)] sm:shadow-[16px_16px_0_var(--btn-shadow)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 group-hover:-rotate-[0.4deg] group-hover:shadow-[18px_18px_0_var(--btn-shadow)] sm:group-hover:shadow-[22px_22px_0_var(--btn-shadow)]">
                    <img
                      src={coverSrc}
                      alt={project.title}
                      className="w-full h-full object-cover object-top block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                    />
                  </div>
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Footer CTA */}
      <div className="flex justify-center mt-14">
        <NavLink
          to="/projects"
          className="group inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background border border-foreground animated-fill-opp btn-shadow hover:text-foreground font-mono text-sm font-bold cursor-pointer"
        >
          <span>View All Projects</span>
          <i className="fas fa-arrow-right text-xs transition-transform duration-200 group-hover:translate-x-1"></i>
        </NavLink>
      </div>
    </section>
  );
}

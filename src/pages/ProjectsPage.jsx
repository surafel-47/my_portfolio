import { Link } from "react-router-dom";
import { projects } from "../data/projects.js";

const toAbsPath = (path) => (path?.startsWith("/") ? path : `/${path}`);

function getCoverImage(project) {
  const found =
    project.media?.find((m) => !m.match(/\.(mp4|webm|ogg)$/i)) ||
    project.media?.[0];
  return found ? toAbsPath(found) : "/projectFallback.svg";
}

function FeaturedRow({ project, index }) {
  const isReversed = index % 2 === 1;
  const coverSrc = getCoverImage(project);

  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center py-12 md:py-16">
      <div
        className={`lg:col-span-5 space-y-5 ${
          isReversed ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <div className="flex items-center gap-3 flex-wrap">
          <span className="font-mono text-xs text-secondary-text">
            {String(index + 1).padStart(2, "0")}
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

        <div className="flex flex-wrap items-center gap-6 pt-3">
          <Link
            to={`/projects/${project.slug}`}
            className="group inline-flex items-center gap-2 font-poppins text-sm font-bold text-foreground"
          >
            <span className="underline underline-offset-4 decoration-foreground/40 group-hover:decoration-foreground transition-colors">
              {project.caseStudy ? "Read case study" : "Explore more"}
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

      <div
        className={`lg:col-span-7 ${isReversed ? "lg:order-1" : "lg:order-2"}`}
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
}

function ProjectIndexRow({ project, index, isMobile = false }) {
  const coverSrc = getCoverImage(project);

  return (
    <article className="group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center py-8 md:py-10 px-2 -mx-2 transition-colors duration-200 hover:bg-hero-panel/35">
      {/* Thumbnail */}
      <div className="md:col-span-4 lg:col-span-3">
        <Link to={`/projects/${project.slug}`} className="block pr-2 pb-2">
          <div
            className={`border border-foreground bg-secondary overflow-hidden ${
              isMobile ? "aspect-[4/3]" : "aspect-[16/10]"
            } shadow-[6px_6px_0_var(--btn-shadow)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:-rotate-[0.4deg] group-hover:shadow-[10px_10px_0_var(--btn-shadow)]`}
          >
            <img
              src={coverSrc}
              alt={project.title}
              className="w-full h-full object-cover object-top block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
            />
          </div>
        </Link>
      </div>

      {/* Info */}
      <div className="md:col-span-6 lg:col-span-7 space-y-2.5">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-secondary-text">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-poppins text-xl font-bold text-foreground leading-snug">
            <Link
              to={`/projects/${project.slug}`}
              className="hover:opacity-75 transition-opacity"
            >
              {project.title}
            </Link>
          </h3>
        </div>

        <p className="font-poppins text-sm text-secondary-text leading-relaxed line-clamp-2 max-w-2xl">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tech_stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] px-2 py-0.5 border border-foreground/25 text-foreground/80 bg-background"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="md:col-span-2 flex md:flex-col md:items-end gap-4 md:gap-3">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 font-poppins text-sm font-bold text-foreground whitespace-nowrap"
        >
          <span className="underline underline-offset-4 decoration-foreground/40 group-hover:decoration-foreground transition-colors">
            Explore
          </span>
          <i className="fas fa-arrow-right text-[11px] transition-transform duration-200 group-hover:translate-x-1"></i>
        </Link>

        <div className="flex items-center gap-4">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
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
              className="font-mono text-xs font-bold text-secondary-text hover:text-foreground inline-flex items-center gap-1 transition-colors"
            >
              <i className="fab fa-github text-xs"></i>
              <span>Code</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function GroupHeading({ title, count }) {
  return (
    <div className="flex items-end justify-between gap-4 pb-4 border-b-2 border-foreground">
      <h2 className="font-poppins text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
        {title}
      </h2>
      <span className="font-mono text-xs uppercase tracking-widest text-secondary-text whitespace-nowrap">
        {String(count).padStart(2, "0")}{" "}
        {count === 1 ? "project" : "projects"}
      </span>
    </div>
  );
}

export default function ProjectsPage() {
  const webProjects = projects.web || [];
  const mobileProjects = projects.mobile || [];
  const featured = [...webProjects, ...mobileProjects].filter(
    (p) => p.featured === true
  );
  const otherWeb = webProjects.filter((p) => !p.featured);
  const otherMobile = mobileProjects.filter((p) => !p.featured);
  const totalCount = webProjects.length + mobileProjects.length;

  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Page Header matching reference style */}
        <header className="mb-14 md:mb-16">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <h1 className="font-poppins font-extrabold text-5xl sm:text-6xl md:text-7xl leading-[1.02] tracking-tight shrink-0">
              <span className="text-foreground">All </span>
              <span className="text-outline">projects</span>
            </h1>
            <div
              aria-hidden="true"
              className="hidden md:block flex-1 h-[1px] bg-foreground/60 mt-3"
            />
            <span className="font-mono text-xs uppercase tracking-widest text-secondary-text whitespace-nowrap">
              {String(totalCount).padStart(2, "0")} shipped works
            </span>
          </div>
          <p className="font-poppins text-sm sm:text-base text-secondary-text max-w-2xl mt-5 leading-relaxed">
            Selected case studies alongside web and mobile applications built
            across client, government, and personal work.
          </p>
        </header>

        {/* 1. Featured Case Studies */}
        {featured.length > 0 && (
          <section className="mb-20">
            <GroupHeading title="Case Studies" count={featured.length} />
            <div className="divide-y divide-foreground/20 border-b border-foreground/20">
              {featured.map((project, idx) => (
                <FeaturedRow
                  key={project.slug}
                  project={project}
                  index={idx}
                />
              ))}
            </div>
          </section>
        )}

        {/* 2. Web Applications */}
        {otherWeb.length > 0 && (
          <section className="mb-20">
            <GroupHeading title="Web Applications" count={otherWeb.length} />
            <div className="divide-y divide-foreground/20 border-b border-foreground/20">
              {otherWeb.map((project, idx) => (
                <ProjectIndexRow
                  key={project.slug}
                  project={project}
                  index={idx}
                />
              ))}
            </div>
          </section>
        )}

        {/* 3. Mobile Applications */}
        {otherMobile.length > 0 && (
          <section>
            <GroupHeading
              title="Mobile Applications"
              count={otherMobile.length}
            />
            <div className="divide-y divide-foreground/20 border-b border-foreground/20">
              {otherMobile.map((project, idx) => (
                <ProjectIndexRow
                  key={project.slug}
                  project={project}
                  index={idx}
                  isMobile
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { projects } from "../data/projects";

const toAbsPath = (path) => (path?.startsWith("/") ? path : `/${path}`);

export default function ProjectDetailView() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const allProjects = Object.values(projects).flat();
    const foundProject = allProjects.find((p) => p.slug === slug);

    if (foundProject) {
      setProject(foundProject);
      setCurrentImageIndex(0);
    } else {
      navigate("/404", { replace: true });
    }
  }, [slug, navigate]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const mediaCount = project?.media?.length || 0;

  const nextImage = useCallback(() => {
    if (mediaCount === 0) return;
    setCurrentImageIndex((prev) => (prev + 1) % mediaCount);
  }, [mediaCount]);

  const prevImage = useCallback(() => {
    if (mediaCount === 0) return;
    setCurrentImageIndex((prev) => (prev - 1 + mediaCount) % mediaCount);
  }, [mediaCount]);

  useEffect(() => {
    if (!isFullscreen) {
      document.body.style.overflow = "unset";
      return;
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsFullscreen(false);
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullscreen, nextImage, prevImage]);

  if (!project) return null;

  const currentMedia = project.media?.[currentImageIndex];
  const isVideo = Boolean(currentMedia?.match(/\.(mp4|webm|ogg)$/i));
  const { caseStudy } = project;

  return (
    <main className="min-h-screen bg-background pt-28 pb-24">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Back link */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-secondary-text hover:text-foreground transition-colors mb-10 group"
        >
          <i className="fas fa-arrow-left text-[11px] transition-transform group-hover:-translate-x-1"></i>
          <span>Back to Projects</span>
        </Link>

        {/* Header */}
        <header className="space-y-5 mb-10">
          {(project.type || project.role) && (
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-secondary-text">
              {project.type && <span>{project.type}</span>}
              {project.type && project.role && (
                <span className="w-4 h-[1px] bg-foreground/30"></span>
              )}
              {project.role && <span>{project.role}</span>}
            </div>
          )}

          <h1 className="font-poppins text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground leading-[1.1] tracking-tight">
            {project.title}
          </h1>

          <p className="font-poppins text-base sm:text-lg text-secondary-text leading-relaxed max-w-3xl">
            {project.fullDescription || project.description}
          </p>

          {/* Primary Links */}
          {(project.liveLink || project.githubLink) && (
            <div className="flex flex-wrap gap-3 pt-2">
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background border border-foreground animated-fill-opp btn-shadow hover:text-foreground font-mono text-sm font-bold cursor-pointer"
                >
                  <i className="fas fa-arrow-up-right-from-square text-xs"></i>
                  View Live
                </a>
              )}
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-background text-foreground border border-foreground animated-fill btn-shadow hover:text-background font-mono text-sm font-bold cursor-pointer"
                >
                  <i className="fab fa-github text-sm"></i>
                  View Code
                </a>
              )}
            </div>
          )}
        </header>

        {/* Main Media Viewer */}
        {mediaCount > 0 && (
          <section className="mb-12">
            <div className="relative group border border-foreground bg-secondary card-shadow overflow-hidden">
              <div
                className="aspect-[16/10] w-full cursor-zoom-in flex items-center justify-center"
                onClick={() => setIsFullscreen(true)}
              >
                {isVideo ? (
                  <video
                    src={toAbsPath(currentMedia)}
                    className="w-full h-full object-contain bg-black"
                    controls
                    autoPlay
                    muted
                    playsInline
                    onClick={(e) => e.stopPropagation()}
                  />
                ) : (
                  <img
                    src={toAbsPath(currentMedia)}
                    alt={`${project.title} - Screenshot ${currentImageIndex + 1}`}
                    className="w-full h-full object-contain block"
                  />
                )}
              </div>

              {/* Fullscreen button */}
              <button
                onClick={() => setIsFullscreen(true)}
                className="absolute top-4 right-4 px-3 py-2 bg-background/90 text-foreground border border-foreground opacity-0 group-hover:opacity-100 transition-opacity text-xs font-mono cursor-pointer"
                title="Expand View"
                aria-label="Expand View"
              >
                <i className="fas fa-expand-alt"></i>
              </button>

              {/* Arrows */}
              {mediaCount > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      prevImage();
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-background/90 text-foreground border border-foreground hover:bg-foreground hover:text-background transition-colors cursor-pointer"
                    aria-label="Previous image"
                  >
                    <i className="fas fa-chevron-left text-sm"></i>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      nextImage();
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-background/90 text-foreground border border-foreground hover:bg-foreground hover:text-background transition-colors cursor-pointer"
                    aria-label="Next image"
                  >
                    <i className="fas fa-chevron-right text-sm"></i>
                  </button>
                </>
              )}

              {/* Counter */}
              {mediaCount > 1 && (
                <div className="absolute bottom-4 right-4 px-3 py-1 bg-background/90 text-foreground border border-foreground font-mono text-xs font-bold">
                  {currentImageIndex + 1} / {mediaCount}
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {mediaCount > 1 && (
              <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
                {project.media.map((image, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`flex-shrink-0 w-28 h-18 border transition-all overflow-hidden cursor-pointer ${
                      idx === currentImageIndex
                        ? "border-foreground border-2 opacity-100"
                        : "border-foreground/25 opacity-60 hover:opacity-100"
                    }`}
                  >
                    {image?.match(/\.(mp4|webm|ogg)$/i) ? (
                      <div className="relative w-full h-full bg-black">
                        <video
                          src={toAbsPath(image)}
                          className="w-full h-full object-cover"
                          muted
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <i className="fas fa-play text-white text-xs"></i>
                        </div>
                      </div>
                    ) : (
                      <img
                        src={toAbsPath(image)}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover block"
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Engineering Case Study Breakdown (only rendered when available) */}
        {caseStudy && (
          <section className="space-y-12 pt-6 border-t border-foreground/20 mb-14">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {caseStudy.problem && (
                <div className="space-y-3">
                  <h2 className="font-mono text-xs uppercase tracking-widest text-secondary-text">
                    01 · The Problem
                  </h2>
                  <p className="font-poppins text-sm sm:text-base text-foreground/90 leading-relaxed">
                    {caseStudy.problem}
                  </p>
                </div>
              )}

              {caseStudy.solution && (
                <div className="space-y-3">
                  <h2 className="font-mono text-xs uppercase tracking-widest text-secondary-text">
                    02 · The Approach
                  </h2>
                  <p className="font-poppins text-sm sm:text-base text-foreground/90 leading-relaxed">
                    {caseStudy.solution}
                  </p>
                </div>
              )}
            </div>

            {caseStudy.architecture && (
              <div className="space-y-3 border border-foreground bg-hero-panel/45 p-6 sm:p-8">
                <h2 className="font-mono text-xs uppercase tracking-widest text-secondary-text">
                  Architecture &amp; Flow
                </h2>
                <p className="font-poppins text-sm sm:text-base text-foreground/90 leading-relaxed whitespace-pre-line">
                  {caseStudy.architecture}
                </p>
              </div>
            )}

            {caseStudy.highlights?.length > 0 && (
              <div className="border border-foreground bg-hero-panel/40 p-6 sm:p-8 space-y-4">
                <h2 className="font-mono text-xs uppercase tracking-widest text-foreground/75">
                  03 · Engineering Highlights
                </h2>
                <ul className="space-y-3 font-poppins text-sm sm:text-base text-foreground/90 leading-relaxed list-disc pl-5">
                  {caseStudy.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* Tech Stack */}
        <section className="pt-8 border-t border-foreground/20">
          <h2 className="font-mono text-xs uppercase tracking-widest text-secondary-text mb-4">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tech_stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs px-3 py-1.5 border border-foreground/30 text-foreground bg-background"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Fullscreen Lightbox */}
      {isFullscreen && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4 md:p-10"
          onClick={() => setIsFullscreen(false)}
        >
          <button
            onClick={() => setIsFullscreen(false)}
            className="absolute top-6 right-6 w-11 h-11 flex items-center justify-center text-white/80 hover:text-white border border-white/30 hover:border-white cursor-pointer z-20"
            aria-label="Close fullscreen view"
          >
            <i className="fas fa-times text-lg"></i>
          </button>

          <div
            className="w-full h-full flex items-center justify-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            {isVideo ? (
              <video
                src={toAbsPath(currentMedia)}
                className="max-w-full max-h-full object-contain"
                controls
                autoPlay
                playsInline
              />
            ) : (
              <img
                src={toAbsPath(currentMedia)}
                alt={project.title}
                className="max-w-full max-h-full object-contain select-none"
              />
            )}

            {mediaCount > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 md:left-6 w-11 h-11 flex items-center justify-center text-white/80 hover:text-white border border-white/30 hover:border-white cursor-pointer"
                  aria-label="Previous image"
                >
                  <i className="fas fa-arrow-left"></i>
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 md:right-6 w-11 h-11 flex items-center justify-center text-white/80 hover:text-white border border-white/30 hover:border-white cursor-pointer"
                  aria-label="Next image"
                >
                  <i className="fas fa-arrow-right"></i>
                </button>
              </>
            )}
          </div>

          <div className="mt-4 text-center pointer-events-none">
            <p className="font-poppins text-sm text-white/85">{project.title}</p>
            {mediaCount > 1 && (
              <p className="font-mono text-xs text-white/50 mt-1">
                {currentImageIndex + 1} / {mediaCount}
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

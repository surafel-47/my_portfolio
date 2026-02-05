import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDetailView() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    // Flatten projects to find the one with the matching slug
    const allProjects = Object.values(projects).flat();
    const foundProject = allProjects.find((p) => p.slug === slug);

    if (foundProject) {
      setProject(foundProject);
    } else {
      // If not found, redirect to 404 or projects page
      navigate("/404", { replace: true });
    }
  }, [slug, navigate]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsFullscreen(false);
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    if (isFullscreen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullscreen]);

  if (!project) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.media.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + project.media.length) % project.media.length,
    );
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  return (
    <main className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Back Button */}
        <Link
          to="/projects"
          className="inline-flex text-lg items-center gap-2 text-muted-foreground animated-underline transition-colors mb-8 group"
        >
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1 "></i>
          Back to Projects
        </Link>

        {/* Project Title */}
        <div className="mb-7">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            {project.title}
          </h1>
        </div>

        {/* Hero Media Display (Larger) */}
        <div className="relative group bg-muted overflow-hidden border border-border shadow-sm mb-8">
          <div
            className="aspect-[16/9] md:h-[750px] w-full cursor-zoom-in"
            onClick={() => setIsFullscreen(true)}
          >
            {project.media[currentImageIndex]?.match(/\.(mp4|webm|ogg)$/i) ? (
              <video
                src={`/${project.media[currentImageIndex]}`}
                className="w-full h-full object-contain bg-black"
                controls
                autoPlay
                muted
                playsInline
              />
            ) : (
              <img
                src={`/${project.media[currentImageIndex]}`}
                alt={`${project.title} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-contain"
              />
            )}
          </div>

          {/* Fullscreen Toggle Button */}
          <button
            onClick={() => setIsFullscreen(true)}
            className="absolute top-4 right-4 p-3 bg-black/50 hover:bg-black/80 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all backdrop-blur-md z-10"
            title="Expand View"
          >
            <i className="fas fa-expand-alt"></i>
          </button>

          {/* Navigation Arrows */}
          {project.media.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-6 top-1/2 -translate-y-1/2 p-2 md:p-4 bg-black/50 hover:bg-black/80 text-white rounded-full transition-all backdrop-blur-md"
                aria-label="Previous image"
              >
                <i className="fas fa-chevron-left text-sm md:text-xl"></i>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-6 top-1/2 -translate-y-1/2 p-2 md:p-4 bg-black/50 hover:bg-black/80 text-white rounded-full transition-all backdrop-blur-md"
                aria-label="Next image"
              >
                <i className="fas fa-chevron-right text-sm md:text-xl"></i>
              </button>
            </>
          )}

          {/* Image Counter */}
          {project.media.length > 1 && (
            <div className="absolute bottom-6 right-6 px-2 md:px-4 py-2 bg-black/50 text-white text-sm font-medium rounded-full backdrop-blur-md">
              {currentImageIndex + 1} / {project.media.length}
            </div>
          )}
        </div>

        {/* Thumbnails */}
        {project.media.length > 1 && (
          <div className="flex gap-4 p-1 bg-muted/30 rounded-none overflow-x-auto mb-5 no-scrollbar">
            {project.media.map((image, idx) => (
              <button
                key={idx}
                onClick={() => goToImage(idx)}
                className={`flex-shrink-0 w-32 h-20 rounded-sm border-2 transition-all overflow-hidden ${
                  idx === currentImageIndex
                    ? "border-primary scale-105 shadow-lg"
                    : "border-border hover:border-primary/50"
                }`}
              >
                {image?.match(/\.(mp4|webm|ogg)$/i) ? (
                  <div className="relative w-full h-full">
                    <video
                      src={`/${image}`}
                      className="w-full h-full object-cover"
                      muted
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <i className="fas fa-play text-white text-xs"></i>
                    </div>
                  </div>
                ) : (
                  <img
                    src={`/${image}`}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Project Details */}
        <div className=" space-y-6">
          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              About
            </h3>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
              {project.fullDescription || project.description}
            </p>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech_stack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-primary/10 text-primary border border-primary/30  text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">
              Links
            </h3>
            <div className="flex flex-wrap gap-3">
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 box animated-fill-opp bg-foreground text-background hover:text-foreground border border-backround font-medium "
                >
                  <i className="fas fa-external-link-alt"></i>
                  View Live
                </a>
              )}
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 box animated-fill-opp bg-foreground text-background hover:text-foreground border border-foreground font-medium "
                >
                  <i className="fab fa-github"></i>
                  View Code
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Overlay Lightbox */}
      {isFullscreen && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center animate-in fade-in duration-300">
          {/* Close Button */}
          <button
            onClick={() => setIsFullscreen(false)}
            className="absolute top-6 right-6 p-4 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all z-20"
          >
            <i className="fas fa-times text-2xl"></i>
          </button>

          {/* Main Content */}
          <div className="w-full h-full flex items-center justify-center p-4 md:p-12 relative">
            {project.media[currentImageIndex]?.match(/\.(mp4|webm|ogg)$/i) ? (
              <video
                src={`/${project.media[currentImageIndex]}`}
                className="max-w-full max-h-full object-contain shadow-2xl"
                controls
                autoPlay
                playsInline
              />
            ) : (
              <img
                src={`/${project.media[currentImageIndex]}`}
                alt={project.title}
                className="max-w-full max-h-full object-contain shadow-2xl select-none"
              />
            )}

            {/* Lightbox Navigation */}
            {project.media.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 md:left-8 p-4 md:p-6 text-white/50 hover:text-white hover:bg-white/5 rounded-full transition-all"
                >
                  <i className="fas fa-arrow-left text-2xl md:text-4xl"></i>
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 md:right-8 p-4 md:p-6 text-white/50 hover:text-white hover:bg-white/5 rounded-full transition-all"
                >
                  <i className="fas fa-arrow-right text-2xl md:text-4xl"></i>
                </button>
              </>
            )}
          </div>

          {/* Info Footer */}
          <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center gap-2 pointer-events-none">
            <p className="text-white/90 text-lg font-medium drop-shadow-md px-4 text-center">
              {project.title}
            </p>
            {project.media.length > 1 && (
              <p className="text-white/50 font-mono text-sm tracking-widest">
                {currentImageIndex + 1} / {project.media.length}
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

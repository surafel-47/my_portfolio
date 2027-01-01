import { certificates } from "../data/projects";

export default function CertificatesSection() {
  const isSingle = certificates.length === 1;

  return (
    <section
      id="certificates"
      className="py-20 md:py-24 px-6 md:px-12 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <div className="text-center mb-14 md:mb-16">
        <h2 className="font-poppins text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
          <span className="text-foreground">My </span>
          <span className="text-outline">Certifications</span>
        </h2>
        <p className="font-poppins text-sm sm:text-base text-secondary-text max-w-xl mx-auto mt-4">
          Professional certifications and bootcamps I&apos;ve completed.
        </p>
      </div>

      {/* Certificates Grid */}
      <div
        className={
          isSingle
            ? "max-w-md mx-auto"
            : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        }
      >
        {certificates.map((certificate) => (
          <CertificateCard key={certificate.id} certificate={certificate} />
        ))}
      </div>
    </section>
  );
}

function CertificateCard({ certificate }) {
  return (
    <article className="group border border-foreground bg-background card-shadow overflow-hidden">
      {/* Image Preview */}
      <div className="relative bg-secondary overflow-hidden">
        <img
          src={certificate.image || "/projectFallback.svg"}
          alt={certificate.title}
          className="w-full h-64 sm:h-72 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {certificate.issueDate && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
            <p className="font-mono text-xs text-white/90">
              {certificate.issueDate}
            </p>
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className="p-5 border-t border-foreground">
        <h3 className="font-poppins text-lg font-bold text-foreground mb-2 leading-snug">
          {certificate.title}
        </h3>

        <div className="mb-5 flex items-center gap-2 text-sm">
          <span className="text-secondary-text">Issued by</span>
          <a
            href={certificate.issuedByLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground font-bold underline underline-offset-4 decoration-foreground/40 hover:decoration-foreground transition-colors"
          >
            {certificate.issuedBy}
          </a>
        </div>

        <a
          href={certificate.downloadLink}
          download
          className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-foreground bg-foreground text-background hover:text-foreground animated-fill-opp btn-shadow font-mono text-sm font-bold cursor-pointer"
        >
          <i className="fas fa-download text-xs"></i>
          Download
        </a>
      </div>
    </article>
  );
}

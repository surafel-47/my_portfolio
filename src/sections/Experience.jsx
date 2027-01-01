const workExperience = [
  {
    role: "AI & Full Stack Engineer",
    company: "RiverAI",
    url: "https://riverai.co.uk/",
    period: "2026 – Present",
    featured: true,
    summary: (
      <>
        End-to-end engineering on{" "}
        <a
          href="https://aligntalk.ai/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-foreground underline underline-offset-4 decoration-foreground/40 hover:decoration-foreground inline-flex items-center gap-1 transition-colors"
        >
          AlignTalk AI
          <i className="fas fa-arrow-up-right-from-square text-[10px]"></i>
        </a>{" "}
        (Align), driving core product architecture from AI systems to
        user-facing features.
      </>
    ),
    highlights: [
      <>
        Built the <strong>agentic AI</strong> workflows powering AlignTalk
        AI&apos;s core interactive capabilities.
      </>,
      <>
        Developed <strong>mood and fatigue tracking</strong> features to deliver
        meaningful, real-time insights.
      </>,
      <>
        Designed and implemented <strong>data privacy</strong> controls and
        privacy-first data handling across the platform.
      </>,
    ],
    tags: [
      "Agentic AI",
      "AlignTalk AI",
      "Mood & Fatigue Tracking",
      "Data Privacy",
    ],
  },
  {
    role: "Software Developer",
    company: "MMCY Tech",
    url: "https://mmcy.com",
    period: "2024 – Present",
    summary: null,
    highlights: [
      <>
        Built <strong>agentic systems</strong> and an{" "}
        <strong>AI assistant agent for workspaces</strong> to automate workflows
        and assist teams internally.
      </>,
      <>
        Developed a full-suite{" "}
        <strong>booth reservation &amp; booking platform</strong> with{" "}
        <strong>Stripe</strong> and payment integrations.
      </>,
      <>
        Built internal <strong>Asset Management</strong> and self-service{" "}
        <strong>Help Desk</strong> systems for requisitions, asset tracking, and
        support ticketing.
      </>,
      <>
        Automated 20+ <strong>KPI</strong> and{" "}
        <strong>ISO evaluation reports</strong> to speed up operational
        reporting and decision-making.
      </>,
    ],
    tags: ["Agentic AI", "Workspace AI", "Stripe", "Asset Management"],
  },
  {
    role: "Full Stack Developer",
    company: "Ethiopian Road Authority",
    url: "https://www.era.gov.et",
    period: "2024 · Contractual",
    summary: (
      <>
        Developed a <strong>Python-based</strong> web portal for the national
        Heavy Vehicles Load registration system.
      </>
    ),
    highlights: [
      <>
        Developed <strong>Axle Load Management Module</strong>
      </>,
      <>
        Implemented <strong>Road Condition Inspection System</strong>
      </>,
      <>
        Integrated <strong>digital payment systems</strong> (including Telebirr)
      </>,
      <>
        Enhanced <strong>Reporting Dashboard</strong>
      </>,
    ],
    tags: ["Python", "Axle Load", "Digital Payments", "Dashboards"],
  },
];

const education = [
  {
    title: "MMCY FullStack Developer Bootcamp",
    institution: "MMCY Tech",
    url: "https://www.mmcy.com/bootcamp",
    period: "2024",
    description: (
      <>
        FullStack Development Training in <strong>Vue.js</strong> and{" "}
        <strong>Node.js (Express)</strong>.
      </>
    ),
    tags: ["Vue.js", "Node.js", "Express"],
  },
  {
    title: "BSc Computer Science",
    institution: "HiLCoE College, Addis Ababa",
    url: "https://www.hilcoe.edu.et",
    period: "2020 – 2024",
    description: (
      <>
        <strong>HiLCoE College</strong>, Addis Ababa
      </>
    ),
    tags: ["Computer Science", "BSc Degree"],
  },
  {
    title: "Microsoft Azure Fundamentals",
    institution: "Microsoft",
    url: "https://learn.microsoft.com/en-us/certifications/azure-fundamentals/",
    period: "2023",
    description: (
      <>
        <strong>Cloud computing</strong> fundamentals and{" "}
        <strong>Azure services</strong> training.
      </>
    ),
    tags: ["Cloud Computing", "Azure"],
  },
];

/* Decorative SVG splash background (easy to remove in one line below) */
function ExperienceSplashBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Top-left organic lime splash */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        className="absolute -top-24 -left-36 w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] text-hero-panel"
      >
        <path
          d="M428.5 112.4C479.8 162.1 524.2 225.7 526.8 293.8C529.4 361.9 490.2 434.5 430.3 478.2C370.4 521.9 289.8 536.7 215.6 516.3C141.4 495.9 73.6 440.3 49.3 369.5C25 298.7 44.2 212.7 95.8 153.6C147.4 94.5 231.4 62.3 305.5 64.9C379.6 67.5 377.2 62.7 428.5 112.4Z"
          fill="currentColor"
        />
        <path
          d="M454 148C496 196 520 264 510 326C500 388 456 444 398 478C340 512 268 524 202 498C136 472 76 408 66 338C56 268 96 192 152 142C208 92 280 68 344 82C408 96 412 100 454 148Z"
          stroke="var(--foreground)"
          strokeOpacity="0.1"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
      </svg>

      {/* Bottom-right secondary organic splash */}
      <svg
        viewBox="0 0 500 500"
        fill="none"
        className="absolute -bottom-28 -right-28 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] text-hero-panel"
      >
        <path
          d="M362.7 96.4C409.4 134.8 446.1 190.5 451.8 250.3C457.5 310.1 432.2 374 385.1 416.8C338 459.6 269.1 481.3 206.3 465.4C143.5 449.5 86.8 396 63.4 332.6C40 269.2 49.9 195.9 91.2 143.1C132.5 90.3 205.2 58 271.4 61.2C337.6 64.4 316 58 362.7 96.4Z"
          fill="currentColor"
        />
        <circle
          cx="120"
          cy="140"
          r="6"
          fill="var(--foreground)"
          fillOpacity="0.12"
        />
        <circle
          cx="148"
          cy="118"
          r="3.5"
          fill="var(--foreground)"
          fillOpacity="0.15"
        />
      </svg>

      {/* Subtle dot cluster behind Education header */}
      <svg
        viewBox="0 0 140 90"
        fill="none"
        className="hidden lg:block absolute top-28 right-12 w-36 text-foreground/15"
      >
        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 6 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={col * 24 + 8}
              cy={row * 24 + 8}
              r="2"
              fill="currentColor"
            />
          ))
        )}
      </svg>
    </div>
  );
}

function TagList({ tags }) {
  return (
    <div className="flex flex-wrap gap-2 pt-3">
      {tags.map((tag) => (
        <span
          key={tag}
          className="font-mono text-[11px] px-2.5 py-1 border border-foreground/25 text-foreground/80 bg-background"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function ColumnHeader({ icon, title }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <span className="w-10 h-10 flex items-center justify-center bg-foreground text-background border border-foreground card-shadow shrink-0">
        <i className={`fas ${icon} text-sm`}></i>
      </span>
      <h3 className="font-poppins text-2xl font-bold text-foreground tracking-tight">
        {title}
      </h3>
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-20 md:py-24 overflow-x-clip"
    >
      <ExperienceSplashBg />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header (matches Hero style) */}
        <div className="text-center mb-14 md:mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-secondary-text">
            Background
          </span>
          <h2 className="font-poppins text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mt-2">
            <span className="text-foreground">My </span>
            <span className="text-outline">Journey</span>
          </h2>
        </div>

        {/* Side-by-Side Timelines */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-12 items-start">
          {/* Work Experience */}
          <div>
            <ColumnHeader icon="fa-laptop-code" title="Work Experience" />
            <div className="relative pl-8 sm:pl-9 border-l-2 border-foreground/25 space-y-7">
              {workExperience.map((item) => (
                <article key={item.company} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[40px] sm:-left-[44px] top-6 w-3.5 h-3.5 border-2 border-background ${
                      item.featured ? "bg-accent" : "bg-foreground"
                    }`}
                  />
                  <div
                    className={`border border-foreground p-6 card-btn-shadow cursor-pointer ${
                      item.featured ? "bg-hero-panel/45" : "bg-background"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-poppins text-lg sm:text-xl font-bold text-foreground leading-snug">
                            {item.role}
                          </h4>
                          {item.featured && (
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-foreground text-background">
                              Latest
                            </span>
                          )}
                        </div>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary-text hover:text-foreground transition-colors mt-0.5"
                        >
                          <span>{item.company}</span>
                          <i className="fas fa-arrow-up-right-from-square text-[11px]"></i>
                        </a>
                      </div>
                      <span
                        className={`font-mono text-xs font-bold px-3 py-1.5 text-foreground border border-foreground/20 self-start whitespace-nowrap ${
                          item.featured ? "bg-background" : "bg-hero-panel"
                        }`}
                      >
                        {item.period}
                      </span>
                    </div>

                    {item.summary && (
                      <p className="text-sm text-secondary-text leading-relaxed mb-3">
                        {item.summary}
                      </p>
                    )}

                    {item.highlights.length > 0 && (
                      <ul className="list-disc pl-5 space-y-2 text-sm text-secondary-text leading-relaxed">
                        {item.highlights.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    )}

                    <TagList tags={item.tags} />
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <ColumnHeader icon="fa-graduation-cap" title="Education" />
            <div className="relative pl-8 sm:pl-9 border-l-2 border-foreground/25 space-y-7">
              {education.map((item) => (
                <article key={item.title} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[40px] sm:-left-[44px] top-6 w-3.5 h-3.5 bg-foreground border-2 border-background"
                  />
                  <div className="border border-foreground bg-background p-6 card-btn-shadow cursor-pointer">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        <h4 className="font-poppins text-lg sm:text-xl font-bold text-foreground leading-snug">
                          {item.title}
                        </h4>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary-text hover:text-foreground transition-colors mt-0.5"
                        >
                          <span>{item.institution}</span>
                          <i className="fas fa-arrow-up-right-from-square text-[11px]"></i>
                        </a>
                      </div>
                      <span className="font-mono text-xs font-bold px-3 py-1.5 bg-hero-panel text-foreground border border-foreground/20 self-start whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-sm text-secondary-text leading-relaxed">
                      {item.description}
                    </p>
                    <TagList tags={item.tags} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

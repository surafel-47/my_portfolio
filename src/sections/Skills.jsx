/* Subtle blueprint grid + soft lime accent wash behind Skills (easy to remove) */
function SkillsPatternBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Faded dot-grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(var(--foreground) 1.25px, transparent 1.25px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, black 40%, transparent 100%)",
        }}
      />

      {/* Soft lime-tinted accent glow anchored in the top-right corner */}
      <div className="absolute -top-24 -right-24 w-[520px] h-[520px] bg-hero-panel/40 blur-3xl rounded-full" />
    </div>
  );
}

export default function SkillsSection() {
  const skills = [
    {
      icon: "fas fa-robot",
      title: "AI & Agentic Systems",
      description:
        "Building agentic workflows, workspace AI assistants, and automated pipelines.",
      tags: ["Agentic AI", "MS Foundry", "n8n", "AI Assistants"],
    },
    {
      icon: "fab fa-react",
      title: "Next.js & React",
      description:
        "Modern architectures, SSR, and resilient state & data fetching across web platforms.",
      tags: ["Next.js", "React", "Zustand", "TanStack Query"],
    },
    {
      icon: "fab fa-vuejs",
      title: "Nuxt.js & Vue",
      description:
        "Full-stack Vue apps with Composition API, SSR/SSG rendering, and structured state.",
      tags: ["Nuxt.js", "Vue 3", "Pinia", "SSR"],
    },
    {
      icon: "fas fa-server",
      title: "Django & Nest.js",
      description:
        "Backend APIs, authentication, relational modeling, and scalable server architecture.",
      tags: ["Django", "Nest.js", "REST APIs", "ORM"],
    },
    {
      icon: "fas fa-mobile-screen-button",
      title: "Flutter & React Native",
      description:
        "Cross-platform mobile development focused on smooth UX for iOS and Android.",
      tags: ["Flutter", "React Native", "iOS", "Android"],
    },
    {
      icon: "fas fa-tools",
      title: "Tools & DevOps",
      description:
        "Version control, fast build tooling, automated pipelines, and production deploys.",
      tags: ["Git", "Vite", "CI/CD", "Vercel"],
    },
  ];

  return (
    <>
      <div className="max-w-[90vw] mx-auto bg-foreground h-[1px]"></div>

      <section id="skills" className="relative py-20 md:py-24 overflow-x-clip">
        <SkillsPatternBg />

        <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-14 md:mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-secondary-text">
              Toolkit
            </span>
            <h2 className="font-poppins text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mt-2">
              <span className="text-foreground">Skills &amp; </span>
              <span className="text-outline">Expertise</span>
            </h2>
            <p className="font-poppins text-sm sm:text-base text-secondary-text max-w-xl mx-auto mt-4">
              Core technologies and systems I use to ship reliable, AI-powered
              products.
            </p>
          </div>

          {/* Balanced 3x2 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => (
              <article
                key={skill.title}
                className="group p-6 bg-background border border-foreground card-btn-shadow animated-fill cursor-pointer flex flex-col justify-between gap-5 text-foreground hover:text-background"
              >
                <div>
                  <div className="mb-5">
                    <i className={`${skill.icon} text-3xl`}></i>
                  </div>

                  <h3 className="font-poppins text-lg font-bold leading-snug mb-2">
                    {skill.title}
                  </h3>

                  <p className="text-sm text-secondary-text group-hover:text-background/85 leading-relaxed transition-colors">
                    {skill.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-2 py-0.5 border border-foreground/25 text-foreground/80 bg-background group-hover:border-background/35 group-hover:text-background group-hover:bg-transparent transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

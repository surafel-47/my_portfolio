export default function SkillsSection() {
  const skills = [
    {
      icon: "fab fa-react",
      title: "Next.js & React",
      description:
        "Modern framework architectures, server-side rendering, and robust state/data fetching with Zustand and TanStack Query",
    },

    {
      icon: "fab fa-vuejs",
      title: "Nuxt.js & Vue",
      description:
        "Full-stack Vue frameworks, Composition API, static/server-side rendering, and state with Pinia",
    },
    {
      icon: "fab fa-python",
      title: "Python & Django",
      description: "REST APIs, ORM, authentication and authorization",
    },
    {
      icon: "fab fa-flutter",
      title: "Flutter",
      description: "Cross-platform mobile development for iOS and Android",
    },
    {
      icon: "fas fa-database",
      title: "Databases",
      description: "PostgreSQL, MongoDB, Firebase, Redis",
    },
    {
      icon: "fas fa-tools",
      title: "Tools & More",
      description: "Git, Vite, CI/CD, Vercel deployment,Vite",
    },
  ];

  return (
    <>
      <div class="max-w-[90vw] my-15 mx-auto bg-foreground h-[1px]"></div>

      <section className="px-6 bg-background text-foreground">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center">
            My Skills & Expertise
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className={`bg-background p-6 border border-foreground box animated-fill hover:text-background`}
              >
                <div className="text-4xl mb-4">
                  <i className={skill.icon}></i>
                </div>
                <h4 className="text-lg font-bold font-display mb-2">
                  {skill.title}
                </h4>
                <p className="text-sm">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function Experience() {
  return (
    <>
      <div class="max-w-[90vw] my-15 mx-auto bg-foreground h-[1px]"></div>
      <section
        id="experience"
        className="py-5 max-w-7xl mx-auto bg-gradient-to-b from-background to-background"
      >
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center text-foreground ">
            Experience &amp; Education
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            {/* Work Experience */}
            <div className="space-y-8">
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
                <i className="fas fa-laptop-code text-foreground"></i>Work
                Experience
              </h3>
              <div className="border-l-4 border-foreground pl-6 space-y-8">
                {/* MMCY Tech */}
                <div className="glass-effect p-6 box">
                  <div className="flex justify-between items-start mb-3">
                    <a
                      href="https://mmcy.com"
                      target="_blank"
                      className="text-foreground hover:text-accent underline transition-colors font-semibold text-lg"
                    >
                      Software Developer - MMCY Tech
                      <i className="ml-3 fas fa-external-link-alt"></i>
                    </a>
                    <div className="flex items-center gap-2 text-sm font-bold text-secondary-text">
                      <i className="fas fa-calendar-alt"></i>
                      <span>2024 - Present</span>
                    </div>
                  </div>
                  <ul className="text-secondary-text text-sm list-disc list-inside space-y-3">
                    <li>
                      Developed a unified internal <strong>Asset Management system</strong>
                      used across departments for item requests, purchase
                      requisitions, and asset movement tracking, improving
                      operational visibility and reporting workflows.
                    </li>
                    <li>
                      Built automated reporting pipelines generating 20+ <strong>KPI</strong>
                      and <strong>ISO evaluation reports</strong>, enabling faster data
                      analysis and more efficient decision-making processes.
                    </li>
                    <li>
                      Designed and developed a self-service <strong>Help Desk</strong> and
                      support management system for handling company internal
                      ticket submissions, issue tracking, and internal
                      support workflows.
                    </li>
                    <li>
                      Worked on the development of a full-suite <strong>booth
                      reservation and booking platform</strong> with
                      customer-facing interfaces, reservation management,
                      and <strong>payment integration</strong> capabilities.
                    </li>
                  </ul>
                </div>

                {/* Ethiopian Road Authority */}
                <div className="glass-effect p-6 box">
                  <div className="flex justify-between items-start mb-3">
                    <a
                      href="https://www.era.gov.et"
                      target="_blank"
                      className="text-foreground hover:text-accent underline transition-colors font-semibold text-lg"
                    >
                      Full Stack Developer - Ethiopian Road Authority
                      <i className="ml-3 fas fa-external-link-alt"></i>
                    </a>
                    <div className="flex items-center gap-2 text-sm font-bold text-secondary-text">
                      <i className="fas fa-calendar-alt"></i>
                      <span>2024 (Contractual)</span>
                    </div>
                  </div>
                  <p className="text-secondary-text mb-3 text-sm">
                    Developed a <strong>Python-based</strong> web portal for Heavy Vehicles Load
                    registration system used throughout the country.
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-secondary-text">
                    <li>Developed <strong>Axle Load Management Module</strong></li>
                    <li>Implemented <strong>Road Condition Inspection System</strong></li>
                    <li>Integrated <strong>Telebirr Payment System</strong></li>
                    <li>Enhanced <strong>Reporting Dashboard</strong></li>
                  </ul>
                </div>

                {/* Crooze Company */}
                <div className="glass-effect p-6 box">
                  <div className="flex justify-between items-start mb-3">
                    <a
                      href="https://www.crooze.com"
                      target="_blank"
                      className="text-foreground hover:text-accent underline transition-colors font-semibold text-lg"
                    >
                      Mobile App Developer - Crooze Company
                      <i className="ml-3 fas fa-external-link-alt"></i>
                    </a>
                    <div className="flex items-center gap-2 text-sm font-bold text-secondary-text">
                      <i className="fas fa-calendar-alt"></i>
                      <span>2023 - 2024</span>
                    </div>
                  </div>
                  <p className="text-secondary-text text-sm">
                    Worked on mobile applications with <strong>React Native</strong> and <strong>Flutter</strong>
                    for Crooze Shared Ride School App
                  </p>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="space-y-8">
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
                <i className="fas fa-graduation-cap text-foreground"></i>
                Education
              </h3>
              <div className="border-l-4 border-foreground pl-6 space-y-8">
                {/* MMCY Bootcamp */}
                <div className="glass-effect p-6 box">
                  <div className="flex justify-between items-start mb-3">
                    <a
                      href="https://www.mmcy.com/bootcamp"
                      target="_blank"
                      className="text-foreground hover:text-accent underline transition-colors font-semibold text-lg"
                    >
                      MMCY FullStack Developer Bootcamp
                      <i className="ml-3 fas fa-external-link-alt"></i>
                    </a>
                    <div className="flex items-center gap-2 text-sm font-bold text-secondary-text">
                      <i className="fas fa-calendar-alt"></i>
                      <span>2024</span>
                    </div>
                  </div>
                  <p className="text-secondary-text text-sm">
                    FullStack Development Training in <strong>Vue.js</strong> and
                    <strong>Node.js (Express)</strong>
                  </p>
                </div>

                {/* BSc Computer Science */}
                <div className="glass-effect p-6 box">
                  <div className="flex justify-between items-start mb-3">
                    <a
                      href="https://www.hilcoe.edu.et"
                      target="_blank"
                      className="text-foreground hover:text-accent underline transition-colors font-semibold text-lg"
                    >
                      BSc Computer Science
                      <i className="ml-3 fas fa-external-link-alt"></i>
                    </a>
                    <div className="flex items-center gap-2 text-sm font-bold text-secondary-text">
                      <i className="fas fa-calendar-alt"></i>
                      <span>2020 - 2024</span>
                    </div>
                  </div>
                  <p className="text-secondary-text text-sm">
                    <strong>HiLCoE College</strong>, Addis Ababa
                  </p>
                </div>

                {/* Microsoft Azure */}
                <div className="glass-effect p-6 box">
                  <div className="flex justify-between items-start mb-3">
                    <a
                      href="https://learn.microsoft.com/en-us/certifications/azure-fundamentals/"
                      target="_blank"
                      className="text-foreground hover:text-accent underline transition-colors font-semibold text-lg"
                    >
                      Microsoft Azure Fundamentals
                      <i className="ml-3 fas fa-external-link-alt"></i>
                    </a>
                    <div className="flex items-center gap-2 text-sm font-bold text-secondary-text">
                      <i className="fas fa-calendar-alt"></i>
                      <span>2023</span>
                    </div>
                  </div>
                  <p className="text-secondary-text text-sm">
                    <strong>Cloud computing</strong> fundamentals and <strong>Azure services</strong> training
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

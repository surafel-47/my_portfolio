import { NavLink } from "react-router-dom";
import { useState } from "react";

const ERROR_MESSAGES = [
  "404: This one's definitely your fault, not mine.",
  "Relax, the page just went on a permanent vacation.",
  "Page is in a quantum state — simultaneously here and not here.",
];

export default function NotFound() {
  const [randomError] = useState(
    () => ERROR_MESSAGES[Math.floor(Math.random() * ERROR_MESSAGES.length)]
  );

  return (
    <main className="min-h-[80vh] flex items-center justify-center bg-background px-6 pt-32 pb-20">
      <div className="w-full max-w-2xl">
        <div className="border border-foreground bg-background p-8 sm:p-12 card-shadow mb-8">
          <div className="mb-8 space-y-2">
            <h1
              className="font-poppins text-6xl sm:text-7xl font-extrabold glitch-text text-foreground"
              data-text="404"
            >
              404
            </h1>
            <p className="font-mono text-sm text-secondary-text">
              {randomError}
            </p>
          </div>

          <div className="mb-8 p-5 border border-foreground/25 bg-hero-panel/45">
            <p className="font-mono text-xs uppercase tracking-wider font-bold text-foreground mb-2">
              Possible Solutions
            </p>
            <ul className="font-poppins text-sm text-foreground/85 space-y-1.5 list-disc pl-5">
              <li>Check your URL (typos happen, we don&apos;t judge)</li>
              <li>Head back home or browse the projects below</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <NavLink
              to="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-shadow animated-fill-opp border border-foreground bg-foreground text-background hover:text-foreground font-mono text-sm font-bold cursor-pointer"
            >
              <i className="fas fa-arrow-left text-xs"></i>
              <span>Go Home</span>
            </NavLink>
            <NavLink
              to="/projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-shadow animated-fill border border-foreground bg-background text-foreground hover:text-background font-mono text-sm font-bold cursor-pointer"
            >
              <i className="fas fa-folder-open text-xs"></i>
              <span>View Projects</span>
            </NavLink>
          </div>
        </div>

        <p className="text-center font-poppins text-sm text-secondary-text">
          While you&apos;re here, consider this a rare achievement unlocked.
        </p>
      </div>
    </main>
  );
}

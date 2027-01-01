import { useEffect, useState } from "react";
import { ContactInfos } from "../data/contact-info.js";

export default function HeroSection() {
  const descText =
    "I design and build reliable, clean, and high-performance digital products. Focused on crafting elegant architectures and polished user experiences across web platforms.";
  const [typewriterText, setTypewriterText] = useState("");

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setTypewriterText(descText.slice(0, i));
      i++;
      if (i > descText.length) clearInterval(timer);
    }, 20);

    return () => clearInterval(timer);
  }, []);

  const socialLabels = ["GitHub", "LinkedIn", "WhatsApp", "Email"];
  const verticalSocials = ContactInfos.filter((info) =>
    socialLabels.includes(info.label)
  ).sort(
    (a, b) => socialLabels.indexOf(a.label) - socialLabels.indexOf(b.label)
  );

  return (
    <section
      id="about"
      className="relative bg-background flex flex-col min-h-[100svh] lg:h-[100svh] overflow-hidden"
    >
      {/* Main Split Hero Area */}
      <div className="relative flex-1 flex flex-col justify-center min-h-0">
        {/* Right-side pastel panel (extends behind navbar on desktop) */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 right-0 bottom-0 w-[52%] bg-hero-panel z-0"
        />

        {/* Desktop Portrait (shifted left-ish in pastel panel, 15% smaller, uncropped) */}
        <div className="hidden lg:flex absolute top-20 right-0 bottom-0 w-[52%] items-end justify-start lg:pl-6 xl:pl-10 z-10 pointer-events-none">
          <img
            src="/portrait.png"
            alt="Surafel Zewdu"
            className="h-[85%] max-h-[85%] w-auto max-w-[85%] object-contain object-bottom block select-none"
          />
        </div>

        {/* Left-side vertical social links & divider line */}
        <div className="hidden lg:flex flex-col items-center justify-between absolute left-8 top-32 bottom-0 w-10 z-20">
          <div className="flex flex-col gap-6 items-center">
            {verticalSocials.map((social) => (
              <a
                key={social.id}
                href={social.link}
                target={social.link.startsWith("http") ? "_blank" : undefined}
                rel={
                  social.link.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                title={social.label}
                aria-label={social.label}
                className="text-lg text-secondary-text hover:text-foreground hover:scale-110 transition-transform duration-200"
              >
                <i className={social.icon}></i>
              </a>
            ))}
          </div>
          <div className="w-[1.5px] bg-foreground/35 flex-1 min-h-[120px] mt-6"></div>
        </div>

        {/* Content Grid */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-6 md:px-12 lg:pl-24 pt-28 lg:pt-20 flex-1 flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-0 pointer-events-none">
          {/* Left Bio Content */}
          <div className="lg:w-1/2 py-4 lg:py-8 relative z-20 space-y-6 pointer-events-auto">
            <div className="space-y-1">
              <p className="font-poppins text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
                Hi! I&apos;m
              </p>
              <h1 className="font-poppins font-extrabold text-[clamp(3rem,6.8vw,6.25rem)] leading-[1.02] tracking-tight text-outline lg:whitespace-nowrap select-none">
                Surafel Zewdu
              </h1>
            </div>

            <p className="font-poppins text-sm sm:text-base text-secondary-text leading-relaxed max-w-md min-h-[84px]">
              {typewriterText}
              <span className="animate-pulse font-semibold text-foreground">
                |
              </span>
            </p>

            {/* Mobile/tablet horizontal socials */}
            <div className="flex lg:hidden items-center gap-5 pt-1">
              {verticalSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.link}
                  target={social.link.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.link.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  title={social.label}
                  aria-label={social.label}
                  className="text-lg text-secondary-text hover:text-foreground transition-colors"
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="/surafel_zewdu_cv.pdf"
                download
                className="px-8 py-4 bg-foreground text-background animated-fill-opp btn-shadow border border-foreground hover:border-foreground hover:text-foreground cursor-pointer font-mono font-bold"
              >
                <i className="fas fa-download mr-2"></i>
                Download CV
              </a>
              <a
                href="#contact"
                className="px-8 py-4 bg-background border border-foreground text-foreground btn-shadow font-mono font-bold animated-fill cursor-pointer hover:text-background"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Mobile/Tablet Portrait (stacked cleanly, uncropped) */}
          <div className="flex lg:hidden justify-center items-end bg-hero-panel pt-8 px-4 -mx-6 md:-mx-12 w-[calc(100%+3rem)] md:w-[calc(100%+6rem)] self-stretch pointer-events-auto">
            <img
              src="/portrait.png"
              alt="Surafel Zewdu"
              className="w-full max-w-md h-auto object-contain object-bottom block select-none"
            />
          </div>
        </div>
      </div>

      {/* Bottom Explore More Strip */}
      <div className="w-full bg-background py-4 flex justify-center items-center relative z-20 shrink-0">
        <a
          href="#experience"
          className="font-poppins text-xs sm:text-sm font-medium text-foreground/80 hover:text-foreground inline-flex items-center gap-2 group transition-colors"
        >
          <span>Explore more</span>
          <i className="fas fa-arrow-down text-xs transition-transform duration-200 group-hover:translate-y-1"></i>
        </a>
      </div>
    </section>
  );
}

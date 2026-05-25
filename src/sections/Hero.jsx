import ProfileImage from "/profile.jpg";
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

  // Filter essential socials for the vertical bar
  const socialLabels = ["GitHub", "LinkedIn", "Telegram", "Email"];
  const verticalSocials = ContactInfos.filter((info) =>
    socialLabels.includes(info.label)
  ).sort((a, b) => socialLabels.indexOf(a.label) - socialLabels.indexOf(b.label));

  return (
    <section id="about" className="relative min-h-[90vh] flex items-center bg-background pt-32 pb-20 px-6 md:px-12 overflow-hidden">
      {/* Sidebar Social Links with vertical line */}
      <div className="hidden lg:flex flex-col items-center justify-between absolute left-8 bottom-0 top-32 w-10 z-10">
        <div className="flex flex-col gap-6 items-center">
          {verticalSocials.map((social) => (
            <a
              key={social.id}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              title={social.label}
              className="text-xl text-secondary-text hover:text-foreground hover:scale-115 transition-all duration-300"
            >
              <i className={social.icon}></i>
            </a>
          ))}
        </div>
        <div className="w-[1.5px] bg-foreground/35 flex-1 min-h-[150px] mt-6"></div>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pl-0 lg:pl-16">
        {/* Bio content */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest font-mono text-secondary-text border-b border-foreground/30 pb-1">
              Software Developer
            </span>
            <h2 className="text-5xl md:text-7xl font-bold font-display leading-[1.1] text-foreground tracking-tight">
              Surafel Zewdu
            </h2>
            <p className="text-md md:text-xl text-secondary-text/80 font-mono tracking-wide">
              Next.js · Nuxt · Django · Node.js · BaaS
            </p>
          </div>
          
          <p className="text-md md:text-lg text-secondary-text leading-relaxed min-h-[80px]">
            {typewriterText}
            <span className="animate-pulse font-bold text-foreground">|</span>
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="/surafel_zewdu_cv.pdf"
              download
              className="px-8 py-4 bg-foreground text-background animated-fill-opp box border border-foreground hover:border-foreground transition-colors hover:text-foreground cursor-pointer font-mono font-bold"
            >
              <i className="fas fa-download mr-2"></i>
              Download CV
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border border-foreground text-foreground box font-mono font-bold animated-fill cursor-pointer hover:text-background transition-all"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Profile Image card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-80 md:w-[350px] group">
            <img
              src={ProfileImage}
              alt="Surafel Zewdu"
              className="relative w-full h-auto object-contain border border-foreground/10 p-2 bg-background shadow-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

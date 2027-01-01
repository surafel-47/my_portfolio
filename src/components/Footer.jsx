import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { ContactInfos } from "../data/contact-info";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { label: "Home", link: "/" },
    { label: "Experience", link: "#experience" },
    { label: "Projects", link: "/projects" },
    { label: "Certifications", link: "#certificates" },
    { label: "Skills", link: "#skills" },
    { label: "Contact", link: "#contact" },
  ];

  const footerSocials = ContactInfos.filter(
    (info) => info.label !== "Telegram" && info.label !== "GitHub"
  );

  const scrollToSection = (hash) => {
    if (location.pathname !== "/") {
      navigate("/", { replace: false });
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0e0e0e] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/15">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <NavLink
              to="/"
              onClick={scrollToTop}
              className="inline-block font-poppins font-extrabold text-3xl leading-[1.02] tracking-tight text-white"
            >
              <span className="block">Surafel</span>
              <span className="block text-transparent [-webkit-text-stroke:1px_#ffffff]">
                Zewdu.
              </span>
            </NavLink>
            <p className="font-poppins text-base text-white/70 max-w-sm leading-relaxed">
              AI &amp; Full Stack Developer building reliable, clean, and
              high-performance digital products.
            </p>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 font-mono text-sm text-white/80 hover:text-white border border-white/25 hover:border-white px-4 py-2.5 transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <i className="fas fa-arrow-up text-xs"></i>
            </button>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-sm uppercase tracking-widest text-white/55 mb-5">
              Navigation
            </h4>
            <ul className="space-y-3 text-base">
              {navLinks.map((item) => (
                <li key={item.label}>
                  {item.link.startsWith("#") ? (
                    <button
                      onClick={() => scrollToSection(item.link)}
                      className="text-white/80 hover:text-white animated-underline-white cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <NavLink
                      to={item.link}
                      onClick={item.link === "/" ? scrollToTop : undefined}
                      className="text-white/80 hover:text-white animated-underline-white"
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-sm uppercase tracking-widest text-white/55 mb-5">
              Connect
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3.5 text-base">
              {footerSocials.map((info) => {
                const isExternal = info.link.startsWith("http");
                return (
                  <li key={info.id}>
                    <a
                      href={info.link}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2.5 text-white/80 hover:text-white group"
                    >
                      <i className={`${info.icon} text-base w-5 text-center`}></i>
                      <span className="animated-underline-white">
                        {info.label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-white/65">
          <p className="leading-relaxed">
            © {currentYear} Surafel Zewdu.
            <br />
            <span className="text-white/55">
              I made this with React and Tailwind CSS.
            </span>
          </p>
          <p className="font-poppins text-sm">
            Design inspiration from{" "}
            <a
              href="https://www.fenriz-gym.com/en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f3fad2] font-semibold hover:underline underline-offset-4"
            >
              Fenriz Gym
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

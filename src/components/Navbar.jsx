import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

export default function Navbar() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Ignore storage errors (e.g., restricted browsing contexts)
    }
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const atTop = currentY <= 40;
      setIsAtTop(atTop);

      if (atTop || isMobileMenuOpen) {
        setIsVisible(true);
      } else if (currentY > lastScrollY.current && currentY > 80) {
        // Scrolling down: hide navbar
        setIsVisible(false);
      } else if (currentY < lastScrollY.current) {
        // Scrolling up: snap navbar back in
        setIsVisible(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobileMenuOpen]);

  const toggleTheme = () => setIsDark(!isDark);
  const handleLinkClick = () => setIsMobileMenuOpen(false);

  const scrollOrNavigate = (link) => {
    if (link.startsWith("#")) {
      if (location.pathname !== "/") {
        navigate("/", { replace: false });
        setTimeout(() => {
          document.querySelector(link)?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        document.querySelector(link)?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(link);
    }
    handleLinkClick();
  };

  const links = [
    { name: "About me", link: "#about" },
    { name: "Experience", link: "#experience" },
    { name: "Projects", link: "/projects" },
    { name: "Contact", link: "#contact" },
  ];

  const isLinkActive = (link) => {
    if (link === "/projects") return location.pathname.startsWith("/projects");
    if (link === "#about") return location.pathname === "/" && !location.hash;
    return location.hash === link;
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-transform duration-200 ease-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      } ${
        isAtTop && !isMobileMenuOpen
          ? "bg-transparent"
          : "bg-background shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex justify-between items-center">
        {/* Stacked Logo Wordmark */}
        <NavLink
          to="/"
          className="font-poppins font-extrabold text-lg leading-[1.05] tracking-tight text-foreground"
        >
          <span className="block">Surafel</span>
          <span className="block">Zewdu.</span>
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-10">
          {links.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollOrNavigate(link.link)}
              className={`font-poppins text-sm font-medium text-foreground cursor-pointer nav-link-underline ${
                isLinkActive(link.link) ? "is-active" : ""
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Right side: Theme toggle and mobile menu button */}
        <div className="flex items-center gap-3">
          <button
            id="themeToggle"
            className="p-2 rounded-lg hover:bg-foreground/10 transition-colors cursor-pointer text-foreground"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            <i className={`fas ${isDark ? "fa-sun" : "fa-moon"} text-base`}></i>
          </button>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-foreground/10 transition-colors cursor-pointer text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <i
              className={`fas ${
                isMobileMenuOpen ? "fa-times" : "fa-bars"
              } text-lg`}
            ></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col space-y-3">
            {links.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollOrNavigate(link.link)}
                className="text-left font-poppins text-foreground text-sm font-medium py-2 hover:opacity-70 transition-opacity cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

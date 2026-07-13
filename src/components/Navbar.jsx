import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "contact"];
      let currentSection = "home";

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            currentSection = sectionId;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/50 dark:bg-surface/50 backdrop-blur-xl border-b border-white/10 shadow-sm">
      <div className="flex justify-between items-center px-gutter py-4 max-w-container-max mx-auto">
        <a className="font-headline-sm text-headline-sm font-bold text-on-surface" href="#home">
          Alfan Zuhdi Assyura
        </a>
        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`font-body-md text-body-md transition-colors ${
                  isActive
                    ? "text-primary font-bold after:content-[''] after:block after:w-1 after:h-1 after:bg-primary after:mx-auto after:rounded-full"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
        <a
          className="hidden md:block px-6 py-2 bg-[#6366F1] text-white font-bold rounded-lg hover:brightness-110 hover:-translate-y-1 transition-all duration-300 active:scale-95 text-center"
          href="#"
        >
          Download CV
        </a>
        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-on-surface p-2 focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="material-symbols-outlined">
            {isMobileMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-surface-container border-b border-white/10 px-gutter py-4 flex flex-col space-y-4">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-body-md text-body-md transition-colors ${
                  isActive
                    ? "text-primary font-bold"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            className="w-full px-6 py-2 bg-[#6366F1] text-white font-bold rounded-lg hover:brightness-110 active:scale-95 text-center block"
            href="#"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Download CV
          </a>
        </div>
      )}
    </nav>
  );
}

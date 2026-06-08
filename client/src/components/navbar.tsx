import { useEffect, useState } from "react";

export function Navbar() {
  const [activeSection, setActiveSection] = useState("work");
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  const navLinks = [
    { label: "Почему", id: "benefits" },
    { label: "Работы", id: "work" },
    { label: "Услуги", id: "services" },
    { label: "Этапы", id: "steps" },
    { label: "Связь", id: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolling
          ? "bg-white shadow-sm"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-xl font-display font-bold text-foreground">
          DESIGN.CO
        </div>

        <div className="hidden sm:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`text-sm font-medium transition-colors ${
                activeSection === link.id
                  ? "text-foreground"
                  : "text-gray-600 hover:text-foreground"
              }`}
              data-testid={`link-${link.id}`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="sm:hidden">
          <select
            onChange={(e) => scrollToSection(e.target.value)}
            className="text-sm font-medium px-3 py-2 bg-white border border-[#e5e5e5] rounded"
            data-testid="mobile-nav-select"
          >
            <option value="benefits">Почему</option>
            <option value="work">Работы</option>
            <option value="services">Услуги</option>
            <option value="steps">Этапы</option>
            <option value="contact">Связь</option>
          </select>
        </div>
      </div>
    </nav>
  );
}

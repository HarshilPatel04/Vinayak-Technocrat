import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/router";

export default function Header({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  const isContactPage = router.pathname === "/contact";

  useEffect(() => {
    const onScroll = () => {
      if (!isContactPage) {
        setIsScrolled(window.scrollY > 50);
      }

      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isContactPage) {
      setIsScrolled(true);
    } else {
      window.addEventListener("scroll", onScroll);
    }

    return () => window.removeEventListener("scroll", onScroll);
  }, [isContactPage, isMobileMenuOpen]);

  const navLinks = [
    { label: "Home", href: "/#home", id: "home" },
    { label: "About", href: "/#about", id: "about" },
    { label: "Services", href: "/#services", id: "services" },
    { label: "Contact", href: "/contact", id: "contact" },
  ];

  const isActive = (href, id) => {
    if (href.startsWith("/#")) {
      return activeSection === id;
    }
    return router.asPath === href;
  };

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLogoClick = (e) => {
    e.preventDefault();

    if (router.pathname !== "/") {
      // ✅ Redirect to homepage and scroll to #home
      router.push("/#home");
    } else {
      // ✅ Scroll smoothly if already on homepage
      const el = document.querySelector("#home");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }

    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* ✅ Logo with scroll or redirect */}
        <a
          href="/#home"
          onClick={handleLogoClick}
          className={`transition-all cursor-pointer ${
            isScrolled
              ? ""
              : "bg-white/10 backdrop-blur-md px-3 py-2 rounded-xl border border-white/20 shadow"
          }`}
        >
          <Image
            src="/logo.png"
            width={160}
            height={50}
            alt="Vinayak Technocrat"
            className={`object-contain drop-shadow-md transition-all ${
              isScrolled ? "" : "invert-0"
            }`}
            priority
          />
        </a>

        {/* Desktop Nav */}
        <ul
          className={`hidden md:flex space-x-8 font-medium transition-all ${
            isScrolled ? "text-primary" : "text-white"
          }`}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={handleNavClick}
                className={`hover:text-accent transition ${
                  isActive(link.href, link.id) ? "text-accent font-semibold" : ""
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`md:hidden text-2xl font-bold ${
            isScrolled ? "text-primary" : "text-white"
          } transition duration-200`}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Nav (animated dropdown) */}
      <div
        className={`
          md:hidden bg-white px-6 overflow-hidden transition-all duration-500 ease-in-out
          ${isMobileMenuOpen ? "max-h-[500px] py-4 opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <ul className="space-y-4 text-primary font-medium">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={handleNavClick}
                className={`block hover:text-accent transition ${
                  isActive(link.href, link.id) ? "text-accent font-semibold" : ""
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

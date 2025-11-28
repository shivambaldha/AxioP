import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/industry", label: "Industry" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
];

export function Header() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
      data-testid="header"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Link href="/" data-testid="link-home-logo">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 1012 1012"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M305.345 155.117a1055.36 1055.36 0 0 0 6.549 20.926C412.83 486.754 640.812 700.622 856.276 707.391 786.504 828.483 655.773 910 506 910c-223.123 0-404-180.913-404-404.082 0-150.124 81.848-281.127 203.345-350.801Z"
                    fill="#fff"
                  />
                </svg>
              </div>
              <span
                className={`font-semibold text-lg transition-colors ${
                  isScrolled ? "text-foreground" : "text-white"
                }`}
              >
                AxiometryAI
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8" data-testid="nav-desktop">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`text-sm font-medium transition-colors cursor-pointer ${
                    location === link.href
                      ? isScrolled
                        ? "text-primary"
                        : "text-white"
                      : isScrolled
                      ? "text-muted-foreground hover:text-foreground"
                      : "text-white/80 hover:text-white"
                  }`}
                  data-testid={`link-nav-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              data-cal-namespace="v1"
              data-cal-link="shivambaldha/v1"
              data-cal-config='{"layout":"month_view"}'
              className={`hidden md:flex rounded-full px-6 py-2 transition-all text-sm font-medium ${
                isScrolled
                  ? "bg-foreground text-background hover:bg-foreground/90"
                  : "bg-white text-foreground hover:bg-white/90"
              }`}
              data-testid="button-talk-to-us"
            >
              Talk to us
            </button>

            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className={isScrolled ? "text-foreground" : "text-white"} />
              ) : (
                <Menu className={isScrolled ? "text-foreground" : "text-white"} />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <>
            <div
              className="md:hidden fixed inset-0 top-20 bg-black/20 backdrop-blur-sm z-40"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <div
              className="md:hidden absolute top-20 left-0 right-0 bg-white shadow-xl py-4 z-50 animate-in slide-in-from-top-2 duration-200"
              data-testid="nav-mobile"
            >
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <div
                    className={`px-6 py-4 text-base font-medium cursor-pointer transition-colors ${
                      location === link.href
                        ? "text-primary bg-primary/5 border-l-2 border-primary"
                        : "text-foreground hover:text-primary hover:bg-muted/30"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {link.label}
                  </div>
                </Link>
              ))}
              <div className="px-6 pt-4">
                <button
                  data-cal-namespace="v1"
                  data-cal-link="shivambaldha/v1"
                  data-cal-config='{"layout":"month_view"}'
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full rounded-full px-6 py-2 bg-foreground text-background hover:bg-foreground/90 transition-colors text-sm font-medium"
                  data-testid="button-mobile-talk-to-us"
                >
                  Talk to us
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}

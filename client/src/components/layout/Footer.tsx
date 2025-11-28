import { Link } from "wouter";

const productLinks = [
  { href: "/products#axio-text-to-sql", label: "Axio Text-to-SQL" },
  { href: "/products#ai-sdr", label: "Ai-SDR" },
  { href: "/products#axio-parser", label: "Axio Parser" },
  { href: "/products#axio-insight", label: "Axio Insight" },
];

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/industry", label: "Industry Solutions" },
];

const serviceLinks = [
  { href: "/services#ai-ml", label: "AI & Machine Learning" },
  { href: "/services#custom-dev", label: "Custom Development" },
  { href: "/services#low-code", label: "Low-Code Solutions" },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link href="/">
              <div className="flex items-center gap-2 cursor-pointer mb-6" data-testid="link-footer-logo">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 1012 1012"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M305.345 155.117a1055.36 1055.36 0 0 0 6.549 20.926C412.83 486.754 640.812 700.622 856.276 707.391 786.504 828.483 655.773 910 506 910c-223.123 0-404-180.913-404-404.082 0-150.124 81.848-281.127 203.345-350.801Z"
                      fill="#000"
                    />
                  </svg>
                </div>
                <span className="font-semibold text-lg text-white">AxiometryAI</span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              Transforming businesses with enterprise-grade AI solutions.
              From generative AI to custom development, we deliver innovation
              that drives results.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Products</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span
                      className="text-sm text-white/60 hover:text-white transition-colors cursor-pointer"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span
                      className="text-sm text-white/60 hover:text-white transition-colors cursor-pointer"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span
                      className="text-sm text-white/60 hover:text-white transition-colors cursor-pointer"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} AxiometryAI. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-sm text-white/40 hover:text-white transition-colors"
              data-testid="link-privacy"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm text-white/40 hover:text-white transition-colors"
              data-testid="link-terms"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

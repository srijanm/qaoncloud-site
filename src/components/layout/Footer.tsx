import Link from "next/link";
import Image from "next/image";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Why QAonCloud", href: "/why" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Industries", href: "/industries/fintech" },
  { label: "About Us", href: "/about" },
];

const utilityLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms & Conditions", href: "#" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-surface-dark">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
          {/* Logo & Tagline */}
          <div className="md:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/images/logo.svg"
                alt="QAonCloud"
                width={160}
                height={36}
                className="h-8 w-auto"
              />
            </Link>
            <p className="text-sm text-muted max-w-xs">
              AI-accelerated QA testing services. Ship faster with dedicated
              engineers powered by intelligent automation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Utility Pages */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Utility Pages
            </h3>
            <ul className="flex flex-col gap-2.5">
              {utilityLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-muted">
              <li>123 QA Street, Suite 100</li>
              <li>San Francisco, CA 94102</li>
              <li className="mt-1">
                <a
                  href="tel:+1234567890"
                  className="hover:text-white transition-colors"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@qaoncloud.com"
                  className="hover:text-white transition-colors"
                >
                  hello@qaoncloud.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/[0.06]">
          <p className="text-sm text-muted text-center">
            &copy; {new Date().getFullYear()} QAonCloud. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { navLinks } from "./Navbar";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  return (
    <div
      className={`fixed inset-0 z-40 bg-surface-dark transition-transform duration-300 ease-in-out lg:hidden ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Content starts below the navbar */}
      <div className="pt-20 px-4 pb-8 h-full overflow-y-auto flex flex-col">
        <nav className="flex-1 flex flex-col gap-1">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label}>
                <button
                  onClick={() =>
                    setExpandedItem(
                      expandedItem === link.label ? null : link.label
                    )
                  }
                  className="flex items-center justify-between w-full min-h-[48px] py-3 px-2 text-lg text-white hover:text-brand transition-colors"
                >
                  {link.label}
                  <ChevronDown
                    className={`w-5 h-5 text-muted transition-transform duration-300 ${
                      expandedItem === link.label ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    expandedItem === link.label
                      ? "max-h-[200px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pl-4 pb-2 flex flex-col gap-1">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={onClose}
                        className="min-h-[44px] py-2.5 px-2 text-base text-muted hover:text-white transition-colors flex items-center"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="min-h-[48px] py-3 px-2 text-lg text-white hover:text-brand transition-colors flex items-center"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Mobile CTA */}
        <div className="pt-6 mt-auto">
          <Button href="#contact" variant="primary" fullWidth>
            Talk to an Expert
          </Button>
        </div>
      </div>
    </div>
  );
}

import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Button({
  children,
  href,
  variant = "primary",
  fullWidth = false,
  onClick,
  className = "",
}: ButtonProps) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 h-12 px-6 text-sm md:h-14 md:px-8 md:text-base";

  const variants = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    secondary:
      "border border-white/10 text-white hover:border-white/20 hover:bg-white/[0.03]",
  };

  const widthClass = fullWidth ? "w-full sm:w-auto" : "";

  const classes = `${base} ${variants[variant]} ${widthClass} ${className}`;

  const content = (
    <>
      {children}
      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {content}
    </button>
  );
}

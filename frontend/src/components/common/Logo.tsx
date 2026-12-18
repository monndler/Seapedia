import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  tone?: "default" | "light";
}

const Logo = ({ className, tone = "default" }: LogoProps) => (
  <Link
    to="/"
    aria-label="Seapedia home"
    className={cn(
      "inline-flex items-center gap-2 font-heading text-xl font-bold tracking-tight",
      tone === "light" ? "text-white" : "text-foreground",
      className
    )}
  >
    <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="6" className={tone === "light" ? "fill-white" : "fill-brand-600"} />
      <path
        d="M5 13c3.5-4 7-4 10.5 0s7 4 11.5 0"
        className={tone === "light" ? "stroke-brand-600" : "stroke-white"}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M5 21c3.5-4 7-4 10.5 0s7 4 11.5 0"
        className="stroke-coral-500"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
    Seapedia
  </Link>
);

export default Logo;

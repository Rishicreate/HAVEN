import Link from "next/link";
import { Globe, Mail, MessageSquare, Share2, Sparkles } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "About", href: "/about" },
  { label: "Login", href: "/login" },
];

const SOCIAL_LINKS = [
  { label: "Haven Website", href: "/", icon: Globe },
  { label: "Contact Haven", href: "/about", icon: Mail },
  { label: "Community Reflections", href: "/dashboard", icon: MessageSquare },
  { label: "Share Haven", href: "/about", icon: Share2 },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border/80 bg-cream-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-foreground transition-opacity hover:opacity-85"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sage-100 text-sage-600 ring-1 ring-sage-200/80">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">
                Haven
              </span>
            </Link>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              A warm, non-clinical journaling space designed for reflection and
              everyday clarity across every stage of life.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-sage-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2" aria-label="Social links">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                title={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-sage-200 hover:bg-sage-50 hover:text-sage-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Haven — Non-Clinical Wellness Journal</p>
          <p>
            Reflective wellness tool only · Not a substitute for professional
            medical or clinical care.
          </p>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { ArrowRight, Feather, Heart, Sparkles } from "lucide-react";

const AGE_GROUPS = ["10–17", "18–25", "26–59", "60+"];

export default function Hero({
  headline = "A kinder place to unpack your mind, at any age.",
  subheadline = "Haven is a calm, non-clinical journaling and mental clarity space shaped around your rhythm—whether you are sorting through school stress, busy workdays, or quiet seasons of life.",
  primaryLabel = "Get Started",
  primaryHref = "/login",
  secondaryLabel = "Explore Dashboard",
  secondaryHref = "/dashboard",
}) {
  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-cream-50 via-cream-100 to-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sage-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-clay-100/60 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-sage-200 bg-sage-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sage-700 sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Non-clinical wellness journal · All ages welcome</span>
          </div>

          <h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
            {headline}
          </h1>

          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href={primaryHref}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-base font-semibold text-primary-foreground shadow-sm transition-all hover:bg-sage-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span>{primaryLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href={secondaryHref}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-card px-6 py-3 text-base font-semibold text-foreground shadow-xs transition-colors hover:border-sage-200 hover:bg-sage-50 hover:text-sage-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {secondaryLabel}
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-muted-foreground sm:text-sm">
            <span className="font-medium text-foreground/80">Designed for:</span>
            {AGE_GROUPS.map((group) => (
              <span
                key={group}
                className="rounded-full border border-border/80 bg-cream-50 px-3 py-1 font-medium text-muted-foreground"
              >
                {group}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-border/90 bg-card p-6 shadow-sm sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-sage-700">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sage-100 text-sage-600">
                  <Feather className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>Gentle prompt preview</span>
              </div>
              <span className="rounded-full bg-cream-200 px-3 py-1 text-xs font-medium text-muted-foreground">
                No pressure
              </span>
            </div>

            <blockquote className="mt-5 font-display text-xl font-medium leading-snug text-foreground sm:text-2xl">
              &ldquo;What feels slightly heavy right now—and what is one small
              kindness you could offer yourself today?&rdquo;
            </blockquote>

            <div className="mt-6 space-y-3 rounded-2xl bg-cream-100/90 p-4">
              <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                <span>Sample mood check-in</span>
                <span>Calm · Grounded</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Unwinding", "Hopeful", "Quiet", "Grateful"].map((tag, idx) => (
                  <span
                    key={tag}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      idx === 0
                        ? "bg-sage-100 text-sage-700"
                        : "border border-border/80 bg-card text-muted-foreground"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs leading-relaxed text-muted-foreground">
              <Heart className="h-4 w-4 shrink-0 text-clay-500" aria-hidden="true" />
              <span>
                Private by design. Always reflective—never diagnostic or clinical.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

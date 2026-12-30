import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Layers,
  MessageCircleHeart,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

const FEATURES = [
  {
    title: "Daily Journaling",
    description:
      "Capture small moments, worries, or wins in a quiet, distraction-free journal that adapts its tone to your age group and energy level.",
    image: <BookOpen className="h-6 w-6" aria-hidden="true" />,
    actionLabel: "Start reflecting",
    onActionHref: "/dashboard",
  },
  {
    title: "4-Layer Mental Health Hub",
    description:
      "Move gently across Mind, Body, Habits, and Connection—a simple, non-clinical map to help you notice patterns without judgment.",
    image: <Layers className="h-6 w-6" aria-hidden="true" />,
    actionLabel: "Explore the hub",
    onActionHref: "/dashboard",
  },
  {
    title: "Mental Clarity Workbench",
    description:
      "Untangle racing thoughts with bite-sized prompts, breathing pauses, and structured thought-sorting tools designed for everyday overwhelm.",
    image: <Compass className="h-6 w-6" aria-hidden="true" />,
    actionLabel: "Open workbench",
    onActionHref: "/dashboard",
  },
  {
    title: "Safe Place AI Companion",
    description:
      "A warm, reflective conversation partner that listens first and offers gentle perspective—never diagnosing, lecturing, or rushing you.",
    image: <MessageCircleHeart className="h-6 w-6" aria-hidden="true" />,
    actionLabel: "Learn our approach",
    onActionHref: "/about",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        <Hero />

        <section
          aria-labelledby="features-heading"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-sage-600">
              Inside Haven
            </p>
            <h2
              id="features-heading"
              className="mt-2 text-balance font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              Four quiet spaces built for everyday clarity
            </h2>
            <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Pick one simple check-in or take your time exploring each space.
              Everything here is designed to feel welcoming, gentle, and easy to
              return to.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FEATURES.map((feature) => (
              <Card
                key={feature.title}
                title={feature.title}
                description={feature.description}
                image={feature.image}
                actionLabel={feature.actionLabel}
                onActionHref={feature.onActionHref}
              />
            ))}
          </div>
        </section>

        <section className="border-t border-border/70 bg-cream-100/70">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-sage-200/80 bg-card p-7 shadow-xs sm:p-10 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Ready to make room for a calmer day?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Create a simple placeholder profile and pick the age group
                  that fits you best. Full cloud sync and journaling tools arrive
                  in upcoming milestones.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link
                  href="/login"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-xs transition-colors hover:bg-sage-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-cream-50 px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-sage-200 hover:bg-sage-50 hover:text-sage-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Read Our Mission
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

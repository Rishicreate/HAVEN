import Link from "next/link";
import { ArrowRight, HeartHandshake, Shield, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About — Haven",
  description:
    "Learn about Haven's warm, non-clinical, all-ages mission for reflective journaling and mental clarity.",
};

const PILLARS = [
  {
    title: "Warm & Non-Clinical",
    description:
      "Haven uses everyday, compassionate language instead of clinical labels or diagnoses. It is a calm journal and reflection companion—not a medical tool.",
    image: <HeartHandshake className="h-6 w-6" aria-hidden="true" />,
  },
  {
    title: "Built for Every Age",
    description:
      "Whether you are navigating school as a teen, early adulthood, family and career years, or later life, Haven adapts its tone so everyone feels spoken to respectfully.",
    image: <Users className="h-6 w-6" aria-hidden="true" />,
  },
  {
    title: "Quiet & Respectful Privacy",
    description:
      "No noisy feeds, streaks that punish missed days, or social pressure. Haven is designed as a peaceful corner you can return to whenever you need space.",
    image: <Shield className="h-6 w-6" aria-hidden="true" />,
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        <section className="border-b border-border/70 bg-gradient-to-b from-cream-50 to-background">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-sage-600">
              Our Mission
            </p>
            <h1 className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              A softer space for reflection, shaped for every stage of life
            </h1>
            <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Haven started with a simple idea: checking in with your own mind
              should feel warm, approachable, and pressure-free—never cold,
              intimidating, or overly clinical. We are building an all-ages
              personalized journaling and mental clarity app for readers aged
              10–17, 18–25, 26–59, and 60+, so anyone can slow down, untangle
              thoughts, and find a bit more steadiness in their day.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Note: This Week 2 milestone showcases our frontend foundations and
              placeholder routes. Haven is strictly a non-clinical wellness
              journal and is not intended to diagnose, treat, or replace
              qualified healthcare professionals.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="pillars-heading"
          className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <h2
            id="pillars-heading"
            className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            What guides Haven
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <Card
                key={pillar.title}
                title={pillar.title}
                description={pillar.description}
                image={pillar.image}
              />
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/login"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-xs transition-colors hover:bg-sage-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>Create a placeholder account</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-card px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-sage-200 hover:bg-sage-50 hover:text-sage-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              View Dashboard Preview
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

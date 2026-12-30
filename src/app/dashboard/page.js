import {
  BookOpen,
  Compass,
  Layers,
  MessageCircleHeart,
  Sun,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Dashboard — Haven",
  description:
    "Your calm overview space inside Haven for daily journaling, mental clarity, and gentle check-ins.",
};

const OVERVIEW_CARDS = [
  {
    title: "Today's Check-In",
    description:
      "Placeholder overview: you have not started a reflection yet today. When journaling launches, quick prompts and mood tags will live right here.",
    image: <Sun className="h-6 w-6" aria-hidden="true" />,
    actionLabel: "Coming soon",
  },
  {
    title: "Recent Journal Entries",
    description:
      "Placeholder overview: 0 saved entries connected. Once database storage is wired up, your private entries and weekly reflections will appear here.",
    image: <BookOpen className="h-6 w-6" aria-hidden="true" />,
    actionLabel: "Preview layout",
    onActionHref: "/",
  },
  {
    title: "4-Layer Mental Health Hub",
    description:
      "Placeholder overview: check in softly across Mind, Body, Habits, and Connection to spot everyday patterns at your own pace.",
    image: <Layers className="h-6 w-6" aria-hidden="true" />,
    actionLabel: "Learn about Haven",
    onActionHref: "/about",
  },
  {
    title: "Mental Clarity Workbench",
    description:
      "Placeholder overview: guided thought-sorting prompts and calming reset tools will be available here in an upcoming milestone.",
    image: <Compass className="h-6 w-6" aria-hidden="true" />,
    actionLabel: "Back to home",
    onActionHref: "/",
  },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        <section className="border-b border-border/70 bg-gradient-to-b from-cream-50 to-background">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-sage-200 bg-sage-50 px-3.5 py-1 text-xs font-semibold text-sage-700">
              <MessageCircleHeart className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Week 2 placeholder workspace</span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Welcome to your Dashboard
            </h1>
            <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Take a breath and settle in. This placeholder dashboard previews
              the layout where your daily reflections, clarity tools, and
              personal rhythm will come together—with no account or backend
              required yet.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="overview-heading"
          className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="overview-heading"
                className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                Overview
              </h2>
              <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                Simple preview cards rendered with the shared Haven{" "}
                <code className="rounded bg-cream-200 px-1.5 py-0.5 text-xs font-medium text-foreground">
                  Card
                </code>{" "}
                component.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {OVERVIEW_CARDS.map((item) => (
              <Card
                key={item.title}
                title={item.title}
                description={item.description}
                image={item.image}
                actionLabel={item.actionLabel}
                onActionHref={item.onActionHref}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

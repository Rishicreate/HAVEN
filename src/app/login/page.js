"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Eye, EyeOff, Lock, Mail, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AGE_GROUPS = [
  { value: "10-17", label: "10–17", note: "School & growing up" },
  { value: "18-25", label: "18–25", note: "Early chapters" },
  { value: "26-59", label: "26–59", note: "Work & daily balance" },
  { value: "60+", label: "60+", note: "Wisdom & quiet pace" },
];

export default function LoginPage() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [ageGroup, setAgeGroup] = useState("18-25");
  const [showPassword, setShowPassword] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const actionText = mode === "login" ? "log in" : "sign up";
    setSubmittedMessage(
      `Thanks! This is a frontend-only Week 2 preview, so your request to ${actionText} (age group ${ageGroup}) was not sent to a server yet.`
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="w-full max-w-md">
          <div className="text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-100 text-sage-600 ring-1 ring-sage-200/80">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {mode === "login" ? "Welcome back" : "Create your Haven"}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              A placeholder form shell for upcoming authentication—no account or
              database is connected yet.
            </p>
          </div>

          <div className="mt-8 rounded-3xl border border-border/90 bg-card p-6 shadow-sm sm:p-8">
            <div
              role="tablist"
              aria-label="Authentication mode"
              className="grid grid-cols-2 gap-1 rounded-full bg-cream-200/80 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "login"}
                onClick={() => {
                  setMode("login");
                  setSubmittedMessage("");
                }}
                className={`rounded-full py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  mode === "login"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "signup"}
                onClick={() => {
                  setMode("signup");
                  setSubmittedMessage("");
                }}
                className={`rounded-full py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  mode === "signup"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-foreground"
                >
                  Email address
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    className="h-11 w-full rounded-2xl border border-input bg-cream-50 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-ring/40"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-foreground"
                >
                  Password
                </label>
                <div className="relative mt-1.5">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={
                      mode === "login" ? "current-password" : "new-password"
                    }
                    placeholder="••••••••"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    className="h-11 w-full rounded-2xl border border-input bg-cream-50 pl-10 pr-11 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-ring/40"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-cream-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="age-group"
                  className="block text-sm font-semibold text-foreground"
                >
                  Age group
                </label>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Helps Haven adapt its journaling tone gently to your stage of
                  life.
                </p>
                <select
                  id="age-group"
                  name="ageGroup"
                  value={ageGroup}
                  onChange={(event) => setAgeGroup(event.target.value)}
                  className="mt-2 h-11 w-full rounded-2xl border border-input bg-cream-50 px-3.5 text-sm font-medium text-foreground transition-colors focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-ring/40"
                >
                  {AGE_GROUPS.map((group) => (
                    <option key={group.value} value={group.value}>
                      {group.label} — {group.note}
                    </option>
                  ))}
                </select>

                <div
                  className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4"
                  aria-label="Quick age group selection"
                >
                  {AGE_GROUPS.map((group) => {
                    const selected = ageGroup === group.value;
                    return (
                      <button
                        key={group.value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setAgeGroup(group.value)}
                        className={`rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          selected
                            ? "border-sage-500 bg-sage-100 text-sage-700"
                            : "border-border bg-cream-50 text-muted-foreground hover:border-sage-200 hover:text-foreground"
                        }`}
                      >
                        {group.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-xs transition-colors hover:bg-sage-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                {mode === "login" ? "Continue to Haven" : "Create Preview Profile"}
              </button>
            </form>

            {submittedMessage ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 flex items-start gap-2.5 rounded-2xl border border-sage-200 bg-sage-50 p-3.5 text-xs leading-relaxed text-sage-700"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-sage-600"
                  aria-hidden="true"
                />
                <span>{submittedMessage}</span>
              </div>
            ) : null}

            <p className="mt-5 text-center text-xs text-muted-foreground">
              Just exploring?{" "}
              <Link
                href="/dashboard"
                className="font-semibold text-sage-600 underline-offset-4 hover:underline"
              >
                Preview the dashboard
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

const features = [
  {
    title: "Backtest Any Angle",
    description:
      "Run historical simulations against past matchups to see how a betting idea would have performed before risking real money.",
  },
  {
    title: "Replay Real Slates",
    description:
      "Rerun previous game days, weeks, or seasons with your own filters, bankroll rules, and strategy logic.",
  },
  {
    title: "Measure What Matters",
    description:
      "Track ROI, hit rate, drawdown, and bankroll volatility in a clean analytics workspace built for testing ideas fast.",
  },
  {
    title: "Compare Strategies",
    description:
      "Stack multiple models and betting rules side by side to find what holds up over time instead of guessing from short-term runs.",
  },
];

const metrics = [
  { label: "Historical game data", value: "1M+" },
  { label: "Strategy permutations", value: "500+" },
  { label: "Simulation metrics", value: "20+" },
  { label: "Sports supported", value: "Growing" },
];

const steps = [
  {
    step: "01",
    title: "Build your strategy",
    description:
      "Define filters, market types, bet sizing rules, and entry logic based on the patterns you want to test.",
  },
  {
    step: "02",
    title: "Replay historical games",
    description:
      "Simulate your approach across prior slates, seasons, or specific date ranges using historical results.",
  },
  {
    step: "03",
    title: "Analyze performance",
    description:
      "Review profit curves, hit rate, drawdowns, and other analytics to see whether your edge actually holds up.",
  },
];

const faqs = [
  {
    question: "What does backtesting actually do?",
    answer:
      "Backtesting lets you apply a betting strategy to historical game data so you can evaluate performance before using it on live markets.",
  },
  {
    question: "Can I test bankroll rules too?",
    answer:
      "Yes. You can evaluate fixed unit sizing, percentage-based bankroll approaches, and compare how different sizing rules impact volatility and ROI.",
  },
  {
    question: "Is this only for advanced bettors?",
    answer:
      "No. The product is designed to help both casual and advanced users move from gut-feel picks to more structured decision-making.",
  },
];

type Theme = "dark" | "light";

export default function SportsBettingLandingPage() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") {
      return "dark";
    }

    const savedTheme = window.localStorage.getItem("bet-buddy-theme");
    return savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : "dark";
  });

  useEffect(() => {
    window.localStorage.setItem("bet-buddy-theme", theme);
  }, [theme]);

  const isDark = theme === "dark";

  const themeClasses = isDark
    ? {
        main: "bg-slate-950 text-slate-100",
        heroBorder: "border-white/10",
        heroGlow:
          "bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.20),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(16,185,129,0.12),transparent_25%)]",
        navBadge:
          "border border-white/10 bg-white/5 text-slate-300 shadow-lg shadow-black/10",
        toggle:
          "border-white/15 bg-white/5 text-white hover:bg-white/10",
        pill:
          "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
        heading: "text-white",
        body: "text-slate-300",
        muted: "text-slate-400",
        primaryButton: "bg-white text-slate-950 hover:bg-slate-200",
        secondaryButton:
          "border-white/15 bg-white/5 text-white hover:bg-white/10",
        metricCard: "border-white/10 bg-white/5",
        metricValue: "text-white",
        panelShell:
          "border-white/10 bg-white/5 shadow-2xl shadow-black/30 backdrop-blur-xl",
        panel: "border-white/10 bg-slate-900",
        panelDivider: "border-white/10",
        chip: "bg-emerald-400/15 text-emerald-300",
        statCard: "bg-slate-800/70",
        chartCard: "border-white/10 bg-slate-800/60",
        noteCard: "border-white/10 bg-white/5 text-slate-300",
        sectionBand: "border-white/10 bg-white/[0.03]",
        featureCard:
          "border-white/10 bg-white/5 hover:-translate-y-1 hover:bg-white/[0.07]",
        stepCard: "border-white/10 bg-slate-900/70",
        stepBadge: "bg-cyan-400/10 text-cyan-300",
        splitCard: "border-white/10 bg-white/5",
        faqCard: "border-white/10 bg-slate-900",
        faqDivider: "border-white/10",
        ctaCard:
          "border-white/10 bg-gradient-to-br from-cyan-500/10 via-slate-900 to-emerald-500/10 shadow-2xl shadow-cyan-950/20",
      }
    : {
        main: "bg-slate-50 text-slate-900",
        heroBorder: "border-slate-200",
        heroGlow:
          "bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.16),transparent_38%),radial-gradient(circle_at_80%_20%,rgba(16,185,129,0.14),transparent_28%)]",
        navBadge:
          "border border-slate-200 bg-white/80 text-slate-600 shadow-lg shadow-slate-200/70",
        toggle:
          "border-slate-300 bg-white/80 text-slate-900 hover:bg-white",
        pill:
          "border-emerald-500/20 bg-emerald-500/10 text-emerald-700",
        heading: "text-slate-950",
        body: "text-slate-700",
        muted: "text-slate-500",
        primaryButton: "bg-slate-950 text-white hover:bg-slate-800",
        secondaryButton:
          "border-slate-300 bg-white/75 text-slate-900 hover:bg-white",
        metricCard: "border-slate-200 bg-white/80 shadow-lg shadow-slate-200/70",
        metricValue: "text-slate-950",
        panelShell:
          "border-slate-200 bg-white/70 shadow-2xl shadow-cyan-100/70 backdrop-blur-xl",
        panel: "border-slate-200 bg-white",
        panelDivider: "border-slate-200",
        chip: "bg-emerald-500/10 text-emerald-700",
        statCard: "bg-slate-100",
        chartCard: "border-slate-200 bg-slate-50",
        noteCard: "border-slate-200 bg-white text-slate-700",
        sectionBand: "border-slate-200 bg-white/50",
        featureCard:
          "border-slate-200 bg-white/80 shadow-lg shadow-slate-200/70 hover:-translate-y-1 hover:bg-white",
        stepCard: "border-slate-200 bg-white/85 shadow-lg shadow-slate-200/70",
        stepBadge: "bg-cyan-500/10 text-cyan-700",
        splitCard: "border-slate-200 bg-white/85 shadow-lg shadow-slate-200/70",
        faqCard: "border-slate-200 bg-white shadow-lg shadow-slate-200/70",
        faqDivider: "border-slate-200",
        ctaCard:
          "border-slate-200 bg-gradient-to-br from-cyan-100 via-white to-emerald-100 shadow-2xl shadow-cyan-100/80",
      };

  return (
    <main
      className={`min-h-screen transition-colors duration-300 ${themeClasses.main}`}
    >
      <section
        className={`relative overflow-hidden border-b transition-colors duration-300 ${themeClasses.heroBorder}`}
      >
        <div className={`absolute inset-0 ${themeClasses.heroGlow}`} />

        <div className="relative mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-12">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className={`inline-flex w-fit items-center rounded-full px-4 py-2 text-sm ${themeClasses.navBadge}`}>
              Bet Buddy
            </div>

            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className={`inline-flex items-center justify-center rounded-2xl border px-4 py-2 text-sm font-medium transition ${themeClasses.toggle}`}
              aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            >
              {isDark ? "Light mode" : "Dark mode"}
            </button>
          </div>

          <div className="grid items-center gap-16 lg:grid-cols-2 lg:py-12">
            <div>
              <div
                className={`mb-6 inline-flex items-center rounded-full border px-3 py-1 text-sm ${themeClasses.pill}`}
              >
                Sports betting analytics, without the guesswork
              </div>

              <h1
                className={`max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl ${themeClasses.heading}`}
              >
                Backtest betting strategies against real games before you bet
                live.
              </h1>

              <p className={`mt-6 max-w-2xl text-lg leading-8 ${themeClasses.body}`}>
                Build strategies, rerun historical slates, and analyze what
                actually works. Your users get a faster way to test ideas,
                measure edge, and make sharper betting decisions with data.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#"
                  className={`inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-medium transition ${themeClasses.primaryButton}`}
                >
                  Start backtesting
                </a>
                <a
                  href="#features"
                  className={`inline-flex items-center justify-center rounded-2xl border px-6 py-3 text-sm font-medium transition ${themeClasses.secondaryButton}`}
                >
                  Explore features
                </a>
              </div>

              <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className={`rounded-2xl border p-4 backdrop-blur transition-colors duration-300 ${themeClasses.metricCard}`}
                  >
                    <div
                      className={`text-2xl font-semibold ${themeClasses.metricValue}`}
                    >
                      {metric.value}
                    </div>
                    <div className={`mt-1 text-sm ${themeClasses.muted}`}>
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div
                className={`rounded-3xl border p-4 transition-colors duration-300 ${themeClasses.panelShell}`}
              >
                <div
                  className={`rounded-[1.5rem] border p-6 transition-colors duration-300 ${themeClasses.panel}`}
                >
                  <div
                    className={`flex items-center justify-between border-b pb-4 transition-colors duration-300 ${themeClasses.panelDivider}`}
                  >
                    <div>
                      <div className={`text-sm ${themeClasses.muted}`}>
                        Strategy overview
                      </div>
                      <div
                        className={`mt-1 text-lg font-semibold ${themeClasses.heading}`}
                      >
                        NFL Underdog Spread Model
                      </div>
                    </div>
                    <div
                      className={`rounded-full px-3 py-1 text-sm font-medium ${themeClasses.chip}`}
                    >
                      +12.8% ROI
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    <div className={`rounded-2xl p-4 ${themeClasses.statCard}`}>
                      <div className={`text-sm ${themeClasses.muted}`}>Bets</div>
                      <div
                        className={`mt-2 text-2xl font-semibold ${themeClasses.heading}`}
                      >
                        428
                      </div>
                    </div>
                    <div className={`rounded-2xl p-4 ${themeClasses.statCard}`}>
                      <div className={`text-sm ${themeClasses.muted}`}>
                        Hit rate
                      </div>
                      <div
                        className={`mt-2 text-2xl font-semibold ${themeClasses.heading}`}
                      >
                        56.4%
                      </div>
                    </div>
                    <div className={`rounded-2xl p-4 ${themeClasses.statCard}`}>
                      <div className={`text-sm ${themeClasses.muted}`}>
                        Max drawdown
                      </div>
                      <div
                        className={`mt-2 text-2xl font-semibold ${themeClasses.heading}`}
                      >
                        -8.1u
                      </div>
                    </div>
                  </div>

                  <div
                    className={`mt-6 rounded-2xl border p-5 transition-colors duration-300 ${themeClasses.chartCard}`}
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <div className={`text-sm ${themeClasses.muted}`}>
                          Performance curve
                        </div>
                        <div
                          className={`text-base font-medium ${themeClasses.heading}`}
                        >
                          Rolling bankroll performance
                        </div>
                      </div>
                      <div className={`text-sm ${themeClasses.muted}`}>
                        2019-2025
                      </div>
                    </div>

                    <div className="flex h-40 items-end gap-2">
                      {[22, 38, 30, 52, 48, 65, 58, 78, 90, 84, 102, 118].map(
                        (h, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-t-xl bg-gradient-to-t from-emerald-500 to-cyan-400"
                            style={{ height: `${h}px` }}
                          />
                        ),
                      )}
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
                    <div
                      className={`rounded-2xl border p-4 transition-colors duration-300 ${themeClasses.noteCard}`}
                    >
                      Filter: Underdogs + divisional games
                    </div>
                    <div
                      className={`rounded-2xl border p-4 transition-colors duration-300 ${themeClasses.noteCard}`}
                    >
                      Sizing: Flat 1.5 units per wager
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
            Why it stands out
          </p>
          <h2
            className={`mt-4 text-3xl font-semibold tracking-tight sm:text-4xl ${themeClasses.heading}`}
          >
            Built for people who want to test ideas, not just track picks.
          </h2>
          <p className={`mt-4 text-lg ${themeClasses.muted}`}>
            Most sports betting tools stop at dashboards. This one helps users
            create hypotheses, simulate outcomes, and understand whether a
            strategy survives real historical data.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`rounded-3xl border p-6 transition ${themeClasses.featureCard}`}
            >
              <h3 className={`text-xl font-semibold ${themeClasses.heading}`}>
                {feature.title}
              </h3>
              <p className={`mt-3 leading-7 ${themeClasses.muted}`}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        className={`border-y transition-colors duration-300 ${themeClasses.sectionBand} `}
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-400">
                How it works
              </p>
              <h2
                className={`mt-4 text-3xl font-semibold tracking-tight sm:text-4xl ${themeClasses.heading}`}
              >
                From strategy idea to historical validation.
              </h2>
              <p className={`mt-4 text-lg ${themeClasses.muted}`}>
                The workflow is simple enough for casual bettors and deep enough
                for data-driven users who want something closer to a research
                tool.
              </p>
            </div>

            <div className="space-y-5">
              {steps.map((item) => (
                <div
                  key={item.step}
                  className={`rounded-3xl border p-6 transition-colors duration-300 ${themeClasses.stepCard}`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-semibold ${themeClasses.stepBadge}`}
                    >
                      {item.step}
                    </div>
                    <div>
                      <h3
                        className={`text-xl font-semibold ${themeClasses.heading}`}
                      >
                        {item.title}
                      </h3>
                      <p className={`mt-2 leading-7 ${themeClasses.muted}`}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div
            className={`rounded-3xl border p-8 transition-colors duration-300 ${themeClasses.splitCard}`}
          >
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
              Who it is for
            </p>
            <h2 className={`mt-4 text-3xl font-semibold ${themeClasses.heading}`}>
              A sharper workflow for serious bettors and sports data nerds.
            </h2>
            <div className={`mt-6 space-y-4 ${themeClasses.muted}`}>
              <p>
                Whether someone is experimenting with simple angle-based betting
                or building more advanced models, the product helps them
                validate decisions against reality.
              </p>
              <p>
                Instead of relying on screenshots, spreadsheets, or short win
                streaks, they can test strategies at scale and understand what
                actually holds up over time.
              </p>
            </div>
          </div>

          <div
            className={`rounded-3xl border p-8 transition-colors duration-300 ${themeClasses.faqCard}`}
          >
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-400">
              FAQ
            </p>
            <div className="mt-6 space-y-6">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className={`border-b pb-6 last:border-none last:pb-0 ${themeClasses.faqDivider}`}
                >
                  <h3 className={`text-lg font-semibold ${themeClasses.heading}`}>
                    {faq.question}
                  </h3>
                  <p className={`mt-2 leading-7 ${themeClasses.muted}`}>
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-8">
        <div
          className={`mx-auto max-w-5xl rounded-[2rem] border px-8 py-14 text-center transition-colors duration-300 ${themeClasses.ctaCard}`}
        >
          <h2
            className={`text-3xl font-semibold tracking-tight sm:text-4xl ${themeClasses.heading}`}
          >
            Turn betting ideas into repeatable research.
          </h2>
          <p className={`mx-auto mt-4 max-w-2xl text-lg ${themeClasses.body}`}>
            Give users a better way to validate strategies, test assumptions,
            and make data-backed betting decisions with confidence.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#"
              className={`inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-medium transition ${themeClasses.primaryButton}`}
            >
              Join the waitlist
            </a>
            <a
              href="#"
              className={`inline-flex items-center justify-center rounded-2xl border px-6 py-3 text-sm font-medium transition ${themeClasses.secondaryButton}`}
            >
              View product demo
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

import { motion } from "framer-motion";
import {
  PhoneOff,
  PhoneIncoming,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const stats = [
  { value: "97%", label: "Call answer rate" },
  { value: "< 3s", label: "Avg. pickup time" },
  { value: "2,400+", label: "Solar contractors" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pt-28 pb-16 lg:pt-40 lg:pb-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-brand-100/40 blur-3xl" />
        <div className="absolute top-20 -left-20 h-[400px] w-[400px] rounded-full bg-accent-400/10 blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#1e3a8a 1px, transparent 1px), linear-gradient(90deg, #1e3a8a 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* Copy */}
          <div>
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-4 py-1.5 shadow-sm backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
              </span>
              <span className="text-sm font-medium text-brand-700">
                Built for Solar Contractors
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-4xl font-extrabold leading-[1.1] tracking-tight text-brand-950 sm:text-5xl lg:text-6xl"
            >
              Stop Losing Jobs to{" "}
              <span className="relative">
                <span className="relative z-10 bg-gradient-to-r from-brand-600 to-brand-500 bg-clip-text text-transparent">
                  Missed Calls
                </span>
                <span className="absolute -bottom-1 left-0 right-0 h-3 bg-brand-200/40 rounded" />
              </span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-6 max-w-lg text-lg leading-relaxed text-slate-600 sm:text-xl"
            >
              Chatzilla replaces your voicemail with an AI receptionist that
              answers every call, qualifies leads, and books appointments
              &mdash; so you never lose another solar installation job.
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <a
                href="#cta"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 hover:from-brand-500 hover:to-brand-600 transition-all group"
              >
                Book Free Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-base font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-700 transition-all"
              >
                See How It Works
              </a>
            </motion.div>

            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500"
            >
              {["No credit card required", "Free 14-day trial", "Cancel anytime"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-accent-500" />
                    {item}
                  </span>
                )
              )}
            </motion.div>
          </div>

          {/* Dashboard illustration */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative"
          >
            {/* Main card */}
            <div className="relative rounded-2xl border border-slate-200/80 bg-white/70 p-6 shadow-2xl shadow-brand-900/10 backdrop-blur-sm sm:p-8">
              {/* Header */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-accent-500" />
                  <span className="text-sm font-semibold text-slate-700">
                    Live Call Dashboard
                  </span>
                </div>
                <span className="text-xs font-medium text-slate-400">
                  Today
                </span>
              </div>

              {/* Stat grid */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl bg-brand-50/80 p-4 text-center"
                  >
                    <div className="text-2xl font-extrabold text-brand-700 sm:text-3xl">
                      {s.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-slate-500">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Simulated call entries */}
              <div className="space-y-3">
                {[
                  {
                    name: "Sarah M.",
                    status: "Appointment booked",
                    time: "2m ago",
                    icon: PhoneIncoming,
                    accent: "text-accent-500",
                    bg: "bg-accent-500/10",
                  },
                  {
                    name: "Mike R.",
                    status: "Lead qualified",
                    time: "5m ago",
                    icon: PhoneIncoming,
                    accent: "text-brand-500",
                    bg: "bg-brand-50",
                  },
                  {
                    name: "David T.",
                    status: "Voicemail (competitor)",
                    time: "8m ago",
                    icon: PhoneOff,
                    accent: "text-red-400",
                    bg: "bg-red-50",
                  },
                ].map((call, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-3 sm:p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${call.bg}`}
                      >
                        <call.icon className={`h-5 w-5 ${call.accent}`} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-800">
                          {call.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {call.status}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-slate-400">{call.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 rounded-xl border border-slate-200 bg-white p-3 shadow-lg sm:-bottom-6 sm:-left-6 sm:p-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-500/10">
                  <CheckCircle2 className="h-5 w-5 text-accent-500" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-800">
                    New booking!
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Solar panel install &middot; $12,400
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

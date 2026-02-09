import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Phone,
  Bot,
  CalendarCheck,
  BarChart3,
  Shield,
  Zap,
} from "lucide-react";

const benefits = [
  {
    icon: Phone,
    title: "Never Miss a Call",
    description:
      "Every inbound call is answered instantly, 24/7/365. No more voicemail, no more lost leads.",
  },
  {
    icon: Bot,
    title: "AI-Powered Conversations",
    description:
      "Our AI receptionist handles calls naturally, answers common questions about your services, and qualifies leads.",
  },
  {
    icon: CalendarCheck,
    title: "Instant Appointment Booking",
    description:
      "Qualified leads are booked directly into your calendar. Show up, close the deal.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Dashboard",
    description:
      "Track every call, lead score, and booking from a clean dashboard designed for contractors on the go.",
  },
  {
    icon: Shield,
    title: "Solar Industry Trained",
    description:
      "Pre-trained on solar terminology, financing options, and common homeowner objections. Sounds like your best employee.",
  },
  {
    icon: Zap,
    title: "5-Minute Setup",
    description:
      "Forward your number and you're live. No hardware, no contracts, no technical setup required.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function Solution() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="solution"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-brand-50/50 to-white overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(#1e3a8a 1px, transparent 1px), linear-gradient(90deg, #1e3a8a 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold uppercase tracking-wider text-brand-600 mb-3">
            The Solution
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl lg:text-5xl">
            Your AI Receptionist That{" "}
            <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
              Never Clocks Out
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            Chatzilla answers every call like your best salesperson &mdash;
            professionally, instantly, and with deep knowledge of solar
            installation services.
          </p>
        </motion.div>

        {/* Benefits grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="group relative rounded-2xl border border-slate-200/60 bg-white/80 backdrop-blur-sm p-6 shadow-sm hover:shadow-xl hover:border-brand-200 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Frosted glass accent */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors mb-4">
                  <benefit.icon className="h-6 w-6" />
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {benefit.title}
                </h3>

                <p className="text-sm leading-relaxed text-slate-500">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PhoneForwarded, MessageSquare, CalendarPlus, Rocket } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: PhoneForwarded,
    title: "Forward Your Number",
    description:
      "Set up call forwarding from your existing business line to Chatzilla. Takes less than 5 minutes with any carrier.",
  },
  {
    num: "02",
    icon: MessageSquare,
    title: "AI Answers Every Call",
    description:
      "Our AI receptionist picks up instantly, greets callers professionally, answers questions about your solar services, and qualifies leads.",
  },
  {
    num: "03",
    icon: CalendarPlus,
    title: "Leads Get Booked",
    description:
      "Qualified prospects are booked directly into your calendar with all the details you need — address, roof type, energy bill, timeline.",
  },
  {
    num: "04",
    icon: Rocket,
    title: "You Close More Deals",
    description:
      "Show up to pre-qualified appointments ready to sell. Review call summaries, lead scores, and customer notes in your dashboard.",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="how-it-works"
      className="relative py-20 lg:py-28 bg-brand-950 text-white overflow-hidden"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-brand-800/30 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold uppercase tracking-wider text-brand-300 mb-3">
            How It Works
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Up and Running in{" "}
            <span className="text-accent-400">Minutes</span>
          </h2>
          <p className="mt-4 text-lg text-brand-200/80 leading-relaxed">
            No complicated setup. No hardware. No long-term contracts. Just
            forward your calls and start closing more solar jobs.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative"
            >
              {/* Connector line (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[calc(50%+32px)] right-[calc(-50%+32px)] h-px bg-gradient-to-r from-brand-600 to-brand-700" />
              )}

              <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 hover:bg-white/10 transition-colors">
                {/* Step number */}
                <div className="text-sm font-bold text-brand-400 mb-4">
                  {step.num}
                </div>

                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg shadow-brand-500/20 mb-4">
                  <step.icon className="h-7 w-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-brand-200/70">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

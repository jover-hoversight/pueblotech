import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Headphones, TrendingUp } from "lucide-react";

const credibilityStats = [
  { icon: Users, value: "2,400+", label: "Active contractors" },
  { icon: Headphones, value: "1.2M+", label: "Calls answered" },
  { icon: TrendingUp, value: "$84M+", label: "Revenue captured" },
  { icon: Award, value: "99.9%", label: "Uptime SLA" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-white to-brand-50/50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          {/* Left: Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-semibold uppercase tracking-wider text-brand-600 mb-3">
              About Chatzilla
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
              Built by Contractors,{" "}
              <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
                for Contractors
              </span>
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Chatzilla was born out of frustration. Our founders ran a solar
                installation company and watched thousands of dollars walk out
                the door every month — not because the work wasn&apos;t good, but
                because they couldn&apos;t answer the phone fast enough.
              </p>
              <p>
                We built the AI receptionist we wished we&apos;d had: one that
                understands solar, speaks naturally to homeowners, and books
                qualified appointments around the clock. No scripts. No hold
                music. No missed opportunities.
              </p>
              <p>
                Today, Chatzilla serves over 2,400 solar contractors across the
                United States, answering more than 40,000 calls per week and
                helping contractors capture millions in revenue they&apos;d
                otherwise lose.
              </p>
            </div>

            {/* Trust signals */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <div className="h-2 w-2 rounded-full bg-accent-500" />
                SOC 2 Compliant
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <div className="h-2 w-2 rounded-full bg-accent-500" />
                TCPA Compliant
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <div className="h-2 w-2 rounded-full bg-accent-500" />
                US-Based Support
              </div>
            </div>
          </motion.div>

          {/* Right: Stats dashboard card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="rounded-2xl border border-slate-200/80 bg-white/80 backdrop-blur-sm p-8 shadow-xl shadow-brand-900/5">
              <h3 className="text-lg font-bold text-brand-950 mb-6">
                Platform Metrics
              </h3>

              <div className="grid grid-cols-2 gap-6">
                {credibilityStats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                      <stat.icon className="h-6 w-6" />
                    </div>
                    <div className="text-2xl font-extrabold text-brand-950 sm:text-3xl">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-slate-500">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Mini chart decoration */}
              <div className="mt-8 rounded-xl bg-brand-50/80 p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-600">
                    Calls Answered (Last 7 Days)
                  </span>
                  <span className="text-xs font-bold text-accent-600">
                    +12.4%
                  </span>
                </div>
                {/* Simple bar chart */}
                <div className="flex items-end gap-1.5 h-16">
                  {[40, 55, 45, 65, 58, 72, 80].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-gradient-to-t from-brand-500 to-brand-400 transition-all"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                    (day) => (
                      <span
                        key={day}
                        className="flex-1 text-center text-[10px] text-slate-400"
                      >
                        {day}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

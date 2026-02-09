import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PhoneOff, DollarSign, Clock, TrendingDown } from "lucide-react";

const painPoints = [
  {
    icon: PhoneOff,
    stat: "85%",
    title: "Of calls go unanswered",
    description:
      "When you're on a roof or in a meeting, calls hit voicemail. Homeowners hang up and call the next contractor.",
  },
  {
    icon: DollarSign,
    stat: "$4,200",
    title: "Average lost per missed call",
    description:
      "Each missed call from a qualified lead represents thousands in lost solar installation revenue.",
  },
  {
    icon: Clock,
    stat: "78%",
    title: "Of leads choose the first responder",
    description:
      "Speed wins. The contractor who answers first gets the job. Callbacks an hour later are too late.",
  },
  {
    icon: TrendingDown,
    stat: "40%",
    title: "Revenue leakage is common",
    description:
      "Most solar contractors lose nearly half their potential revenue simply because they can't answer every call.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function Problem() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="problem" className="relative py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold uppercase tracking-wider text-red-500 mb-3">
            The Problem
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl lg:text-5xl">
            Every Missed Call Is a{" "}
            <span className="text-red-500">Lost Job</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            You didn&apos;t get into solar to sit by the phone. But every time
            you&apos;re on a roof, in a meeting, or with your family &mdash;
            leads are slipping through the cracks.
          </p>
        </motion.div>

        {/* Pain point grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {painPoints.map((point, i) => (
            <motion.div
              key={point.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="group relative rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm hover:shadow-lg hover:border-red-200 transition-all"
            >
              {/* Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors mb-4">
                <point.icon className="h-6 w-6" />
              </div>

              {/* Stat */}
              <div className="text-3xl font-extrabold text-brand-950 mb-1">
                {point.stat}
              </div>

              {/* Title */}
              <h3 className="text-base font-semibold text-slate-800 mb-2">
                {point.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed text-slate-500">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 mx-auto max-w-3xl rounded-2xl bg-gradient-to-r from-red-50 to-orange-50 border border-red-100 p-6 sm:p-8 text-center"
        >
          <p className="text-lg font-semibold text-slate-800">
            &ldquo;I realized I was losing <span className="text-red-500">$30,000+ per month</span>{" "}
            just because I couldn&apos;t pick up the phone fast enough.&rdquo;
          </p>
          <p className="mt-2 text-sm text-slate-500">
            &mdash; Solar contractor, Arizona (before Chatzilla)
          </p>
        </motion.div>
      </div>
    </section>
  );
}

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const bullets = [
  "Free 14-day trial — no credit card required",
  "Setup in under 5 minutes",
  "Cancel anytime, no contracts",
  "Dedicated onboarding specialist",
];

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="cta"
      className="relative py-20 lg:py-28 bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 overflow-hidden"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-accent-500/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block text-sm font-semibold uppercase tracking-wider text-brand-200 mb-4">
            Get Started Today
          </span>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Stop Losing $4,200 Per
            <br className="hidden sm:block" /> Missed Call.{" "}
            <span className="text-accent-400">Start Today.</span>
          </h2>

          <p className="mt-6 text-lg text-brand-100/80 leading-relaxed max-w-2xl mx-auto">
            Join 2,400+ solar contractors who never miss a call. Book a free
            consultation and we&apos;ll show you exactly how much revenue
            you&apos;re leaving on the table.
          </p>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-bold text-brand-700 shadow-xl shadow-brand-900/30 hover:bg-brand-50 hover:shadow-2xl transition-all group"
            >
              Book Free Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm px-8 py-4 text-base font-semibold text-white hover:bg-white/20 transition-all"
            >
              Watch 2-Min Demo
            </a>
          </div>

          {/* Bullets */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {bullets.map((item) => (
              <span
                key={item}
                className="flex items-center gap-2 text-sm text-brand-100/80"
              >
                <CheckCircle2 className="h-4 w-4 text-accent-400" />
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Within the first week, Chatzilla booked 11 appointments I would've completely missed. That's over $50K in pipeline from calls I couldn't answer on the roof.",
    name: "Marcus Johnson",
    role: "Owner, SunPeak Solar",
    location: "Phoenix, AZ",
    metric: "+11 bookings in week 1",
  },
  {
    quote:
      "My close rate went from 22% to 38% because leads are pre-qualified before I even show up. I'm spending time with people who are ready to buy.",
    name: "Rachel Torres",
    role: "Sales Director, BrightLine Energy",
    location: "Austin, TX",
    metric: "38% close rate",
  },
  {
    quote:
      "I used to pay $3,200/mo for a receptionist who missed calls after 5pm. Chatzilla costs a fraction of that and never misses — nights, weekends, holidays.",
    name: "James Crawford",
    role: "Founder, ClearDay Solar",
    location: "San Diego, CA",
    metric: "74% cost reduction",
  },
  {
    quote:
      "The AI actually understands solar. It explains net metering, ITC credits, and payment options to homeowners. My customers are impressed before I even meet them.",
    name: "Linda Park",
    role: "GM, EcoWatt Installations",
    location: "Denver, CO",
    metric: "98% caller satisfaction",
  },
  {
    quote:
      "We went from 12 installs a month to 19 without adding a single salesperson. Chatzilla is the best hire I've ever made — and it's not even a person.",
    name: "Derek Simmons",
    role: "CEO, Apex Solar Group",
    location: "Tampa, FL",
    metric: "+58% installs/month",
  },
  {
    quote:
      "Setup took me literally 4 minutes. I forwarded my number, customized the greeting, and boom — AI was answering calls. Zero learning curve.",
    name: "Priya Nair",
    role: "Operations Manager, SolarEdge Pro",
    location: "Charlotte, NC",
    metric: "4 min setup",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" className="relative py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold uppercase tracking-wider text-brand-600 mb-3">
            Social Proof
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl lg:text-5xl">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
              2,400+ Solar Contractors
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            See why contractors across the country are switching from voicemail
            to Chatzilla.
          </p>
        </motion.div>

        {/* Testimonial grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group relative rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm hover:shadow-lg hover:border-brand-200 transition-all"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, s) => (
                  <Star
                    key={s}
                    className="h-4 w-4 text-amber-400"
                    fill="currentColor"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm leading-relaxed text-slate-600 mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author & metric */}
              <div className="flex items-end justify-between mt-auto">
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    {t.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    {t.role}
                  </div>
                  <div className="text-xs text-slate-400">
                    {t.location}
                  </div>
                </div>
                <div className="rounded-lg bg-accent-500/10 px-3 py-1.5">
                  <span className="text-xs font-bold text-accent-600">
                    {t.metric}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Logos bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 rounded-2xl bg-brand-50/60 border border-brand-100 p-8"
        >
          <p className="text-center text-sm font-medium text-slate-500 mb-6">
            Integrates with the tools you already use
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {[
              "Google Calendar",
              "Salesforce",
              "HubSpot",
              "ServiceTitan",
              "Jobber",
              "Slack",
            ].map((tool) => (
              <span
                key={tool}
                className="text-sm font-semibold text-slate-400 tracking-wide"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

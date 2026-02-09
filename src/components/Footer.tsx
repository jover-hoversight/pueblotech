import { Zap } from "lucide-react";

const footerLinks = {
  Product: ["Features", "Pricing", "Integrations", "API"],
  Company: ["About", "Careers", "Blog", "Press"],
  Resources: ["Help Center", "Documentation", "Status", "Contact"],
  Legal: ["Privacy", "Terms", "Cookie Policy"],
};

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 py-16 md:grid-cols-5 lg:py-20">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600">
                <Zap className="h-5 w-5 text-white" fill="currentColor" />
              </div>
              <span className="text-xl font-extrabold tracking-tight">
                Chatzilla
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-brand-200/70">
              Never miss a call again. AI-powered call answering built for solar
              contractors.
            </p>
          </div>

          {/* Link groups */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-300/60">
                {group}
              </h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-brand-200/70 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 sm:flex-row">
          <p className="text-sm text-brand-200/50">
            &copy; {new Date().getFullYear()} Chatzilla. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-brand-200/50 hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="text-sm text-brand-200/50 hover:text-white transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

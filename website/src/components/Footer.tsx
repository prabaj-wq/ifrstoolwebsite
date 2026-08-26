import { Link } from "react-router-dom";
import { Zap, Mail, MapPin, Globe, ArrowUpRight } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Platform Overview", to: "/product/platform" },
    { label: "OS Desktop", to: "/product/os-desktop" },
    { label: "AI Assistant", to: "/product/ai" },
    { label: "Mobile Experience", to: "/product/mobile" },
    { label: "Security", to: "/product/security" },
    { label: "Technology", to: "/product/technology" },
  ],
  Modules: [
    { label: "IFRS 16 Leases", to: "/modules/ifrs16" },
    { label: "IAS 16 PP&E", to: "/modules/ias16" },
    { label: "Consolidation", to: "/modules/consolidation" },
    { label: "Journals", to: "/modules/journals" },
    { label: "Asset Register", to: "/modules/asset-register" },
    { label: "Report Studio", to: "/modules/report-studio" },
  ],
  Resources: [
    { label: "Documentation", to: "/docs/getting-started" },
    { label: "Getting Started", to: "/docs/getting-started" },
    { label: "Version History", to: "/versions" },
    { label: "Pricing", to: "/pricing" },
    { label: "Support", to: "/support" },
    { label: "Comparison", to: "/comparison" },
  ],
  Company: [
    { label: "Contact", to: "/contact" },
    { label: "Request Demo", to: "/contact" },
    { label: "Who We Serve", to: "/who-we-serve" },
    { label: "Architecture", to: "/architecture" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold">
              <Zap className="h-6 w-6 text-emerald-400" />
              <span>
                IFRS <span className="text-emerald-400">Tool</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-neutral-400 leading-relaxed">
              Enterprise IFRS compliance platform. Leases, consolidation, and
              financial reporting in one powerful suite.
            </p>
            <div className="mt-6 space-y-2">
              <a
                href="mailto:prabanajnprasanaacca@outlook.com"
                className="flex items-center gap-2 text-sm text-neutral-400 hover:text-emerald-400 transition-colors"
              >
                <Mail className="h-4 w-4" />
                prabanajnprasanaacca@outlook.com
              </a>
              <div className="flex items-center gap-2 text-sm text-neutral-400">
                <MapPin className="h-4 w-4" />
                India
              </div>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white">{title}</h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="group flex items-center gap-1 text-sm text-neutral-400 hover:text-emerald-400 transition-colors"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-neutral-500">
            &copy; {year} IFRS Tool. All rights reserved. Built by Prasana SS.
          </p>
          <div className="flex items-center gap-6">
            <a href="mailto:prabanajnprasanaacca@outlook.com" className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">
              Privacy Policy
            </a>
            <a href="mailto:prabanajnprasanaacca@outlook.com" className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">
              Terms of Service
            </a>
            <Link to="/product/security" className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">
              Security
            </Link>
          </div>
          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <Globe className="h-3 w-3" />
            India
          </div>
        </div>
      </div>
    </footer>
  );
}

import React from "react";
import { Link } from "react-router-dom";

export const SiteFooter: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-[#F4F0E8] to-[#E6E0D4] border-t border-ink/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] text-[#1C1B18]">
      <div className="max-w-6xl mx-auto px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-3">
          <Link to="/" className="font-display font-bold text-xl flex items-center gap-2.5">
            <span className="p-0.5 rounded-lg skeuo-well inline-flex">
              <img
                src="/logo-64.png"
                alt="ZypByte Pvt. Ltd. logo"
                width={28}
                height={28}
                className="w-7 h-7 rounded-md object-cover"
              />
            </span>
            <span>ZypByte</span>
          </Link>
          <p className="text-sm text-zinc-600 leading-relaxed">
            ZypByte Pvt. Ltd. — Independent product studio building tactile digital wellness, arcade, privacy, and travel apps.
          </p>
        </div>

        <div>
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
            Products
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/projects/instilll" className="hover:underline">inSTILLL</Link></li>
            <li><Link to="/projects/swipeplay" className="hover:underline">SwipePlay</Link></li>
            <li><Link to="/projects/spycam-pro" className="hover:underline">SpyCam Pro</Link></li>
            <li><Link to="/projects/atripscape" className="hover:underline">atripscape.</Link></li>
            <li><Link to="/lab" className="hover:underline">The Lab (4 Games)</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
            Studio
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/projects" className="hover:underline">All Projects</Link></li>
            <li><Link to="/about" className="hover:underline">About ZypByte</Link></li>
            <li><Link to="/craft" className="hover:underline">Engineering Craft</Link></li>
            <li><Link to="/faq" className="hover:underline">FAQ</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
            Legal
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/privacy-policy" className="hover:underline">Privacy Policies</Link></li>
            <li><Link to="/privacy-policy/spycam-pro" className="hover:underline">SpyCam Pro Privacy</Link></li>
            <li><Link to="/terms" className="hover:underline">Terms of Use</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink/10 px-6 py-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-inkMuted">
          <span>© 2026 ZypByte Pvt. Ltd. All rights reserved.</span>
          <a href="mailto:care@zypbyte.com" className="hover:text-ink">
            care@zypbyte.com
          </a>
        </div>
      </div>
    </footer>
  );
};

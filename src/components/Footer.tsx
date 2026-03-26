import { Wrench, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-dark-900 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600">
              <Wrench className="h-4 w-4 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-white leading-tight">
                JEMMZZOO
              </span>
              <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-dark-300">
                Handyman Services
              </span>
            </div>
          </div>

          {/* Contact Row */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-dark-300">
            <a
              href="tel:+15057371349"
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              (505) 737-1349
            </a>
            <a
              href="mailto:jemmzz505@gmail.com"
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              jemmzz505@gmail.com
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col items-center gap-3 border-t border-white/5 pt-8 text-center text-xs text-dark-400 md:flex-row md:justify-between">
          <p>&copy; {year} JEMMZZOO Handyman Services. All rights reserved.</p>
          <p>Veteran-Owned · Albuquerque, NM</p>
        </div>
      </div>
    </footer>
  );
}

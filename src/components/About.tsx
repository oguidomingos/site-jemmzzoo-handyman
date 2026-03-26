import { Shield, Award, Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="relative bg-dark-800 py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-600/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left: Image placeholder / decorative */}
          <div className="relative" style={{ animation: 'fade-in-left 0.7s ease-out both' }}>
            <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-dark-700">
              {/* Decorative card content */}
              <div className="flex aspect-[4/3] flex-col items-center justify-center gap-6 p-12">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-brand-600/15 ring-1 ring-brand-600/30">
                  <Shield className="h-12 w-12 text-brand-500" />
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">Michael Saiz</p>
                  <p className="mt-1 text-sm font-medium uppercase tracking-[0.15em] text-brand-400">
                    Owner & Veteran
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-sm text-dark-100">
                    <Award className="h-4 w-4 text-brand-500" /> U.S. Veteran
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-sm text-dark-100">
                    <Heart className="h-4 w-4 text-brand-500" /> Albuquerque Local
                  </div>
                </div>
              </div>
            </div>
            {/* Corner accent */}
            <div className="absolute -bottom-3 -right-3 h-24 w-24 rounded-2xl border border-brand-600/20 bg-brand-600/5" />
          </div>

          {/* Right: Text */}
          <div style={{ animation: 'fade-in-up 0.7s ease-out 0.2s both' }}>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">
              About Us
            </span>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Meet Michael Saiz
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-dark-200">
              <p>
                JEMMZZOO Handyman Services is proudly veteran-owned and operated
                right here in Albuquerque, New Mexico. Owner Michael Saiz brings
                the discipline, attention to detail, and can-do attitude from his
                military service into every project.
              </p>
              <p>
                Whether it's electrical work, a fresh coat of paint, or a long
                list of repairs, Michael treats every home like his own. No job
                too small, no shortcut taken — just honest, reliable work from a
                neighbor you can trust.
              </p>
              <p>
                When you hire JEMMZZOO, you're supporting a local veteran and
                getting quality craftsmanship backed by integrity.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-6">
              <div>
                <p className="text-3xl font-extrabold text-brand-500">100%</p>
                <p className="mt-1 text-sm text-dark-300">Veteran-Owned</p>
              </div>
              <div className="h-14 w-px bg-white/10" />
              <div>
                <p className="text-3xl font-extrabold text-brand-500">ABQ</p>
                <p className="mt-1 text-sm text-dark-300">Locally Based</p>
              </div>
              <div className="h-14 w-px bg-white/10" />
              <div>
                <p className="text-3xl font-extrabold text-brand-500">5★</p>
                <p className="mt-1 text-sm text-dark-300">Customer Service</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

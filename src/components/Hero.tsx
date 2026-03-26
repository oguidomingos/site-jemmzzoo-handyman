import { Phone, ChevronRight, Shield } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden bg-dark-900">
      {/* Background Pattern */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(220,38,38,0.15),transparent)]" />
        <div className="absolute top-1/4 left-0 h-96 w-96 rounded-full bg-brand-600/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-0 h-96 w-96 rounded-full bg-brand-600/5 blur-3xl" />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-32 text-center">
        {/* Badge */}
        <div className="animate-fade-in mb-8 inline-flex items-center gap-2 rounded-full border border-brand-600/30 bg-brand-600/10 px-4 py-2 text-sm font-medium text-brand-400">
          <Shield className="h-4 w-4" />
          Veteran-Owned · Albuquerque, NM
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-in-up mx-auto max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl"
          style={{ animationDelay: '0.15s' }}
        >
          Veteran-Owned.{' '}
          <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">
            Veteran Quality.
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="animate-fade-in-up mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-dark-200 sm:text-xl"
          style={{ animationDelay: '0.3s' }}
        >
          Electrical work, painting, and general repairs — done right, priced
          fairly, and built on the discipline and integrity of military service.
        </p>

        {/* CTA Buttons */}
        <div
          className="animate-fade-in-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          style={{ animationDelay: '0.45s' }}
        >
          <a
            href="tel:+15057371349"
            className="group inline-flex items-center gap-2 rounded-xl bg-brand-600 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-brand-600/25 transition-all hover:bg-brand-500 hover:shadow-brand-500/30 hover:-translate-y-0.5"
          >
            <Phone className="h-5 w-5" />
            Call (505) 737-1349
          </a>
          <a
            href="#services"
            className="group inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10"
          >
            View Services
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Trust Row */}
        <div
          className="animate-fade-in mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-dark-300"
          style={{ animationDelay: '0.6s' }}
        >
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            Licensed & Insured
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            Free Estimates
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            Veteran-Owned
          </span>
        </div>
      </div>
    </section>
  );
}

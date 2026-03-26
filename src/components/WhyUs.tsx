import { Shield, Star, DollarSign, MapPin } from 'lucide-react';

const reasons = [
  {
    icon: Shield,
    title: 'Veteran-Owned',
    desc: 'Military discipline, integrity, and work ethic in every job we take on.',
  },
  {
    icon: Star,
    title: 'Skilled & Reliable',
    desc: 'Experienced craftsmanship with attention to detail — we show up on time and get it done right.',
  },
  {
    icon: DollarSign,
    title: 'Honest Pricing',
    desc: 'Transparent quotes with no hidden fees. Fair rates that respect your budget.',
  },
  {
    icon: MapPin,
    title: 'Albuquerque Local',
    desc: 'Born and raised in the community we serve. We know the area and care about our neighbors.',
  },
];

export default function WhyUs() {
  return (
    <section className="relative bg-dark-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">
            Why Choose Us
          </span>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Built on Service
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-dark-200">
            We bring the same commitment and accountability we learned in the
            military to every home project.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="group text-center"
              style={{ animation: `fade-in-up 0.5s ease-out ${0.12 * i}s both` }}
            >
              <div className="mx-auto mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-600/20 bg-brand-600/10 text-brand-500 transition-all group-hover:scale-105 group-hover:border-brand-600/40">
                <r.icon className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-white">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-dark-200">
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

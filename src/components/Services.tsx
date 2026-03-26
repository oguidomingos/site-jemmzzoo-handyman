import { Zap, Paintbrush, PaintBucket, Wrench, Home, HardHat } from 'lucide-react';

const services = [
  {
    icon: Zap,
    title: 'Electrical Work',
    desc: 'Outlets, switches, light fixtures, ceiling fans, and basic electrical repairs for your home.',
  },
  {
    icon: Paintbrush,
    title: 'Interior Painting',
    desc: 'Walls, ceilings, trim, and cabinets — clean lines and quality finishes every time.',
  },
  {
    icon: PaintBucket,
    title: 'Exterior Painting',
    desc: 'Siding, stucco, fences, and decks protected and beautified to handle the New Mexico sun.',
  },
  {
    icon: Wrench,
    title: 'General Repairs',
    desc: 'Drywall patches, door adjustments, faucet fixes, and everything in between.',
  },
  {
    icon: Home,
    title: 'Home Maintenance',
    desc: 'Seasonal upkeep, weatherproofing, caulking, and preventive maintenance to protect your investment.',
  },
  {
    icon: HardHat,
    title: 'Odd Jobs',
    desc: 'Furniture assembly, TV mounting, shelving, and all those tasks on your to-do list.',
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-dark-800 py-24 sm:py-32">
      {/* Top accent line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-600/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">
            What We Do
          </span>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Our Services
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-dark-200">
            From electrical to painting to general repairs — we handle the work so you
            don't have to.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-dark-700/50 p-8 transition-all duration-300 hover:border-brand-600/30 hover:bg-dark-700"
              style={{ animation: `fade-in-up 0.5s ease-out ${0.1 * i}s both` }}
            >
              {/* Hover glow */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-600/0 transition-all duration-500 group-hover:bg-brand-600/10 group-hover:blur-2xl" />

              <div className="relative">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600/10 text-brand-500 transition-colors group-hover:bg-brand-600/20">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dark-200">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Robert M.',
    location: 'Albuquerque, NM',
    text: "Michael did an incredible job rewiring our kitchen. He was on time, professional, and the price was exactly what he quoted. You can tell he takes pride in his work — real veteran discipline. Highly recommend JEMMZZOO!",
    rating: 5,
  },
  {
    name: 'Sandra L.',
    location: 'South Valley, NM',
    text: "We hired JEMMZZOO for interior painting and couldn't be happier. Clean lines, no mess, and Michael was so respectful of our home. It's rare to find a handyman this honest and reliable. We'll call him for everything now.",
    rating: 5,
  },
  {
    name: 'David & Karen T.',
    location: 'Rio Rancho, NM',
    text: "From fixing our deck to patching drywall to installing new light fixtures — Michael handled our entire punch list in one weekend. Fair prices, amazing quality, and a genuinely good guy. JEMMZZOO is the real deal.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-dark-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">
            Testimonials
          </span>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-dark-200">
            Real feedback from homeowners across the Albuquerque area.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-dark-800/60 p-8 transition-all duration-300 hover:border-brand-600/20"
              style={{ animation: `fade-in-up 0.5s ease-out ${0.12 * i}s both` }}
            >
              <Quote className="mb-4 h-8 w-8 text-brand-600/30" />
              <div className="mb-4 flex gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-brand-500 text-brand-500"
                  />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-dark-100">
                "{t.text}"
              </p>
              <div className="mt-6 border-t border-white/5 pt-4">
                <p className="font-semibold text-white">{t.name}</p>
                <p className="text-xs text-dark-300">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

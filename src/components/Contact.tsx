import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '(505) 737-1349',
    href: 'tel:+15057371349',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'jemmzz505@gmail.com',
    href: 'mailto:jemmzz505@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: '825 Aritas Road SW, Albuquerque NM 87105',
    href: 'https://maps.google.com/?q=825+Aritas+Road+SW+Albuquerque+NM+87105',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon – Sat: 7 AM – 6 PM',
    href: undefined,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative bg-dark-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">
            Contact
          </span>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Get In Touch
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-dark-200">
            Give us a call, send an email, or stop by. We're happy to provide
            a free estimate for your project.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-6 sm:grid-cols-2">
          {contactInfo.map((c, i) => {
            const Inner = (
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600/10 text-brand-500">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-dark-300">
                    {c.label}
                  </p>
                  <p className="mt-1 text-base font-medium text-white">
                    {c.value}
                  </p>
                </div>
              </div>
            );

            return c.href ? (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="rounded-2xl border border-white/5 bg-dark-800/60 p-6 transition-all duration-300 hover:border-brand-600/20 hover:bg-dark-800"
                style={{ animation: `fade-in-up 0.5s ease-out ${0.1 * i}s both` }}
              >
                {Inner}
              </a>
            ) : (
              <div
                key={c.label}
                className="rounded-2xl border border-white/5 bg-dark-800/60 p-6"
                style={{ animation: `fade-in-up 0.5s ease-out ${0.1 * i}s both` }}
              >
                {Inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import ContactForm from '../components/ContactForm';

export const metadata = {
  title: 'Contact | Lumen',
  description: 'Get in touch with the Lumen team.',
};

const BANNER_IMAGE = '/images/data-banner.jpg';

const contactDetails = [
  {
    label: 'Email',
    value: 'hello@lumen.example',
    note: 'We usually reply within 1 business day',
  },
  {
    label: 'Phone',
    value: '+91 98765 43210',
    note: 'Mon–Fri, 10:00 AM – 6:00 PM IST',
  },
  {
    label: 'Office',
    value: 'Mumbai, India',
    note: 'Available for online meetings worldwide',
  },
];

export default function ContactPage() {
  return (
    <div className="w-full">
      <section
        className="relative overflow-hidden bg-[#0f1412] bg-cover bg-center px-6 py-24 text-white md:px-10 md:py-32"
        style={{ backgroundImage: `url(${BANNER_IMAGE})` }}
      >
        <div className="absolute inset-0 bg-[#0f1412]/78" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(52,211,153,0.18),_transparent_55%)]" />

        <div className="relative mx-auto w-full max-w-7xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.24em] text-emerald-300/80">
            Contact
          </p>
          <h1 className="font-display max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
            Let’s talk about your next project
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            Share a few details and we will get back with the right next step
            for your services or customer directory needs.
          </p>
        </div>
      </section>

      <section className="w-full bg-[#f4f7f5] py-14 md:py-20 dark:bg-zinc-950">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 md:grid-cols-[0.9fr_1.1fr] md:px-10 lg:gap-14">
          <div>
            <p className="section-eyebrow mb-3">Get in touch</p>
            <h2 className="section-title text-4xl text-zinc-900 dark:text-white">
              Contact details
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-zinc-600 dark:text-zinc-400">
              Prefer email or a quick call? Use the details below, or send a
              message through the form.
            </p>

            <div className="mt-8 space-y-4">
              {contactDetails.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.5rem] border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700/80 dark:text-emerald-300/80">
                    {item.label}
                  </p>
                  <p className="mt-2 font-display text-xl font-semibold text-zinc-900 dark:text-white">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm text-zinc-500">{item.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="section-eyebrow mb-3">Send a message</p>
            <h2 className="section-title mb-6 text-4xl text-zinc-900 dark:text-white">
              Write to us
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}

import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Starter',
    price: 'Free',
    period: '',
    highlight: false,
    features: ['Unlimited projects', 'Community support', 'Basic analytics']
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/mo',
    highlight: true,
    features: ['All Starter features', 'Email support', 'Team collaboration', 'Advanced analytics']
  },
  {
    name: 'Scale',
    price: '$99',
    period: '/mo',
    highlight: false,
    features: ['Everything in Pro', 'SLA & SSO', 'Priority support', 'Custom limits']
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Simple, transparent pricing</h2>
          <p className="mt-3 text-slate-600">Start for free, upgrade when you grow. No hidden fees.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl border p-6 shadow-sm transition ${
                tier.highlight
                  ? 'border-indigo-300 bg-gradient-to-b from-white to-indigo-50/60 shadow-md'
                  : 'border-slate-200 bg-white hover:shadow-md'
              }`}
            >
              {tier.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
                  Most Popular
                </span>
              )}
              <div className="flex items-baseline justify-between">
                <h3 className="text-lg font-semibold text-slate-900">{tier.name}</h3>
                <div className="text-3xl font-bold text-slate-900">
                  {tier.price}
                  <span className="text-base font-medium text-slate-500">{tier.period}</span>
                </div>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-slate-700">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <Check className="h-4 w-4" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`mt-8 w-full rounded-md px-4 py-2 text-sm font-semibold transition ${
                  tier.highlight
                    ? 'bg-slate-900 text-white hover:bg-slate-800'
                    : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tier.highlight ? 'Get started' : 'Start free'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

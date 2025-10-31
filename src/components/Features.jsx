import { ShieldCheck, Zap, Layers, LineChart } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Secure by default',
    desc: 'Authentication, permissions, and best practices baked in from day one.'
  },
  {
    icon: Zap,
    title: 'Blazing fast',
    desc: 'Optimized frontend and API that feel instant, even at scale.'
  },
  {
    icon: Layers,
    title: 'Modular building blocks',
    desc: 'Compose dashboards, billing, and messaging with ready-made components.'
  },
  {
    icon: LineChart,
    title: 'Actionable analytics',
    desc: 'Built-in dashboards to track growth, revenue, and engagement.'
  }
];

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Everything you need to ship</h2>
          <p className="mt-3 text-slate-600">Launch faster with a production-ready stack and polished UI that your users will love.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
              <p className="mt-1 text-sm text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

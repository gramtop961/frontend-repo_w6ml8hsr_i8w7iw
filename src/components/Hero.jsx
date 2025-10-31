import Spline from '@splinetool/react-spline';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Live in minutes, not months
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
              Launch your SaaS faster with confidence
            </h1>
            <p className="mt-4 text-lg leading-7 text-slate-600">
              SkyLaunch gives you a beautiful frontend, a secure backend, and billing-ready components so you can focus on your product.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#pricing" className="inline-flex items-center justify-center rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800">
                Start free
              </a>
              <a href="#features" className="inline-flex items-center justify-center rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                See features
              </a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6 text-center sm:max-w-md">
              <div>
                <p className="text-3xl font-bold text-slate-900">2x</p>
                <p className="text-xs text-slate-500">Faster to market</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900">99.9%</p>
                <p className="text-xs text-slate-500">Uptime guaranteed</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900">24/7</p>
                <p className="text-xs text-slate-500">Priority support</p>
              </div>
            </div>
          </div>

          <div className="relative h-[380px] w-full rounded-xl border border-slate-200 bg-white shadow-sm md:h-[520px]">
            <Spline scene="https://prod.spline.design/3oE3k4cwuqK2l9xW/scene.splinecode" style={{ width: '100%', height: '100%' }} />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/70" />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[600px] bg-gradient-to-b from-indigo-50 via-white to-white" />
    </section>
  );
}

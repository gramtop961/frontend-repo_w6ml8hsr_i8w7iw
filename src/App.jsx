import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pricing />

        <section id="faq" className="py-20 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-center">Frequently asked questions</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-semibold">Can I use this to build my startup?</h3>
                <p className="mt-2 text-sm text-slate-600">Absolutely. It’s designed to help you ship fast with a scalable foundation, from prototype to production.</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-semibold">Do you offer refunds?</h3>
                <p className="mt-2 text-sm text-slate-600">Yes, we offer a 14-day money-back guarantee. No questions asked.</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-semibold">Is there a free plan?</h3>
                <p className="mt-2 text-sm text-slate-600">Yes. Get started with the Starter plan and upgrade when you need advanced features.</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-semibold">How do I integrate billing?</h3>
                <p className="mt-2 text-sm text-slate-600">We include ready-to-use building blocks and docs to connect your preferred billing provider.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600">© {new Date().getFullYear()} SkyLaunch, Inc. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm text-slate-600">
            <a className="hover:text-slate-900" href="#features">Features</a>
            <a className="hover:text-slate-900" href="#pricing">Pricing</a>
            <a className="hover:text-slate-900" href="#faq">FAQ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

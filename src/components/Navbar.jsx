import { useState } from 'react';
import { Menu, X, Rocket } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-slate-200/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-semibold text-slate-900">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-500 text-white">
              <Rocket className="h-5 w-5" />
            </span>
            <span className="text-lg tracking-tight">SkyLaunch</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition">Features</a>
            <a href="#pricing" className="hover:text-slate-900 transition">Pricing</a>
            <a href="#faq" className="hover:text-slate-900 transition">FAQ</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900">Sign in</button>
            <button className="px-4 py-2 text-sm font-medium text-white rounded-md bg-slate-900 hover:bg-slate-800">Get started</button>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100"
            aria-label="Toggle navigation"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-6">
            <nav className="grid gap-2 text-slate-700">
              <a href="#features" className="px-2 py-2 rounded hover:bg-slate-100">Features</a>
              <a href="#pricing" className="px-2 py-2 rounded hover:bg-slate-100">Pricing</a>
              <a href="#faq" className="px-2 py-2 rounded hover:bg-slate-100">FAQ</a>
            </nav>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button className="px-4 py-2 text-sm font-medium text-slate-700 rounded-md bg-slate-100 hover:bg-slate-200">Sign in</button>
              <button className="px-4 py-2 text-sm font-medium text-white rounded-md bg-slate-900 hover:bg-slate-800">Get started</button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

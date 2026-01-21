import React from "react";

// Fined Africa – Premium Landing Page
// Background logic:
// - Sections that were navy are now white with gold borders
// - Sections that were white are now navy

export default function FinEdAfricaPremiumLanding() {
  return (
    <div className="font-sans text-gray-100 bg-[#0A1A2F]">
      {/* HEADER (now navy) */}
      <header className="flex justify-between items-center px-10 py-6 border-b border-[#C9A24D]/30 bg-[#0A1A2F]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#C9A24D] flex items-center justify-center text-[#0A1A2F] font-bold">
            F
          </div>
          <h1 className="text-2xl font-semibold text-white">FinEd Africa</h1>
        </div>
        <nav className="space-x-8 text-sm text-gray-300">
          <a href="#learn" className="hover:text-[#C9A24D]">Learn</a>
          <a href="#dna" className="hover:text-[#C9A24D]">Stock DNA</a>
          <a href="#news" className="hover:text-[#C9A24D]">Market News</a>
          <a href="#plans" className="hover:text-[#C9A24D]">Plans</a>
        </nav>
      </header>

      {/* HERO (now navy) */}
      <section className="grid md:grid-cols-2 gap-16 px-10 py-24 items-center bg-[#0A1A2F]">
        <div>
          <h2 className="text-5xl font-bold leading-tight mb-6 text-white">
            Smarter investing starts with understanding.
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-xl">
            FinEd Africa helps everyday people learn how the stock market works, invest across global markets, and grow wealth with confidence — not confusion.
          </p>
          <div className="space-x-4">
            <button className="bg-[#C9A24D] text-[#0A1A2F] px-8 py-4 rounded-2xl font-medium">
              Start Learning
            </button>
            <button className="border border-[#C9A24D] px-8 py-4 rounded-2xl text-[#C9A24D]">
              How It Works
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="h-80 rounded-3xl bg-gradient-to-br from-[#132B4A] to-[#0A1A2F] flex items-center justify-center">
            <span className="text-gray-300">Market Imagery / Illustration</span>
          </div>
        </div>
      </section>

      {/* TRUST STRIP (now white with gold border) */}
      <section className="px-10 py-12 bg-white border-y border-[#C9A24D]/40 text-center">
        <p className="text-gray-700">
          Trusted learning for professionals, business owners, parents, and first-time investors.
        </p>
      </section>

      {/* WHO IT'S FOR (now navy) */}
      <section className="px-10 py-24 bg-[#0A1A2F]">
        <h3 className="text-3xl font-semibold mb-12 text-white">Who FinEd Africa Is Built For</h3>
        <div className="grid md:grid-cols-4 gap-8">
          {['9–5 Workers', 'Business Owners', 'Market Women', 'Parents'].map((group) => (
            <div key={group} className="bg-white border border-[#C9A24D]/40 p-8 rounded-3xl">
              <h4 className="font-semibold mb-3 text-[#0A1A2F]">{group}</h4>
              <p className="text-sm text-gray-600">
                Practical investing education designed around real-life goals.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* STOCK DNA (now white with gold border) */}
      <section id="dna" className="px-10 py-24 bg-white border-y border-[#C9A24D]/40">
        <h3 className="text-4xl font-semibold mb-6 text-[#0A1A2F]">Your Stock DNA</h3>
        <p className="text-gray-700 max-w-2xl mb-8">
          Your income, goals, personality, and risk tolerance shape the best investment strategy for you.
          Stock DNA matches you with investments that actually fit your life.
        </p>
        <button className="bg-[#C9A24D] text-[#0A1A2F] px-8 py-4 rounded-2xl font-medium">
          Discover Your Stock DNA
        </button>
      </section>

      {/* MARKET NEWS (now navy) */}
      <section id="news" className="px-10 py-24 bg-[#0A1A2F]">
        <h3 className="text-3xl font-semibold mb-12 text-white">Market News & Insights</h3>
        <div className="grid md:grid-cols-3 gap-10">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-white border border-[#C9A24D]/40 rounded-3xl overflow-hidden">
              <div className="h-40 bg-[#132B4A] flex items-center justify-center text-gray-300">
                Market Image
              </div>
              <div className="p-6">
                <h4 className="font-semibold mb-2 text-[#0A1A2F]">What’s happening in the stock market today?</h4>
                <p className="text-sm text-gray-600">
                  A simplified breakdown of today’s major market movement and what it means for investors.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PLANS (now white with gold border) */}
      <section id="plans" className="px-10 py-24 bg-white border-y border-[#C9A24D]/40">
        <h3 className="text-3xl font-semibold mb-12 text-[#0A1A2F]">Choose Your Plan</h3>
        <div className="grid md:grid-cols-3 gap-10">
          {['Individual', 'Family', 'Advisory'].map((plan) => (
            <div key={plan} className="border border-[#C9A24D]/50 p-8 rounded-3xl bg-white">
              <h4 className="font-semibold mb-3 text-[#0A1A2F]">{plan} Plan</h4>
              <p className="text-sm text-gray-600 mb-6">
                Designed for your stage, goals, and investing confidence.
              </p>
              <button className="border border-[#C9A24D] px-6 py-3 rounded-2xl text-[#C9A24D]">
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA (now navy) */}
      <section className="px-10 py-24 text-center bg-[#0A1A2F]">
        <h3 className="text-4xl font-semibold mb-6 text-white">Build wealth with clarity, not confusion</h3>
        <p className="text-gray-300 mb-8">
          Start learning how investing works — and how it works for you.
        </p>
        <button className="bg-[#C9A24D] text-[#0A1A2F] px-10 py-4 rounded-2xl font-medium">
          Start Learning Today
        </button>
      </section>

      {/* FOOTER (navy) */}
      <footer className="px-10 py-10 border-t border-[#C9A24D]/30 text-sm text-gray-400 bg-[#0A1A2F]">
        © {new Date().getFullYear()} FinEd Africa. Financial education & advisory.
      </footer>
    </div>
  );
}

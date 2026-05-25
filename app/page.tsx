export default function Page() {
  const faqs = [
    {
      q: 'How does the tracking snippet work?',
      a: 'Embed a single <script> tag in your API responses. It captures response time and the user\'s approximate region, then sends that data to our collection endpoint — no PII stored.'
    },
    {
      q: 'Which regions are monitored?',
      a: 'We aggregate real-user data from every country. The heatmap updates in near real-time so you can spot latency spikes as they happen across North America, Europe, Asia, and beyond.'
    },
    {
      q: 'Can I monitor multiple APIs?',
      a: 'Yes. The $16/mo plan covers unlimited endpoints. Each gets its own dashboard view and you can filter the heatmap per endpoint or overlay them all at once.'
    }
  ]

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold bg-[#58a6ff]/10 text-[#58a6ff] border border-[#58a6ff]/20 uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
          Map API Response Times<br />
          <span className="text-[#58a6ff]">by User Location</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Pinpoint geographic performance bottlenecks instantly. Embed one lightweight snippet,
          then watch a live global heatmap reveal exactly where your API is slow.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block px-8 py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-lg hover:bg-[#79b8ff] transition-colors"
        >
          Start Monitoring — $16/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required for 7-day trial. Cancel anytime.</p>

        {/* Fake heatmap preview */}
        <div className="mt-16 rounded-xl border border-[#30363d] bg-[#161b22] overflow-hidden">
          <div className="px-4 py-3 border-b border-[#30363d] flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
            <span className="ml-3 text-xs text-[#8b949e]">geolatency.app — Global Heatmap</span>
          </div>
          <div className="relative h-56 sm:h-72 bg-[#0d1117] flex items-center justify-center">
            <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(ellipse 60% 40% at 30% 55%, #ff4444 0%, transparent 60%), radial-gradient(ellipse 40% 30% at 70% 45%, #ffaa00 0%, transparent 55%), radial-gradient(ellipse 30% 25% at 55% 60%, #58a6ff 0%, transparent 50%)'}}></div>
            <p className="relative text-[#8b949e] text-sm">Interactive heatmap — live after setup</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="rounded-xl border border-[#58a6ff]/40 bg-[#161b22] p-8">
          <div className="flex items-end gap-1 mb-2">
            <span className="text-4xl font-extrabold text-white">$16</span>
            <span className="text-[#8b949e] mb-1">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to monitor global API performance.</p>
          <ul className="space-y-3 mb-8">
            {[
              'Unlimited API endpoints',
              'Real-time global heatmap',
              'Country & city-level breakdown',
              'Latency alerts via email',
              'Historical data — 90 days',
              'Lightweight embed snippet'
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full text-center px-6 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((item) => (
            <div key={item.q} className="rounded-lg border border-[#30363d] bg-[#161b22] p-6">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} GeoLatency. All rights reserved.
      </footer>
    </main>
  )
}

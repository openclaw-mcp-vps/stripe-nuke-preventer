export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Payment Risk Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Stripe from Nuking<br />Your Business
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Get early warnings before your payment processor shuts you down. Monitor dispute rates, volume spikes, and compliance flags — and act before it&apos;s too late.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Monitoring — $49/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Setup in under 5 minutes.</p>

        {/* Risk indicators */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          {[
            { label: 'Dispute Rate Alerts', desc: 'Get notified when your chargeback ratio approaches Stripe thresholds.' },
            { label: 'Volume Spike Detection', desc: 'Unusual transaction spikes trigger instant email & SMS alerts.' },
            { label: 'Compliance Monitoring', desc: 'Track KYC flags, payout holds, and policy violations in one dashboard.' },
          ].map((item) => (
            <div key={item.label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-[#58a6ff] font-semibold mb-1 text-sm">{item.label}</div>
              <div className="text-[#8b949e] text-sm">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/5">
          <div className="text-[#58a6ff] text-xs font-bold uppercase tracking-widest mb-3">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$49</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            {[
              'Real-time Stripe health dashboard',
              'Dispute & chargeback rate tracking',
              'Volume anomaly detection',
              'Email + SMS alerts',
              'Webhook event monitoring',
              'Compliance flag notifications',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does it connect to my Stripe account?',
              a: 'You provide a restricted Stripe API key with read-only access. We poll your account data and listen to webhooks — no write permissions needed.',
            },
            {
              q: 'What counts as an early warning sign?',
              a: 'We track dispute rates above 0.75%, sudden volume spikes over 3x your 30-day average, payout holds, and any compliance-related webhook events from Stripe.',
            },
            {
              q: 'How quickly will I be alerted?',
              a: 'Webhook-triggered alerts fire within seconds. Polling-based checks run every 15 minutes. You can configure thresholds and notification channels in your dashboard.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-[#8b949e] text-sm">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        &copy; {new Date().getFullYear()} Stripe Nuke Preventer. Not affiliated with Stripe, Inc.
      </footer>
    </main>
  )
}

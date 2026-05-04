import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Nuke Preventer — Early Warning for Payment Processor Shutdowns',
  description: 'Monitor Stripe account health and get alerts before your account gets terminated. Track dispute rates, volume spikes, and compliance issues in real time.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="595600b9-76e5-4d0b-93a4-cd1213efb250"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

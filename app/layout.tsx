import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GeoLatency — Map API Response Times by Location',
  description: 'Identify geographic API performance bottlenecks with a global heatmap. Embed one snippet, see where your API is slow.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="549db7f7-96e4-4e7c-904d-e42e46b37011"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Lane Keffer — Personal Site',
  description: 'AI Sales Evangelist • CEO • Case studies, writing, and contact.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b">
          <nav className="container flex items-center justify-between h-16">
            <Link href="/" className="font-semibold">Lane</Link>
            <div className="flex gap-4 text-sm">
              <Link href="/work">Work</Link>
              <Link href="/writing">Writing</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </nav>
        </header>
        <main className="container py-12">{children}</main>
        <footer className="border-t">
          <div className="container py-10 text-sm text-gray-500">
            © {new Date().getFullYear()} Lane Keffer. Built with Next.js & Tailwind.
          </div>
        </footer>
      </body>
    </html>
  )
}

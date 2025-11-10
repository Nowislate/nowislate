import Link from 'next/link'

export default function Page() {
  return (
    <div className="space-y-10">
      <section className="card p-10">
        <h1 className="text-3xl font-bold">Hi, I’m Lane.</h1>
        <p className="mt-3 text-lg text-gray-600">
          CEO • AI Sales Evangelist • Co‑founder at Zenzio. I help dealer groups ship
          conversational AI that actually moves metal.
        </p>
        <div className="mt-6 flex gap-3">
          <Link href="/work" className="btn btn-primary">See case studies</Link>
          <Link href="/contact" className="btn">Get in touch</Link>
        </div>
      </section>
      <section className="grid md:grid-cols-3 gap-6">
        {[
          { title: 'After‑hours conversion up 38%', href: '/work/fitzgerald' },
          { title: 'AISA® Persona Playbook', href: '/work/persona-playbook' },
          { title: 'AI Director rollout plan', href: '/work/ai-director' }
        ].map((c) => (
          <Link key={c.href} href={c.href} className="card p-6 hover:shadow-md transition">
            <h3 className="font-semibold">{c.title}</h3>
            <p className="text-gray-600 mt-2 text-sm">Case study →</p>
          </Link>
        ))}
      </section>
    </div>
  )
}

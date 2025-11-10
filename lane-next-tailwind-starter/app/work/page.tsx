import Link from 'next/link'
import { cases } from '@/content/work'

export default function WorkIndex() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Work</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {cases.map(c => (
          <Link key={c.slug} href={`/work/${c.slug}`} className="card p-6 hover:shadow-md transition">
            <h3 className="font-semibold">{c.title}</h3>
            <p className="text-gray-600 mt-2 text-sm">{c.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

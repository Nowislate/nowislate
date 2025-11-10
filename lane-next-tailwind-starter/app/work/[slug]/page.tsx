import { notFound } from 'next/navigation'
import { cases } from '@/content/work'

export function generateStaticParams() {
  return cases.map(c => ({ slug: c.slug }))
}

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const item = cases.find(c => c.slug === params.slug)
  if (!item) return notFound()

  return (
    <article className="prose max-w-none">
      <h1>{item.title}</h1>
      <p className="text-gray-600">{item.summary}</p>
      <h2>Problem</h2>
      <p>{item.problem}</p>
      <h2>Approach</h2>
      <p>{item.approach}</p>
      <h2>Results</h2>
      <ul>
        {item.results.map((r, i) => <li key={i}>{r}</li>)}
      </ul>
    </article>
  )
}

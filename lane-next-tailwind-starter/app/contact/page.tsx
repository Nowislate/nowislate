'use client'
import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState<'idle'|'sent'|'error'>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    const res = await fetch('/api/contact', { method: 'POST', body: formData })
    setStatus(res.ok ? 'sent' : 'error')
    if (res.ok) form.reset()
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold">Contact</h1>
      <p className="text-gray-600 mb-6">Drop a note—goes straight to my inbox.</p>
      <form onSubmit={onSubmit} className="space-y-4">
        <input name="name" placeholder="Your name" className="w-full border rounded-2xl p-3" required />
        <input name="email" type="email" placeholder="Email" className="w-full border rounded-2xl p-3" required />
        <textarea name="message" placeholder="Message" className="w-full border rounded-2xl p-3" rows={5} required />
        <button className="btn btn-primary" type="submit">Send</button>
        {status === 'sent' && <p className="text-green-600">Thanks—talk soon.</p>}
        {status === 'error' && <p className="text-red-600">Something went wrong.</p>}
      </form>
    </div>
  )
}
